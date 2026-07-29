# D:\digitaizecraft\backend\blogs\views.py

"""
Function-Based Views for Blog Articles API.
"""

from django.core.cache import cache
from django.shortcuts import get_object_or_404

from rest_framework import status
from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import AllowAny
from rest_framework.response import Response

from .models import BlogPost
from .serializers import BlogPostListSerializer, BlogPostDetailSerializer

CACHE_TTL = 60 * 15


@api_view(["GET"])
@permission_classes([AllowAny])
def blog_list_view(request):
    """
    List published blog posts.
    Supports ?q= and ?service_slug=

    GET /api/blogs/
    """

    search_query = request.GET.get("q", "").strip()
    service_slug = request.GET.get("service_slug", "").strip()

    cache_key = f"blogs_list_{search_query}_{service_slug}"

    cached_data = cache.get(cache_key)

    if cached_data:
        return Response({
            "success": True,
            "cached": True,
            "count": len(cached_data),
            "data": cached_data,
        })

    queryset = BlogPost.objects.filter(
        is_published=True
    ).order_by(
        "-published_at"
    )

    if search_query:
        queryset = queryset.filter(
            title__icontains=search_query
        )

    if service_slug:
        queryset = queryset.filter(
            related_services__slug=service_slug
        ).distinct()

    serializer = BlogPostListSerializer(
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
def blog_detail_view(request, slug):
    """
    Retrieve single blog post by slug.

    GET /api/blogs/<slug>/
    """

    cache_key = f"blog_detail_{slug}"

    cached_data = cache.get(cache_key)

    if cached_data:
        return Response({
            "success": True,
            "cached": True,
            "data": cached_data,
        })

    blog = get_object_or_404(
        BlogPost,
        slug=slug,
        is_published=True
    )

    serializer = BlogPostDetailSerializer(blog)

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