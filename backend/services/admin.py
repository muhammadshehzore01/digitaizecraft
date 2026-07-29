# D:\digitaizecraft\backend\services\admin.py

from django.contrib import admin

from .models import Service
from core.models import KeywordSuggestion


class KeywordSuggestionInline(admin.TabularInline):
    """
    SEO keyword suggestions attached to services.
    """

    model = KeywordSuggestion

    extra = 1

    fields = (
        "keyword",
        "search_volume",
        "difficulty",
        "is_active",
    )

    ordering = (
        "-search_volume",
    )


@admin.register(Service)
class ServiceAdmin(admin.ModelAdmin):
    """
    Admin configuration for embroidery services.
    """

    inlines = [
        KeywordSuggestionInline,
    ]


    list_display = (
        "name",
        "starting_price",
        "turnaround",
        "display_order",
        "is_featured",
        "is_active",
        "updated_at",
    )

    list_display_links = (
        "name",
    )

    list_editable = (
        "starting_price",
        "display_order",
        "is_featured",
        "is_active",
    )

    list_filter = (
        "is_active",
        "is_featured",
        "created_at",
        "updated_at",
    )

    search_fields = (
        "name",
        "short_description",
        "description",
        "meta_title",
        "meta_description",
        "meta_keywords",
    )

    ordering = (
        "display_order",
        "starting_price",
        "name",
    )

    prepopulated_fields = {
        "slug": ("name",)
    }

    readonly_fields = (
        "created_at",
        "updated_at",
    )

    save_on_top = True

    list_per_page = 25


    fieldsets = (

        (
            "Service Information",
            {
                "fields": (
                    "name",
                    "slug",
                    "short_description",
                    "description",
                    "hero_image",
                    "banner_image",
                    "starting_price",
                    "turnaround",
                    "icon",
                    "display_order",
                    "is_featured",
                    "is_active",
                )
            },
        ),


        (
            "Service Content",
            {
                "fields": (
                    "features",
                    "popular_types",
                ),
                "description": (
                    "Enter JSON arrays."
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
                    "og_title",
                    "og_description",
                    "og_image",
                    "schema_json",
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