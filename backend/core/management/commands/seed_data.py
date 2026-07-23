"""
Custom Django Management Command to Seed Initial Production-Ready Sample Data.
Populates Services, Locations, Keyword Suggestions, PageContent Engine, Blog Posts, and Portfolio items.
Run command: python manage.py seed_data
"""

from django.core.management.base import BaseCommand
from services.models import Service
from locations.models import Location
from core.models import KeywordSuggestion
from pages.models import PageContent
from blogs.models import BlogPost
from portfolio.models import PortfolioItem
from orders.models import Order

class Command(BaseCommand):
    help = "Seeds initial database with production-ready embroidery digitizing & vector design services data."

    def handle(self, *args, **options):
        self.stdout.write(self.style.MIGRATE_HEADING(">>> [Seeder] Starting Database Seeding..."))

        # 1. Seed Services
        services_data = [
            {
                "name": "Custom Logo Embroidery Digitizing",
                "slug": "custom-logo-embroidery-digitizing",
                "starting_price": 10.00,
                "icon": "Scissors",
                "short_description": "Convert company logos, crests, and emblems into crisp, error-free machine embroidery files (DST, PES, EMB) optimized for left-chest and caps.",
                "features": ["2-4 Hour Express Turnaround", "Free Stitch Count Verification", "Unlimited Revisions", "Tested on Tajima & Barudan Machines"],
                "popular_types": ["Left Chest Logo", "Pocket Logo", "Sleeve Emblem", "Hat Crest"],
                "meta_title": "Custom Logo Embroidery Digitizing Service | $10 Flat Rate",
                "meta_description": "Professional custom logo embroidery digitizing for apparel decorators. DST, PES, EMB format delivery within 2-4 hours.",
                "focus_keywords": "embroidery digitizing, logo digitizing, dst file converter, left chest logo digitizing"
            },
            {
                "name": "3D Foam Puff Embroidery Digitizing",
                "slug": "3d-foam-puff-digitizing",
                "starting_price": 15.00,
                "icon": "Layers",
                "short_description": "High-impact 3D dimensional puff digitizing tailored for caps, snapbacks, hoodies, and thick outerwear with density-capped stitch paths.",
                "features": ["Capped Stitch Ends to Contain Foam", "Density Adjusted for 3mm & 6mm Foam", "Zero Foam Cut-Through Guarantee"],
                "popular_types": ["3D Snapback Cap Logo", "Puff Lettering", "3D Jacket Emblem"],
                "meta_title": "3D Puff Embroidery Digitizing Service | Express Cap Digitizing",
                "meta_description": "Expert 3D foam puff embroidery digitizing for snapback hats and outerwear. Perfectly capped density paths for zero foam perforation.",
                "focus_keywords": "3d puff digitizing, 3d foam hat digitizing, cap embroidery file, snapback logo digitizing"
            },
            {
                "name": "Jacket Back Embroidery Digitizing",
                "slug": "jacket-back-embroidery-digitizing",
                "starting_price": 30.00,
                "icon": "Crown",
                "short_description": "Large-scale back digitizing for leather jackets, denim, biker vests, and varsity coats with optimized underlay and minimal puckering.",
                "features": ["Large Hoop Support (up to 18x18 inches)", "Complex Color Separation", "Heavy Outerwear Underlay Control"],
                "popular_types": ["Biker Club Colors", "Varsity Jacket Crest", "Corporate Workwear Back"],
                "meta_title": "Jacket Back Embroidery Digitizing | Large Scale Design Service",
                "meta_description": "Master jacket back digitizing for varsity jackets, leather vests, and coats. High stitch count capacity with anti-puckering underlay.",
                "focus_keywords": "jacket back digitizing, large embroidery digitizing, biker vest logo digitizing"
            },
            {
                "name": "Vector Art Conversion & Redraw",
                "slug": "vector-art-redraw",
                "starting_price": 8.00,
                "icon": "FileVector",
                "short_description": "Convert blurry low-resolution JPG/PNG images into crisp, scalable vector formats (AI, EPS, SVG, PDF) for screen printing and vinyl cutting.",
                "features": ["100% Manual Hand Tracing", "CMYK & Pantone Color Matching", "Infinite Resolution Scalability"],
                "popular_types": ["Screen Printing Vector", "Signage Vector", "Laser Engraving Vector"],
                "meta_title": "Vector Art Conversion & Redraw Service | High Res AI, EPS, SVG",
                "meta_description": "Convert raster images into vector AI, EPS, SVG files. Manual hand-traced precision for crisp screen printing and vinyl graphics.",
                "focus_keywords": "vector art conversion, redraw logo, raster to vector, screen printing vector file"
            }
        ]

        services_dict = {}
        for s_data in services_data:
            svc, created = Service.objects.get_or_create(slug=s_data['slug'], defaults=s_data)
            services_dict[svc.slug] = svc
            if created:
                self.stdout.write(f"  + Service created: {svc.name}")

        # 2. Seed Locations
        locations_data = [
            {"city": "Austin", "state": "TX", "slug": "austin-tx"},
            {"city": "Los Angeles", "state": "CA", "slug": "los-angeles-ca"},
            {"city": "Chicago", "state": "IL", "slug": "chicago-il"},
            {"city": "Miami", "state": "FL", "slug": "miami-fl"},
            {"city": "Dallas", "state": "TX", "slug": "dallas-tx"},
            {"city": "New York", "state": "NY", "slug": "new-york-ny"}
        ]

        locations_dict = {}
        for l_data in locations_data:
            loc, created = Location.objects.get_or_create(slug=l_data['slug'], defaults=l_data)
            locations_dict[loc.slug] = loc
            if created:
                self.stdout.write(f"  + Location created: {loc.city}, {loc.state}")

        # 3. Seed Keyword Suggestions
        keywords_data = [
            {"keyword": "embroidery digitizing austin tx", "search_volume": 1200, "difficulty": 28, "related_service": services_dict.get("custom-logo-embroidery-digitizing"), "related_location": locations_dict.get("austin-tx")},
            {"keyword": "3d puff cap digitizing los angeles", "search_volume": 1800, "difficulty": 35, "related_service": services_dict.get("3d-foam-puff-digitizing"), "related_location": locations_dict.get("los-angeles-ca")},
            {"keyword": "jacket back digitizing chicago", "search_volume": 950, "difficulty": 22, "related_service": services_dict.get("jacket-back-embroidery-digitizing"), "related_location": locations_dict.get("chicago-il")},
            {"keyword": "vector logo converter miami", "search_volume": 1400, "difficulty": 19, "related_service": services_dict.get("vector-art-redraw"), "related_location": locations_dict.get("miami-fl")},
        ]

        for kw_data in keywords_data:
            KeywordSuggestion.objects.get_or_create(keyword=kw_data['keyword'], defaults=kw_data)

        # 4. Seed Dynamic PageContent
        if not PageContent.objects.filter(slug='home').exists():
            PageContent.objects.create(
                page_type='home',
                slug='home',
                h1='Precision Embroidery Digitizing & Vector Design Studio',
                hero_subtitle='Next-generation digitized embroidery files (DST, PES, EMB) and vector redraws crafted with Wilcom precision. Guaranteed 2-4 hour express turnaround for apparel decorators nationwide.',
                meta_title='Embroidery Digitizing Service & Vector Design Studio | Express Delivery',
                meta_description='Top rated custom embroidery digitizing and vector conversion service. DST, PES, EMB formats starting at $10. 2-4 hour rush delivery available.',
                focus_keywords='embroidery digitizing, vector art redraw, dst file, 3d puff digitizing, cap digitizing',
                sections=[
                    {
                        "type": "hero",
                        "badge": "Trusted by 2,500+ Embroidery Shops",
                        "title": "Precision Embroidery Digitizing & Vector Design Studio",
                        "subtitle": "Get flawless, machine-tested DST, PES, and EMB embroidery files with guaranteed 2-4 hour rush turnaround."
                    },
                    {
                        "type": "features",
                        "items": [
                            {"title": "Zero Thread-Breaks", "desc": "Custom stitch pathing calibrated for Tajima, Barudan, Brother, and Melco commercial machines."},
                            {"title": "2-4 Hour Rush", "desc": "Never miss an embroidery job deadline with express queue prioritization."},
                            {"title": "Free Unlimited Edits", "desc": "We fine-tune stitch density and pull compensation until your test run sews out 100% crisp."}
                        ]
                    }
                ]
            )

        # 5. Seed Portfolio Showcase Items
        portfolio_samples = [
            {
                "title": "AeroSpace Tech 3D Foam Puff Snapback Cap",
                "slug": "aerospace-tech-3d-puff-snapback",
                "category": "puff_3d",
                "service": services_dict.get("3d-foam-puff-digitizing"),
                "before_image": "https://images.unsplash.com/photo-1588850561407-ed78c282e89b?auto=format&fit=crop&w=800&q=80",
                "after_image": "https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&w=800&q=80",
                "stitch_count": 11200,
                "format_types": "DST, PES, EMB, CND",
                "description": "Digitized for 3mm EVA foam on Yupoong Flexfit snapback. Used 45-degree satin angle with capped ends to prevent foam cut-through.",
                "is_featured": True
            },
            {
                "title": "Viper Biker Club Full Jacket Back Emblem",
                "slug": "viper-biker-club-jacket-back",
                "category": "jacket_back",
                "service": services_dict.get("jacket-back-embroidery-digitizing"),
                "before_image": "https://images.unsplash.com/photo-1578632767115-351597cf2477?auto=format&fit=crop&w=800&q=80",
                "after_image": "https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=800&q=80",
                "stitch_count": 48500,
                "format_types": "DST, EMB, PES",
                "description": "Massive 14-inch jacket back design digitized for heavy leather vests. Enhanced Tatami fill density with cross-hatch underlay.",
                "is_featured": True
            }
        ]

        for p_sample in portfolio_samples:
            PortfolioItem.objects.get_or_create(slug=p_sample['slug'], defaults=p_sample)

        # 6. Seed Blog Post
        if not BlogPost.objects.filter(slug='mastering-3d-puff-embroidery-digitizing').exists():
            post = BlogPost.objects.create(
                title="Mastering 3D Puff Embroidery Digitizing: Secrets to Zero Foam Perforation",
                slug="mastering-3d-puff-embroidery-digitizing",
                excerpt="Learn how professional digitizers construct satin capped ends and pull compensation to keep EVA foam intact on 3D cap embroidery.",
                content="## The Mechanics of 3D Foam Puff Digitizing\n\nWhen digitizing for 3D puff embroidery, standard satin stitches will cut right through EVA foam. To achieve a clean, raised 3D effect without visible foam bits sticking out, master digitizers use **capped satin ends** and **high density overrides**.\n\n### Key Digitizing Guidelines:\n1. **Always Cap Open Satin Ends**: Place perpendicular capping stitches before running the main 3D satin layer.\n2. **Increase Stitch Density by 40%**: Dense satin coverage conceals foam background color.\n3. **Use 3mm EVA High Density Foam**: Matching thread color to foam yields the sharpest visual contrast.",
                featured_image="https://images.unsplash.com/photo-1528459801416-a9e53bbf4e17?auto=format&fit=crop&w=1200&q=80",
                author="Master Digitizer Studio Team",
                meta_title="Mastering 3D Puff Embroidery Digitizing Guide | Pro Tips",
                meta_description="Comprehensive guide to 3D puff cap digitizing. Learn stitch density settings, capped ends, and Wilcom settings.",
                focus_keywords="3d puff digitizing guide, cap embroidery density, wilcom 3d foam settings"
            )
            if services_dict.get("3d-foam-puff-digitizing"):
                post.related_services.add(services_dict["3d-foam-puff-digitizing"])

        # 7. Seed Sample Order
        if not Order.objects.filter(order_number='EMB-2026-8941').exists():
            Order.objects.create(
                order_number='EMB-2026-8941',
                customer_name='Austin Custom Apparel Shop',
                customer_email='orders@austincustomapparel.com',
                phone='512-555-0199',
                service=services_dict.get("custom-logo-embroidery-digitizing"),
                placement='left_chest',
                estimated_stitch_count=8500,
                turnaround_hours=2,
                format_requested='DST, PES, EMB',
                notes='Pique knit polo shirts. Please use underlay to prevent sinking into fabric texture.',
                status='completed',
                price_quoted=18.50
            )

        self.stdout.write(self.style.SUCCESS(">>> [Seeder] Database Seeding Completed Successfully!"))
