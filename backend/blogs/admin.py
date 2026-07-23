from django.contrib import admin
from .models import BlogPost

@admin.register(BlogPost)
class BlogPostAdmin(admin.ModelAdmin):
    """
    Admin layout for blog management with filter, search, and M2M horizontal filter widgets.
    """
    list_display = (
        'title',
        'author',
        'is_published',
        'published_at',
        'updated_at'
    )
    list_filter = ('is_published', 'published_at', 'related_services')
    search_fields = ('title', 'content', 'excerpt', 'focus_keywords')
    prepopulated_fields = {'slug': ('title',)}
    filter_horizontal = ('related_services', 'related_locations', 'related_keywords')
    list_editable = ('is_published',)
    ordering = ('-published_at',)

    fieldsets = (
        ('Article Header', {
            'fields': (
                'title',
                'slug',
                'author',
                'is_published',
                'published_at',
                'featured_image',
                'excerpt'
            )
        }),
        ('Main Body Content', {
            'fields': ('content',)
        }),
        ('SEO Cross-Linking Associations (M2M)', {
            'fields': ('related_services', 'related_locations', 'related_keywords'),
            'description': 'Select related services and locations to generate automated internal cross-linking widgets.'
        }),
        ('SEO Metadata Tags', {
            'classes': ('collapse',),
            'fields': ('meta_title', 'meta_description', 'focus_keywords')
        }),
    )
