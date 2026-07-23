from rest_framework import serializers
from .models import Order
from services.serializers import ServiceSerializer

class OrderSerializer(serializers.ModelSerializer):
    """
    Serializer for creating and viewing Digitizing Orders.
    """
    service_detail = ServiceSerializer(source='service', read_only=True)

    class Meta:
        model = Order
        fields = [
            'id',
            'order_number',
            'customer_name',
            'customer_email',
            'phone',
            'service',
            'service_detail',
            'placement',
            'estimated_stitch_count',
            'turnaround_hours',
            'format_requested',
            'design_file_url',
            'notes',
            'status',
            'price_quoted',
            'created_at',
            'updated_at',
        ]
        read_only_fields = ['id', 'order_number', 'status', 'created_at', 'updated_at']
