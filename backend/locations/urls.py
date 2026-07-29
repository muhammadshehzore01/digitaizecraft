# D:\digitaizecraft\backend\locations\urls.py

from django.urls import path

from .views import (
    location_list_view,
    location_detail_view,
)

urlpatterns = [
    path(
        "",
        location_list_view,
        name="location-list",
    ),
    path(
        "<slug:slug>/",
        location_detail_view,
        name="location-detail",
    ),
]