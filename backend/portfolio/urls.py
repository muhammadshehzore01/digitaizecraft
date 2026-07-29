# D:\digitaizecraft\backend\portfolio\urls.py

"""
URL Routes for Portfolio Showcase API.
"""

from django.urls import path

from .views import (
    portfolio_list_view,
    portfolio_detail_view,
)

urlpatterns = [
    path("", portfolio_list_view, name="portfolio-list"),
    path("<slug:slug>/", portfolio_detail_view, name="portfolio-detail"),
]