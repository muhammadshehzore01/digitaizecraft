# D:\digitaizecraft\backend\blogs\serializers.py

"""
Blog API Serializers.

Provides:
- Lightweight blog listing serializer
- Full blog detail serializer
- SEO and relationship support
"""

from rest_framework import serializers

from .models import BlogPost
from services.serializers import ServiceListSerializer
from locations.serializers import LocationListSerializer


class BlogPostListSerializer(serializers.ModelSerializer):
    """
    Lightweight serializer for blog listing endpoints.
    """

    related_services = ServiceListSerializer(
        many=True,
        read_only=True,
    )

    class Meta:
        model = BlogPost

        fields = [
            "id",
            "title",
            "slug",
            "excerpt",
            "featured_image",
            "author",
            "published_at",
            "reading_time",
            "views",
            "tags",
            "is_featured",
            "related_services",
            "meta_title",
            "meta_description",
        ]

        read_only_fields = [
            "id",
            "slug",
            "views",
            "published_at",
        ]


class BlogPostDetailSerializer(serializers.ModelSerializer):
    """
    Complete serializer for blog detail pages.
    """

    related_services = ServiceListSerializer(
        many=True,
        read_only=True,
    )

    related_locations = LocationListSerializer(
        many=True,
        read_only=True,
    )

    class Meta:
        model = BlogPost

        fields = [
            "id",
            "title",
            "slug",
            "excerpt",
            "content",
            "featured_image",
            "author",
            "published_at",
            "reading_time",
            "views",
            "tags",
            "display_order",
            "is_featured",
            "is_published",
            "related_services",
            "related_locations",
            "meta_title",
            "meta_description",
            "focus_keywords",
            "canonical_url",
            "og_title",
            "og_description",
            "og_image",
            "schema_json",
            "created_at",
            "updated_at",
        ]

        read_only_fields = [
            "id",
            "slug",
            "views",
            "created_at",
            "updated_at",
        ]