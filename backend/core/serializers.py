from rest_framework import serializers
from .models import KeywordSuggestion

class KeywordSuggestionSerializer(serializers.ModelSerializer):
    """
    Serializer for KeywordSuggestion entity.
    """
    service_name = serializers.CharField(source='related_service.name', read_only=True)
    location_name = serializers.CharField(source='related_location.city', read_only=True)

    class Meta:
        model = KeywordSuggestion
        fields = [
            'id',
            'keyword',
            'search_volume',
            'difficulty',
            'related_service',
            'service_name',
            'related_location',
            'location_name',
            'created_at'
        ]
