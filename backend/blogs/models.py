# D:\digitaizecraft\backend\blogs\models.py
"""
Blog Models.

Content marketing engine for:

- Embroidery Tutorials
- Digitizing Guides
- Vector Art Articles
- Industry News
- SEO Content Marketing
"""

from django.db import models
from django.utils import timezone

from core.models import (
    SEOBaseModel,
    SlugBaseModel,
)


class BlogPost(SEOBaseModel, SlugBaseModel):
    """
    Blog Article.
    """

    title = models.CharField(
        max_length=255,
        unique=True,
        db_index=True,
    )

    excerpt = models.TextField()

    content = models.TextField()

    featured_image = models.ImageField(
        upload_to="blogs/",
        blank=True,
        null=True,
        verbose_name="Featured Image",
    )

    author = models.CharField(
        max_length=100,
        default="Master Digitizer Studio Team",
    )

    published_at = models.DateTimeField(
        default=timezone.now,
        db_index=True,
    )

    reading_time = models.PositiveSmallIntegerField(
        default=5,
        help_text="Estimated reading time in minutes.",
    )

    views = models.PositiveIntegerField(
        default=0,
    )

    tags = models.JSONField(
        default=list,
        blank=True,
        help_text="Blog tags.",
    )

    display_order = models.PositiveIntegerField(
        default=0,
        db_index=True,
    )

    is_featured = models.BooleanField(
        default=False,
        db_index=True,
    )

    is_published = models.BooleanField(
        default=True,
        db_index=True,
    )

    related_services = models.ManyToManyField(
        "services.Service",
        blank=True,
        related_name="blogs",
    )

    related_locations = models.ManyToManyField(
        "locations.Location",
        blank=True,
        related_name="blogs",
    )

    related_keywords = models.ManyToManyField(
        "core.KeywordSuggestion",
        blank=True,
        related_name="blogs",
    )

    class Meta:
        verbose_name = "Blog Article"
        verbose_name_plural = "Blog Articles"

        ordering = [
            "display_order",
            "-published_at",
        ]

        indexes = [
            models.Index(fields=["slug"]),
            models.Index(fields=["published_at"]),
            models.Index(fields=["is_published"]),
            models.Index(fields=["is_featured"]),
            models.Index(fields=["views"]),
        ]

    def save(self, *args, **kwargs):

        if not self.meta_title:
            self.meta_title = self.title

        if not self.og_title:
            self.og_title = self.meta_title

        if not self.meta_description:
            self.meta_description = self.excerpt[:160]

        if not self.og_description:
            self.og_description = self.meta_description

        super().save(*args, **kwargs)

    def __str__(self):
        return self.title