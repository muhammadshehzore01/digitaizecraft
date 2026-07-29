# D:\digitaizecraft\backend\core\admin.py
from django.contrib import admin
from .models import KeywordSuggestion


@admin.register(KeywordSuggestion)
class KeywordSuggestionAdmin(admin.ModelAdmin):
    """
    Django Admin configuration for SEO keyword suggestions.
    """

    list_display = (
        "keyword",
        "search_volume",
        "difficulty",
        "related_service",
        "related_location",
        "created_at",
        "updated_at",
    )

    list_filter = (
        "related_service",
        "related_location",
        "difficulty",
        "created_at",
    )

    search_fields = (
        "keyword",
        "related_service__name",
        "related_location__city",
        "related_location__state",
    )

    autocomplete_fields = (
        "related_service",
        "related_location",
    )

    ordering = (
        "-search_volume",
        "difficulty",
    )

    readonly_fields = (
        "created_at",
        "updated_at",
    )

    list_per_page = 25

    date_hierarchy = "created_at"

    save_on_top = True

    fieldsets = (
        (
            "Keyword Information",
            {
                "fields": (
                    "keyword",
                    "search_volume",
                    "difficulty",
                )
            },
        ),
        (
            "Relationships",
            {
                "fields": (
                    "related_service",
                    "related_location",
                )
            },
        ),
        (
            "Audit Information",
            {
                "classes": ("collapse",),
                "fields": (
                    "created_at",
                    "updated_at",
                ),
            },
        ),
    )