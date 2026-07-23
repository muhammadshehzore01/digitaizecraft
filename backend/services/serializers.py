from rest_framework import serializers
from .models import Service

class ServiceSerializer(serializers.ModelSerializer):
    """
    Serializer for public Service API views.
    """
    class Meta:
        model = Service
        fields = [
            'id',
            'name',
            'slug',
            'short_description',
            'starting_price',
            'icon',
            'features',
            'popular_types',
            'meta_title',
            'meta_description',
            'focus_keywords',
            'is_active',
            'created_at',
            'updated_at',
        ]
