# D:\digitaizecraft\backend\blogs\urls.py

"""
URL Routes for Blog Content API.
"""

from django.urls import path

from .views import (
    blog_list_view,
    blog_detail_view,
)

urlpatterns = [
    path("", blog_list_view, name="blog-list"),
    path("<slug:slug>/", blog_detail_view, name="blog-detail"),
]