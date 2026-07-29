# 🧵 Embroidery Digitizing & Vector Design Backend Architecture

A clean, highly scalable, production-ready **Django 5.x REST API** backend built specifically for an **Embroidery Digitizing & Vector Design Service** platform.

Engineered with **PostgreSQL**, **Redis Caching**, **ASGI Daphne/Gunicorn**, and **Docker** container isolation with zero root privileges (`no-new-privileges:true`).

---

## 🛠️ Technical Stack & Key Specifications

- **Framework**: Django 5.x & Django REST Framework (DRF)
- **Database**: PostgreSQL 16 Only (Strictly No SQLite)
- **Cache Engine**: Redis 7.0 (Used strictly for high-throughput view response caching)
- **Web Server Architecture**: ASGI (Daphne / Gunicorn) for production async readiness
- **Containerization**: Fully Dockerized with multi-stage build, healthcheck, non-root `appuser` execution, and internal port `8000` listening
- **API Style**: Clean Function-Based Views (FBVs) with explicit permissions, docstrings, and custom exception formatting

---

## 📂 Project Architecture & Apps Overview

```text
backend/
├── Dockerfile                  # Production non-root multi-stage Docker build
├── docker-compose.yml          # Production Compose specification (DB + Redis + Web)
├── entrypoint.sh               # Wait for DB -> Migrate -> Collectstatic -> Daphne launch
├── requirements.txt            # Explicitly pinned Python dependencies
├── .env.example                # Environment variable specification template
├── manage.py                   # Django CLI entrypoint
│
├── config/                     # Core Project Configuration
│   ├── settings.py             # PostgreSQL, Redis, CORS, DRF & Media settings
│   ├── urls.py                 # Central URL routing table & Admin branding
│   ├── asgi.py                 # ASGI application entry point
│   ├── wsgi.py                 # WSGI fallback entry point
│   └── exceptions.py           # Standardized JSON error response handler
│
├── core/                       # Core Infrastructure & Base Models
│   ├── models.py               # Abstract TimeStampedModel & SEOBaseModel + KeywordSuggestion
│   ├── views.py                # System Health Check endpoint (/api/v1/health/)
│   ├── serializers.py          # KeywordSuggestion serializers
│   └── management/commands/    # Custom seed_data CLI command
│
├── services/                   # Embroidery & Vector Service Line Models
│   ├── models.py               # Service entity (Logo, 3D Puff, Jacket Back, Vector Redraw)
│   ├── admin.py                # Rich Admin interface with JSON field helpers
│   ├── serializers.py          # DRF Serializers
│   └── views.py                # Function-Based Views for Service listing & detail
│
├── locations/                  # Target Geographic Markets (Programmatic SEO)
│   ├── models.py               # Location entity (City, State, Slug)
│   ├── admin.py                # Admin site configuration
│   └── views.py                # Location listing and detail FBVs
│
├── pages/                      # PageContent & Programmatic SEO Engine (Most Important)
│   ├── models.py               # PageContent model (H1, hero, sections JSON, schema_json)
│   ├── admin.py                # Advanced PageContent Builder with autocomplete fields
│   └── views.py                # Slug & Location-Service composite page synthesis FBVs
│
├── blogs/                      # Content Marketing & Knowledge Base
│   ├── models.py               # BlogPost model with M2M to Services, Locations & Keywords
│   └── views.py                # Blog post list & detail FBVs with Redis caching
│
├── orders/                     # Digitizing Quotes & Workflow Management
│   ├── models.py               # Order entity (Stitch count, turnaround, status, price)
│   └── views.py                # Submit quote request & track order status FBVs
│
└── portfolio/                  # Digitizing Work Showcase Gallery
    ├── models.py               # PortfolioItem (Before/After images, stitch count, formats)
    └── views.py                # Portfolio gallery FBVs with category filters
```

---

## ⚡ Quick Start with Docker

### 1. Configure Environment Variables
Copy `.env.example` to `.env`:
```bash
cp .env.example .env
```

### 2. Launch Stack with Docker Compose
Run the stack using Docker Compose:
```bash
docker-compose up -d --build
```

