"""AWS Service Integrations for Event Seating Studio.

Provides production-ready, least-privilege integrations with:
  1. Amazon Bedrock Runtime (Converse API) — natural-language floor plan parsing
  2. Amazon S3 — presigned blueprint uploads & durable custom layout JSON storage
  3. Amazon SNS — structured Late RSVP reallocation alerts to organisers/guests

All integrations use IAM roles / environment variables (never hardcoded secrets)
and degrade gracefully to local mode when running offline without AWS credentials.
"""
from __future__ import annotations

import json
import logging
import os
import re
import uuid
from datetime import datetime, timezone
from typing import Any, Dict, List, Optional, Tuple

log = logging.getLogger("event_seating_studio.aws")

DEFAULT_BEDROCK_MODEL = "amazon.nova-lite-v1:0"

_BEDROCK_SYSTEM_PROMPT = (
    "You are a venue architectural planner. Convert the user's event floor plan "
    "request into a single strict JSON object with ONLY these optional keys:\n"
    "- event_type: 'wedding' | 'office' | 'concert' | 'banquet' | 'conference'\n"
    "- table_count: integer >= 0 (0 if theater/chair-only seating requested)\n"
    "- table_shape: 'table_round' | 'table_rect' | 'table_square'\n"
    "- seats_per_table: integer 2..14\n"
    "- standalone_chairs: integer >= 0 (use when user asks for individual chairs)\n"
    "- vip_tables: integer >= 0\n"
    "- sofas: integer >= 0\n"
    "- stage_count: integer 0..4\n"
    "- stage_position: 'front' | 'center' | 'left' | 'right'\n"
    "- mandap: boolean\n"
    "- dance_floor: boolean\n"
    "- buffet: boolean\n"
    "- reception: boolean\n"
    "- rooms: integer 0..6\n"
    "- stairs: integer 0..6\n"
    "- pillars: integer 0..8\n"
    "- exits: integer 1..6\n"
    "- hall_width_m: number 10..80\n"
    "- hall_height_m: number 10..80\n"
    "Return ONLY valid JSON with no markdown fences or commentary."
)

_ALLOWED_BEDROCK_KEYS = {
    "event_type", "table_count", "table_shape", "seats_per_table",
    "standalone_chairs", "vip_tables", "sofas", "stage_count",
    "stage_position", "mandap", "dance_floor", "buffet", "reception",
    "rooms", "stairs", "pillars", "exits", "hall_width_m", "hall_height_m",
}


def _env_bool(name: str, default: bool = False) -> bool:
    raw = os.environ.get(name, "").strip().lower()
    if not raw:
        return default
    return raw in ("1", "true", "yes", "on")


def _aws_region() -> str:
    return os.environ.get("AWS_REGION") or os.environ.get("AWS_DEFAULT_REGION") or "ap-south-1"


def get_aws_services_status() -> Dict[str, Any]:
    """Return live configuration status for all AWS services used by the backend."""
    table_name = os.environ.get("GB_TABLE", "").strip()
    bucket_name = os.environ.get("S3_ASSETS_BUCKET", "").strip()
    topic_arn = os.environ.get("SNS_TOPIC_ARN", "").strip()
    bedrock_model = os.environ.get("BEDROCK_MODEL_ID", DEFAULT_BEDROCK_MODEL).strip() or DEFAULT_BEDROCK_MODEL
    bedrock_enabled = _env_bool("BEDROCK_ENABLED", default=False)
    return {
        "region": _aws_region(),
        "dynamodb": {"configured": bool(table_name), "table": table_name or None},
        "bedrock": {"configured": bedrock_enabled, "model_id": bedrock_model},
        "s3": {"configured": bool(bucket_name), "bucket": bucket_name or None},
        "sns": {"configured": bool(topic_arn), "topic_configured": bool(topic_arn)},
        "cloudwatch": {"configured": bool(os.environ.get("AWS_LAMBDA_FUNCTION_NAME")), "log_level": os.environ.get("LOG_LEVEL", "INFO")},
    }


def _extract_json_object(text: str) -> Optional[Dict[str, Any]]:
    raw = (text or "").strip()
    if not raw:
        return None
    if raw.startswith("```"):
        raw = re.sub(r"^```[a-zA-Z]*\s*", "", raw)
        raw = re.sub(r"\s*```$", "", raw).strip()
    start = raw.find("{")
    end = raw.rfind("}")
    if start == -1 or end == -1 or end <= start:
        return None
    try:
        parsed = json.loads(raw[start : end + 1])
        return parsed if isinstance(parsed, dict) else None
    except json.JSONDecodeError:
        return None


