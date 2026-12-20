# AWS Lambda container image for the Event Seating Studio API.
# Build from the REPO ROOT:  docker build -t garam-baithak-api -f backend/Dockerfile .
FROM public.ecr.aws/lambda/python:3.12

COPY backend/requirements-lambda.txt ${LAMBDA_TASK_ROOT}/requirements.txt
RUN pip install --no-cache-dir -r ${LAMBDA_TASK_ROOT}/requirements.txt

COPY solver/ ${LAMBDA_TASK_ROOT}/solver/
COPY backend/app.py ${LAMBDA_TASK_ROOT}/app.py
COPY backend/registration.py ${LAMBDA_TASK_ROOT}/registration.py
COPY backend/floorplan_cv.py ${LAMBDA_TASK_ROOT}/floorplan_cv.py
COPY backend/ai_layout.py ${LAMBDA_TASK_ROOT}/ai_layout.py
COPY backend/aws_services.py ${LAMBDA_TASK_ROOT}/aws_services.py

ENV GB_SOLVER_DIR=${LAMBDA_TASK_ROOT}/solver
ENV GB_WORK_DIR=/tmp/wedding
ENV LOG_LEVEL=INFO

CMD ["app.handler"]
