from django.contrib import admin
from .models import PortfolioItem

@admin.register(PortfolioItem)
class PortfolioItemAdmin(admin.ModelAdmin):
    """
    Admin configuration for Portfolio Gallery items.
    """
    list_display = (
        'title',
        'category',
        'service',
        'stitch_count',
        'is_featured',
        'created_at'
    )
    list_filter = ('category', 'is_featured', 'service')
    search_fields = ('title', 'description', 'focus_keywords')
    prepopulated_fields = {'slug': ('title',)}
    list_editable = ('is_featured',)
    ordering = ('-is_featured', '-created_at')

    fieldsets = (
        ('Showcase Project Info', {
            'fields': (
                'title',
                'slug',
                'category',
                'service',
                'is_featured'
            )
        }),
        ('Visual Media Assets (Before & After)', {
            'fields': ('before_image', 'after_image')
        }),
        ('Technical Digitizing Details', {
            'fields': (
                'stitch_count',
                'format_types',
                'description'
            )
        }),
        ('SEO Meta', {
            'classes': ('collapse',),
            'fields': ('meta_title', 'meta_description', 'focus_keywords')
        }),
    )
