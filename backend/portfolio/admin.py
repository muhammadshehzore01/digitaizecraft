# D:\digitaizecraft\backend\portfolio\admin.py
from django.contrib import admin

from .models import PortfolioItem


@admin.register(PortfolioItem)
class PortfolioItemAdmin(admin.ModelAdmin):
    """
    Admin configuration for Portfolio Projects.
    """

    list_display = (
        "title",
        "category",
        "service",
        "client_name",
        "stitch_count",
        "display_order",
        "is_featured",
        "is_active",
        "updated_at",
    )

    list_display_links = (
        "title",
    )

    list_editable = (
        "display_order",
        "is_featured",
        "is_active",
    )

    list_filter = (
        "category",
        "service",
        "is_featured",
        "is_active",
        "created_at",
    )

    search_fields = (
        "title",
        "client_name",
        "description",
        "meta_title",
        "meta_description",
        "focus_keywords",
    )

    ordering = (
        "display_order",
        "-is_featured",
        "-created_at",
    )

    prepopulated_fields = {
        "slug": ("title",)
    }

    autocomplete_fields = (
        "service",
    )

    readonly_fields = (
        "created_at",
        "updated_at",
    )

    save_on_top = True

    list_per_page = 25

    fieldsets = (

        (
            "Project Information",
            {
                "fields": (
                    "title",
                    "slug",
                    "service",
                    "category",
                    "client_name",
                    "display_order",
                    "is_featured",
                    "is_active",
                ),
            },
        ),

        (
            "Project Images",
            {
                "fields": (
                    "before_image",
                    "after_image",
                    "gallery",
                ),
            },
        ),

        (
            "Technical Details",
            {
                "fields": (
                    "stitch_count",
                    "color_count",
                    "design_size",
                    "file_formats",
                    "completion_date",
                    "description",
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
                    "focus_keywords",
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