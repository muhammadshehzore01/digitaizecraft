"use client";

import React from 'react';
import { useRouter } from 'next/navigation';
import Container from '../ui/Container';
import Card from '../ui/Card';
import Badge from '../ui/Badge';
import Button from '../ui/Button';
import { ArrowRight, Layers, Clock, CheckCircle2, Sparkles } from 'lucide-react';

export function Services({ services = [], onOpenQuote }) {
  const router = useRouter();

  const onNavigate = (url) => {
    router.push(url);
  };
  const displayServices = services.length > 0 ? services : [
    {
      name: "3D Puff Embroidery Digitizing",
      slug: "3d-puff-embroidery-digitizing",
      short_description: "Elevated, high-density foam digitizing engineered specifically for snapbacks, caps, and streetwear apparel.",
      starting_price: "$12.00",
      turnaround: "2-4 Hours",
      features: ["Custom foam density compensation", "Sharp edge locking to eliminate frayed foam", "Tajima & Barudan cap frame tested"]
    },
    {
      name: "Jacket Back & Large Format",
      slug: "jacket-back-embroidery-digitizing",
      short_description: "Full-scale back panel digitizing for biker jackets, varsity coats, uniform backs, and high-density artwork.",
      starting_price: "$25.00",
      turnaround: "4-8 Hours",
      features: ["Push-pull calculation for heavy fabrics", "Sequential color block sequence to cut thread trims", "Up to 18x18 inch large hoop format"]
    },
    {
      name: "Left Chest Logo Digitizing",
      slug: "left-chest-logo-digitizing",
      short_description: "Precision micro-lettering and crisp detail digitizing for corporate polo shirts, medical scrubs, and workwear.",
      starting_price: "$10.00",
      turnaround: "2-4 Hours",
      features: ["Micro-lettering tech down to 3mm", "Pique cotton & polyester anti-puckering", "Fast run time under 6 minutes"]
    },
    {
      name: "Cap & Hat Digitizing",
      slug: "cap-hat-digitizing",
      short_description: "Center-out, bottom-up digitizing sequences engineered specifically for curved cap hoops and structured fronts.",
      starting_price: "$12.00",
      turnaround: "2-4 Hours",
      features: ["Center-out sequence for hat frames", "6-panel seam jumping technology", "Flat-to-cap conversion included"]
    },
    {
      name: "Vector Artwork Tracing",
      slug: "vector-conversion-service",
      short_description: "High-precision manual vector tracing turning low-res PNG/JPG logos into crisp AI, EPS, SVG, and PDF graphics.",
      starting_price: "$8.00",
      turnaround: "2-4 Hours",
      features: ["100% manual node-by-node tracing", "Infinite resolution scaling", "Ready for DTF, vinyl & screen printing"]
    },
    {
      name: "Leather & Applique Patch",
      slug: "leather-applique-patch-digitizing",
      short_description: "Specialized laser-cut placement guides, fabric tackle-twill borders, and heavy leather embroidery files.",
      starting_price: "$15.00",
      turnaround: "4-6 Hours",
      features: ["Automatic machine placement stops", "Laser cut vector SVG file included", "Heavy leather needle pathing"]
    }
  ];

  return (
    <section className="py-20 bg-slate-50 border-b border-slate-200">
      <Container>
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <Badge variant="blue" icon={Layers}>Core Offerings</Badge>
          <h2 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
            Enterprise Embroidery <span className="gradient-accent">Digitizing Services</span>
          </h2>
          <p className="text-slate-600 text-sm sm:text-base">
            Every file is customized for your target fabric, thread weight, and commercial embroidery machine model.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {displayServices.map((service, idx) => (
            <Card key={idx} className="flex flex-col justify-between hover:border-blue-500/50 group">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <Badge variant="gold">{service.starting_price || "$10.00"}</Badge>
                  <span className="text-xs font-semibold text-slate-500 flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5 text-blue-600" />
                    {service.turnaround || "2-4 Hrs"}
                  </span>
                </div>

                <h3 className="text-xl font-bold text-slate-900 group-hover:text-blue-600 transition-colors">
                  {service.name}
                </h3>

                <p className="text-xs text-slate-600 leading-relaxed">
                  {service.short_description || service.description}
                </p>

                {service.features && (
                  <ul className="space-y-1.5 pt-2 text-xs text-slate-600 border-t border-slate-100">
                    {service.features.slice(0, 3).map((feat, fIdx) => (
                      <li key={fIdx} className="flex items-center gap-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                        <span className="truncate">{feat}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              <div className="pt-6 mt-6 border-t border-slate-100 flex items-center justify-between">
                <a 
                  href={`/services/${service.slug}`}
                  onClick={(e) => { e.preventDefault(); onNavigate(`/services/${service.slug}`); }}
                  className="text-xs font-bold text-blue-600 hover:text-blue-700 flex items-center gap-1"
                >
                  Explore Service <ArrowRight className="w-3.5 h-3.5" />
                </a>

                <Button variant="primary" size="sm" onClick={onOpenQuote} icon={Sparkles}>
                  Order File
                </Button>
              </div>
            </Card>
          ))}
        </div>
      </Container>
    </section>
  );
}

export default Services;




