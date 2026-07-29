from django.core.management.base import BaseCommand

from services.models import Service
from locations.models import Location
from pages.models import PageContent
from blogs.models import BlogPost
from portfolio.models import PortfolioItem
from orders.models import Order
from core.models import KeywordSuggestion


class Command(BaseCommand):
    help = "Seed demo data for all models."

    def handle(self, *args, **options):

        self.stdout.write(self.style.SUCCESS("Creating demo data..."))

        # ------------------------------------------------------------------
        # Services
        # ------------------------------------------------------------------

        services = []

        service_data = [
            {
                "name": "Embroidery Digitizing",
                "short_description": "Professional embroidery digitizing service.",
                "description": "High quality embroidery digitizing for all machine formats.",
                "starting_price": 15,
                "turnaround": "4-12 Hours",
                "icon": "needle",
                "features": [
                    "Free Edits",
                    "Fast Delivery",
                    "DST, PES, EMB"
                ],
                "popular_types": [
                    "Cap",
                    "Left Chest",
                    "Jacket Back"
                ],
                "meta_title": "Embroidery Digitizing",
                "meta_description": "Professional embroidery digitizing.",
                "meta_keywords": "embroidery,digitizing",
            },
            {
                "name": "Vector Conversion",
                "short_description": "Convert raster artwork into vector.",
                "description": "Professional vector conversion service.",
                "starting_price": 20,
                "turnaround": "2-8 Hours",
                "icon": "vector",
                "features": [
                    "AI",
                    "EPS",
                    "SVG"
                ],
                "popular_types": [
                    "Logo",
                    "Artwork"
                ],
                "meta_title": "Vector Conversion",
                "meta_description": "Professional vector conversion.",
                "meta_keywords": "vector,ai,eps",
            },
        ]

        for item in service_data:

            obj, created = Service.objects.get_or_create(
                name=item["name"],
                defaults=item,
            )

            services.append(obj)

            self.stdout.write(
                self.style.SUCCESS(
                    f'{"Created" if created else "Exists"} Service: {obj.name}'
                )
            )

        # ------------------------------------------------------------------
        # Locations
        # ------------------------------------------------------------------

        locations = []

        location_data = [
            {
                "country": "United States",
                "state": "Texas",
                "state_code": "TX",
                "city": "Dallas",
                "meta_title": "Embroidery Digitizing Dallas",
                "meta_description": "Embroidery digitizing services in Dallas.",
                "meta_keywords": "dallas embroidery,digitizing",
            },
            {
                "country": "United States",
                "state": "California",
                "state_code": "CA",
                "city": "Los Angeles",
                "meta_title": "Embroidery Digitizing Los Angeles",
                "meta_description": "Embroidery digitizing services in Los Angeles.",
                "meta_keywords": "los angeles embroidery,digitizing",
            },
        ]

        for item in location_data:

            obj, created = Location.objects.get_or_create(
                city=item["city"],
                state=item["state"],
                defaults=item,
            )

            locations.append(obj)

            self.stdout.write(
                self.style.SUCCESS(
                    f'{"Created" if created else "Exists"} Location: {obj}'
                )
            )

        # ------------------------------------------------------------------
        # Keywords
        # ------------------------------------------------------------------

        keywords = []

        keyword_data = [
            {
                "keyword": "embroidery digitizing",
                "search_volume": 1000,
                "difficulty": 35,
                "related_service": services[0],
                "related_location": locations[0],
            },
            {
                "keyword": "vector conversion",
                "search_volume": 700,
                "difficulty": 28,
                "related_service": services[1],
                "related_location": locations[1],
            },
        ]

        for item in keyword_data:

            obj, created = KeywordSuggestion.objects.get_or_create(
                keyword=item["keyword"],
                defaults=item,
            )

            keywords.append(obj)

            self.stdout.write(
                self.style.SUCCESS(
                    f'{"Created" if created else "Exists"} Keyword: {obj.keyword}'
                )
            )


        # ------------------------------------------------------------------
        # Pages
        # ------------------------------------------------------------------

        pages = []

        page_data = [
            {
                "title": "Embroidery Digitizing Dallas",
                "page_type": "location_service",
                "service": services[0],
                "location": locations[0],
                "h1": "Embroidery Digitizing in Dallas",
                "hero_subtitle": "Fast embroidery digitizing services in Dallas.",
                "excerpt": "Professional embroidery digitizing.",
                "template_name": "default",
                "sections": [
                    {
                        "type": "hero",
                        "title": "Welcome"
                    },
                    {
                        "type": "services"
                    },
                    {
                        "type": "faq"
                    }
                ],
                "related_links": [
                    "/services/embroidery-digitizing/",
                    "/locations/dallas/"
                ],
                "meta_title": "Embroidery Digitizing Dallas",
                "meta_description": "Professional embroidery digitizing in Dallas.",
                "meta_keywords": "embroidery,dallas",
            },
            {
                "title": "Vector Conversion Los Angeles",
                "page_type": "location_service",
                "service": services[1],
                "location": locations[1],
                "h1": "Vector Conversion in Los Angeles",
                "hero_subtitle": "Professional vector conversion.",
                "excerpt": "Convert logos into vector.",
                "template_name": "default",
                "sections": [
                    {
                        "type": "hero"
                    },
                    {
                        "type": "portfolio"
                    }
                ],
                "related_links": [
                    "/services/vector-conversion/",
                    "/locations/los-angeles/"
                ],
                "meta_title": "Vector Conversion Los Angeles",
                "meta_description": "Professional vector conversion in Los Angeles.",
                "meta_keywords": "vector,los angeles",
            },
        ]

        for item in page_data:

            obj, created = PageContent.objects.get_or_create(
                title=item["title"],
                defaults=item,
            )

            pages.append(obj)

            self.stdout.write(
                self.style.SUCCESS(
                    f'{"Created" if created else "Exists"} Page: {obj.title}'
                )
            )


        # ------------------------------------------------------------------
        # Portfolio
        # ------------------------------------------------------------------

        portfolio_data = [
            {
                "title": "Dallas Cap Logo",
                "service": services[0],
                "category": "cap",
                "client_name": "ABC Company",
                "description": "Professional cap embroidery project.",
                "gallery": ["cap1.jpg", "cap2.jpg"],
                "file_formats": ["DST", "PES"],
            },
            {
                "title": "Vector Logo Project",
                "service": services[1],
                "category": "vector_redraw",
                "client_name": "XYZ Studio",
                "description": "Vector redraw project.",
                "gallery": ["vector1.jpg"],
                "file_formats": ["AI", "EPS"],
            },
        ]

        for item in portfolio_data:

            obj, created = PortfolioItem.objects.get_or_create(
                title=item["title"],
                defaults=item,
            )

            self.stdout.write(
                self.style.SUCCESS(
                    f'{"Created" if created else "Exists"} Portfolio: {obj.title}'
                )
            )

        # ------------------------------------------------------------------
        # Blogs
        # ------------------------------------------------------------------

        blog_data = [
            {
                "title": "Embroidery Digitizing Guide",
                "excerpt": "Everything about embroidery digitizing.",
                "content": "Demo content for testing frontend.",
                "tags": ["embroidery", "digitizing"],
            },
            {
                "title": "Vector Conversion Guide",
                "excerpt": "Everything about vector conversion.",
                "content": "Demo content for testing frontend.",
                "tags": ["vector", "logo"],
            },
        ]

        for i, item in enumerate(blog_data):

            obj, created = BlogPost.objects.get_or_create(
                title=item["title"],
                defaults=item,
            )

            obj.related_services.set([services[i]])
            obj.related_locations.set([locations[i]])
            obj.related_keywords.set([keywords[i]])

            self.stdout.write(
                self.style.SUCCESS(
                    f'{"Created" if created else "Exists"} Blog: {obj.title}'
                )
            )

        # ------------------------------------------------------------------
        # Orders
        # ------------------------------------------------------------------

        order_data = [
            {
                "customer_name": "John Smith",
                "customer_email": "john@example.com",
                "service": services[0],
                "requested_formats": ["DST", "PES"],
                "notes": "Demo order",
            },
            {
                "customer_name": "Alice Brown",
                "customer_email": "alice@example.com",
                "service": services[1],
                "requested_formats": ["AI", "EPS"],
                "notes": "Demo order",
            },
        ]

        for item in order_data:

            obj, created = Order.objects.get_or_create(
                customer_email=item["customer_email"],
                defaults=item,
            )

            self.stdout.write(
                self.style.SUCCESS(
                    f'{"Created" if created else "Exists"} Order: {obj.order_number}'
                )
            )

        self.stdout.write("")
        self.stdout.write(self.style.SUCCESS("=" * 60))
        self.stdout.write(self.style.SUCCESS("Demo data seeded successfully."))
        self.stdout.write(self.style.SUCCESS("=" * 60))

