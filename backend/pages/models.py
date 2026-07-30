# D:\digitaizecraft\backend\pages\models.py
"""
Page Content Model.

Central content engine powering:
- Homepage
- Service Pages
- Location Pages
- Service + Location Landing Pages
- Pricing Pages
- Portfolio Pages
- Blog Listing Pages

Designed for scalable Programmatic SEO.
"""

from django.db import models

from core.models import (
    SEOBaseModel,
    SlugBaseModel,
)


PAGE_TYPE_CHOICES = (
    ("home", "Homepage"),
    ("service", "Service"),
    ("location", "Location"),
    ("location_service", "Location + Service"),
    ("industry", "Industry"),
    ("pricing", "Pricing"),
    ("portfolio", "Portfolio"),
    ("blog", "Blog Listing"),
)


class PageContent(SEOBaseModel, SlugBaseModel):
    """
    Dynamic page builder used by the frontend.
    """

    title = models.CharField(
        max_length=255,
        verbose_name="Internal Title",
        help_text="Used inside the Django admin.",
    )

    page_type = models.CharField(
        max_length=30,
        choices=PAGE_TYPE_CHOICES,
        default="service",
        db_index=True,
    )

    service = models.ForeignKey(
        "services.Service",
        on_delete=models.SET_NULL,
        null=True,
        blank=True,
        related_name="pages",
    )

    location = models.ForeignKey(
        "locations.Location",
        on_delete=models.SET_NULL,
        null=True,
        blank=True,
        related_name="pages",
    )

    h1 = models.CharField(
        max_length=255,
    )

    hero_subtitle = models.TextField()

    excerpt = models.TextField(
        blank=True,
        help_text="Short summary for cards and previews.",
    )

    hero_image = models.ImageField(
        upload_to="pages/hero/",
        blank=True,
        null=True,
    )

    banner_image = models.ImageField(
        upload_to="pages/banner/",
        blank=True,
        null=True,
    )

    template_name = models.CharField(
        max_length=100,
        default="default",
        help_text="Frontend template identifier.",
    )

    sections = models.JSONField(
        default=list,
        blank=True,
        help_text="Dynamic page builder sections.",
    )

    related_links = models.JSONField(
        default=list,
        blank=True,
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
        verbose_name = "Page Content"
        verbose_name_plural = "Page Contents"

        ordering = [
            "display_order",
            "-updated_at",
        ]

        constraints = [
            models.UniqueConstraint(
                fields=["service", "location"],
                name="unique_service_location_page",
            )
        ]

        indexes = [
            models.Index(fields=["slug"]),
            models.Index(fields=["page_type"]),
            models.Index(fields=["is_active"]),
            models.Index(fields=["is_featured"]),
            models.Index(fields=["display_order"]),
        ]

    def save(self, *args, **kwargs):

        if not self.meta_title:
            self.meta_title = self.h1

        if not self.og_title:
            self.og_title = self.meta_title

        if not self.meta_description:
            self.meta_description = self.hero_subtitle[:160]

        if not self.og_description:
            self.og_description = self.meta_description

        super().save(*args, **kwargs)

    def __str__(self):

        if self.location and self.service:
            return (
                f"{self.service.name} - "
                f"{self.location.city}, {self.location.state}"
            )

        return self.title