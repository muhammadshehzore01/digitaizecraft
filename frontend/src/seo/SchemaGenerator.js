import { SITE_CONFIG } from '../lib/api/seo';

/**
 * Generates JSON-LD schema objects for maximum SEO coverage
 */

export function generateOrganizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${SITE_CONFIG.domain}/#organization`,
    "name": SITE_CONFIG.name,
    "legalName": SITE_CONFIG.legalName,
    "url": SITE_CONFIG.domain,
    "logo": SITE_CONFIG.logo,
    "contactPoint": [{
      "@type": "ContactPoint",
      "telephone": SITE_CONFIG.telephone,
      "contactType": "customer service",
      "email": SITE_CONFIG.email,
      "areaServed": "US",
      "availableLanguage": ["English", "Spanish"]
    }],
    "sameAs": [
      "https://facebook.com/digitizecraft",
      "https://instagram.com/digitizecraft",
      "https://linkedin.com/company/digitizecraft"
    ]
  };
}

export function generateLocalBusinessSchema(location) {
  if (!location) return generateOrganizationSchema();

  const city = location.city || "Los Angeles";
  const state = location.state || "CA";

  return {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": `${SITE_CONFIG.domain}/locations/${location.slug}/#localbusiness`,
    "name": `DigitizeCraft Embroidery Digitizing ${city}`,
    "image": location.hero_image || SITE_CONFIG.logo,
    "telephone": SITE_CONFIG.telephone,
    "email": SITE_CONFIG.email,
    "priceRange": "$$",
    "address": {
      "@type": "PostalAddress",
      "addressLocality": city,
      "addressRegion": state,
      "addressCountry": "US"
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": location.latitude || 34.0522,
      "longitude": location.longitude || -118.2437
    },
    "openingHoursSpecification": {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
      "opens": "00:00",
      "closes": "23:59"
    }
  };
}

export function generateServiceSchema(service) {
  if (!service) return null;

  return {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${SITE_CONFIG.domain}/services/${service.slug}/#service`,
    "name": service.name,
    "serviceType": "Embroidery Digitizing & Vector Conversion",
    "provider": {
      "@type": "Organization",
      "name": SITE_CONFIG.name,
      "url": SITE_CONFIG.domain
    },
    "description": service.short_description || service.description,
    "offers": {
      "@type": "Offer",
      "price": service.starting_price ? service.starting_price.replace('$', '') : "10.00",
      "priceCurrency": "USD",
      "availability": "https://schema.org/InStock"
    }
  };
}

export function generateFaqSchema(faqList) {
  if (!faqList || !Array.isArray(faqList) || faqList.length === 0) return null;

  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": faqList.map(faq => ({
      "@type": "Question",
      "name": faq.question,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": faq.answer
      }
    }))
  };
}

export function generateArticleSchema(blog) {
  if (!blog) return null;

  return {
    "@context": "https://schema.org",
    "@type": "Article",
    "@id": `${SITE_CONFIG.domain}/blogs/${blog.slug}/#article`,
    "headline": blog.title,
    "description": blog.excerpt,
    "image": [blog.featured_image],
    "datePublished": blog.published_at,
    "author": {
      "@type": "Person",
      "name": blog.author || "DigitizeCraft Master Digitizer"
    },
    "publisher": {
      "@type": "Organization",
      "name": SITE_CONFIG.name,
      "logo": {
        "@type": "ImageObject",
        "url": SITE_CONFIG.logo
      }
    }
  };
}

export function generateBreadcrumbSchema(items) {
  if (!items || !Array.isArray(items)) return null;

  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": items.map((item, index) => ({
      "@type": "ListItem",
      "position": index + 1,
      "name": item.name,
      "item": `${SITE_CONFIG.domain}${item.url}`
    }))
  };
}
