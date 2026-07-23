"""
Function-Based Views (FBVs) for PageContent & Programmatic SEO REST Engine.
Enables instant lookup by slug, page_type, or location + service composite query.
Includes Redis caching layer for quick page rendering times.
"""

from django.core.cache import cache
from django.shortcuts import get_object_or_404
from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import AllowAny
from rest_framework.response import Response
from rest_framework import status

from .models import PageContent
from .serializers import PageContentSerializer
from services.models import Service
from locations.models import Location

CACHE_TTL = 60 * 20  # 20 Minutes Redis Cache TTL


@api_view(['GET'])
@permission_classes([AllowAny])
def page_list_view(request):
    """
    List published pages. Optionally filter by 'type' or 'service'.

    HTTP GET /api/v1/pages/?type=service
    """
    page_type = request.GET.get('type', '').strip()
    cache_key = f"pages_list_type_{page_type}" if page_type else "pages_list_all"

    cached_data = cache.get(cache_key)
    if cached_data:
        return Response({"success": True, "cached": True, "data": cached_data})

    queryset = PageContent.objects.filter(is_active=True)
    if page_type:
        queryset = queryset.filter(page_type=page_type)

    serializer = PageContentSerializer(queryset, many=True)
    serialized_data = serializer.data

    cache.set(cache_key, serialized_data, CACHE_TTL)

    return Response({
        "success": True,
        "count": len(serialized_data),
        "data": serialized_data
    }, status=status.HTTP_200_OK)


@api_view(['GET'])
@permission_classes([AllowAny])
def page_detail_by_slug_view(request, slug):
    """
    Retrieve single dynamic page by slug.

    HTTP GET /api/v1/pages/slug/<slug>/
    """
    cache_key = f"page_detail_slug_{slug}"
    cached_data = cache.get(cache_key)
    if cached_data:
        return Response({"success": True, "cached": True, "data": cached_data})

    page = get_object_or_404(PageContent, slug=slug, is_active=True)
    serializer = PageContentSerializer(page)
    serialized_data = serializer.data

    cache.set(cache_key, serialized_data, CACHE_TTL)

    return Response({"success": True, "data": serialized_data}, status=status.HTTP_200_OK)


@api_view(['GET'])
@permission_classes([AllowAny])
def location_service_page_view(request, location_slug, service_slug):
    """
    Retrieves or programmatically synthesizes a targeted Location + Service landing page.
    Example: GET /api/v1/pages/location-service/austin-tx/embroidery-digitizing/

    If explicit database record exists, returns it directly.
    If not, dynamically constructs fallback PageContent payload using service & location metadata.
    """
    cache_key = f"loc_svc_page_{location_slug}_{service_slug}"
    cached_data = cache.get(cache_key)
    if cached_data:
        return Response({"success": True, "cached": True, "data": cached_data})

    # Try explicit match in database
    location = get_object_or_404(Location, slug=location_slug, is_active=True)
    service = get_object_or_404(Service, slug=service_slug, is_active=True)

    page = PageContent.objects.filter(
        location=location,
        service=service,
        is_active=True
    ).first()

    if page:
        serializer = PageContentSerializer(page)
        data = serializer.data
    else:
        # Dynamic Synthesis for Programmatic SEO Scaling
        h1 = f"Professional {service.name} in {location.city}, {location.state}"
        hero_sub = f"Get premium custom embroidery digitizing and vector conversion services tailored for embroidery shops, apparel decorators, and businesses in {location.city}, {location.state}. Guaranteed 2-4 hour rush turnaround."
        
        sections = [
            {
                "type": "hero",
                "title": h1,
                "subtitle": hero_sub,
                "cta_text": f"Get Quote for {location.city}",
                "badge": "Local Express Service"
            },
            {
                "type": "service_features",
                "items": service.features,
                "starting_price": str(service.starting_price)
            },
            {
                "type": "process_steps",
                "steps": [
                    {"step": 1, "title": "Upload Artwork", "desc": "Send JPG, PNG, AI, or PDF logo file."},
                    {"step": 2, "title": "Expert Digitizing", "desc": f"Our master digitizers craft stitch paths optimized for {location.city} embroidery shops."},
                    {"step": 3, "title": "Quality Audit", "desc": "Virtual stitch preview run through Wilcom simulation."},
                    {"step": 4, "title": "Instant Delivery", "desc": "Download DST, PES, EMB files ready for machine."}
                ]
            },
            {
                "type": "faq",
                "questions": [
                    {
                        "q": f"How fast can I get embroidery digitizing in {location.city}?",
                        "a": "Our standard turnaround is 12 hours, with super rush delivery available in 2-4 hours."
                    },
                    {
                        "q": "What formats do you provide?",
                        "a": "We provide DST, PES, CND, EXP, HUS, JEF, VP3, EMB, and vector files (AI, EPS, SVG, PDF)."
                    }
                ]
            }
        ]

        data = {
            "id": None,
            "page_type": "location_service",
            "slug": f"{location_slug}-{service_slug}",
            "h1": h1,
            "hero_subtitle": hero_sub,
            "sections": sections,
            "related_links": [
                {"anchor": f"All Services in {location.city}", "url": f"/locations/{location_slug}"},
                {"anchor": f"Vector Design in {location.city}", "url": f"/pages/location-service/{location_slug}/vector-art-redraw"}
            ],
            "meta_title": f"{service.name} in {location.city}, {location.state} | Express Digitizing",
            "meta_description": f"Top-rated {service.name} in {location.city}, {location.state}. High quality DST, EMB files, starting at ${service.starting_price}.",
            "focus_keywords": f"{service.name} {location.city}, embroidery digitizing {location.city} {location.state}",
            "service": service.id,
            "location": location.id,
            "is_active": True
        }

    cache.set(cache_key, data, CACHE_TTL)

    return Response({"success": True, "data": data}, status=status.HTTP_200_OK)
