# D:\digitaizecraft\backend\pages\serializers.py

"""
Page Content API Serializers.

Provides:
- Lightweight page listing serializer
- Full page detail serializer
- Service and location relationship support
"""

from rest_framework import serializers

from .models import PageContent
from services.serializers import ServiceListSerializer
from locations.serializers import LocationListSerializer


class PageContentListSerializer(serializers.ModelSerializer):
    """
    Lightweight serializer for page listing APIs.
    """

    service = ServiceListSerializer(read_only=True)
    location = LocationListSerializer(read_only=True)

    class Meta:
        model = PageContent
        fields = [
            "id",
            "title",
            "slug",
            "page_type",
            "h1",
            "hero_subtitle",
            "excerpt",
            "hero_image",
            "service",
            "location",
            "is_featured",
            "display_order",
            "meta_title",
            "meta_description",
        ]

        read_only_fields = [
            "id",
            "slug",
        ]


class PageContentDetailSerializer(serializers.ModelSerializer):
    """
    Complete serializer for page detail APIs.

    Used for:
    /api/pages/<slug>/
    """

    service = ServiceListSerializer(read_only=True)
    location = LocationListSerializer(read_only=True)

    class Meta:
        model = PageContent

        fields = [
            "id",
            "title",
            "slug",
            "page_type",
            "service",
            "location",
            "h1",
            "hero_subtitle",
            "excerpt",
            "hero_image",
            "banner_image",
            "template_name",
            "sections",
            "related_links",
            "display_order",
            "is_featured",
            "is_active",
            "meta_title",
            "meta_description",
            "meta_description",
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
            "created_at",
            "updated_at",
        ]