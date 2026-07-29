"use client";

import { useRouter } from 'next/navigation';
import React from 'react';
import { Container } from '../components/ui/Container';
import { MapPin, Briefcase, Layers, ArrowUpRight } from 'lucide-react';

export function GeoLinks({ location }) {
  const router = useRouter();

  const onNavigate = (url) => {
    router.push(url);
  };
  const currentCity = location?.city || "Los Angeles";

  const nearbyLocations = [
    { name: "Los Angeles, CA", slug: "los-angeles-ca" },
    { name: "Houston, TX", slug: "austin-tx" },
    { name: "New York City, NY", slug: "new-york-ny" },
    { name: "Miami, FL", slug: "miami-fl" },
    { name: "Chicago, IL", slug: "illinois-chicago" },
    { name: "Atlanta, GA", slug: "georgia-atlanta" },
    { name: "Dallas, TX", slug: "texas-dallas" },
    { name: "Charlotte, NC", slug: "north-carolina-charlotte" },
  ];

  const popularServices = [
    { name: "3D Puff Hat Digitizing", slug: "3d-puff-embroidery-digitizing" },
    { name: "Jacket Back Digitizing", slug: "jacket-back-embroidery-digitizing" },
    { name: "Left Chest Logo Digitizing", slug: "left-chest-logo-digitizing" },
    { name: "Vector Art Tracing Service", slug: "vector-conversion-service" },
  ];

  return (
    <section className="py-12 bg-slate-900 text-slate-300 border-t border-slate-800">
      <Container>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-3 flex items-center gap-1.5">
              <MapPin className="w-4 h-4 text-blue-400" /> Nearby USA Embroidery Hubs
            </h4>
            <div className="grid grid-cols-2 gap-2 text-xs">
              {nearbyLocations.map((loc) => (
                <a
                  key={loc.slug}
                  href={`/locations/${loc.slug}`}
                  onClick={(e) => { e.preventDefault(); onNavigate(`/locations/${loc.slug}`); }}
                  className="p-2 rounded-lg bg-slate-800/80 hover:bg-blue-600 hover:text-white transition-colors truncate flex items-center justify-between"
                >
                  <span>{loc.name}</span>
                  <ArrowUpRight className="w-3 h-3 text-slate-500 hover:text-white" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-3 flex items-center gap-1.5">
              <Layers className="w-4 h-4 text-indigo-400" /> Digitizing Services
            </h4>
            <div className="space-y-2 text-xs">
              {popularServices.map((srv) => (
                <a
                  key={srv.slug}
                  href={`/services/${srv.slug}`}
                  onClick={(e) => { e.preventDefault(); onNavigate(`/services/${srv.slug}`); }}
                  className="block p-2 rounded-lg bg-slate-800/80 hover:bg-indigo-600 hover:text-white transition-colors"
                >
                  {srv.name}
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-3 flex items-center gap-1.5">
              <Briefcase className="w-4 h-4 text-emerald-400" /> Industry Partners
            </h4>
            <div className="space-y-2 text-xs">
              <a 
                href="/industries/embroidery-shops" 
                onClick={(e) => { e.preventDefault(); onNavigate('/industries/embroidery-shops'); }}
                className="block p-2 rounded-lg bg-slate-800/80 hover:bg-emerald-600 hover:text-white transition-colors"
              >
                Commercial Embroidery Shops
              </a>
              <a 
                href="/industries/clothing-brands" 
                onClick={(e) => { e.preventDefault(); onNavigate('/industries/clothing-brands'); }}
                className="block p-2 rounded-lg bg-slate-800/80 hover:bg-emerald-600 hover:text-white transition-colors"
              >
                Streetwear & Apparel Brands
              </a>
              <a 
                href="/industries/fashion-companies" 
                onClick={(e) => { e.preventDefault(); onNavigate('/industries/fashion-companies'); }}
                className="block p-2 rounded-lg bg-slate-800/80 hover:bg-emerald-600 hover:text-white transition-colors"
              >
                Fashion Houses & Designers
              </a>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

export default GeoLinks;

