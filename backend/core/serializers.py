# core/serializers.py

from rest_framework import serializers
from .models import KeywordSuggestion


class KeywordSuggestionSerializer(serializers.ModelSerializer):
    """
    Serializer for Keyword Suggestion.
    """
    class Meta:
        model = KeywordSuggestion
        fields = [
            "id",
            "keyword",
            "search_volume",
            "difficulty",
            "is_active",
            "related_service",
            "related_location",
            "created_at",
            "updated_at",
        ]


class KeywordSuggestionDetailSerializer(serializers.ModelSerializer):
    """
    Nested version (service + location details ke sath).
    """
    related_service = serializers.StringRelatedField(read_only=True)
    related_location = serializers.StringRelatedField(read_only=True)

    class Meta:
        model = KeywordSuggestion
        fields = [
            "id",
            "keyword",
            "search_volume",
            "difficulty",
            "is_active",
            "related_service",
            "related_location",
            "created_at",
            "updated_at",
        ]