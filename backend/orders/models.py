"""
Order Model for Embroidery Digitizing Quote Submissions and Order Tracking.
"""

import uuid
from django.db import models
from core.models import TimeStampedModel

ORDER_STATUS_CHOICES = (
    ('pending', 'Pending Evaluation & Quote'),
    ('in_progress', 'Digitizing In Progress'),
    ('quality_check', 'Wilcom Quality Simulation Check'),
    ('completed', 'Digitizing Complete - Ready for Download'),
    ('delivered', 'Delivered to Customer'),
    ('cancelled', 'Cancelled'),
)

PLACEMENT_CHOICES = (
    ('left_chest', 'Left Chest Logo (4" max)'),
    ('jacket_back', 'Jacket Back Large Design (10"-14")'),
    ('cap_front', 'Cap / Hat Front (2.25" max height)'),
    ('cap_side', 'Cap / Hat Side or Back'),
    ('sleeve', 'Sleeve Logo'),
    ('visor', 'Visor Design'),
    ('patch', 'Embroidered Patch Outline'),
    ('vector_redraw', 'Vector Art Redraw Only'),
)

class Order(TimeStampedModel):
    """
    Represents an embroidery digitizing design order or vector art request submitted by customer.
    """
    order_number = models.CharField(
        max_length=50,
        unique=True,
        db_index=True,
        verbose_name="Order Reference #",
        help_text="Unique tracking code (e.g., 'EMB-2026-8941')."
    )
    customer_name = models.CharField(
        max_length=150,
        verbose_name="Customer Full Name"
    )
    customer_email = models.EmailField(
        verbose_name="Customer Email Address",
        db_index=True
    )
    phone = models.CharField(
        max_length=30,
        blank=True,
        default="",
        verbose_name="Phone Number"
    )
    service = models.ForeignKey(
        'services.Service',
        on_delete=models.SET_NULL,
        null=True,
        related_name='orders',
        verbose_name="Requested Service"
    )
    placement = models.CharField(
        max_length=50,
        choices=PLACEMENT_CHOICES,
        default='left_chest',
        verbose_name="Design Placement"
    )
    estimated_stitch_count = models.PositiveIntegerField(
        default=8000,
        verbose_name="Stitch Count Estimate",
        help_text="Estimated total stitch count (e.g. 8,500 stitches)."
    )
    turnaround_hours = models.PositiveSmallIntegerField(
        default=12,
        choices=((2, '2 Hours Super Rush'), (4, '4 Hours Rush'), (12, '12 Hours Standard'), (24, '24 Hours Relaxed')),
        verbose_name="Turnaround Speed (Hours)"
    )
    format_requested = models.CharField(
        max_length=100,
        default="DST, PES, EMB",
        verbose_name="Required File Formats",
        help_text="Comma-separated machine formats (e.g., 'DST, PES, EMB, CND, EXP')."
    )
    design_file_url = models.CharField(
        max_length=500,
        blank=True,
        default="",
        verbose_name="Artwork File URL/Path",
        help_text="URL to uploaded customer artwork (JPG, PNG, PDF, AI, PSD)."
    )
    notes = models.TextField(
        blank=True,
        default="",
        verbose_name="Customer Notes & Fabric Specifications",
        help_text="Fabric type details (e.g., 'Heavy pique polo', 'Fleece hoodie', 'Structured cap')."
    )
    status = models.CharField(
        max_length=30,
        choices=ORDER_STATUS_CHOICES,
        default='pending',
        db_index=True,
        verbose_name="Order Workflow Status"
    )
    price_quoted = models.DecimalField(
        max_digits=10,
        decimal_places=2,
        default=15.00,
        verbose_name="Quoted Price ($ USD)"
    )

    class Meta:
        verbose_name = "Digitizing Order"
        verbose_name_plural = "Digitizing Orders"
        ordering = ['-created_at']

    def __str__(self):
        return f"{self.order_number} - {self.customer_name} ({self.get_status_display()})"

    def save(self, *args, **kwargs):
        if not self.order_number:
            self.order_number = f"EMB-{timezone.now().strftime('%Y%m')}-{uuid.uuid4().hex[:6].upper()}"
        super().save(*args, **kwargs)
