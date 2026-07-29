# D:\digitaizecraft\backend\locations\models.py
"""
Location Model.

Represents geographic markets targeted by the embroidery
digitizing platform for programmatic SEO.

Examples:
    - Dallas, Texas
    - Austin, Texas
    - Los Angeles, California
"""

from django.db import models

from core.models import (
    SEOBaseModel,
    SlugBaseModel,
)


class Location(SEOBaseModel, SlugBaseModel):
    """
    Geographic location used for localized landing pages.
    """

    country = models.CharField(
        max_length=100,
        default="United States",
        db_index=True,
        verbose_name="Country",
    )

    state = models.CharField(
        max_length=100,
        db_index=True,
        verbose_name="State",
        help_text="Example: Texas",
    )

    state_code = models.CharField(
        max_length=10,
        blank=True,
        verbose_name="State Code",
        help_text="Example: TX",
    )

    city = models.CharField(
        max_length=100,
        db_index=True,
        verbose_name="City",
    )

    hero_image = models.ImageField(
        upload_to="locations/",
        blank=True,
        null=True,
        verbose_name="Hero Image",
    )

    latitude = models.DecimalField(
        max_digits=9,
        decimal_places=6,
        blank=True,
        null=True,
    )

    longitude = models.DecimalField(
        max_digits=9,
        decimal_places=6,
        blank=True,
        null=True,
    )

    display_order = models.PositiveIntegerField(
        default=0,
        db_index=True,
    )

    is_featured = models.BooleanField(
        default=False,
        db_index=True,
    )

    is_active = models.BooleanField(
        default=True,
        db_index=True,
    )

    class Meta:
        verbose_name = "Location"
        verbose_name_plural = "Locations"

        unique_together = [
            ("city", "state"),
        ]

        ordering = [
            "display_order",
            "country",
            "state",
            "city",
        ]

        indexes = [
            models.Index(fields=["slug"]),
            models.Index(fields=["country"]),
            models.Index(fields=["state"]),
            models.Index(fields=["city"]),
            models.Index(fields=["is_active"]),
            models.Index(fields=["is_featured"]),
        ]

    def save(self, *args, **kwargs):
        """
        Automatically populate Open Graph fields.
        """

        if not self.meta_title:
            self.meta_title = (
                f"Embroidery Digitizing Services in {self.city}, {self.state}"
            )

        if not self.og_title:
            self.og_title = self.meta_title

        if not self.meta_description:
            self.meta_description = (
                f"Professional embroidery digitizing and vector conversion "
                f"services in {self.city}, {self.state}."
            )

        if not self.og_description:
            self.og_description = self.meta_description

        super().save(*args, **kwargs)

    def __str__(self):
        return f"{self.city}, {self.state}"