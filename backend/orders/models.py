# D:\digitaizecraft\backend\orders\models.py
"""
Order Models.

Customer order management for embroidery digitizing
and vector conversion services.
"""

import uuid

from django.db import models
from django.utils import timezone

from core.models import TimeStampedModel


ORDER_STATUS_CHOICES = (
    ("pending", "Pending"),
    ("quoted", "Quoted"),
    ("paid", "Paid"),
    ("in_progress", "In Progress"),
    ("quality_check", "Quality Check"),
    ("completed", "Completed"),
    ("delivered", "Delivered"),
    ("cancelled", "Cancelled"),
)


PLACEMENT_CHOICES = (
    ("left_chest", "Left Chest"),
    ("jacket_back", "Jacket Back"),
    ("cap_front", "Cap Front"),
    ("cap_side", "Cap Side"),
    ("sleeve", "Sleeve"),
    ("visor", "Visor"),
    ("patch", "Patch"),
    ("vector_redraw", "Vector Redraw"),
)


class Order(TimeStampedModel):
    """
    Customer Order.
    """

    order_number = models.CharField(
        max_length=50,
        unique=True,
        db_index=True,
        editable=False,
    )

    reference = models.UUIDField(
        default=uuid.uuid4,
        editable=False,
        unique=True,
    )

    customer_name = models.CharField(
        max_length=150,
    )

    customer_email = models.EmailField(
        db_index=True,
    )

    phone = models.CharField(
        max_length=30,
        blank=True,
        db_index=True,
    )

    service = models.ForeignKey(
        "services.Service",
        on_delete=models.SET_NULL,
        null=True,
        related_name="orders",
    )

    placement = models.CharField(
        max_length=50,
        choices=PLACEMENT_CHOICES,
        default="left_chest",
    )

    artwork = models.FileField(
        upload_to="orders/artwork/",
        blank=True,
        null=True,
    )

    estimated_stitch_count = models.PositiveIntegerField(
        default=0,
    )

    turnaround_hours = models.PositiveSmallIntegerField(
        choices=(
            (2, "2 Hours"),
            (4, "4 Hours"),
            (12, "12 Hours"),
            (24, "24 Hours"),
        ),
        default=12,
    )

    requested_formats = models.JSONField(
        default=list,
        blank=True,
        help_text='Example: ["DST","PES","EMB"]',
    )

    notes = models.TextField(
        blank=True,
    )

    admin_notes = models.TextField(
        blank=True,
    )

    estimated_delivery = models.DateTimeField(
        blank=True,
        null=True,
    )

    status = models.CharField(
        max_length=30,
        choices=ORDER_STATUS_CHOICES,
        default="pending",
        db_index=True,
    )

    price_quoted = models.DecimalField(
        max_digits=10,
        decimal_places=2,
        default=0,
    )

    is_paid = models.BooleanField(
        default=False,
        db_index=True,
    )

    is_rush = models.BooleanField(
        default=False,
        db_index=True,
    )

    class Meta:
        verbose_name = "Order"
        verbose_name_plural = "Orders"

        ordering = [
            "-created_at",
        ]

        indexes = [
            models.Index(fields=["order_number"]),
            models.Index(fields=["customer_email"]),
            models.Index(fields=["status"]),
            models.Index(fields=["created_at"]),
        ]

    def save(self, *args, **kwargs):

        if not self.order_number:
            self.order_number = (
                f"EMB-"
                f"{timezone.now().strftime('%Y%m')}-"
                f"{uuid.uuid4().hex[:6].upper()}"
            )

        super().save(*args, **kwargs)

    def __str__(self):
        return f"{self.order_number} - {self.customer_name}"