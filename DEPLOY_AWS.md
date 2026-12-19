# Deploying Garam Baithak on AWS

Time needed: about 60 to 90 minutes. Everything runs in region **Asia Pacific (Mumbai) ap-south-1**.

```
Browser -> Amplify Hosting (React screen)
        -> Lambda Function URL -> Lambda (container: FastAPI + OR-Tools solver)
                                     |-> DynamoDB (plan history, late guests)
                                     |-> Bedrock (optional, later)
```

## 0. Before you start

- The repo is on GitHub and is **public** (the hackathon needs that anyway).
- It contains `solver/`, `backend/`, `frontend/`, and these new files: `backend/Dockerfile`, `backend/requirements-lambda.txt`, `.dockerignore`, `amplify.yml` (in the repo root).
- `solver/data/` is committed (guests.csv, tables.csv, constraints.json, floor_layout.json, late_rsvp.json, meta.json). Check with `git status`. This is the default wedding the deployed app starts with.
- Never commit AWS keys or `.env` files.

## 1. DynamoDB table (2 minutes)

Open **AWS CloudShell** (the terminal icon at the top of the console, region Mumbai) and run:

```
aws dynamodb create-table \
  --table-name garam-baithak \
  --attribute-definitions AttributeName=pk,AttributeType=S \
  --key-schema AttributeName=pk,KeyType=HASH \
  --billing-mode PAY_PER_REQUEST \
  --region ap-south-1
```

## 2. Build the backend image and push it to ECR (15 to 25 minutes)

Still in CloudShell:

```
git clone https://github.com/YOUR-USERNAME/YOUR-REPO.git
cd YOUR-REPO

REGION=ap-south-1
ACCOUNT=$(aws sts get-caller-identity --query Account --output text)
REPO=$ACCOUNT.dkr.ecr.$REGION.amazonaws.com/garam-baithak-api

aws ecr create-repository --repository-name garam-baithak-api --region $REGION
aws ecr get-login-password --region $REGION | docker login --username AWS --password-stdin $ACCOUNT.dkr.ecr.$REGION.amazonaws.com

docker build -t garam-baithak-api -f backend/Dockerfile .
docker tag garam-baithak-api:latest $REPO:latest
docker push $REPO:latest
```

If the build says "no space left on device", run `docker system prune -af` and build again. If CloudShell has no Docker, tell me; there is a fallback.

## 3. Create the Lambda function (10 minutes, console)

1. **Lambda -> Create function -> Container image.** Name: `garam-baithak-api`. Browse images, pick `garam-baithak-api`, tag `latest`. Architecture: x86_64. Create.
2. **Configuration -> General configuration -> Edit.** Memory **3008 MB**, timeout **1 min 0 sec**. Save.
3. **Configuration -> Environment variables -> Edit.** Add:
   - `GB_TABLE` = `garam-baithak`
   - `GB_WORK_DIR` = `/tmp/wedding`
   - `GB_ALLOWED_ORIGINS` = `*` (you will tighten this at the end)
4. **Configuration -> Permissions** -> click the role name -> **Add permissions -> Create inline policy -> JSON**. Paste this (put your account number in), name it `garam-baithak-dynamo`:

   ```
   {
     "Version": "2012-10-17",
     "Statement": [{
       "Effect": "Allow",
       "Action": ["dynamodb:GetItem", "dynamodb:PutItem"],
       "Resource": "arn:aws:dynamodb:ap-south-1:YOUR-ACCOUNT-NUMBER:table/garam-baithak"
     }]
   }
   ```
5. **Configuration -> Function URL -> Create function URL.** Auth type **NONE**. Leave **"Configure cross-origin resource sharing (CORS)" turned OFF**: the app adds its own CORS headers, and doing it twice breaks the browser. Save and copy the URL.

Test it from CloudShell (the first call is slow, about 10 seconds, while the container starts):

```
curl YOUR-FUNCTION-URL/api/health
```

You should see `{"status":"ok","store":"dynamodb"}`. Then try `curl YOUR-FUNCTION-URL/api/wedding | head -c 300`.

## 4. Host the screen on Amplify (10 minutes, console)

1. **AWS Amplify -> Create new app -> GitHub**, authorise, pick your repo and branch `main`.
2. Tick **"My app is a monorepo"** and set the root directory to `frontend`.
3. Under **Environment variables** add `VITE_API_URL` = your Function URL **without** a trailing slash.
4. Save and deploy. When it finishes you get `https://main.xxxxxx.amplifyapp.com`. Open it and click Seat everyone.

## 5. Tighten CORS (2 minutes)

In Lambda, change `GB_ALLOWED_ORIGINS` from `*` to your Amplify address, for example `https://main.xxxxxx.amplifyapp.com`.

## Troubleshooting

| Symptom | Fix |
|---|---|
| `403 Forbidden` on the Function URL | Auth type must be NONE. In Configuration -> Permissions -> Resource-based policy there must be statements allowing `lambda:InvokeFunctionUrl` (and `lambda:InvokeFunction` for function URL calls). The console normally adds them; recreate the URL if they are missing |
| `Task timed out` | Raise timeout to 1 min and memory to 3008 MB |
| `AccessDeniedException` from DynamoDB | The inline policy is missing or the table name or account number is wrong |
| Browser says "blocked by CORS" | Function URL CORS must be OFF; `GB_ALLOWED_ORIGINS` must match the Amplify address exactly (no trailing slash) |
| Screen says the service is not running | `VITE_API_URL` is missing or wrong in Amplify; fix it and redeploy |
| Plan or wedding looks stale | `POST /api/reset` or use Start over in the screen |
