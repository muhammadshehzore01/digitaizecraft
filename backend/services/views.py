"""
Function-Based Views (FBVs) for Service Management API Endpoints.
Includes Redis caching to handle high traffic read loads.
"""

from django.core.cache import cache
from django.shortcuts import get_object_or_404
from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import AllowAny
from rest_framework.response import Response
from rest_framework import status

from .models import Service
from .serializers import ServiceSerializer

CACHE_TTL = 60 * 15  # 15 Minutes Redis Cache TTL


@api_view(['GET'])
@permission_classes([AllowAny])
def service_list_view(request):
    """
    Retrieve list of active embroidery digitizing services.
    Supports search query parameter 'q'.
    Caches output in Redis for high performance.

    HTTP GET /api/v1/services/
    """
    search_query = request.GET.get('q', '').strip()
    cache_key = f"services_list_{search_query}"

    # Check Redis Cache
    cached_data = cache.get(cache_key)
    if cached_data:
        return Response({"success": True, "cached": True, "data": cached_data})

    queryset = Service.objects.filter(is_active=True)
    if search_query:
        queryset = queryset.filter(name__icontains=search_query)

    serializer = ServiceSerializer(queryset, many=True)
    serialized_data = serializer.data

    # Save into Redis
    cache.set(cache_key, serialized_data, CACHE_TTL)

    return Response({
        "success": True,
        "count": len(serialized_data),
        "data": serialized_data
    }, status=status.HTTP_200_OK)


@api_view(['GET'])
@permission_classes([AllowAny])
def service_detail_view(request, slug):
    """
    Retrieve detailed service record by slug.

    HTTP GET /api/v1/services/<slug>/
    """
    cache_key = f"service_detail_{slug}"
    cached_data = cache.get(cache_key)
    if cached_data:
        return Response({"success": True, "cached": True, "data": cached_data})

    service = get_object_or_404(Service, slug=slug, is_active=True)
    serializer = ServiceSerializer(service)
    serialized_data = serializer.data

    cache.set(cache_key, serialized_data, CACHE_TTL)

    return Response({"success": True, "data": serialized_data}, status=status.HTTP_200_OK)
