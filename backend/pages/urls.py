# D:\digitaizecraft\backend\pages\urls.py

from django.urls import path

from .views import (
    page_list_view,
    page_detail_by_slug_view,
    location_service_page_view,
)

urlpatterns = [
    path(
        "",
        page_list_view,
        name="page-list",
    ),
    path(
        "<slug:slug>/",
        page_detail_by_slug_view,
        name="page-detail-slug",
    ),
    path(
        "<slug:location_slug>/<slug:service_slug>/",
        location_service_page_view,
        name="location-service-page",
    ),
]