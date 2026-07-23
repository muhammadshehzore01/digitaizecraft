"""
Function-Based Views (FBVs) for Blog Articles API.
"""

from django.core.cache import cache
from django.shortcuts import get_object_or_404
from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import AllowAny
from rest_framework.response import Response
from rest_framework import status

from .models import BlogPost
from .serializers import BlogPostSerializer

CACHE_TTL = 60 * 15  # 15 Minutes Cache


@api_view(['GET'])
@permission_classes([AllowAny])
def blog_list_view(request):
    """
    List published blog posts. Supports search parameter 'q' and service filter 'service_slug'.

    HTTP GET /api/v1/blogs/
    """
    search_query = request.GET.get('q', '').strip()
    service_slug = request.GET.get('service_slug', '').strip()

    cache_key = f"blogs_list_{search_query}_{service_slug}"
    cached_data = cache.get(cache_key)
    if cached_data:
        return Response({"success": True, "cached": True, "data": cached_data})

    queryset = BlogPost.objects.filter(is_published=True)

    if search_query:
        queryset = queryset.filter(title__icontains=search_query)
    if service_slug:
        queryset = queryset.filter(related_services__slug=service_slug)

    serializer = BlogPostSerializer(queryset, many=True)
    serialized_data = serializer.data

    cache.set(cache_key, serialized_data, CACHE_TTL)

    return Response({
        "success": True,
        "count": len(serialized_data),
        "data": serialized_data
    }, status=status.HTTP_200_OK)


@api_view(['GET'])
@permission_classes([AllowAny])
def blog_detail_view(request, slug):
    """
    Retrieve single blog article by slug.

    HTTP GET /api/v1/blogs/<slug>/
    """
    cache_key = f"blog_detail_{slug}"
    cached_data = cache.get(cache_key)
    if cached_data:
        return Response({"success": True, "cached": True, "data": cached_data})

    blog = get_object_or_404(BlogPost, slug=slug, is_published=True)
    serializer = BlogPostSerializer(blog)
    serialized_data = serializer.data

    cache.set(cache_key, serialized_data, CACHE_TTL)

    return Response({"success": True, "data": serialized_data}, status=status.HTTP_200_OK)
