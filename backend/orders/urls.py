# D:\digitaizecraft\backend\orders\urls.py

"""
URL Routes for Digitizing Order API.
"""

from django.urls import path

from .views import (
    order_create_view,
    order_track_view,
    order_customer_list_view,
)

urlpatterns = [
    path("", order_customer_list_view, name="order-list"),
    path("create/", order_create_view, name="order-create"),
    path("track/<str:order_number>/", order_track_view, name="order-track"),
]