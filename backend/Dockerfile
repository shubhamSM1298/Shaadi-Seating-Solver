# AWS Lambda container image for the Garam Baithak API.
# Build from the REPO ROOT:  docker build -t garam-baithak-api -f backend/Dockerfile .
FROM public.ecr.aws/lambda/python:3.12

COPY backend/requirements-lambda.txt ${LAMBDA_TASK_ROOT}/requirements.txt
RUN pip install --no-cache-dir -r ${LAMBDA_TASK_ROOT}/requirements.txt

# the solver scripts plus the default wedding in solver/data
COPY solver/ ${LAMBDA_TASK_ROOT}/solver/
COPY backend/app.py ${LAMBDA_TASK_ROOT}/app.py

ENV GB_SOLVER_DIR=${LAMBDA_TASK_ROOT}/solver
ENV GB_WORK_DIR=/tmp/wedding

CMD ["app.handler"]
