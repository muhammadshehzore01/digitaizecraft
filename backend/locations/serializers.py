from rest_framework import serializers
from .models import Location

class LocationSerializer(serializers.ModelSerializer):
    """
    Serializer for Location API views.
    """
    class Meta:
        model = Location
        fields = ['id', 'city', 'state', 'slug', 'is_active', 'created_at']
