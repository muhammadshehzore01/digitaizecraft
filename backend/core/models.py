"""
Core Base Models and SEO Infrastructure for Embroidery Digitizing Architecture.
Provides abstract base models for automatic timestamps and comprehensive SEO metadata.
Includes KeywordSuggestion model for automated landing page generator logic.
"""

from django.db import models

class TimeStampedModel(models.Model):
    """
    Abstract Base Class providing self-updating 'created_at' and 'updated_at' fields.
    Ensures consistent timestamp audit trails across all database entities.
    """
    created_at = models.DateTimeField(
        auto_now_add=True,
        db_index=True,
        verbose_name="Created At",
        help_text="Timestamp when the object was first saved to database."
    )
    updated_at = models.DateTimeField(
        auto_now=True,
        verbose_name="Last Updated",
        help_text="Timestamp when the object was last modified."
    )

    class Meta:
        abstract = True


class SEOBaseModel(TimeStampedModel):
    """
    Abstract Base Class for entities requiring Search Engine Optimization (SEO) attributes.
    Supports meta tags, focus keywords, and automated schema generation.
    """
    meta_title = models.CharField(
        max_length=255,
        blank=True,
        null=True,
        verbose_name="Meta Title Tag",
        help_text="Custom HTML title tag (50-60 characters recommended for optimal Google SERP display)."
    )
    meta_description = models.TextField(
        blank=True,
        null=True,
        verbose_name="Meta Description",
        help_text="Custom meta description (150-160 characters recommended for search snippet optimization)."
    )
    focus_keywords = models.CharField(
        max_length=255,
        blank=True,
        null=True,
        verbose_name="Focus Keywords",
        help_text="Comma-separated target keywords for SEO tracking (e.g., 'embroidery digitizing, logo vectorizing')."
    )

    class Meta:
        abstract = True


class KeywordSuggestion(TimeStampedModel):
    """
    Stores target SEO keywords along with search volume metrics and entity associations.
    Used by the PageContent dynamic engine to craft target location-service pages.
    """
    keyword = models.CharField(
        max_length=255,
        unique=True,
        verbose_name="Search Keyword/Phrase",
        help_text="Target search query (e.g., 'custom jacket back digitizing austin tx')."
    )
    search_volume = models.PositiveIntegerField(
        default=0,
        verbose_name="Monthly Search Volume",
        help_text="Estimated monthly search volume according to SEO keyword research tools."
    )
    difficulty = models.PositiveSmallIntegerField(
        default=0,
        verbose_name="Keyword Difficulty (0-100)",
        help_text="SEO difficulty score evaluating ranking competitiveness."
    )
    related_service = models.ForeignKey(
        'services.Service',
        on_delete=models.SET_NULL,
        null=True,
        blank=True,
        related_name='keyword_suggestions',
        verbose_name="Related Service",
        help_text="Optional link to target service category."
    )
    related_location = models.ForeignKey(
        'locations.Location',
        on_delete=models.SET_NULL,
        null=True,
        blank=True,
        related_name='keyword_suggestions',
        verbose_name="Related Location",
        help_text="Optional link to target city/state location."
    )

    class Meta:
        verbose_name = "Keyword Suggestion"
        verbose_name_plural = "Keyword Suggestions"
        ordering = ['-search_volume', 'difficulty']

    def __str__(self):
        return f"{self.keyword} (Vol: {self.search_volume}, Diff: {self.difficulty})"
