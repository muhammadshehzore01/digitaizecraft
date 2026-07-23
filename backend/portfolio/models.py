"""
PortfolioItem Model showcasing past embroidery digitizing work samples and vector redraw transformations.
Includes before/after images, stitch counts, and service classifications.
"""

from django.db import models
from core.models import SEOBaseModel

PORTFOLIO_CATEGORY_CHOICES = (
    ('logo', 'Custom Logo Digitizing'),
    ('puff_3d', '3D Foam Puff Digitizing'),
    ('jacket_back', 'Large Jacket Back Design'),
    ('cap', 'Cap & Hat Digitizing'),
    ('vector_redraw', 'Vector Art Redraw Conversion'),
    ('patch', 'Embroidered Patch Design'),
)

class PortfolioItem(SEOBaseModel):
    """
    Represents a showcase sample item in the digitizing portfolio gallery.
    """
    title = models.CharField(
        max_length=255,
        verbose_name="Sample Project Title",
        help_text="Title (e.g. 'Apex Fitness 3D Puff Cap Digitizing')."
    )
    slug = models.SlugField(
        max_length=255,
        unique=True,
        db_index=True,
        verbose_name="URL Slug"
    )
    service = models.ForeignKey(
        'services.Service',
        on_delete=models.SET_NULL,
        null=True,
        blank=True,
        related_name='portfolio_items',
        verbose_name="Primary Service Category"
    )
    category = models.CharField(
        max_length=50,
        choices=PORTFOLIO_CATEGORY_CHOICES,
        default='logo',
        db_index=True,
        verbose_name="Showcase Category"
    )
    before_image = models.CharField(
        max_length=500,
        verbose_name="Original Artwork Image URL",
        help_text="URL to customer's flat original vector/bitmap logo image."
    )
    after_image = models.CharField(
        max_length=500,
        verbose_name="Digitized Stitched Result Image URL",
        help_text="URL to Wilcom simulated embroidery preview or actual sewn garment sample."
    )
    stitch_count = models.PositiveIntegerField(
        default=9500,
        verbose_name="Stitch Count"
    )
    format_types = models.CharField(
        max_length=150,
        default="DST, PES, EMB, CND, AI, EPS",
        verbose_name="Generated File Formats"
    )
    description = models.TextField(
        verbose_name="Design Walkthrough & Technical Notes",
        help_text="Details on underlay, pull compensation, density settings, and thread colors used."
    )
    is_featured = models.BooleanField(
        default=False,
        db_index=True,
        verbose_name="Feature on Homepage?"
    )

    class Meta:
        verbose_name = "Portfolio Sample"
        verbose_name_plural = "Portfolio Samples"
        ordering = ['-is_featured', '-created_at']

    def __str__(self):
        return f"{self.title} ({self.get_category_display()})"
