# D:\digitaizecraft\backend\locations\views.py

"""
Location API Views.

Provides:
- Active location listing
- Featured location filtering
- Single location detail retrieval
- Redis caching support

Endpoints:
GET /api/locations/
GET /api/locations/<slug>/
"""


from django.core.cache import cache
from django.shortcuts import get_object_or_404


from rest_framework import status
from rest_framework.decorators import (
    api_view,
    permission_classes,
)
from rest_framework.permissions import AllowAny
from rest_framework.response import Response


from .models import Location
from .serializers import (
    LocationListSerializer,
    LocationDetailSerializer,
)



CACHE_TTL = 60 * 30  # 30 minutes



@api_view(["GET"])
@permission_classes([AllowAny])
def location_list_view(request):
    """
    Returns active locations.

    Query params:
        ?featured=true

    Example:
        /api/locations/?featured=true
    """

    featured_only = (
        request.GET.get("featured", "")
        .lower()
        in ["true", "1"]
    )


    cache_key = (
        "locations_featured"
        if featured_only
        else "locations_all"
    )


    cached_data = cache.get(cache_key)


    if cached_data:

        return Response(
            {
                "success": True,
                "cached": True,
                "count": len(cached_data),
                "data": cached_data,
            },
            status=status.HTTP_200_OK,
        )



    queryset = (
        Location.objects
        .filter(is_active=True)
        .order_by(
            "display_order",
            "country",
            "state",
            "city",
        )
    )


    if featured_only:
        queryset = queryset.filter(
            is_featured=True
        )



    serializer = LocationListSerializer(
        queryset,
        many=True,
    )


    data = serializer.data


    cache.set(
        cache_key,
        data,
        CACHE_TTL,
    )


    return Response(
        {
            "success": True,
            "cached": False,
            "count": len(data),
            "data": data,
        },
        status=status.HTTP_200_OK,
    )





@api_view(["GET"])
@permission_classes([AllowAny])
def location_detail_view(request, slug):
    """
    Returns single location by slug.

    Example:
        /api/locations/houston-texas/
    """

    cache_key = (
        f"location_detail_{slug}"
    )


    cached_data = cache.get(
        cache_key
    )


    if cached_data:

        return Response(
            {
                "success": True,
                "cached": True,
                "data": cached_data,
            },
            status=status.HTTP_200_OK,
        )



    location = get_object_or_404(
        Location,
        slug=slug,
        is_active=True,
    )



    serializer = LocationDetailSerializer(
        location
    )


    data = serializer.data



    cache.set(
        cache_key,
        data,
        CACHE_TTL,
    )



    return Response(
        {
            "success": True,
            "cached": False,
            "data": data,
        },
        status=status.HTTP_200_OK,
    )