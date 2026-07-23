from rest_framework import serializers
from .models import PortfolioItem
from services.serializers import ServiceSerializer

class PortfolioItemSerializer(serializers.ModelSerializer):
    """
    Serializer for PortfolioItem entity.
    """
    service_detail = ServiceSerializer(source='service', read_only=True)

    class Meta:
        model = PortfolioItem
        fields = [
            'id',
            'title',
            'slug',
            'service',
            'service_detail',
            'category',
            'before_image',
            'after_image',
            'stitch_count',
            'format_types',
            'description',
            'is_featured',
            'meta_title',
            'meta_description',
            'focus_keywords',
            'created_at',
            'updated_at',
        ]
