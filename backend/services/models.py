# D:\digitaizecraft\backend\services\models.py
"""
Service Model for Embroidery Digitizing & Vector Design.

Represents the primary services offered by the business and provides
SEO-ready metadata inherited from the core infrastructure.
"""

from django.db import models

from core.models import (
    SEOBaseModel,
    SlugBaseModel,
)


class Service(SEOBaseModel, SlugBaseModel):
    """
    Business Service Model.

    Examples:
        - Custom Logo Digitizing
        - 3D Puff Digitizing
        - Jacket Back Digitizing
        - Vector Conversion
        - Cap Digitizing
    """

    name = models.CharField(
        max_length=255,
        unique=True,
        db_index=True,
        verbose_name="Service Name",
        help_text="Display name of the service.",
    )

    short_description = models.TextField(
        verbose_name="Short Description",
        help_text="Displayed on cards, listings and hero sections.",
    )

    description = models.TextField(
        blank=True,
        verbose_name="Full Description",
        help_text="Detailed service description.",
    )

    hero_image = models.ImageField(
        upload_to="services/hero/",
        blank=True,
        null=True,
        verbose_name="Hero Image",
    )

    banner_image = models.ImageField(
        upload_to="services/banner/",
        blank=True,
        null=True,
        verbose_name="Banner Image",
    )

    starting_price = models.DecimalField(
        max_digits=10,
        decimal_places=2,
        default=10.00,
        verbose_name="Starting Price ($)",
    )

    turnaround = models.CharField(
        max_length=100,
        default="4-12 Hours",
        verbose_name="Typical Turnaround",
    )

    icon = models.CharField(
        max_length=100,
        default="needle",
        verbose_name="Icon",
        help_text="Frontend icon name.",
    )

    features = models.JSONField(
        default=list,
        blank=True,
        verbose_name="Features",
        help_text="JSON list of service features.",
    )

    popular_types = models.JSONField(
        default=list,
        blank=True,
        verbose_name="Popular Types",
        help_text="JSON list of popular sub-services.",
    )

    display_order = models.PositiveIntegerField(
        default=0,
        db_index=True,
        verbose_name="Display Order",
    )

    is_featured = models.BooleanField(
        default=False,
        db_index=True,
        verbose_name="Featured",
    )

    is_active = models.BooleanField(
        default=True,
        db_index=True,
        verbose_name="Active",
    )

    class Meta:
        verbose_name = "Embroidery Service"
        verbose_name_plural = "Embroidery Services"

        ordering = [
            "display_order",
            "starting_price",
            "name",
        ]

        indexes = [
            models.Index(fields=["slug"]),
            models.Index(fields=["is_active"]),
            models.Index(fields=["is_featured"]),
            models.Index(fields=["display_order"]),
        ]

    def save(self, *args, **kwargs):
        """
        Auto-populate Open Graph values when left empty.
        """

        if not self.og_title:
            self.og_title = self.meta_title or self.name

        if not self.og_description:
            self.og_description = (
                self.meta_description or self.short_description
            )

        super().save(*args, **kwargs)

    def __str__(self):
        return self.name