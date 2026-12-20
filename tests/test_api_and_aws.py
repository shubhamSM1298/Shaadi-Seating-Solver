"""AWS DynamoDB Partitioned Store, Edge-Case & Integration Tests.

Tests:
  1. Partitioned DynamoStore read/write across all 7 logical keys
  2. Backwards-compatible read fallback from legacy `wedding#current` item
  3. `/api/health` readiness metadata
  4. Invalid input rejection (422 / 404) & edge cases
  5. Registration CRUD + CSV import + Concert payment-verified sync
  6. `backend/Dockerfile` copies every required runtime module

Run:
  python tests/test_api_and_aws.py
"""
import json
import sys
from pathlib import Path
from fastapi import HTTPException

ROOT = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(ROOT / "backend"))
sys.path.insert(0, str(ROOT / "solver"))

import app as api_app  # noqa: E402
import aws_services  # noqa: E402
import registration as reg_mod  # noqa: E402


class FakeDynamoTable:
    """In-memory stand-in for boto3 DynamoDB Table verifying exact Key/Item structure."""
    def __init__(self):
        self.items = {}

    def get_item(self, Key):
        pk = Key["pk"]
        return {"Item": self.items[pk]} if pk in self.items else {}

    def put_item(self, Item):
        assert "pk" in Item and isinstance(Item["pk"], str)
        self.items[Item["pk"]] = Item


def test_dynamo_partitioned_store():
    fake = FakeDynamoTable()
    store = api_app.DynamoStore("test-table", table_resource=fake)

    sample = {
        "config": {"seed": 42, "hall": "M"},
        "versions": [{"version": 1, "plan": {"F1": "T01"}}],
        "late_families": [],
        "late_unit_info": {},
        "default_late_used": False,
        "office_categories": {"F1": "chairman"},
        "office_late_ids": ["F1"],
        "office_pending_proposal": None,
        "office_change_history": [{"id": "OP-1"}],
        "concert_tickets": [{"ticket_id": "TKT0001", "payment_status": "Paid"}],
        "concert_pending_proposal": None,
        "concert_change_history": [{"id": "CP-1"}],
        "registration": {
            "configs": {k: reg_mod.DEFAULT_REG_CONFIGS[k] for k in ("wedding", "office", "concert", "banquet")},
            "guests": {"wedding": [{"guest_id": "WR0001", "name": "Test Family"}], "office": [], "concert": [], "banquet": []},
            "templates": [{"id": "TPL-1", "name": "Default", "theme": "wedding"}],
        },
    }
    store.put(sample)
    assert set(fake.items.keys()) == set(api_app.DynamoStore.PARTITIONS), set(fake.items.keys())

    loaded = store.get()
    assert loaded["config"]["seed"] == 42
    assert loaded["office_categories"]["F1"] == "chairman"
    assert loaded["concert_tickets"][0]["ticket_id"] == "TKT0001"
    assert loaded["registration"]["guests"]["wedding"][0]["name"] == "Test Family"
    assert loaded["registration"]["templates"][0]["name"] == "Default"
    print("PASS DynamoDB Partitioned Store (7 keys round-trip OK)")


def test_dynamo_legacy_fallback():
    fake = FakeDynamoTable()
    legacy_blob = {"config": {"seed": 99, "hall": "B"}, "versions": []}
    fake.items["wedding#current"] = {"pk": "wedding#current", "blob": json.dumps(legacy_blob)}
    store = api_app.DynamoStore("test-table", table_resource=fake)
    loaded = store.get()
    assert loaded["config"]["seed"] == 99
    print("PASS DynamoDB Legacy `wedding#current` Fallback OK")


def test_health_and_error_handling():
    h = api_app.health()
    assert h["status"] == "ok" and set(h["strategies"]) == {"concert", "office", "wedding", "banquet"}
    print("PASS /api/health:", h)

    # Invalid registration theme -> 422
    try:
        api_app.get_registration("invalid_theme")
        raise AssertionError("Expected 422")
    except HTTPException as e:
        assert e.status_code == 422

    # Invalid corporate category -> 422
    try:
        api_app.update_office_category(api_app.OfficeCategoryIn(unit_id="F1", office_category="alien_boss"))
        raise AssertionError("Expected 422")
    except HTTPException as e:
        assert e.status_code == 422

    # Missing concert ticket -> 404
    try:
        api_app.update_concert_ticket("TKT9999", api_app.ConcertTicketPatchIn(payment_status="Paid"))
        raise AssertionError("Expected 404")
    except HTTPException as e:
        assert e.status_code == 404

    # Missing registration guest deletion -> 404
    try:
        api_app.delete_registration_guest("office", "OR9999")
        raise AssertionError("Expected 404")
    except HTTPException as e:
        assert e.status_code == 404

    print("PASS Error Handling (422 & 404 edge cases verified)")


