# D:\digitaizecraft\backend\services\views.py

"""
Service API Views.

Provides:
- Active service listing
- Featured services filtering
- Service search
- Single service detail retrieval
- Redis caching support

Endpoints:

GET /api/services/
GET /api/services/<slug>/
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


from .models import Service
from .serializers import (
    ServiceListSerializer,
    ServiceDetailSerializer,
)



CACHE_TTL = 60 * 30  # 30 minutes





@api_view(["GET"])
@permission_classes([AllowAny])
def service_list_view(request):
    """
    Returns active services.

    Query params:

        ?q=keyword
        ?featured=true


    Examples:

        /api/services/

        /api/services/?q=logo

        /api/services/?featured=true
    """

    search_query = (
        request.GET.get("q", "")
        .strip()
    )


    featured_only = (
        request.GET.get("featured", "")
        .lower()
        in ["true", "1"]
    )



    cache_key = (
        f"services_"
        f"{'featured_' if featured_only else ''}"
        f"{search_query or 'all'}"
    )



    cached_data = cache.get(
        cache_key
    )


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
        Service.objects
        .filter(
            is_active=True
        )
        .order_by(
            "display_order",
            "starting_price",
            "name",
        )
    )



    if featured_only:

        queryset = queryset.filter(
            is_featured=True
        )



    if search_query:

        queryset = queryset.filter(
            name__icontains=search_query
        )



    serializer = ServiceListSerializer(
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
def service_detail_view(request, slug):
    """
    Returns single service by slug.


    Example:

        /api/services/custom-logo-digitizing/
    """

    cache_key = (
        f"service_detail_{slug}"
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



    service = get_object_or_404(
        Service,
        slug=slug,
        is_active=True,
    )



    serializer = ServiceDetailSerializer(
        service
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