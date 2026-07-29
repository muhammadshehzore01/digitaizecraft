# D:\digitaizecraft\backend\pages\views.py

"""
PageContent API Views.

Provides:
- Dynamic SEO landing pages
- Service pages
- Location + Service SEO pages
- Redis caching

Endpoints:

GET /api/pages/
GET /api/pages/<slug>/
GET /api/pages/location-service/<location>/<service>/
"""


from django.core.cache import cache
from django.shortcuts import get_object_or_404


from rest_framework import status
from rest_framework.decorators import (
    api_view,
    permission_classes,
)
from rest_framework.permissions import AllowAny
from rest_framework.response import Response


from .models import PageContent
from .serializers import (
    PageContentListSerializer,
    PageContentDetailSerializer,
)


from services.models import Service
from locations.models import Location



CACHE_TTL = 60 * 30





@api_view(["GET"])
@permission_classes([AllowAny])
def page_list_view(request):
    """
    List active SEO pages.

    Optional:

        ?type=service
        ?type=location_service

    """

    page_type = (
        request.GET.get("type", "")
        .strip()
    )


    cache_key = (
        f"pages_{page_type or 'all'}"
    )


    cached_data = cache.get(
        cache_key
    )


    if cached_data:

        return Response(
            {
                "success": True,
                "cached": True,
                "count": len(cached_data),
                "data": cached_data,
            }
        )



    queryset = (
        PageContent.objects
        .filter(
            is_active=True
        )
        .order_by(
            "-updated_at"
        )
    )



    if page_type:
        queryset = queryset.filter(
            page_type=page_type
        )



    serializer = PageContentListSerializer(
        queryset,
        many=True
    )


    data = serializer.data



    cache.set(
        cache_key,
        data,
        CACHE_TTL
    )



    return Response(
        {
            "success": True,
            "cached": False,
            "count": len(data),
            "data": data,
        },
        status=status.HTTP_200_OK,
    )







@api_view(["GET"])
@permission_classes([AllowAny])
def page_detail_by_slug_view(request, slug):
    """
    Retrieve SEO page by slug.

    Example:

    /api/pages/custom-logo-digitizing/
    """

    cache_key = (
        f"page_{slug}"
    )


    cached_data = cache.get(
        cache_key
    )


    if cached_data:

        return Response(
            {
                "success": True,
                "cached": True,
                "data": cached_data,
            }
        )



    page = get_object_or_404(
        PageContent,
        slug=slug,
        is_active=True
    )



    serializer = PageContentDetailSerializer(
        page
    )


    data = serializer.data



    cache.set(
        cache_key,
        data,
        CACHE_TTL
    )



    return Response(
        {
            "success": True,
            "cached": False,
            "data": data,
        }
    )







@api_view(["GET"])
@permission_classes([AllowAny])
def location_service_page_view(
    request,
    location_slug,
    service_slug
):
    """
    Programmatic SEO endpoint.

    Example:

    /api/pages/location-service/
    texas-houston/
    embroidery-digitizing/
    """

    cache_key = (
        f"seo_{location_slug}_{service_slug}"
    )


    cached_data = cache.get(
        cache_key
    )


    if cached_data:

        return Response(
            {
                "success": True,
                "cached": True,
                "data": cached_data,
            }
        )



    location = get_object_or_404(
        Location,
        slug=location_slug,
        is_active=True
    )


    service = get_object_or_404(
        Service,
        slug=service_slug,
        is_active=True
    )



    page = (
        PageContent.objects
        .filter(
            location=location,
            service=service,
            is_active=True
        )
        .first()
    )



    if page:

        serializer = PageContentDetailSerializer(
            page
        )

        data = serializer.data



    else:

        title = (
            f"{service.name} in "
            f"{location.city}, "
            f"{location.state}"
        )


        subtitle = (
            f"Professional {service.name} "
            f"services for businesses in "
            f"{location.city}, {location.state}."
        )



        data = {

            "id": None,

            "page_type": "location_service",

            "slug": (
                f"{location.slug}-"
                f"{service.slug}"
            ),

            "h1": title,

            "hero_subtitle": subtitle,


            "sections": [

                {
                    "type": "hero",
                    "title": title,
                    "subtitle": subtitle,
                },

                {
                    "type": "features",
                    "items": service.features,
                },

            ],


            "related_links": [

                {
                    "anchor": service.name,
                    "url": (
                        f"/services/"
                        f"{service.slug}/"
                    )
                }

            ],


            "meta_title": title,

            "meta_description": subtitle,

            "schema_json": {},


            "service": {
                "id": service.id,
                "name": service.name,
                "slug": service.slug,
            },


            "location": {
                "id": location.id,
                "city": location.city,
                "state": location.state,
                "slug": location.slug,
            },


            "created_at": None,
            "updated_at": None,
        }



    cache.set(
        cache_key,
        data,
        CACHE_TTL
    )



    return Response(
        {
            "success": True,
            "cached": False,
            "data": data,
        },
        status=status.HTTP_200_OK,
    )