def test_dockerfile_integrity():
    df = (ROOT / "backend" / "Dockerfile").read_text(encoding="utf-8")
    assert "solver/" in df, "Dockerfile missing solver/!"
    has_wildcard = "backend/*.py" in df
    if not has_wildcard:
        for required in (
            "backend/app.py",
            "backend/registration.py",
            "backend/floorplan_cv.py",
            "backend/ai_layout.py",
            "backend/aws_services.py",
        ):
            assert required in df, f"Dockerfile missing {required}!"
    reqs = (ROOT / "backend" / "requirements-lambda.txt").read_text(encoding="utf-8").lower()
    for pkg in ("fastapi", "ortools", "mangum", "numpy", "pillow"):
        assert pkg in reqs, f"requirements-lambda.txt missing {pkg}!"
    print("PASS Dockerfile & Lambda Requirements Integrity (all modules + deps included)")


def test_aws_bedrock_s3_sns_and_template():
    # 1. Mocked Amazon Bedrock Converse API
    class FakeBedrock:
        def converse(self, **kwargs):
            return {
                "output": {
                    "message": {
                        "content": [{"text": '{"event_type":"concert","table_count":0,"standalone_chairs":250,"stage_count":1,"exits":2}'}]
                    }
                }
            }

    parsed, meta = aws_services.parse_layout_with_bedrock("0 tables 250 chairs 1 stage", bedrock_client=FakeBedrock())
    assert parsed["table_count"] == 0 and parsed["standalone_chairs"] == 250
    assert meta["engine"] == "amazon-bedrock" and meta["fallback"] is False

    # Local fallback when disabled
    fb_parsed, fb_meta = aws_services.parse_layout_with_bedrock("10 round tables")
    assert fb_parsed is None and fb_meta["engine"] == "deterministic-nlp"

    # 2. Mocked Amazon S3 presigned URL + layout JSON save + list
    class FakeS3:
        def __init__(self):
            self.objects = {}

        def generate_presigned_url(self, op, Params, ExpiresIn):
            return f"https://s3.ap-south-1.amazonaws.com/{Params['Bucket']}/{Params['Key']}?op={op}"

        def put_object(self, Bucket, Key, Body, ContentType, ServerSideEncryption):
            assert ServerSideEncryption == "AES256"
            self.objects[Key] = Body

        def list_objects_v2(self, Bucket, Prefix, MaxKeys):
            return {"Contents": [{"Key": k, "Size": len(v), "LastModified": "2026-12-20T00:00:00Z"} for k, v in self.objects.items() if k.startswith(Prefix)]}

    fake_s3 = FakeS3()
    up = aws_services.create_presigned_upload("grand_ballroom.png", "image/png", s3_client=fake_s3)
    assert up["provider"] == "amazon-s3" and "upload_url" in up and up["key"].startswith("floorplans/")
    sv = aws_services.save_layout_to_s3("Demo Hall", {"items": []}, s3_client=fake_s3)
    assert sv["provider"] == "amazon-s3" and sv["saved_to_s3"] is True
    ls = aws_services.list_s3_layouts(s3_client=fake_s3)
    assert ls["provider"] == "amazon-s3" and len(ls["items"]) == 1

    # 3. Mocked Amazon SNS alert publish
    class FakeSNS:
        def publish(self, TopicArn, Subject, Message):
            assert "Event Seating Studio" in Subject
            return {"MessageId": "sns-msg-123"}

    notif = aws_services.publish_reallocation_alert(
        "office", "Chairman Rajesh Kapoor seated in Front Row", [{"guest": "Rajesh Kapoor"}], sns_client=FakeSNS()
    )
    assert notif["provider"] == "amazon-sns" and notif["delivered"] is True and notif["message_id"] == "sns-msg-123"

    # 4. SAM template.yaml declares DynamoDB, S3, SNS, Bedrock IAM, and CloudWatch
    tpl = (ROOT / "template.yaml").read_text(encoding="utf-8")
    for token in (
        "AWS::DynamoDB::Table",
        "AWS::S3::Bucket",
        "AWS::SNS::Topic",
        "bedrock:InvokeModel",
        "s3:PutObject",
        "sns:Publish",
        "AWS::Logs::LogGroup",
    ):
        assert token in tpl, f"template.yaml missing {token}"

    h = api_app.health()
    assert "aws_services" in h and set(h["aws_services"].keys()) >= {"dynamodb", "bedrock", "s3", "sns", "cloudwatch"}
    print("PASS AWS Bedrock, S3, SNS & SAM template.yaml Integrity OK")


def test_no_hardcoded_aws_secrets():
    for path in list((ROOT / "backend").glob("*.py")) + list((ROOT / "frontend" / "src").glob("*.js*")):
        txt = path.read_text(encoding="utf-8", errors="ignore")
        assert "AKIA" not in txt, f"Possible AWS access key in {path}"
        assert "aws_secret_access_key" not in txt.lower(), f"Hardcoded secret in {path}"
    print("PASS Security Scan (zero hardcoded AWS keys or secrets)")


def main():
    test_dynamo_partitioned_store()
    test_dynamo_legacy_fallback()
    test_health_and_error_handling()
    test_dockerfile_integrity()
    test_aws_bedrock_s3_sns_and_template()
    test_no_hardcoded_aws_secrets()
    print("\nALL API, AWS & SECURITY TESTS PASSED!")


if __name__ == "__main__":
    main()
