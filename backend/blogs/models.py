"""
BlogPost Model for content marketing, digitizing tutorials, and SEO topical authority.
Supports M2M relationships to services, geographic locations, and target keyword suggestions.
"""

from django.db import models
from django.utils import timezone
from core.models import SEOBaseModel

class BlogPost(SEOBaseModel):
    """
    Article entity for tutorials, digitizing guides, embroidery machine setup guides, and industry news.
    """
    title = models.CharField(
        max_length=255,
        unique=True,
        verbose_name="Article Title",
        help_text="Catchy title (e.g. 'How to Avoid Thread Breaks on 3D Puff Embroidery Digitizing')."
    )
    slug = models.SlugField(
        max_length=255,
        unique=True,
        db_index=True,
        verbose_name="URL Slug",
        help_text="Unique slug for article path."
    )
    excerpt = models.TextField(
        verbose_name="Short Summary",
        help_text="Brief intro paragraph displayed on blog list cards."
    )
    content = models.TextField(
        verbose_name="Article Markdown / HTML Body Content",
        help_text="Full blog post body text."
    )
    featured_image = models.CharField(
        max_length=500,
        blank=True,
        default="https://images.unsplash.com/photo-1528459801416-a9e53bbf4e17?auto=format&fit=crop&w=1200&q=80",
        verbose_name="Featured Image URL",
        help_text="Header image URL or path."
    )
    author = models.CharField(
        max_length=100,
        default="Master Digitizer Studio Team",
        verbose_name="Author Name"
    )
    published_at = models.DateTimeField(
        default=timezone.now,
        db_index=True,
        verbose_name="Publish Date & Time"
    )
    is_published = models.BooleanField(
        default=True,
        db_index=True,
        verbose_name="Is Published?"
    )

    # Many-to-Many Relationships for Semantic Cross-Linking
    related_services = models.ManyToManyField(
        'services.Service',
        blank=True,
        related_name='blog_posts',
        verbose_name="Related Services"
    )
    related_locations = models.ManyToManyField(
        'locations.Location',
        blank=True,
        related_name='blog_posts',
        verbose_name="Related Locations"
    )
    related_keywords = models.ManyToManyField(
        'core.KeywordSuggestion',
        blank=True,
        related_name='blog_posts',
        verbose_name="Target Keywords"
    )

    class Meta:
        verbose_name = "Blog Article"
        verbose_name_plural = "Blog Articles"
        ordering = ['-published_at']

    def __str__(self):
        return self.title
