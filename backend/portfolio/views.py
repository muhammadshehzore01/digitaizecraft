"""
Function-Based Views (FBVs) for Portfolio Showcase API.
"""

from django.core.cache import cache
from django.shortcuts import get_object_or_404
from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import AllowAny
from rest_framework.response import Response
from rest_framework import status

from .models import PortfolioItem
from .serializers import PortfolioItemSerializer

CACHE_TTL = 60 * 20  # 20 Minutes Cache TTL


@api_view(['GET'])
@permission_classes([AllowAny])
def portfolio_list_view(request):
    """
    List portfolio gallery items with optional category filtering.

    HTTP GET /api/v1/portfolio/?category=puff_3d
    """
    category = request.GET.get('category', '').strip()
    featured_only = request.GET.get('featured', '').strip().lower() in ('true', '1')

    cache_key = f"portfolio_list_{category}_{featured_only}"
    cached_data = cache.get(cache_key)
    if cached_data:
        return Response({"success": True, "cached": True, "data": cached_data})

    queryset = PortfolioItem.objects.all()

    if category:
        queryset = queryset.filter(category=category)
    if featured_only:
        queryset = queryset.filter(is_featured=True)

    serializer = PortfolioItemSerializer(queryset, many=True)
    serialized_data = serializer.data

    cache.set(cache_key, serialized_data, CACHE_TTL)

    return Response({
        "success": True,
        "count": len(serialized_data),
        "data": serialized_data
    }, status=status.HTTP_200_OK)


@api_view(['GET'])
@permission_classes([AllowAny])
def portfolio_detail_view(request, slug):
    """
    Retrieve single portfolio item details by slug.

    HTTP GET /api/v1/portfolio/<slug>/
    """
    cache_key = f"portfolio_detail_{slug}"
    cached_data = cache.get(cache_key)
    if cached_data:
        return Response({"success": True, "cached": True, "data": cached_data})

    item = get_object_or_404(PortfolioItem, slug=slug)
    serializer = PortfolioItemSerializer(item)
    serialized_data = serializer.data

    cache.set(cache_key, serialized_data, CACHE_TTL)

    return Response({"success": True, "data": serialized_data}, status=status.HTTP_200_OK)
