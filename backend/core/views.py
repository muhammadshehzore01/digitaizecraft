# D:\digitaizecraft\backend\core\views.py

"""
Core System Views.

Provides health check endpoint used by:
- Docker Healthcheck
- Reverse Proxy
- Load Balancer
- Monitoring Systems
"""

import logging
import time

from django.core.cache import cache
from django.db import connection
from django.utils import timezone

from rest_framework import status
from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import AllowAny
from rest_framework.response import Response

logger = logging.getLogger(__name__)


@api_view(["GET"])
@permission_classes([AllowAny])
def health_check(request):
    """
    System health check endpoint.

    Verifies:
    - Django Application
    - PostgreSQL Database
    - Redis Cache

    Endpoint:
        GET /api/health/
    """

    start_time = time.perf_counter()

    db_status = "healthy"
    redis_status = "healthy"

    try:
        with connection.cursor() as cursor:
            cursor.execute("SELECT 1")
            cursor.fetchone()

    except Exception:
        db_status = "unhealthy"
        logger.exception(
            "Database health check failed."
        )

    try:
        cache_key = "system_health_check"

        cache.set(
            cache_key,
            "ok",
            timeout=5
        )

        if cache.get(cache_key) != "ok":
            redis_status = "unhealthy"

    except Exception:
        redis_status = "unhealthy"
        logger.exception(
            "Redis health check failed."
        )

    is_healthy = (
        db_status == "healthy"
        and redis_status == "healthy"
    )

    response_status = (
        status.HTTP_200_OK
        if is_healthy
        else status.HTTP_503_SERVICE_UNAVAILABLE
    )

    latency_ms = round(
        (time.perf_counter() - start_time) * 1000,
        2
    )

    return Response(
        {
            "success": is_healthy,
            "status": "healthy" if is_healthy else "unhealthy",
            "timestamp": timezone.now().isoformat(),
            "latency_ms": latency_ms,
            "checks": {
                "database": db_status,
                "redis": redis_status,
            },
            "service": "Embroidery Digitizing & Vector Design API",
            "architecture": "Django 5.x + DRF + PostgreSQL + Redis",
        },
        status=response_status,
    )