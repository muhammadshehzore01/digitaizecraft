# D:\digitaizecraft\backend\portfolio\views.py

"""
Function-Based Views for Portfolio Showcase API.
"""

from django.core.cache import cache
from django.shortcuts import get_object_or_404

from rest_framework import status
from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import AllowAny
from rest_framework.response import Response

from .models import PortfolioItem
from .serializers import PortfolioListSerializer, PortfolioDetailSerializer

CACHE_TTL = 60 * 20


@api_view(["GET"])
@permission_classes([AllowAny])
def portfolio_list_view(request):
    """
    List portfolio items.
    Supports ?category= and ?featured=true

    GET /api/portfolio/
    """

    category = request.GET.get("category", "").strip()
    featured_only = request.GET.get("featured", "").strip().lower() in ("true", "1")

    cache_key = f"portfolio_list_{category}_{featured_only}"

    cached_data = cache.get(cache_key)

    if cached_data:
        return Response({
            "success": True,
            "cached": True,
            "count": len(cached_data),
            "data": cached_data,
        })

    queryset = PortfolioItem.objects.filter(
        is_active=True
    ).order_by(
        "-is_featured",
        "-created_at"
    )

    if category:
        queryset = queryset.filter(
            category=category
        )

    if featured_only:
        queryset = queryset.filter(
            is_featured=True
        )

    serializer = PortfolioListSerializer(
        queryset,
        many=True
    )

    data = serializer.data

    cache.set(
        cache_key,
        data,
        CACHE_TTL
    )

    return Response({
        "success": True,
        "cached": False,
        "count": len(data),
        "data": data,
    }, status=status.HTTP_200_OK)


@api_view(["GET"])
@permission_classes([AllowAny])
def portfolio_detail_view(request, slug):
    """
    Retrieve single portfolio item by slug.

    GET /api/portfolio/<slug>/
    """

    cache_key = f"portfolio_detail_{slug}"

    cached_data = cache.get(cache_key)

    if cached_data:
        return Response({
            "success": True,
            "cached": True,
            "data": cached_data,
        })

    item = get_object_or_404(
        PortfolioItem,
        slug=slug,
        is_active=True
    )

    serializer = PortfolioDetailSerializer(item)

    data = serializer.data

    cache.set(
        cache_key,
        data,
        CACHE_TTL
    )

    return Response({
        "success": True,
        "cached": False,
        "data": data,
    }, status=status.HTTP_200_OK)