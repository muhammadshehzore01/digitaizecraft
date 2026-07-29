# D:\digitaizecraft\backend\orders\admin.py
from django.contrib import admin
from .models import Order


@admin.register(Order)
class OrderAdmin(admin.ModelAdmin):
    """
    Django Admin configuration for customer orders.
    """

    list_display = (
        "order_number",
        "customer_name",
        "customer_email",
        "service",
        "status",
        "price_quoted",
        "turnaround_hours",
        "created_at",
    )

    list_filter = (
        "status",
        "service",
        "placement",
        "turnaround_hours",
        "created_at",
    )

    search_fields = (
        "order_number",
        "customer_name",
        "customer_email",
        "phone",
        "notes",
    )

    autocomplete_fields = (
        "service",
    )

    readonly_fields = (
        "order_number",
        "created_at",
        "updated_at",
    )

    ordering = (
        "-created_at",
    )

    date_hierarchy = "created_at"

    list_per_page = 25

    save_on_top = True

    fieldsets = (
        (
            "Order Information",
            {
                "fields": (
                    "order_number",
                    "status",
                    "price_quoted",
                )
            },
        ),
        (
            "Customer Information",
            {
                "fields": (
                    "customer_name",
                    "customer_email",
                    "phone",
                )
            },
        ),
        (
            "Service Details",
            {
                "fields": (
                    "service",
                    "placement",
                    "estimated_stitch_count",
                    "turnaround_hours",
                    "format_requested",
                )
            },
        ),
        (
            "Files & Notes",
            {
                "fields": (
                    "design_file_url",
                    "notes",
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