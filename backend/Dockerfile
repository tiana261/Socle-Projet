FROM python:3.9-slim AS builder

# Set environment variables
ENV PYTHONDONTWRITEBYTECODE=1
ENV PYTHONUNBUFFERED=1

# Set work directory
WORKDIR /app

# Install system dependencies
RUN apt-get update && \
    apt-get install -y --no-install-recommends gcc libpq-dev python3-dev && \
    apt-get clean && \
    rm -rf /var/lib/apt/lists/*

# Install Python dependencies
COPY requirements.txt .
RUN pip wheel --no-cache-dir --no-deps --wheel-dir /app/wheels -r requirements.txt

# Final stage
FROM python:3.9-slim

# Create directory for the app user and create the app user
RUN groupadd -r app && \
    useradd -r -g app -d /home/app -s /bin/bash app && \
    mkdir -p /home/app

# Create appropriate directories
ENV HOME="/home/app"
ENV APP_HOME="/home/app/web"
RUN mkdir "$APP_HOME" && \
    mkdir "$APP_HOME/uploads"
WORKDIR "$APP_HOME"

# Install dependencies
RUN apt-get update && \
    apt-get install -y --no-install-recommends libpq-dev && \
    apt-get clean && \
    rm -rf /var/lib/apt/lists/*

# Install Python dependencies
COPY --from=builder /app/wheels /wheels
COPY --from=builder /app/requirements.txt .
# Install all dependencies
RUN pip install --no-cache-dir /wheels/* && \
    pip install --no-cache-dir requests && \
    pip install --no-cache-dir python-dateutil

# Copy project
COPY . $APP_HOME

# Create media volume
VOLUME "$APP_HOME/uploads"

# Set permissions and switch user
RUN chown -R app:app /home/app/web
USER app

# Run the application
CMD ["uvicorn", "app.main:app", "--host", "0.0.0.0", "--port", "8000"]
