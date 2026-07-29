# D:\digitaizecraft\backend\core\urls.py

"""
URL Routes for Core System API.
Includes health monitoring endpoint.
"""

from django.urls import path

from .views import health_check

urlpatterns = [
    path("", health_check, name="health-check"),
]