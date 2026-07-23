"""
Service Model for Embroidery Digitizing and Vector Design offerings.
Inherits SEOBaseModel to ensure each service carries dedicated meta tags and focus keywords.
"""

from django.db import models
from core.models import SEOBaseModel

class Service(SEOBaseModel):
    """
    Represents a primary service line offered by the business.
    Examples:
    - Custom Logo Embroidery Digitizing
    - 3D Puff Embroidery Digitizing
    - Vector Art Conversion & Redraw
    - Jacket Back Embroidery Digitizing
    - Cap & Hat Embroidery Digitizing
    """
    name = models.CharField(
        max_length=255,
        unique=True,
        verbose_name="Service Name",
        help_text="Name of the service (e.g., 'Custom Logo Embroidery Digitizing')."
    )
    slug = models.SlugField(
        max_length=255,
        unique=True,
        db_index=True,
        verbose_name="URL Slug",
        help_text="URL-friendly identifier used in route generation (e.g., 'embroidery-digitizing')."
    )
    short_description = models.TextField(
        verbose_name="Short Summary",
        help_text="Concise description displayed on service cards and hero summaries."
    )
    starting_price = models.DecimalField(
        max_digits=10,
        decimal_places=2,
        default=10.00,
        verbose_name="Starting Price ($ USD)",
        help_text="Base entry price for standard design order."
    )
    icon = models.CharField(
        max_length=100,
        default="needle",
        verbose_name="Icon Identifier / Class",
        help_text="Lucide or FontAwesome icon name (e.g., 'Scissors', 'Layers', 'Crown', 'FileVector')."
    )
    features = models.JSONField(
        default=list,
        blank=True,
        verbose_name="Key Features List",
        help_text="JSON list of strings highlighting key features (e.g. ['2-Hour Rush Turnaround', 'EMB, DST, PES formats', 'Free Unlimited Edits'])."
    )
    popular_types = models.JSONField(
        default=list,
        blank=True,
        verbose_name="Popular Sub-Types",
        help_text="JSON list of sub-categories (e.g. ['Left Chest Logo', 'Cap Digitizing', 'Applique Digitizing'])."
    )
    is_active = models.BooleanField(
        default=True,
        db_index=True,
        verbose_name="Is Active?",
        help_text="Controls public API visibility."
    )

    class Meta:
        verbose_name = "Embroidery Service"
        verbose_name_plural = "Embroidery Services"
        ordering = ['starting_price', 'name']

    def __str__(self):
        return f"{self.name} (${self.starting_price}+)"
