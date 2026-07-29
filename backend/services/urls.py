# D:\digitaizecraft\backend\services\urls.py

from django.urls import path

from .views import (
    service_list_view,
    service_detail_view,
)

urlpatterns = [
    path(
        "",
        service_list_view,
        name="service-list",
    ),
    path(
        "<slug:slug>/",
        service_detail_view,
        name="service-detail",
    ),
]