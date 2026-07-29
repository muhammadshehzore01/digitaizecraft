# D:\digitaizecraft\backend\locations\admin.py
from django.contrib import admin

from .models import Location


@admin.register(Location)
class LocationAdmin(admin.ModelAdmin):
    """
    Admin configuration for target locations.
    """

    list_display = (
        "city",
        "state",
        "country",
        "display_order",
        "is_active",
        "updated_at",
    )

    list_display_links = (
        "city",
    )

    list_editable = (
        "display_order",
        "is_active",
    )

    list_filter = (
        "country",
        "state",
        "is_active",
        "created_at",
    )

    search_fields = (
        "city",
        "state",
        "country",
        "slug",
    )

    ordering = (
        "country",
        "state",
        "city",
    )

    prepopulated_fields = {
        "slug": ("city", "state")
    }

    readonly_fields = (
        "created_at",
        "updated_at",
    )

    save_on_top = True

    list_per_page = 50

    fieldsets = (
        (
            "Location Information",
            {
                "fields": (
                    "city",
                    "state",
                    "country",
                    "slug",
                    "display_order",
                    "is_active",
                )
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