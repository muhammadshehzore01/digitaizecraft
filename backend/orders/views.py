"""
Function-Based Views (FBVs) for Digitizing Orders API.
Enables submitting quote requests, checking order status by reference number or email.
"""

from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import AllowAny
from rest_framework.response import Response
from rest_framework import status
from django.shortcuts import get_object_or_404

from .models import Order
from .serializers import OrderSerializer


@api_view(['POST'])
@permission_classes([AllowAny])
def order_create_view(request):
    """
    Submit new digitizing order quote request.

    HTTP POST /api/v1/orders/
    """
    serializer = OrderSerializer(data=request.data)
    if serializer.is_valid():
        order = serializer.save()
        
        # Calculate dynamic quote estimate based on stitch count & speed
        stitches = order.estimated_stitch_count or 8000
        speed_multiplier = 1.5 if order.turnaround_hours == 2 else (1.2 if order.turnaround_hours == 4 else 1.0)
        base_rate = (stitches / 1000) * 1.50
        calculated_price = round(max(10.0, base_rate * speed_multiplier), 2)
        
        order.price_quoted = calculated_price
        order.save()

        updated_serializer = OrderSerializer(order)

        return Response({
            "success": True,
            "message": f"Digitizing order {order.order_number} submitted successfully!",
            "data": updated_serializer.data
        }, status=status.HTTP_201_CREATED)

    return Response({
        "success": False,
        "errors": serializer.errors
    }, status=status.HTTP_400_BAD_REQUEST)


@api_view(['GET'])
@permission_classes([AllowAny])
def order_track_view(request, order_number):
    """
    Lookup order status by reference number (e.g., 'EMB-2026-8941').

    HTTP GET /api/v1/orders/track/<order_number>/
    """
    order = get_object_or_404(Order, order_number__iexact=order_number)
    serializer = OrderSerializer(order)
    return Response({
        "success": True,
        "data": serializer.data
    }, status=status.HTTP_200_OK)


@api_view(['GET'])
@permission_classes([AllowAny])
def order_customer_list_view(request):
    """
    List orders belonging to a customer email.

    HTTP GET /api/v1/orders/?email=user@example.com
    """
    email = request.GET.get('email', '').strip()
    if not email:
        return Response({
            "success": False,
            "message": "Query parameter 'email' is required."
        }, status=status.HTTP_400_BAD_REQUEST)

    orders = Order.objects.filter(customer_email__iexact=email)
    serializer = OrderSerializer(orders, many=True)
    return Response({
        "success": True,
        "count": len(serializer.data),
        "data": serializer.data
    }, status=status.HTTP_200_OK)
