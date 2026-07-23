from rest_framework import serializers
from .models import PageContent
from services.serializers import ServiceSerializer
from locations.serializers import LocationSerializer

class PageContentSerializer(serializers.ModelSerializer):
    """
    Serializer for PageContent entity with nested service & location data.
    """
    service_detail = ServiceSerializer(source='service', read_only=True)
    location_detail = LocationSerializer(source='location', read_only=True)

    class Meta:
        model = PageContent
        fields = [
            'id',
            'page_type',
            'slug',
            'h1',
            'hero_subtitle',
            'sections',
            'related_links',
            'meta_title',
            'meta_description',
            'focus_keywords',
            'schema_json',
            'service',
            'service_detail',
            'location',
            'location_detail',
            'is_active',
            'created_at',
            'updated_at',
        ]
