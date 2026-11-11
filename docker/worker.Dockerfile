FROM python:3.12-slim
WORKDIR /worker
COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt
COPY . .
ENV BACKEND_INTERNAL_URL=http://backend:3001
CMD ["python","worker.py"]
