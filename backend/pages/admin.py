from django.contrib import admin
from .models import PageContent

@admin.register(PageContent)
class PageContentAdmin(admin.ModelAdmin):
    """
    Rich Django Admin suite for dynamic PageContent customization.
    Supports autocomplete relationships, filters, and JSON component management.
    """
    list_display = (
        'h1',
        'page_type',
        'slug',
        'service',
        'location',
        'is_active',
        'updated_at'
    )
    list_filter = (
        'page_type',
        'is_active',
        'service',
        'location',
        'updated_at'
    )
    search_fields = (
        'h1',
        'hero_subtitle',
        'slug',
        'focus_keywords'
    )
    prepopulated_fields = {'slug': ('h1',)}
    autocomplete_fields = ['service', 'location']
    list_editable = ('is_active',)
    ordering = ('-updated_at',)

    fieldsets = (
        ('Page Core Routing & Hierarchy', {
            'fields': (
                'page_type',
                'service',
                'location',
                'slug',
                'is_active'
            )
        }),
        ('Hero Content', {
            'fields': ('h1', 'hero_subtitle')
        }),
        ('Dynamic Component Engine (Sections JSON)', {
            'fields': ('sections', 'related_links'),
            'description': 'Construct visual layout by defining array of JSON component blocks (e.g. hero, pricing, process, faq, testimonials).'
        }),
        ('SEO Meta & Schema.org JSON-LD', {
            'classes': ('collapse',),
            'fields': (
                'meta_title',
                'meta_description',
                'focus_keywords',
                'schema_json'
            )
        }),
    )
