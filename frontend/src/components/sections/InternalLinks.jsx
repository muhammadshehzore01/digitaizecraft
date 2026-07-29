"use client";

import React from 'react';
import Container from '../ui/Container';
import { MapPin, Briefcase, Layers, FileCode } from 'lucide-react';

export function InternalLinks({ onNavigate }) {
  const serviceLinks = [
    { name: "3D Puff Embroidery Digitizing", slug: "3d-puff-embroidery-digitizing" },
    { name: "Jacket Back Digitizing", slug: "jacket-back-embroidery-digitizing" },
    { name: "Left Chest Logo Digitizing", slug: "left-chest-logo-digitizing" },
    { name: "Cap & Hat Frame Digitizing", slug: "cap-hat-digitizing" },
    { name: "Vector Art Tracing Service", slug: "vector-conversion-service" },
    { name: "Leather Patch Applique", slug: "leather-applique-patch-digitizing" }
  ];

  const topCities = [
    { name: "Los Angeles, CA", slug: "los-angeles-ca" },
    { name: "Houston, TX", slug: "austin-tx" },
    { name: "New York City, NY", slug: "new-york-ny" },
    { name: "Miami, FL", slug: "miami-fl" },
    { name: "Chicago, IL", slug: "illinois-chicago" },
    { name: "Atlanta, GA", slug: "georgia-atlanta" },
    { name: "Dallas, TX", slug: "texas-dallas" },
    { name: "Charlotte, NC", slug: "north-carolina-charlotte" },
  ];

  const industryLinks = [
    { name: "Commercial Embroidery Shops", slug: "embroidery-shops" },
    { name: "Apparel & Clothing Brands", slug: "clothing-brands" },
    { name: "Fashion Houses & Designers", slug: "fashion-companies" },
    { name: "Sportswear Team Uniforms", slug: "sportswear" }
  ];

  return (
    <section className="py-12 bg-slate-100 border-t border-slate-200">
      <Container>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-xs text-slate-600">
          <div>
            <h4 className="font-bold text-slate-900 uppercase tracking-wider mb-3 flex items-center gap-1.5">
              <Layers className="w-4 h-4 text-blue-600" /> Core Services
            </h4>
            <ul className="space-y-1.5">
              {serviceLinks.map((s) => (
                <li key={s.slug}>
                  <a 
                    href={`/services/${s.slug}`}
                    onClick={(e) => { e.preventDefault(); onNavigate(`/services/${s.slug}`); }}
                    className="hover:text-blue-600 transition-colors"
                  >
                    {s.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-slate-900 uppercase tracking-wider mb-3 flex items-center gap-1.5">
              <MapPin className="w-4 h-4 text-indigo-600" /> Top USA Embroidery Hubs
            </h4>
            <div className="grid grid-cols-2 gap-1.5">
              {topCities.map((c) => (
                <a 
                  key={c.slug}
                  href={`/locations/${c.slug}`}
                  onClick={(e) => { e.preventDefault(); onNavigate(`/locations/${c.slug}`); }}
                  className="hover:text-blue-600 transition-colors truncate"
                >
                  {c.name}
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-bold text-slate-900 uppercase tracking-wider mb-3 flex items-center gap-1.5">
              <Briefcase className="w-4 h-4 text-emerald-600" /> Target Markets
            </h4>
            <ul className="space-y-1.5">
              {industryLinks.map((i) => (
                <li key={i.slug}>
                  <a 
                    href={`/industries/${i.slug}`}
                    onClick={(e) => { e.preventDefault(); onNavigate(`/industries/${i.slug}`); }}
                    className="hover:text-blue-600 transition-colors"
                  >
                    {i.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Container>
    </section>
  );
}

export default InternalLinks;
