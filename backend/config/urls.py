"""
URL Configuration for Embroidery Digitizing Backend Architecture.
Includes admin endpoints and modular v1 API routes for services, locations, pages, blogs, orders, and portfolio.
"""

from django.contrib import admin
from django.urls import path, include
from django.conf import settings
from django.conf.urls.static import static

# Custom Admin Site Branding
admin.site.site_header = "Embroidery Digitizing & Vector Design Control Center"
admin.site.site_title = "Embroidery Admin Portal"
admin.site.index_title = "Service Content & Order Management Engine"

urlpatterns = [
    # Django Admin Interface
    path('admin/', admin.site.urls),

    # API v1 Modular Endpoint Registrations
    path('api/v1/health/', include('core.urls')),
    path('api/v1/services/', include('services.urls')),
    path('api/v1/locations/', include('locations.urls')),
    path('api/v1/pages/', include('pages.urls')),
    path('api/v1/blogs/', include('blogs.urls')),
    path('api/v1/orders/', include('orders.urls')),
    path('api/v1/portfolio/', include('portfolio.urls')),
]

# Serve media files locally during development mode
if settings.DEBUG:
    urlpatterns += static(settings.MEDIA_URL, document_root=settings.MEDIA_ROOT)
    urlpatterns += static(settings.STATIC_URL, document_root=settings.STATIC_ROOT)
