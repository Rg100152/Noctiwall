# Noctiwall — container image
# Build: docker build -t noctiwall .
# Run:   docker run -p 8000:8000 noctiwall
FROM python:3.12-slim

WORKDIR /app

# Install Python deps first (layer caching)
COPY backend/requirements.txt ./backend/requirements.txt
RUN pip install --no-cache-dir -r backend/requirements.txt

# Copy project
COPY . .

ENV PORT=8000
EXPOSE 8000

CMD ["gunicorn", "--chdir", "backend", "app:app", "--bind", "0.0.0.0:8000", "--workers", "2", "--timeout", "120"]
