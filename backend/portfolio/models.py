# D:\digitaizecraft\backend\portfolio\models.py
"""
Portfolio Models.

Showcases embroidery digitizing and vector conversion work.
"""

from django.db import models

from core.models import (
    SEOBaseModel,
    SlugBaseModel,
)


PORTFOLIO_CATEGORY_CHOICES = (
    ("logo", "Custom Logo"),
    ("puff_3d", "3D Puff"),
    ("jacket_back", "Jacket Back"),
    ("cap", "Cap & Hat"),
    ("vector_redraw", "Vector Redraw"),
    ("patch", "Embroidered Patch"),
)


class PortfolioItem(SEOBaseModel, SlugBaseModel):
    """
    Portfolio Project.
    """

    title = models.CharField(
        max_length=255,
        unique=True,
        db_index=True,
    )

    service = models.ForeignKey(
        "services.Service",
        on_delete=models.SET_NULL,
        null=True,
        blank=True,
        related_name="portfolio",
    )

    category = models.CharField(
        max_length=50,
        choices=PORTFOLIO_CATEGORY_CHOICES,
        default="logo",
        db_index=True,
    )

    client_name = models.CharField(
        max_length=150,
        blank=True,
    )

    before_image = models.ImageField(
        upload_to="portfolio/before/",
        blank=True,
        null=True,
    )

    after_image = models.ImageField(
        upload_to="portfolio/after/",
    )

    gallery = models.JSONField(
        default=list,
        blank=True,
        help_text="Additional project images.",
    )

    stitch_count = models.PositiveIntegerField(
        default=0,
    )

    color_count = models.PositiveSmallIntegerField(
        default=0,
    )

    design_size = models.CharField(
        max_length=50,
        blank=True,
        help_text='Example: "4 x 4 inches"',
    )

    file_formats = models.JSONField(
        default=list,
        blank=True,
        help_text='Example: ["DST","PES","EMB"]',
    )

    description = models.TextField()

    completion_date = models.DateField(
        null=True,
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
        verbose_name = "Portfolio Project"
        verbose_name_plural = "Portfolio Projects"

        ordering = [
            "display_order",
            "-is_featured",
            "-created_at",
        ]

        indexes = [
            models.Index(fields=["slug"]),
            models.Index(fields=["category"]),
            models.Index(fields=["is_featured"]),
            models.Index(fields=["is_active"]),
        ]

    def save(self, *args, **kwargs):

        if not self.meta_title:
            self.meta_title = self.title

        if not self.og_title:
            self.og_title = self.meta_title

        if not self.meta_description:
            self.meta_description = self.description[:160]

        if not self.og_description:
            self.og_description = self.meta_description

        super().save(*args, **kwargs)

    def __str__(self):
        return self.title