def parse_layout_with_bedrock(
    prompt: str,
    bedrock_client: Any = None,
) -> Tuple[Optional[Dict[str, Any]], Dict[str, Any]]:
    """Use Amazon Bedrock Converse API to extract structured venue layout specs.

    Returns (parsed_overrides_or_None, meta_dict). Never raises on AWS/network error;
    callers fall back smoothly to the deterministic parser.
    """
    model_id = os.environ.get("BEDROCK_MODEL_ID", DEFAULT_BEDROCK_MODEL).strip() or DEFAULT_BEDROCK_MODEL
    enabled = _env_bool("BEDROCK_ENABLED", default=False)
    if not enabled and bedrock_client is None:
        return None, {
            "engine": "deterministic-nlp",
            "bedrock_enabled": False,
            "model_id": model_id,
            "reason": "BEDROCK_ENABLED is false (local mode)",
        }

    try:
        client = bedrock_client
        if client is None:
            import boto3  # type: ignore

            region = os.environ.get("BEDROCK_REGION") or _aws_region()
            client = boto3.client("bedrock-runtime", region_name=region)

        response = client.converse(
            modelId=model_id,
            system=[{"text": _BEDROCK_SYSTEM_PROMPT}],
            messages=[{"role": "user", "content": [{"text": prompt.strip()}]}],
            inferenceConfig={"maxTokens": 400, "temperature": 0.1},
        )
        blocks = response.get("output", {}).get("message", {}).get("content", [])
        text = "".join(b.get("text", "") for b in blocks if isinstance(b, dict))
        parsed = _extract_json_object(text)
        if not parsed:
            log.warning("Bedrock returned non-JSON layout response; using deterministic fallback")
            return None, {
                "engine": "deterministic-nlp",
                "bedrock_enabled": True,
                "model_id": model_id,
                "fallback": True,
                "reason": "Invalid JSON from model",
            }
        clean = {k: v for k, v in parsed.items() if k in _ALLOWED_BEDROCK_KEYS and v is not None}
        return clean, {
            "engine": "amazon-bedrock",
            "bedrock_enabled": True,
            "model_id": model_id,
            "fallback": False,
        }
    except Exception as exc:
        log.warning("Bedrock layout parse fallback: %s", exc)
        return None, {
            "engine": "deterministic-nlp",
            "bedrock_enabled": enabled,
            "model_id": model_id,
            "fallback": True,
            "reason": str(exc)[:180],
        }


def _safe_key_segment(name: str, fallback: str = "file") -> str:
    cleaned = re.sub(r"[^a-zA-Z0-9._-]+", "_", (name or "").strip()).strip("._")
    return cleaned[:80] or fallback


def create_presigned_upload(
    filename: str,
    content_type: str = "image/png",
    prefix: str = "floorplans",
    s3_client: Any = None,
    expires_in: int = 600,
) -> Dict[str, Any]:
    """Generate a presigned S3 PUT URL for floor plan blueprints."""
    bucket = os.environ.get("S3_ASSETS_BUCKET", "").strip()
    if not bucket and s3_client is None:
        return {
            "provider": "local",
            "configured": False,
            "bucket": None,
            "message": "S3_ASSETS_BUCKET not configured; using local browser storage.",
        }

    safe_name = _safe_key_segment(filename, "floorplan.png")
    key = f"{_safe_key_segment(prefix, 'floorplans')}/{uuid.uuid4().hex[:12]}_{safe_name}"
    try:
        client = s3_client
        if client is None:
            import boto3  # type: ignore

            client = boto3.client("s3", region_name=_aws_region())

        put_url = client.generate_presigned_url(
            "put_object",
            Params={"Bucket": bucket or "local-test-bucket", "Key": key, "ContentType": content_type},
            ExpiresIn=expires_in,
        )
        get_url = client.generate_presigned_url(
            "get_object",
            Params={"Bucket": bucket or "local-test-bucket", "Key": key},
            ExpiresIn=3600,
        )
        return {
            "provider": "amazon-s3",
            "configured": True,
            "bucket": bucket or "local-test-bucket",
            "key": key,
            "upload_url": put_url,
            "download_url": get_url,
            "expires_in": expires_in,
        }
    except Exception as exc:
        log.warning("S3 presigned URL failed: %s", exc)
        return {
            "provider": "local",
            "configured": False,
            "bucket": bucket or None,
            "error": str(exc)[:180],
        }