This automatically executes:
1. Boots **PostgreSQL 16** and verifies readiness via healthcheck (`pg_isready`).
2. Boots **Redis 7** and verifies health ping (`redis-cli ping`).
3. Boots **Django Backend** container (`web`):
   - Waits for database readiness (`nc -z db 5432`).
   - Runs `python manage.py migrate`.
   - Runs `python manage.py collectstatic --noinput`.
   - Executes `python manage.py seed_data` to populate sample data.
   - Starts **Daphne ASGI Server** on internal container port `8000`.

---

## 🔐 Security & Container Isolation Rules

- **Internal Port Only**: The backend listens strictly on port `8000` inside the isolated Docker network (`embroidery_network`).
- **No Direct Host Exposure**: The container uses `expose: - "8000"` (No public `ports:` binding).
- **Non-Root Execution**: Runs under restricted user `appuser:appgroup` created inside Dockerfile.
- **Privilege Security**: `security_opt: [ "no-new-privileges:true" ]` enforced across all services.

---

## 📡 REST API Specifications

All endpoints return unified, predictable JSON payloads.

| Endpoint | Method | Description | Cache TTL |
|---|---|---|---|
| `/api/v1/health/` | `GET` | Health check verifying PostgreSQL & Redis status | None |
| `/api/v1/services/` | `GET` | List active services (supports `?q=logo`) | 15 Mins |
| `/api/v1/services/<slug>/` | `GET` | Retrieve detailed service specifications | 15 Mins |
| `/api/v1/locations/` | `GET` | List active target geographic cities | 30 Mins |
| `/api/v1/pages/` | `GET` | List page contents (supports `?type=service`) | 20 Mins |
| `/api/v1/pages/slug/<slug>/` | `GET` | Retrieve page content by URL slug | 20 Mins |
| `/api/v1/pages/location-service/<loc_slug>/<svc_slug>/` | `GET` | Programmatic SEO composite page synthesis | 20 Mins |
| `/api/v1/blogs/` | `GET` | List published blog posts (supports `?q=` or `?service_slug=`) | 15 Mins |
| `/api/v1/blogs/<slug>/` | `GET` | Retrieve single blog article with cross-links | 15 Mins |
| `/api/v1/orders/create/` | `POST` | Submit new digitizing order quote request | None |
| `/api/v1/orders/track/<order_number>/` | `GET` | Track order workflow status (e.g. `EMB-2026-8941`) | None |
| `/api/v1/orders/?email=<email>` | `GET` | List orders associated with customer email | None |
| `/api/v1/portfolio/` | `GET` | List portfolio samples (supports `?category=puff_3d`) | 20 Mins |
| `/api/v1/portfolio/<slug>/` | `GET` | Retrieve detailed portfolio work sample | 20 Mins |

---

## 🎯 How to Use Django Admin

### Create Superuser
Execute inside the running container:
```bash
docker-compose exec web python manage.py createsuperuser
```

### Accessing Admin
Navigate to `http://localhost:8000/admin/` (or via reverse proxy).

### Key Features in Admin:
1. **Prepopulated Slugs**: Slugs automatically derive from titles or city/service names.
2. **JSON Editor Widgets**:
   - In **Service Admin**, edit `features` array `["2-Hour Rush", "Free Edits"]`.
   - In **PageContent Admin**, edit `sections` array to build custom component layouts.
3. **M2M Cross-Linking**: In **Blog Admin**, connect blog posts directly to services, locations, and keyword suggestions.
4. **Autocomplete Selectors**: High-performance FK search selectors for large location/service databases.

---

## 🏙️ How to Add New Cities & Create Programmatic SEO Pages

To scale landing pages for 1,000+ cities automatically:

1. **Add Location in Admin or Seeder**:
   - City: `Dallas`
   - State: `TX`
   - Slug: `dallas-tx`

2. **Programmatic Auto-Synthesis API**:
   Querying `/api/v1/pages/location-service/dallas-tx/custom-logo-embroidery-digitizing/` will **automatically synthesize** a complete page with localized H1 headers, custom FAQ, process steps, and structured JSON-LD schema — even if no manual PageContent record exists yet!

3. **Explicit Page Override**:
   To customize a specific high-value city, simply create a `PageContent` record with `page_type='location_service'`, select `Location=Dallas` and `Service=Custom Logo Digitizing`.

---

## 🧪 Management Commands

Seed production sample data:
```bash
docker-compose exec web python manage.py seed_data
```

Run test suite:
```bash
docker-compose exec web python manage.py test
```
