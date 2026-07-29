# D:\digitaizecraft\backend\core\models.py
"""
Core Base Models and SEO Infrastructure for Embroidery Digitizing Architecture.

Provides reusable abstract models for:
- Automatic timestamps
- SEO metadata
- Automatic slug generation
- Keyword suggestion engine
"""

from django.db import models
from django.utils.text import slugify


# ==============================================================================
# Timestamp Base Model
# ==============================================================================

class TimeStampedModel(models.Model):
    """
    Abstract Base Class providing created/updated timestamps.
    """

    created_at = models.DateTimeField(
        auto_now_add=True,
        db_index=True,
        verbose_name="Created At",
        help_text="Timestamp when this record was created."
    )

    updated_at = models.DateTimeField(
        auto_now=True,
        verbose_name="Last Updated",
        help_text="Timestamp when this record was last modified."
    )

    class Meta:
        abstract = True


# ==============================================================================
# SEO Base Model
# ==============================================================================

class SEOBaseModel(TimeStampedModel):
    """
    Common SEO fields shared across Services, Pages,
    Blogs, Portfolio and other SEO-driven models.
    """

    meta_title = models.CharField(
        max_length=255,
        blank=True,
        null=True,
        verbose_name="Meta Title",
        help_text="SEO title tag (50â€“60 characters recommended)."
    )

    meta_description = models.TextField(
        blank=True,
        null=True,
        verbose_name="Meta Description",
        help_text="SEO meta description (150â€“160 characters recommended)."
    )

    meta_keywords = models.CharField(
        max_length=500,
        blank=True,
        null=True,
        verbose_name="Meta Keywords",
        help_text="Comma-separated SEO keywords."
    )

    canonical_url = models.URLField(
        blank=True,
        null=True,
        verbose_name="Canonical URL",
        help_text="Canonical URL for duplicate-content prevention."
    )

    og_title = models.CharField(
        max_length=255,
        blank=True,
        null=True,
        verbose_name="Open Graph Title"
    )

    og_description = models.TextField(
        blank=True,
        null=True,
        verbose_name="Open Graph Description"
    )

    og_image = models.ImageField(
        upload_to="seo/og/",
        blank=True,
        null=True,
        verbose_name="Open Graph Image"
    )

    schema_json = models.JSONField(
        blank=True,
        null=True,
        verbose_name="Schema JSON-LD",
        help_text="Structured data stored as JSON."
    )

    class Meta:
        abstract = True


# ==============================================================================
# Slug Base Model
# ==============================================================================

class SlugBaseModel(models.Model):
    """
    Provides automatic slug generation.
    """

    slug = models.SlugField(
        max_length=255,
        unique=True,
        db_index=True,
        verbose_name="Slug",
        help_text="SEO-friendly URL slug."
    )

    class Meta:
        abstract = True

    def save(self, *args, **kwargs):

        if not self.slug:

            if hasattr(self, "title") and self.title:
                self.slug = slugify(self.title)

            elif hasattr(self, "name") and self.name:
                self.slug = slugify(self.name)

        super().save(*args, **kwargs)


# ==============================================================================
# Keyword Suggestions
# ==============================================================================

class KeywordSuggestion(TimeStampedModel):
    """
    Stores SEO keyword research used for content generation,
    programmatic SEO and landing pages.
    """

    keyword = models.CharField(
        max_length=255,
        unique=True,
        db_index=True,
        verbose_name="Keyword",
        help_text="Target keyword or search phrase."
    )

    search_volume = models.PositiveIntegerField(
        default=0,
        verbose_name="Monthly Search Volume"
    )

    difficulty = models.PositiveSmallIntegerField(
        default=0,
        verbose_name="Keyword Difficulty",
        help_text="Difficulty score (0-100)."
    )

    is_active = models.BooleanField(
        default=True,
        verbose_name="Active"
    )

    related_service = models.ForeignKey(
        "services.Service",
        on_delete=models.SET_NULL,
        null=True,
        blank=True,
        related_name="keyword_suggestions",
        verbose_name="Related Service"
    )

    related_location = models.ForeignKey(
        "locations.Location",
        on_delete=models.SET_NULL,
        null=True,
        blank=True,
        related_name="keyword_suggestions",
        verbose_name="Related Location"
    )

    class Meta:
        verbose_name = "Keyword Suggestion"
        verbose_name_plural = "Keyword Suggestions"

        ordering = [
            "-search_volume",
            "keyword",
        ]

        indexes = [
            models.Index(fields=["keyword"]),
            models.Index(fields=["search_volume"]),
            models.Index(fields=["is_active"]),
        ]

    def __str__(self):
        return self.keyword
