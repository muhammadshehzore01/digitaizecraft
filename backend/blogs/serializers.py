from rest_framework import serializers
from .models import BlogPost
from services.serializers import ServiceSerializer
from locations.serializers import LocationSerializer

class BlogPostSerializer(serializers.ModelSerializer):
    """
    Serializer for BlogPost entity with nested relationships for list & detail.
    """
    related_services_detail = ServiceSerializer(source='related_services', many=True, read_only=True)
    related_locations_detail = LocationSerializer(source='related_locations', many=True, read_only=True)

    class Meta:
        model = BlogPost
        fields = [
            'id',
            'title',
            'slug',
            'excerpt',
            'content',
            'featured_image',
            'author',
            'published_at',
            'is_published',
            'meta_title',
            'meta_description',
            'focus_keywords',
            'related_services',
            'related_services_detail',
            'related_locations',
            'related_locations_detail',
            'created_at',
            'updated_at',
        ]
