# D:\digitaizecraft\backend\orders\serializers.py
"""
Order API Serializers.

Handles:
- Customer order submission
- Admin/order listing
- Order detail responses
"""

from rest_framework import serializers

from .models import Order
from services.serializers import ServiceListSerializer



class OrderCreateSerializer(serializers.ModelSerializer):
    """
    Public serializer for creating new digitizing orders.
    """

    class Meta:
        model = Order

        fields = [
            "customer_name",
            "customer_email",
            "phone",

            "service",

            "placement",
            "estimated_stitch_count",

            "turnaround_hours",

            "format_requested",

            "design_file_url",

            "notes",
        ]



class OrderListSerializer(serializers.ModelSerializer):
    """
    Lightweight serializer for admin/order listing.
    """

    service = ServiceListSerializer(
        read_only=True
    )


    class Meta:
        model = Order

        fields = [
            "id",

            "order_number",

            "customer_name",
            "customer_email",

            "service",

            "placement",

            "status",

            "price_quoted",

            "turnaround_hours",

            "created_at",
        ]



class OrderDetailSerializer(serializers.ModelSerializer):
    """
    Full order detail serializer.
    """

    service = ServiceListSerializer(
        read_only=True
    )


    class Meta:
        model = Order

        fields = [
            "id",

            "order_number",

            "customer_name",
            "customer_email",
            "phone",

            "service",

            "placement",

            "estimated_stitch_count",

            "turnaround_hours",

            "format_requested",

            "design_file_url",

            "notes",

            "status",

            "price_quoted",

            "created_at",
            "updated_at",
        ]