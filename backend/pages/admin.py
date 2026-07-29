# D:\digitaizecraft\backend\pages\admin.py
from django.contrib import admin

from .models import PageContent


@admin.register(PageContent)
class PageContentAdmin(admin.ModelAdmin):
    """
    Admin configuration for Page Content CMS.
    """

    list_display = (
        "h1",
        "page_type",
        "service",
        "location",
        "display_order",
        "is_active",
        "updated_at",
    )

    list_display_links = (
        "h1",
    )

    list_editable = (
        "display_order",
        "is_active",
    )

    list_filter = (
        "page_type",
        "service",
        "location",
        "is_active",
        "created_at",
        "updated_at",
    )

    search_fields = (
        "h1",
        "slug",
        "hero_subtitle",
        "meta_title",
        "meta_description",
        "meta_keywords",
    )

    ordering = (
        "display_order",
        "-updated_at",
    )

    prepopulated_fields = {
        "slug": ("h1",)
    }

    autocomplete_fields = (
        "service",
        "location",
    )

    readonly_fields = (
        "created_at",
        "updated_at",
    )

    save_on_top = True

    list_per_page = 25

    fieldsets = (

        (
            "Page Routing",
            {
                "fields": (
                    "page_type",
                    "service",
                    "location",
                    "slug",
                    "display_order",
                    "is_active",
                ),
            },
        ),

        (
            "Hero Section",
            {
                "fields": (
                    "h1",
                    "hero_subtitle",
                ),
            },
        ),

        (
            "Content Builder",
            {
                "fields": (
                    "sections",
                    "related_links",
                ),
                "description": (
                    "JSON component builder. "
                    "Example: Hero, Services, Process, FAQ, CTA."
                ),
            },
        ),

        (
            "Schema",
            {
                "classes": ("collapse",),
                "fields": (
                    "schema_json",
                ),
            },
        ),

        (
            "SEO",
            {
                "classes": ("collapse",),
                "fields": (
                    "meta_title",
                    "meta_description",
                    "meta_keywords",
                    "canonical_url",
                ),
            },
        ),

        (
            "Open Graph",
            {
                "classes": ("collapse",),
                "fields": (
                    "og_title",
                    "og_description",
                    "og_image",
                ),
            },
        ),

        (
            "System Information",
            {
                "classes": ("collapse",),
                "fields": (
                    "created_at",
                    "updated_at",
                ),
            },
        ),
    )
