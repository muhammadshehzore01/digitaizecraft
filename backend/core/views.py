"""
Core System Views and Health Metrics Endpoint.
Uses function-based views (FBVs) with explicit permissions and caching directives.
"""

import time
from django.db import connection
from django.core.cache import cache
from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import AllowAny
from rest_framework.response import Response
from rest_framework import status

@api_view(['GET'])
@permission_classes([AllowAny])
def health_check_view(request):
    """
    Healthcheck endpoint invoked by Docker healthcheck and load balancers.
    Verifies operational integrity of PostgreSQL database and Redis cache connection.

    HTTP GET /api/v1/health/
    Returns status: 200 OK when all infrastructure services are healthy.
    """
    start_time = time.time()
    db_status = "unhealthy"
    redis_status = "unhealthy"

    # Check PostgreSQL Database Connectivity
    try:
        with connection.cursor() as cursor:
            cursor.execute("SELECT 1;")
            row = cursor.fetchone()
            if row and row[0] == 1:
                db_status = "healthy"
    except Exception as exc:
        db_status = f"error: {str(exc)}"

    # Check Redis Cache Connectivity
    try:
        cache.set("health_ping", "pong", timeout=5)
        if cache.get("health_ping") == "pong":
            redis_status = "healthy"
    except Exception as exc:
        redis_status = f"error: {str(exc)}"

    is_healthy = (db_status == "healthy") and (redis_status == "healthy")
    http_status = status.HTTP_200_OK if is_healthy else status.HTTP_503_SERVICE_UNAVAILABLE

    return Response({
        "status": "online" if is_healthy else "degraded",
        "timestamp": time.time(),
        "latency_ms": round((time.time() - start_time) * 1000, 2),
        "checks": {
            "database": db_status,
            "cache_redis": redis_status,
        },
        "service": "Embroidery Digitizing & Vector Design REST API v1.0",
        "architecture": "Django 5.x + DRF + PostgreSQL + Redis"
    }, status=http_status)
