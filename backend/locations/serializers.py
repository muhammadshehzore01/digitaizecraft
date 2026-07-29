# D:\digitaizecraft\backend\locations\serializers.py

"""
Location API Serializers.

Provides:
- Lightweight location listing serializer
- Full location detail serializer
"""

from rest_framework import serializers

from .models import Location


class LocationListSerializer(serializers.ModelSerializer):
    """
    Lightweight serializer for location listing endpoints.
    """

    class Meta:
        model = Location
        fields = [
            "id",
            "city",
            "state",
            "state_code",
            "country",
            "slug",
            "hero_image",
            "is_featured",
            "display_order",
            "meta_title",
            "meta_description",
        ]

        read_only_fields = [
            "id",
            "slug",
        ]


class LocationDetailSerializer(serializers.ModelSerializer):
    """
    Full serializer for location detail endpoints.
    """

    class Meta:
        model = Location
        fields = [
            "id",
            "city",
            "state",
            "state_code",
            "country",
            "slug",
            "hero_image",
            "latitude",
            "longitude",
            "display_order",
            "is_featured",
            "is_active",
            "meta_title",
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
