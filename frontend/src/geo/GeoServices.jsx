"use client";

import { useRouter } from 'next/navigation';
import React from 'react';
import { Container } from '../components/ui/Container';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Badge } from '../components/ui/Badge';
import { ArrowRight, Sparkles, Check, Clock } from 'lucide-react';

export function GeoServices({ location, services, onOpenQuote }) {
  const router = useRouter();

  const onNavigate = (url) => {
    router.push(url);
  };
  const city = location?.city || "Los Angeles";
  const displayServices = services && services.length > 0 ? services : [
    { name: "3D Puff Embroidery Digitizing", slug: "3d-puff-embroidery-digitizing", starting_price: "$12.00", turnaround: "2-4 Hours" },
    { name: "Jacket Back & Large Format", slug: "jacket-back-embroidery-digitizing", starting_price: "$25.00", turnaround: "4-8 Hours" },
    { name: "Left Chest Logo Digitizing", slug: "left-chest-logo-digitizing", starting_price: "$10.00", turnaround: "2-4 Hours" },
    { name: "Cap & Hat Center-Out", slug: "cap-hat-digitizing", starting_price: "$12.00", turnaround: "2-4 Hours" },
    { name: "Manual Vector Art Tracing", slug: "vector-conversion-service", starting_price: "$8.00", turnaround: "2-4 Hours" },
    { name: "Leather Patch Applique", slug: "leather-applique-patch-digitizing", starting_price: "$15.00", turnaround: "4-6 Hours" }
  ];

  return (
    <section className="py-16 bg-slate-50 border-b border-slate-200">
      <Container>
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
          <Badge variant="blue" icon={Sparkles}>Popular Services in {city}</Badge>
          <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
            Digitizing Services Engineered for <span className="gradient-accent">{city} Shops</span>
          </h2>
          <p className="text-slate-600 text-sm">
            Fast, reliable, and test-sewn embroidery files ready for your {city} embroidery machines.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {displayServices.map((srv, idx) => (
            <Card key={idx} className="flex flex-col justify-between hover:border-blue-500/50">
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <Badge variant="gold">{srv.starting_price || "$10.00"}</Badge>
                  <span className="text-xs text-slate-500 flex items-center gap-1 font-medium">
                    <Clock className="w-3.5 h-3.5 text-blue-600" /> {srv.turnaround || "2-4 Hrs"}
                  </span>
                </div>

                <h3 className="text-lg font-bold text-slate-900">{srv.name}</h3>
                <p className="text-xs text-slate-600 line-clamp-2">
                  {srv.short_description || `High-precision digitizing optimized for commercial production in ${city}.`}
                </p>

                <ul className="space-y-1.5 pt-2 text-xs text-slate-600">
                  <li className="flex items-center gap-2">
                    <Check className="w-3.5 h-3.5 text-emerald-600 shrink-0" /> Tajima DST + Wilcom EMB
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="w-3.5 h-3.5 text-emerald-600 shrink-0" /> Free Color Run Sequence Sheet
                  </li>
                </ul>
              </div>

              <div className="pt-6 mt-4 border-t border-slate-100 flex items-center justify-between">
                <a
                  href={`/services/${srv.slug}`}
                  onClick={(e) => { e.preventDefault(); onNavigate(`/services/${srv.slug}`); }}
                  className="text-xs font-bold text-blue-600 hover:text-blue-700 flex items-center gap-1"
                >
                  View Details <ArrowRight className="w-3.5 h-3.5" />
                </a>

                <Button variant="primary" size="sm" onClick={onOpenQuote}>
                  Order for {city}
                </Button>
              </div>
            </Card>
          ))}
        </div>
      </Container>
    </section>
  );
}

export default GeoServices;

