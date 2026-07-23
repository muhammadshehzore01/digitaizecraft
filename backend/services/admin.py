from django.contrib import admin
from .models import Service

@admin.register(Service)
class ServiceAdmin(admin.ModelAdmin):
    """
    Django Admin Interface for managing Embroidery & Vector Services.
    """
    list_display = (
        'name',
        'starting_price',
        'icon',
        'is_active',
        'updated_at'
    )
    list_filter = ('is_active', 'created_at')
    search_fields = ('name', 'short_description', 'focus_keywords')
    prepopulated_fields = {'slug': ('name',)}
    list_editable = ('starting_price', 'is_active')
    ordering = ('starting_price',)

    fieldsets = (
        ('Service Core Information', {
            'fields': (
                'name',
                'slug',
                'starting_price',
                'icon',
                'short_description',
                'is_active'
            )
        }),
        ('Dynamic Structured Attributes (JSON)', {
            'fields': ('features', 'popular_types'),
            'description': 'Provide valid JSON lists, e.g., ["2-Hour Turnaround", "Free Edits"]'
        }),
        ('SEO Meta Settings', {
            'classes': ('collapse',),
            'fields': ('meta_title', 'meta_description', 'focus_keywords')
        }),
    )
