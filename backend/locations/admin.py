from django.contrib import admin
from .models import Location

@admin.register(Location)
class LocationAdmin(admin.ModelAdmin):
    """
    Admin configuration for Location directory.
    """
    list_display = ('city', 'state', 'slug', 'is_active', 'created_at')
    list_filter = ('state', 'is_active')
    search_fields = ('city', 'state', 'slug')
    prepopulated_fields = {'slug': ('city', 'state')}
    list_editable = ('is_active',)
    ordering = ('city',)
