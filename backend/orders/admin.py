from django.contrib import admin
from .models import Order

@admin.register(Order)
class OrderAdmin(admin.ModelAdmin):
    """
    Admin control panel for managing incoming digitizing orders and production statuses.
    """
    list_display = (
        'order_number',
        'customer_name',
        'customer_email',
        'service',
        'placement',
        'status',
        'price_quoted',
        'turnaround_hours',
        'created_at'
    )
    list_filter = ('status', 'turnaround_hours', 'placement', 'service')
    search_fields = ('order_number', 'customer_name', 'customer_email', 'notes')
    list_editable = ('status', 'price_quoted')
    readonly_fields = ('order_number', 'created_at', 'updated_at')
    ordering = ('-created_at',)

    fieldsets = (
        ('Order Identification', {
            'fields': ('order_number', 'status', 'price_quoted')
        }),
        ('Customer Info', {
            'fields': ('customer_name', 'customer_email', 'phone')
        }),
        ('Digitizing Specifications', {
            'fields': (
                'service',
                'placement',
                'estimated_stitch_count',
                'turnaround_hours',
                'format_requested',
                'design_file_url',
                'notes'
            )
        }),
        ('System Audit Timestamps', {
            'classes': ('collapse',),
            'fields': ('created_at', 'updated_at')
        }),
    )
