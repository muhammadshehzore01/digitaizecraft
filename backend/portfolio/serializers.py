# D:\digitaizecraft\backend\portfolio\serializers.py
# D:\digitaizecraft\backend\portfolio\serializers.py

from rest_framework import serializers

from .models import PortfolioItem
from services.serializers import ServiceListSerializer


class PortfolioListSerializer(serializers.ModelSerializer):
    """
    Lightweight serializer for portfolio listing endpoints.
    """

    service = ServiceListSerializer(read_only=True)

    class Meta:
        model = PortfolioItem

        fields = (
            "id",
            "title",
            "slug",
            "category",
            "service",
            "before_image",
            "after_image",
            "stitch_count",
            "color_count",
            "design_size",
            "is_featured",
            "display_order",
            "meta_title",
            "meta_description",
        )

        read_only_fields = (
            "id",
            "slug",
        )

        extra_kwargs = {
            "meta_title": {"required": False},
            "meta_description": {"required": False},
        }


class PortfolioDetailSerializer(serializers.ModelSerializer):
    """
    Full serializer for portfolio detail endpoints.
    """

    service = ServiceListSerializer(read_only=True)

    class Meta:
        model = PortfolioItem

        fields = (
            "id",
            "title",
            "slug",
            "service",
            "category",
            "client_name",
            "before_image",
            "after_image",
            "gallery",
            "stitch_count",
            "color_count",
            "design_size",
            "file_formats",
            "description",
            "completion_date",
            "display_order",
            "is_featured",
            "meta_title",
            "meta_description",
            "meta_keywords",
            "canonical_url",
            "og_title",
            "og_description",
            "og_image",
            "schema_json",
            "created_at",
            "updated_at",
        )

        read_only_fields = (
            "id",
            "slug",
            "created_at",
            "updated_at",
        )

        extra_kwargs = {
            "meta_title": {"required": False},
            "meta_description": {"required": False},
            "meta_keywords": {"required": False},
            "canonical_url": {"required": False},
            "og_title": {"required": False},
            "og_description": {"required": False},
            "og_image": {"required": False},
            "schema_json": {"required": False},
            "gallery": {"required": False},
            "file_formats": {"required": False},
        }