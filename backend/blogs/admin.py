# D:\digitaizecraft\backend\blogs\admin.py
from django.contrib import admin

from .models import BlogPost


@admin.register(BlogPost)
class BlogPostAdmin(admin.ModelAdmin):
    """
    Admin configuration for Blog Articles.
    """

    list_display = (
        "title",
        "author",
        "reading_time",
        "views",
        "is_featured",
        "is_published",
        "published_at",
    )

    list_display_links = (
        "title",
    )

    list_editable = (
        "is_featured",
        "is_published",
    )

    list_filter = (
        "is_featured",
        "is_published",
        "published_at",
        "related_services",
        "related_locations",
    )

    search_fields = (
        "title",
        "excerpt",
        "content",
        "meta_title",
        "meta_description",
        "focus_keywords",
        "author",
    )

    ordering = (
        "display_order",
        "-published_at",
    )

    prepopulated_fields = {
        "slug": ("title",)
    }

    filter_horizontal = (
        "related_services",
        "related_locations",
        "related_keywords",
    )

    readonly_fields = (
        "views",
        "created_at",
        "updated_at",
    )

    save_on_top = True

    list_per_page = 25

    fieldsets = (

        (
            "Article",
            {
                "fields": (
                    "title",
                    "slug",
                    "author",
                    "featured_image",
                    "excerpt",
                    "content",
                ),
            },
        ),

        (
            "Publishing",
            {
                "fields": (
                    "published_at",
                    "reading_time",
                    "display_order",
                    "views",
                    "is_featured",
                    "is_published",
                ),
            },
        ),

        (
            "Relationships",
            {
                "fields": (
                    "related_services",
                    "related_locations",
                    "related_keywords",
                ),
                "description": (
                    "Select related services, locations and keywords "
                    "for automatic internal linking."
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