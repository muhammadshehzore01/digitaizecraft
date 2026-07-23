"""
PageContent Model for Dynamic Programmatic SEO Engine.
Powers full landing page composition including H1 titles, Hero subheadings,
dynamic component sections JSON, cross-linking matrices, and JSON-LD structured schemas.
"""

from django.db import models
from core.models import SEOBaseModel

PAGE_TYPE_CHOICES = (
    ('home', 'Homepage'),
    ('service', 'Service Category Page'),
    ('location_service', 'Location + Service Targeted Landing Page'),
    ('pricing', 'Pricing Table Page'),
    ('portfolio', 'Portfolio Gallery Page'),
    ('blog_list', 'Blog Listing Hub'),
)

class PageContent(SEOBaseModel):
    """
    Central entity for dynamic component-driven pages.
    Enables zero-code dynamic creation of high-ranking landing pages (e.g. 'austin-tx/embroidery-digitizing').
    """
    page_type = models.CharField(
        max_length=30,
        choices=PAGE_TYPE_CHOICES,
        default='service',
        db_index=True,
        verbose_name="Page Type",
        help_text="Archetype of the page layout engine."
    )
    service = models.ForeignKey(
        'services.Service',
        on_delete=models.SET_NULL,
        null=True,
        blank=True,
        related_name='page_contents',
        verbose_name="Associated Service",
        help_text="Service object associated if page_type is 'service' or 'location_service'."
    )
    location = models.ForeignKey(
        'locations.Location',
        on_delete=models.SET_NULL,
        null=True,
        blank=True,
        related_name='page_contents',
        verbose_name="Associated Location",
        help_text="Location object associated if page_type is 'location_service'."
    )
    slug = models.SlugField(
        max_length=255,
        unique=True,
        db_index=True,
        verbose_name="URL Slug",
        help_text="Unique URL path (e.g., 'austin-tx-embroidery-digitizing' or 'pricing')."
    )
    h1 = models.CharField(
        max_length=255,
        verbose_name="Primary H1 Heading",
        help_text="Main page title displayed in top hero section (e.g., 'Top Embroidery Digitizing Service in Austin, TX')."
    )
    hero_subtitle = models.TextField(
        verbose_name="Hero Subtitle / Tagline",
        help_text="Sub-headline expanding on value proposition and turnaround speed."
    )
    sections = models.JSONField(
        default=list,
        blank=True,
        verbose_name="Dynamic UI Sections (JSON)",
        help_text="Structured JSON array defining visual components (hero, features, process_steps, pricing, faq, testimonials)."
    )
    related_links = models.JSONField(
        default=list,
        blank=True,
        verbose_name="Related Internal Links (JSON)",
        help_text="JSON array of internal links for programmatic SEO interlinking matrix."
    )
    schema_json = models.JSONField(
        default=dict,
        blank=True,
        verbose_name="JSON-LD Schema Markup",
        help_text="Structured schema.org JSON-LD object for rich snippet Google search results."
    )
    is_active = models.BooleanField(
        default=True,
        db_index=True,
        verbose_name="Is Active?",
        help_text="Controls if page is published and accessible via API."
    )

    class Meta:
        verbose_name = "Page Content & SEO Landing Page"
        verbose_name_plural = "Page Contents & SEO Landing Pages"
        ordering = ['-updated_at']
        unique_together = ['service', 'location']

    def __str__(self):
        if self.location and self.service:
            return f"[{self.get_page_type_display()}] {self.service.name} in {self.location.city}, {self.location.state}"
        return f"[{self.get_page_type_display()}] {self.h1}"
