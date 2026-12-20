# AWS Lambda container image for the Event Seating Studio API.
# Note: boto3 is already bundled in public.ecr.aws/lambda/python:3.12.
# Build from REPO ROOT:  DOCKER_BUILDKIT=0 docker build -t garam-baithak-api -f backend/Dockerfile .
FROM public.ecr.aws/lambda/python:3.12

COPY backend/requirements-lambda.txt ${LAMBDA_TASK_ROOT}/requirements.txt
RUN pip install --no-cache-dir -r ${LAMBDA_TASK_ROOT}/requirements.txt

COPY solver/ ${LAMBDA_TASK_ROOT}/solver/
COPY backend/*.py ${LAMBDA_TASK_ROOT}/

ENV GB_SOLVER_DIR=${LAMBDA_TASK_ROOT}/solver
ENV GB_WORK_DIR=/tmp/wedding
ENV LOG_LEVEL=INFO

CMD ["app.handler"]
