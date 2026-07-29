# D:\digitaizecraft\backend\services\serializers.py

"""
Service API Serializers.

Provides:
- Lightweight service listing serializer
- Full service detail serializer
- SEO metadata support
- Keyword suggestion integration
"""

from rest_framework import serializers

from .models import Service


class KeywordSuggestionSerializer(serializers.Serializer):
    """
    Serializer for SEO keyword suggestions.
    """

    keyword = serializers.CharField()
    search_volume = serializers.IntegerField()
    difficulty = serializers.IntegerField()



class ServiceListSerializer(serializers.ModelSerializer):
    """
    Lightweight serializer for:

    - Homepage service cards
    - Service listing pages
    - Featured services
    """

    class Meta:
        model = Service

        fields = [
            "id",
            "name",
            "slug",
            "short_description",
            "hero_image",
            "starting_price",
            "turnaround",
            "icon",
            "features",
            "popular_types",
            "display_order",
            "is_featured",
            "meta_title",
            "meta_description",
        ]



class ServiceDetailSerializer(serializers.ModelSerializer):
    """
    Complete service serializer.

    Endpoint:

    GET /api/services/<slug>/
    """


    keyword_suggestions = serializers.SerializerMethodField()


    class Meta:
        model = Service

        fields = [
            "id",
            "name",
            "slug",

            "short_description",
            "description",

            "hero_image",
            "banner_image",

            "starting_price",
            "turnaround",

            "icon",

            "features",
            "popular_types",

            "display_order",
            "is_featured",
            "is_active",


            # SEO
            "meta_title",
            "meta_description",
            "meta_keywords",

            "canonical_url",

            "og_title",
            "og_description",
            "og_image",

            "schema_json",


            # Keywords engine
            "keyword_suggestions",


            # timestamps
            "created_at",
            "updated_at",
        ]


    def get_keyword_suggestions(self, obj):

        keywords = (
            obj.keyword_suggestions
            .filter(is_active=True)
            .order_by("-search_volume")[:10]
        )


        return KeywordSuggestionSerializer(
            keywords,
            many=True
        ).data