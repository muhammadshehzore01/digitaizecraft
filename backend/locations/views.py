"""
Function-Based Views for Locations REST API endpoints.
"""

from django.core.cache import cache
from django.shortcuts import get_object_or_404
from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import AllowAny
from rest_framework.response import Response
from rest_framework import status

from .models import Location
from .serializers import LocationSerializer

CACHE_TTL = 60 * 30  # 30 Minutes Redis Cache TTL


@api_view(['GET'])
@permission_classes([AllowAny])
def location_list_view(request):
    """
    Retrieve list of active geographic locations.

    HTTP GET /api/v1/locations/
    """
    cache_key = "locations_active_list"
    cached_data = cache.get(cache_key)
    if cached_data:
        return Response({"success": True, "cached": True, "data": cached_data})

    locations = Location.objects.filter(is_active=True)
    serializer = LocationSerializer(locations, many=True)
    serialized_data = serializer.data

    cache.set(cache_key, serialized_data, CACHE_TTL)

    return Response({
        "success": True,
        "count": len(serialized_data),
        "data": serialized_data
    }, status=status.HTTP_200_OK)


@api_view(['GET'])
@permission_classes([AllowAny])
def location_detail_view(request, slug):
    """
    Retrieve single location details by slug.

    HTTP GET /api/v1/locations/<slug>/
    """
    location = get_object_or_404(Location, slug=slug, is_active=True)
    serializer = LocationSerializer(location)
    return Response({"success": True, "data": serializer.data}, status=status.HTTP_200_OK)