def save_layout_to_s3(
    layout_name: str,
    payload: Dict[str, Any],
    s3_client: Any = None,
) -> Dict[str, Any]:
    """Persist a custom floor plan JSON document into Amazon S3 (SSE-S3 AES256)."""
    bucket = os.environ.get("S3_ASSETS_BUCKET", "").strip()
    if not bucket and s3_client is None:
        return {
            "provider": "local",
            "saved_to_s3": False,
            "bucket": None,
            "message": "S3_ASSETS_BUCKET not configured; layout saved locally in browser.",
        }

    safe_name = _safe_key_segment(layout_name, "custom_layout")
    stamp = datetime.now(timezone.utc).strftime("%Y%m%dT%H%M%SZ")
    key = f"layouts/{safe_name}_{stamp}.json"
    body = json.dumps(payload, ensure_ascii=False, indent=2).encode("utf-8")
    try:
        client = s3_client
        if client is None:
            import boto3  # type: ignore

            client = boto3.client("s3", region_name=_aws_region())

        client.put_object(
            Bucket=bucket or "local-test-bucket",
            Key=key,
            Body=body,
            ContentType="application/json",
            ServerSideEncryption="AES256",
        )
        return {
            "provider": "amazon-s3",
            "saved_to_s3": True,
            "bucket": bucket or "local-test-bucket",
            "key": key,
            "bytes": len(body),
        }
    except Exception as exc:
        log.warning("S3 layout save failed: %s", exc)
        return {
            "provider": "local",
            "saved_to_s3": False,
            "bucket": bucket or None,
            "error": str(exc)[:180],
        }


def list_s3_layouts(s3_client: Any = None, max_keys: int = 30) -> Dict[str, Any]:
    """List saved custom layout JSON objects in Amazon S3."""
    bucket = os.environ.get("S3_ASSETS_BUCKET", "").strip()
    if not bucket and s3_client is None:
        return {"provider": "local", "configured": False, "items": []}
    try:
        client = s3_client
        if client is None:
            import boto3  # type: ignore

            client = boto3.client("s3", region_name=_aws_region())

        resp = client.list_objects_v2(
            Bucket=bucket or "local-test-bucket",
            Prefix="layouts/",
            MaxKeys=max_keys,
        )
        items = [
            {
                "key": obj["Key"],
                "size": int(obj.get("Size", 0)),
                "last_modified": str(obj.get("LastModified", "")),
            }
            for obj in resp.get("Contents", [])
            if str(obj.get("Key", "")).endswith(".json")
        ]
        return {"provider": "amazon-s3", "configured": True, "bucket": bucket or "local-test-bucket", "items": items}
    except Exception as exc:
        log.warning("S3 layout list failed: %s", exc)
        return {"provider": "local", "configured": False, "items": [], "error": str(exc)[:180]}


def publish_reallocation_alert(
    event_theme: str,
    summary_text: str,
    affected_guests: List[Dict[str, Any]],
    sns_client: Any = None,
) -> Dict[str, Any]:
    """Publish a Late RSVP seat reallocation notification via Amazon SNS."""
    topic_arn = os.environ.get("SNS_TOPIC_ARN", "").strip()
    payload = {
        "service": "Event Seating Studio",
        "event_theme": event_theme,
        "timestamp": datetime.now(timezone.utc).isoformat(),
        "summary": summary_text,
        "affected_count": len(affected_guests),
        "affected_guests": affected_guests[:25],
    }
    if not topic_arn and sns_client is None:
        log.info("SNS_TOPIC_ARN not set; logged reallocation alert locally (%s)", summary_text)
        return {
            "provider": "local-log",
            "delivered": False,
            "reason": "SNS_TOPIC_ARN not configured (local mode)",
            "affected_count": len(affected_guests),
        }

    subject = f"Event Seating Studio: {event_theme.title()} Seat Reallocation Confirmed"[:100]
    try:
        client = sns_client
        if client is None:
            import boto3  # type: ignore

            client = boto3.client("sns", region_name=_aws_region())

        resp = client.publish(
            TopicArn=topic_arn or "arn:aws:sns:ap-south-1:000000000000:reallocation-alerts",
            Subject=subject,
            Message=json.dumps(payload, indent=2),
        )
        return {
            "provider": "amazon-sns",
            "delivered": True,
            "message_id": resp.get("MessageId"),
            "affected_count": len(affected_guests),
        }
    except Exception as exc:
        log.warning("SNS publish failed: %s", exc)
        return {
            "provider": "local-log",
            "delivered": False,
            "error": str(exc)[:180],
            "affected_count": len(affected_guests),
        }
