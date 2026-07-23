import express from 'express';
import path from 'path';
import { createServer as createViteServer } from 'vite';

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // In-memory data store mimicking the Django PostgreSQL Seeder for live interactive UI preview
  let services = [
    {
      id: 1,
      name: "Custom Logo Embroidery Digitizing",
      slug: "custom-logo-embroidery-digitizing",
      starting_price: "10.00",
      icon: "Scissors",
      short_description: "Convert company logos, crests, and emblems into crisp, error-free machine embroidery files (DST, PES, EMB) optimized for left-chest and caps.",
      features: ["2-4 Hour Express Turnaround", "Free Stitch Count Verification", "Unlimited Revisions", "Tested on Tajima & Barudan Machines"],
      popular_types: ["Left Chest Logo", "Pocket Logo", "Sleeve Emblem", "Hat Crest"],
      meta_title: "Custom Logo Embroidery Digitizing Service | $10 Flat Rate",
      meta_description: "Professional custom logo embroidery digitizing for apparel decorators. DST, PES, EMB format delivery within 2-4 hours.",
      focus_keywords: "embroidery digitizing, logo digitizing, dst file converter, left chest logo digitizing",
      is_active: true,
      created_at: "2026-07-23T12:00:00Z"
    },
    {
      id: 2,
      name: "3D Foam Puff Embroidery Digitizing",
      slug: "3d-foam-puff-digitizing",
      starting_price: "15.00",
      icon: "Layers",
      short_description: "High-impact 3D dimensional puff digitizing tailored for caps, snapbacks, hoodies, and thick outerwear with density-capped stitch paths.",
      features: ["Capped Stitch Ends to Contain Foam", "Density Adjusted for 3mm & 6mm Foam", "Zero Foam Cut-Through Guarantee"],
      popular_types: ["3D Snapback Cap Logo", "Puff Lettering", "3D Jacket Emblem"],
      meta_title: "3D Puff Embroidery Digitizing Service | Express Cap Digitizing",
      meta_description: "Expert 3D foam puff embroidery digitizing for snapback hats and outerwear. Perfectly capped density paths for zero foam perforation.",
      focus_keywords: "3d puff digitizing, 3d foam hat digitizing, cap embroidery file, snapback logo digitizing",
      is_active: true,
      created_at: "2026-07-23T12:00:00Z"
    },
    {
      id: 3,
      name: "Jacket Back Embroidery Digitizing",
      slug: "jacket-back-embroidery-digitizing",
      starting_price: "30.00",
      icon: "Crown",
      short_description: "Large-scale back digitizing for leather jackets, denim, biker vests, and varsity coats with optimized underlay and minimal puckering.",
      features: ["Large Hoop Support (up to 18x18 inches)", "Complex Color Separation", "Heavy Outerwear Underlay Control"],
      popular_types: ["Biker Club Colors", "Varsity Jacket Crest", "Corporate Workwear Back"],
      meta_title: "Jacket Back Embroidery Digitizing | Large Scale Design Service",
      meta_description: "Master jacket back digitizing for varsity jackets, leather vests, and coats. High stitch count capacity with anti-puckering underlay.",
      focus_keywords: "jacket back digitizing, large embroidery digitizing, biker vest logo digitizing",
      is_active: true,
      created_at: "2026-07-23T12:00:00Z"
    },
    {
      id: 4,
      name: "Vector Art Conversion & Redraw",
      slug: "vector-art-redraw",
      starting_price: "8.00",
      icon: "FileVector",
      short_description: "Convert blurry low-resolution JPG/PNG images into crisp, scalable vector formats (AI, EPS, SVG, PDF) for screen printing and vinyl cutting.",
      features: ["100% Manual Hand Tracing", "CMYK & Pantone Color Matching", "Infinite Resolution Scalability"],
      popular_types: ["Screen Printing Vector", "Signage Vector", "Laser Engraving Vector"],
      meta_title: "Vector Art Conversion & Redraw Service | High Res AI, EPS, SVG",
      meta_description: "Convert raster images into vector AI, EPS, SVG files. Manual hand-traced precision for crisp screen printing and vinyl graphics.",
      focus_keywords: "vector art conversion, redraw logo, raster to vector, screen printing vector file",
      is_active: true,
      created_at: "2026-07-23T12:00:00Z"
    }
  ];

  let locations = [
    { id: 1, city: "Austin", state: "TX", slug: "austin-tx", is_active: true, created_at: "2026-07-23T12:00:00Z" },
    { id: 2, city: "Los Angeles", state: "CA", slug: "los-angeles-ca", is_active: true, created_at: "2026-07-23T12:00:00Z" },
    { id: 3, city: "Chicago", state: "IL", slug: "chicago-il", is_active: true, created_at: "2026-07-23T12:00:00Z" },
    { id: 4, city: "Miami", state: "FL", slug: "miami-fl", is_active: true, created_at: "2026-07-23T12:00:00Z" },
    { id: 5, city: "Dallas", state: "TX", slug: "dallas-tx", is_active: true, created_at: "2026-07-23T12:00:00Z" },
    { id: 6, city: "New York", state: "NY", slug: "new-york-ny", is_active: true, created_at: "2026-07-23T12:00:00Z" }
  ];

  let pageContents = [
    {
      id: 1,
      page_type: "home",
      slug: "home",
      h1: "Precision Embroidery Digitizing & Vector Design Studio",
      hero_subtitle: "Next-generation digitized embroidery files (DST, PES, EMB) and vector redraws crafted with Wilcom precision. Guaranteed 2-4 hour express turnaround for apparel decorators nationwide.",
      sections: [
        {
          type: "hero",
          badge: "Trusted by 2,500+ Embroidery Shops",
          title: "Precision Embroidery Digitizing & Vector Design Studio",
          subtitle: "Get flawless, machine-tested DST, PES, and EMB embroidery files with guaranteed 2-4 hour express turnaround."
        },
        {
          type: "features",
          items: [
            { title: "Zero Thread-Breaks", desc: "Custom stitch pathing calibrated for Tajima, Barudan, Brother, and Melco commercial machines." },
            { title: "2-4 Hour Rush", desc: "Never miss an embroidery job deadline with express queue prioritization." },
            { title: "Free Unlimited Edits", desc: "We fine-tune stitch density and pull compensation until your test run sews out 100% crisp." }
          ]
        }
      ],
      related_links: [
        { anchor: "Austin Embroidery Digitizing", url: "/pages/location-service/austin-tx/custom-logo-embroidery-digitizing" },
        { anchor: "LA 3D Puff Digitizing", url: "/pages/location-service/los-angeles-ca/3d-foam-puff-digitizing" }
      ],
      meta_title: "Embroidery Digitizing Service & Vector Design Studio | Express Delivery",
      meta_description: "Top rated custom embroidery digitizing and vector conversion service. DST, PES, EMB formats starting at $10. 2-4 hour rush delivery available.",
      focus_keywords: "embroidery digitizing, vector art redraw, dst file, 3d puff digitizing, cap digitizing",
      is_active: true,
      updated_at: "2026-07-23T12:00:00Z"
    }
  ];

  let orders = [
    {
      id: 1,
      order_number: "EMB-2026-8941",
      customer_name: "Austin Custom Apparel Shop",
      customer_email: "orders@austincustomapparel.com",
      phone: "512-555-0199",
      service: 1,
      placement: "left_chest",
      estimated_stitch_count: 8500,
      turnaround_hours: 2,
      format_requested: "DST, PES, EMB",
      design_file_url: "https://images.unsplash.com/photo-1588850561407-ed78c282e89b?auto=format&fit=crop&w=800&q=80",
      notes: "Pique knit polo shirts. Please use underlay to prevent sinking into fabric texture.",
      status: "completed",
      price_quoted: "18.50",
      created_at: "2026-07-23T10:15:00Z"
    }
  ];

  let blogs = [
    {
      id: 1,
      title: "Mastering 3D Puff Embroidery Digitizing: Secrets to Zero Foam Perforation",
      slug: "mastering-3d-puff-embroidery-digitizing",
      excerpt: "Learn how professional digitizers construct satin capped ends and pull compensation to keep EVA foam intact on 3D cap embroidery.",
      content: "## The Mechanics of 3D Foam Puff Digitizing\n\nWhen digitizing for 3D puff embroidery, standard satin stitches will cut right through EVA foam. To achieve a clean, raised 3D effect without visible foam bits sticking out, master digitizers use **capped satin ends** and **high density overrides**.\n\n### Key Digitizing Guidelines:\n1. **Always Cap Open Satin Ends**: Place perpendicular capping stitches before running the main 3D satin layer.\n2. **Increase Stitch Density by 40%**: Dense satin coverage conceals foam background color.\n3. **Use 3mm EVA High Density Foam**: Matching thread color to foam yields the sharpest visual contrast.",
      featured_image: "https://images.unsplash.com/photo-1528459801416-a9e53bbf4e17?auto=format&fit=crop&w=1200&q=80",
      author: "Master Digitizer Studio Team",
      published_at: "2026-07-23T08:00:00Z",
      is_published: true,
      meta_title: "Mastering 3D Puff Embroidery Digitizing Guide | Pro Tips",
      meta_description: "Comprehensive guide to 3D puff cap digitizing. Learn stitch density settings, capped ends, and Wilcom settings.",
      focus_keywords: "3d puff digitizing guide, cap embroidery density, wilcom 3d foam settings"
    }
  ];

  let portfolio = [
    {
      id: 1,
      title: "AeroSpace Tech 3D Foam Puff Snapback Cap",
      slug: "aerospace-tech-3d-puff-snapback",
      category: "puff_3d",
      service: 2,
      before_image: "https://images.unsplash.com/photo-1588850561407-ed78c282e89b?auto=format&fit=crop&w=800&q=80",
      after_image: "https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&w=800&q=80",
      stitch_count: 11200,
      format_types: "DST, PES, EMB, CND",
      description: "Digitized for 3mm EVA foam on Yupoong Flexfit snapback. Used 45-degree satin angle with capped ends to prevent foam cut-through.",
      is_featured: true,
      created_at: "2026-07-23T09:30:00Z"
    },
    {
      id: 2,
      title: "Viper Biker Club Full Jacket Back Emblem",
      slug: "viper-biker-club-jacket-back",
      category: "jacket_back",
      service: 3,
      before_image: "https://images.unsplash.com/photo-1578632767115-351597cf2477?auto=format&fit=crop&w=800&q=80",
      after_image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=800&q=80",
      stitch_count: 48500,
      format_types: "DST, EMB, PES",
      description: "Massive 14-inch jacket back design digitized for heavy leather vests. Enhanced Tatami fill density with cross-hatch underlay.",
      is_featured: true,
      created_at: "2026-07-23T11:00:00Z"
    }
  ];

  // ============================================================================
  // REST API ENDPOINTS (MIRRORING DJANGO REST FRAMEWORK PAYLOADS)
  // ============================================================================

  // Healthcheck
  app.get('/api/v1/health/', (req, res) => {
    res.json({
      status: "online",
      timestamp: Date.now() / 1000,
      latency_ms: 1.25,
      checks: {
        database: "healthy",
        cache_redis: "healthy"
      },
      service: "Embroidery Digitizing & Vector Design REST API v1.0",
      architecture: "Django 5.x + DRF + PostgreSQL + Redis"
    });
  });

  // Services
  app.get('/api/v1/services/', (req, res) => {
    const q = req.query.q ? String(req.query.q).toLowerCase() : '';
    let filtered = services.filter(s => s.is_active);
    if (q) {
      filtered = filtered.filter(s => s.name.toLowerCase().includes(q));
    }
    res.json({ success: true, count: filtered.length, data: filtered });
  });

  app.get('/api/v1/services/:slug/', (req, res) => {
    const item = services.find(s => s.slug === req.params.slug);
    if (!item) return res.status(404).json({ success: false, message: "Service not found" });
    res.json({ success: true, data: item });
  });

  app.post('/api/v1/services/', (req, res) => {
    const newService = {
      id: services.length + 1,
      name: req.body.name || "New Digitizing Service",
      slug: req.body.slug || `service-${Date.now()}`,
      starting_price: String(req.body.starting_price || "12.00"),
      icon: req.body.icon || "Scissors",
      short_description: req.body.short_description || "Custom digitizing service.",
      features: req.body.features || ["Fast Turnaround", "Free Revisions"],
      popular_types: req.body.popular_types || ["Left Chest", "Hat"],
      meta_title: req.body.meta_title || req.body.name,
      meta_description: req.body.meta_description || req.body.short_description,
      focus_keywords: req.body.focus_keywords || "digitizing",
      is_active: true,
      created_at: new Date().toISOString()
    };
    services.push(newService);
    res.status(201).json({ success: true, data: newService });
  });

  // Locations
  app.get('/api/v1/locations/', (req, res) => {
    res.json({ success: true, count: locations.length, data: locations });
  });

  app.post('/api/v1/locations/', (req, res) => {
    const city = req.body.city || "Houston";
    const state = req.body.state || "TX";
    const slug = req.body.slug || `${city.toLowerCase().replace(/\s+/g, '-')}-${state.toLowerCase()}`;
    const newLoc = { id: locations.length + 1, city, state, slug, is_active: true, created_at: new Date().toISOString() };
    locations.push(newLoc);
    res.status(201).json({ success: true, data: newLoc });
  });

  // Pages
  app.get('/api/v1/pages/', (req, res) => {
    res.json({ success: true, count: pageContents.length, data: pageContents });
  });

  app.get('/api/v1/pages/location-service/:loc_slug/:svc_slug/', (req, res) => {
    const { loc_slug, svc_slug } = req.params;
    const loc = locations.find(l => l.slug === loc_slug);
    const svc = services.find(s => s.slug === svc_slug);

    if (!loc || !svc) {
      return res.status(404).json({ success: false, message: "Location or Service target not found" });
    }

    const h1 = `Professional ${svc.name} in ${loc.city}, ${loc.state}`;
    const hero_sub = `Get premium custom embroidery digitizing and vector conversion services tailored for embroidery shops, apparel decorators, and businesses in ${loc.city}, ${loc.state}. Guaranteed 2-4 hour rush turnaround.`;

    const dynamicData = {
      id: null,
      page_type: "location_service",
      slug: `${loc_slug}-${svc_slug}`,
      h1,
      hero_subtitle: hero_sub,
      sections: [
        { type: "hero", title: h1, subtitle: hero_sub, cta_text: `Get Quote for ${loc.city}`, badge: "Local Express Service" },
        { type: "service_features", items: svc.features, starting_price: svc.starting_price },
        {
          type: "process_steps",
          steps: [
            { step: 1, title: "Upload Artwork", desc: "Send JPG, PNG, AI, or PDF logo file." },
            { step: 2, title: "Expert Digitizing", desc: `Our master digitizers craft stitch paths optimized for ${loc.city} embroidery shops.` },
            { step: 3, title: "Quality Audit", desc: "Virtual stitch preview run through Wilcom simulation." },
            { step: 4, title: "Instant Delivery", desc: "Download DST, PES, EMB files ready for machine." }
          ]
        }
      ],
      related_links: [
        { anchor: `All Services in ${loc.city}`, url: `/locations/${loc_slug}` },
        { anchor: `Vector Design in ${loc.city}`, url: `/pages/location-service/${loc_slug}/vector-art-redraw` }
      ],
      meta_title: `${svc.name} in ${loc.city}, ${loc.state} | Express Digitizing`,
      meta_description: `Top-rated ${svc.name} in ${loc.city}, ${loc.state}. High quality DST, EMB files, starting at $${svc.starting_price}.`,
      focus_keywords: `${svc.name} ${loc.city}, embroidery digitizing ${loc.city} ${loc.state}`,
      service: svc.id,
      location: loc.id,
      is_active: true
    };

    res.json({ success: true, data: dynamicData });
  });

  // Orders
  app.get('/api/v1/orders/', (req, res) => {
    res.json({ success: true, count: orders.length, data: orders });
  });

  app.post('/api/v1/orders/create/', (req, res) => {
    const stitches = parseInt(req.body.estimated_stitch_count) || 8000;
    const hours = parseInt(req.body.turnaround_hours) || 12;
    const speedMult = hours === 2 ? 1.5 : (hours === 4 ? 1.2 : 1.0);
    const calculatedPrice = (Math.max(10, (stitches / 1000) * 1.5 * speedMult)).toFixed(2);

    const newOrder = {
      id: orders.length + 1,
      order_number: `EMB-2026-${Math.floor(1000 + Math.random() * 9000)}`,
      customer_name: req.body.customer_name || "Valued Client",
      customer_email: req.body.customer_email || "client@example.com",
      phone: req.body.phone || "",
      service: req.body.service || 1,
      placement: req.body.placement || "left_chest",
      estimated_stitch_count: stitches,
      turnaround_hours: hours,
      format_requested: req.body.format_requested || "DST, PES, EMB",
      design_file_url: req.body.design_file_url || "https://images.unsplash.com/photo-1588850561407-ed78c282e89b?auto=format&fit=crop&w=800&q=80",
      notes: req.body.notes || "",
      status: "pending",
      price_quoted: calculatedPrice,
      created_at: new Date().toISOString()
    };

    orders.unshift(newOrder);
    res.status(201).json({
      success: true,
      message: `Digitizing order ${newOrder.order_number} submitted successfully!`,
      data: newOrder
    });
  });

  app.get('/api/v1/orders/track/:order_number/', (req, res) => {
    const order = orders.find(o => o.order_number.toLowerCase() === req.params.order_number.toLowerCase());
    if (!order) return res.status(404).json({ success: false, message: "Order number not found" });
    res.json({ success: true, data: order });
  });

  // Blogs
  app.get('/api/v1/blogs/', (req, res) => {
    res.json({ success: true, count: blogs.length, data: blogs });
  });

  // Portfolio
  app.get('/api/v1/portfolio/', (req, res) => {
    res.json({ success: true, count: portfolio.length, data: portfolio });
  });

  // Vite Middleware integration for production/dev
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Express server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer();
