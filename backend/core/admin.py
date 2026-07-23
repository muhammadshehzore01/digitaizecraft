from django.contrib import admin
from .models import KeywordSuggestion

@admin.register(KeywordSuggestion)
class KeywordSuggestionAdmin(admin.ModelAdmin):
    """
    Powerful Django Admin configuration for SEO Keyword Suggestions.
    Allows easy filtering, searching, and relation mapping.
    """
    list_display = (
        'keyword',
        'search_volume',
        'difficulty',
        'related_service',
        'related_location',
        'updated_at'
    )
    list_filter = (
        'difficulty',
        'related_service',
        'related_location',
        'created_at'
    )
    search_fields = (
        'keyword',
        'related_service__name',
        'related_location__city'
    )
    ordering = ('-search_volume', 'difficulty')
    list_per_page = 25
    autocomplete_fields = ['related_service', 'related_location']
