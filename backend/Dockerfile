# Use official lightweight Python 3.12 slim image
FROM python:3.12-slim as base

# Set environment variables to optimize Python execution in container
ENV PYTHONDONTWRITEBYTECODE=1 \
    PYTHONUNBUFFERED=1 \
    DEBIAN_FRONTEND=noninteractive

# Set working directory inside container
WORKDIR /app

# Install system dependencies required for psycopg2, Pillow, and health checks
RUN apt-get update && apt-get install -y --no-install-recommends \
    build-essential \
    libpq-dev \
    jpegoptim optipng \
    curl \
    netcat-openbsd \
    && rm -rf /var/lib/apt/lists/*

# Install Python dependencies
COPY requirements.txt /app/
RUN pip install --no-cache-dir --upgrade pip && \
    pip install --no-cache-dir -r requirements.txt

# Copy project files to container
COPY . /app/

# Make entrypoint script executable
RUN chmod +x /app/entrypoint.sh

# Create media and staticfiles directories with proper permissions
RUN mkdir -p /app/staticfiles /app/media

# Security Hardening: Create non-root user
RUN addgroup --system appgroup && adduser --system --group appuser
RUN chown -R appuser:appgroup /app

# Switch to non-root user for security best practices
USER appuser

# Internal container listening port (8000 only)
EXPOSE 8000

# Healthcheck to monitor backend container status
HEALTHCHECK --interval=30s --timeout=5s --start-period=10s --retries=3 \
  CMD curl -f http://localhost:8000/api/v1/health/ || exit 1

# Default entrypoint execution
ENTRYPOINT ["/app/entrypoint.sh"]
