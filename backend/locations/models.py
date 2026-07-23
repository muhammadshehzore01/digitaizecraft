"""
Location Model representing targeted geographic markets for embroidery digitizing services.
Used for programmatic SEO landing page generation (e.g., 'Austin TX Embroidery Digitizing').
"""

from django.db import models
from core.models import TimeStampedModel

class Location(TimeStampedModel):
    """
    Represents a targeted US city or regional area.
    Examples:
    - Austin, Texas
    - Los Angeles, California
    - Chicago, Illinois
    - Miami, Florida
    """
    city = models.CharField(
        max_length=100,
        verbose_name="City Name",
        help_text="Target city (e.g., 'Austin')."
    )
    state = models.CharField(
        max_length=100,
        verbose_name="State / Region",
        help_text="State abbreviation or name (e.g., 'TX' or 'Texas')."
    )
    slug = models.SlugField(
        max_length=200,
        unique=True,
        db_index=True,
        verbose_name="URL Slug",
        help_text="URL-friendly identifier (e.g., 'austin-tx')."
    )
    is_active = models.BooleanField(
        default=True,
        db_index=True,
        verbose_name="Is Active?",
        help_text="Controls if location is active for landing page generation."
    )

    class Meta:
        verbose_name = "Geographic Location"
        verbose_name_plural = "Geographic Locations"
        unique_together = ['city', 'state']
        ordering = ['city', 'state']

    def __str__(self):
        return f"{self.city}, {self.state}"
