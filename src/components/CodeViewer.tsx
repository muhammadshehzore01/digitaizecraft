import React, { useState } from 'react';
import { FileCode, Folder, Copy, Check, Terminal, FileText } from 'lucide-react';

export const CodeViewer: React.FC = () => {
  const [selectedFile, setSelectedFile] = useState('backend/services/models.py');
  const [copied, setCopied] = useState(false);

  const fileTree = [
    {
      category: 'Project Architecture & Docker',
      files: [
        { path: 'docker-compose.yml', label: 'docker-compose.yml' },
        { path: 'Dockerfile', label: 'Dockerfile' },
        { path: 'entrypoint.sh', label: 'entrypoint.sh' },
        { path: 'requirements.txt', label: 'requirements.txt' },
        { path: '.env.example', label: '.env.example' },
        { path: 'README.md', label: 'README.md' },
      ],
    },
    {
      category: 'Core Configuration (config/)',
      files: [
        { path: 'backend/config/settings.py', label: 'settings.py' },
        { path: 'backend/config/urls.py', label: 'urls.py' },
        { path: 'backend/config/asgi.py', label: 'asgi.py' },
        { path: 'backend/config/exceptions.py', label: 'exceptions.py' },
      ],
    },
    {
      category: '1. Core Infrastructure & Keywords (core/)',
      files: [
        { path: 'backend/core/models.py', label: 'models.py (SEOBaseModel)' },
        { path: 'backend/core/views.py', label: 'views.py (Health Check)' },
        { path: 'backend/core/admin.py', label: 'admin.py' },
        { path: 'backend/core/management/commands/seed_data.py', label: 'seed_data.py' },
      ],
    },
    {
      category: '2. Services App (services/)',
      files: [
        { path: 'backend/services/models.py', label: 'models.py (Service)' },
        { path: 'backend/services/views.py', label: 'views.py (FBVs)' },
        { path: 'backend/services/serializers.py', label: 'serializers.py' },
        { path: 'backend/services/admin.py', label: 'admin.py' },
      ],
    },
    {
      category: '3. Locations App (locations/)',
      files: [
        { path: 'backend/locations/models.py', label: 'models.py (Location)' },
        { path: 'backend/locations/views.py', label: 'views.py (FBVs)' },
        { path: 'backend/locations/serializers.py', label: 'serializers.py' },
        { path: 'backend/locations/admin.py', label: 'admin.py' },
      ],
    },
    {
      category: '4. Dynamic PageContent (pages/)',
      files: [
        { path: 'backend/pages/models.py', label: 'models.py (PageContent)' },
        { path: 'backend/pages/views.py', label: 'views.py (Programmatic SEO FBV)' },
        { path: 'backend/pages/serializers.py', label: 'serializers.py' },
        { path: 'backend/pages/admin.py', label: 'admin.py' },
      ],
    },
    {
      category: '5. Blogs App (blogs/)',
      files: [
        { path: 'backend/blogs/models.py', label: 'models.py (BlogPost)' },
        { path: 'backend/blogs/views.py', label: 'views.py (FBVs)' },
        { path: 'backend/blogs/admin.py', label: 'admin.py' },
      ],
    },
    {
      category: '6. Orders App (orders/)',
      files: [
        { path: 'backend/orders/models.py', label: 'models.py (Order)' },
        { path: 'backend/orders/views.py', label: 'views.py (Quote FBV)' },
        { path: 'backend/orders/admin.py', label: 'admin.py' },
      ],
    },
    {
      category: '7. Portfolio App (portfolio/)',
      files: [
        { path: 'backend/portfolio/models.py', label: 'models.py (PortfolioItem)' },
        { path: 'backend/portfolio/views.py', label: 'views.py (Gallery FBVs)' },
        { path: 'backend/portfolio/admin.py', label: 'admin.py' },
      ],
    },
  ];

  // Map of file contents for immediate, high-speed inspection in UI
  const codeMap: Record<string, string> = {
    'backend/services/models.py': `"""
Service Model for Embroidery Digitizing and Vector Design offerings.
Inherits SEOBaseModel to ensure each service carries dedicated meta tags and focus keywords.
"""

from django.db import models
from core.models import SEOBaseModel

class Service(SEOBaseModel):
    name = models.CharField(max_length=255, unique=True, verbose_name="Service Name")
    slug = models.SlugField(max_length=255, unique=True, db_index=True, verbose_name="URL Slug")
    short_description = models.TextField(verbose_name="Short Summary")
    starting_price = models.DecimalField(max_digits=10, decimal_places=2, default=10.00, verbose_name="Starting Price ($ USD)")
    icon = models.CharField(max_length=100, default="Scissors", verbose_name="Icon Class")
    features = models.JSONField(default=list, blank=True, verbose_name="Key Features List")
    popular_types = models.JSONField(default=list, blank=True, verbose_name="Popular Sub-Types")
    is_active = models.BooleanField(default=True, db_index=True, verbose_name="Is Active?")

    class Meta:
        verbose_name = "Embroidery Service"
        verbose_name_plural = "Embroidery Services"
        ordering = ['starting_price', 'name']

    def __str__(self):
        return f"{self.name} (\${self.starting_price}+)"`,

    'backend/pages/models.py': `"""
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
    page_type = models.CharField(max_length=30, choices=PAGE_TYPE_CHOICES, default='service', db_index=True)
    service = models.ForeignKey('services.Service', on_delete=models.SET_NULL, null=True, blank=True, related_name='page_contents')
    location = models.ForeignKey('locations.Location', on_delete=models.SET_NULL, null=True, blank=True, related_name='page_contents')
    slug = models.SlugField(max_length=255, unique=True, db_index=True)
    h1 = models.CharField(max_length=255, verbose_name="Primary H1 Heading")
    hero_subtitle = models.TextField(verbose_name="Hero Subtitle / Tagline")
    sections = models.JSONField(default=list, blank=True, verbose_name="Dynamic UI Sections (JSON)")
    related_links = models.JSONField(default=list, blank=True, verbose_name="Related Internal Links (JSON)")
    schema_json = models.JSONField(default=dict, blank=True, verbose_name="JSON-LD Schema Markup")
    is_active = models.BooleanField(default=True, db_index=True)

    class Meta:
        verbose_name = "Page Content & SEO Landing Page"
        unique_together = ['service', 'location']`,

    'backend/pages/views.py': `"""
Function-Based Views (FBVs) for PageContent & Programmatic SEO REST Engine.
Enables instant lookup by slug, page_type, or location + service composite query.
Includes Redis caching layer for quick page rendering times.
"""

from django.core.cache import cache
from django.shortcuts import get_object_or_404
from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import AllowAny
from rest_framework.response import Response
from rest_framework import status

from .models import PageContent
from .serializers import PageContentSerializer
from services.models import Service
from locations.models import Location

CACHE_TTL = 60 * 20  # 20 Minutes Redis Cache TTL

@api_view(['GET'])
@permission_classes([AllowAny])
def location_service_page_view(request, location_slug, service_slug):
    cache_key = f"loc_svc_page_{location_slug}_{service_slug}"
    cached_data = cache.get(cache_key)
    if cached_data:
        return Response({"success": True, "cached": True, "data": cached_data})

    location = get_object_or_404(Location, slug=location_slug, is_active=True)
    service = get_object_or_404(Service, slug=service_slug, is_active=True)

    page = PageContent.objects.filter(location=location, service=service, is_active=True).first()
    if page:
        serializer = PageContentSerializer(page)
        data = serializer.data
    else:
        # Dynamic Synthesis for Programmatic SEO Scaling
        h1 = f"Professional {service.name} in {location.city}, {location.state}"
        hero_sub = f"Get premium custom embroidery digitizing and vector conversion services..."
        data = { "h1": h1, "hero_subtitle": hero_sub, "service": service.id, "location": location.id }

    cache.set(cache_key, data, CACHE_TTL)
    return Response({"success": True, "data": data}, status=status.HTTP_200_OK)`,

    'docker-compose.yml': `version: '3.8'

services:
  db:
    image: postgres:16-alpine
    container_name: embroidery_postgres_db
    restart: unless-stopped
    security_opt: [ "no-new-privileges:true" ]
    environment:
      POSTGRES_DB: \${POSTGRES_DB:-embroidery_db}
      POSTGRES_USER: \${POSTGRES_USER:-embroidery_user}
      POSTGRES_PASSWORD: \${POSTGRES_PASSWORD:-embroidery_secure_pass_2026}
    volumes:
      - postgres_data:/var/lib/postgresql/data
    networks:
      - embroidery_network

  redis:
    image: redis:7-alpine
    container_name: embroidery_redis_cache
    restart: unless-stopped
    security_opt: [ "no-new-privileges:true" ]
    networks:
      - embroidery_network

  web:
    build: .
    container_name: embroidery_django_backend
    restart: unless-stopped
    security_opt: [ "no-new-privileges:true" ]
    expose:
      - "8000"
    depends_on:
      db:
        condition: service_healthy
      redis:
        condition: service_healthy
    networks:
      - embroidery_network`,

    'Dockerfile': `FROM python:3.12-slim as base
WORKDIR /app
RUN apt-get update && apt-get install -y --no-install-recommends build-essential libpq-dev curl netcat-openbsd
COPY requirements.txt /app/
RUN pip install --no-cache-dir -r requirements.txt
COPY . /app/
RUN chmod +x /app/entrypoint.sh
RUN addgroup --system appgroup && adduser --system --group appuser
RUN chown -R appuser:appgroup /app
USER appuser
EXPOSE 8000
HEALTHCHECK --interval=30s --timeout=5s CMD curl -f http://localhost:8000/api/v1/health/ || exit 1
ENTRYPOINT ["/app/entrypoint.sh"]`,
  };

  const currentCode = codeMap[selectedFile] || `# Source file located at /${selectedFile} inside repository.\n# Open file explorer or download project archive to inspect full contents.`;

  const handleCopy = () => {
    navigator.clipboard.writeText(currentCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="space-y-6">
      
      <div className="bg-slate-900 p-6 rounded-2xl border border-slate-800 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-white flex items-center gap-2">
            <FileCode className="w-5 h-5 text-emerald-400" />
            Django Backend Code Architecture Inspector
          </h2>
          <p className="text-sm text-slate-400 mt-1">
            Browse all Python models, FBV views, admin modules, serializers, and Docker configuration files.
          </p>
        </div>

        <button
          onClick={handleCopy}
          className="flex items-center space-x-2 bg-slate-800 hover:bg-slate-700 text-slate-200 px-4 py-2 rounded-xl text-xs font-mono transition-all border border-slate-700 cursor-pointer"
        >
          {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
          <span>{copied ? 'Source Code Copied!' : 'Copy Code File'}</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* File Tree Sidebar */}
        <div className="lg:col-span-4 bg-slate-900 p-4 rounded-2xl border border-slate-800 space-y-4 max-h-[600px] overflow-y-auto">
          {fileTree.map((cat, idx) => (
            <div key={idx} className="space-y-1.5">
              <div className="text-[11px] font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1.5 px-2 py-1">
                <Folder className="w-3.5 h-3.5 text-emerald-400" />
                {cat.category}
              </div>
              <div className="space-y-1 pl-3 border-l border-slate-800">
                {cat.files.map((file, fIdx) => (
                  <button
                    key={fIdx}
                    onClick={() => setSelectedFile(file.path)}
                    className={`w-full text-left px-2.5 py-1.5 rounded-lg text-xs font-mono transition-all flex items-center gap-2 cursor-pointer ${
                      selectedFile === file.path
                        ? 'bg-emerald-500/10 text-emerald-300 font-bold border border-emerald-500/30'
                        : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
                    }`}
                  >
                    <FileText className="w-3.5 h-3.5 text-slate-500" />
                    <span className="truncate">{file.label}</span>
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Code View Pane */}
        <div className="lg:col-span-8 bg-slate-950 rounded-2xl border border-slate-800 overflow-hidden flex flex-col font-mono text-xs">
          <div className="bg-slate-900/90 px-4 py-2.5 border-b border-slate-800 text-slate-300 flex items-center justify-between">
            <span className="text-emerald-400 font-bold">{selectedFile}</span>
            <span className="text-slate-500 text-[10px]">Python 3.12 / Django 5.x</span>
          </div>

          <div className="p-4 overflow-auto max-h-[550px] leading-relaxed text-slate-200">
            <pre>
              {currentCode.split('\n').map((line, lineIdx) => (
                <div key={lineIdx} className="table-row">
                  <span className="table-cell text-right pr-4 text-slate-600 select-none text-[10px]">
                    {lineIdx + 1}
                  </span>
                  <span className="table-cell">{line}</span>
                </div>
              ))}
            </pre>
          </div>
        </div>

      </div>

    </div>
  );
};
