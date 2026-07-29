# D:\digitaizecraft\backend\config\urls.py

"""
Main URL Configuration for Embroidery Digitizing Backend.
Provides admin panel, API endpoints, and development media/static serving.
"""

from django.conf import settings
from django.conf.urls.static import static
from django.contrib import admin
from django.urls import include, path

admin.site.site_header = "Embroidery Digitizing & Vector Design Control Center"
admin.site.site_title = "Embroidery Admin Portal"
admin.site.index_title = "Service Content & Order Management"

urlpatterns = [
    path("admin/", admin.site.urls),
    path("api/health/", include("core.urls")),
    path("api/services/", include("services.urls")),
    path("api/locations/", include("locations.urls")),
    path("api/pages/", include("pages.urls")),
    path("api/blogs/", include("blogs.urls")),
    path("api/orders/", include("orders.urls")),
    path("api/portfolio/", include("portfolio.urls")),
]

if settings.DEBUG:
    urlpatterns += static(
        settings.MEDIA_URL,
        document_root=settings.MEDIA_ROOT,
    )
    urlpatterns += static(
        settings.STATIC_URL,
        document_root=settings.STATIC_ROOT,
    )