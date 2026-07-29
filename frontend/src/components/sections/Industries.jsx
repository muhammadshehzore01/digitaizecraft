"use client";

import React from 'react';
import Container from '../ui/Container';
import Card from '../ui/Card';
import Badge from '../ui/Badge';
import { Briefcase, Building2, Shirt, Scissors, Flame, ArrowRight } from 'lucide-react';

export function Industries({ onNavigate }) {
  const industries = [
    {
      title: "Commercial Embroidery Shops",
      slug: "embroidery-shops",
      icon: Building2,
      desc: "Contract digitizing for multi-head shops. Standardized Wilcom source files, batch wholesale rates, and guaranteed 2-4 hr turnarounds."
    },
    {
      title: "Clothing Brands & Streetwear",
      slug: "clothing-brands",
      icon: Flame,
      desc: "High-density 3D puff, oversized jacket backs, and retail-soft underlays designed for high-end streetwear drops and apparel lines."
    },
    {
      title: "Luxury Fashion Companies",
      slug: "fashion-companies",
      icon: Scissors,
      desc: "Complex metallic thread tuning, delicate silk underlays, and custom lace stitch paths for fashion runways and designer collections."
    },
    {
      title: "Sportswear & Team Uniforms",
      slug: "sportswear",
      icon: Shirt,
      desc: "Stretch-compensated digitizing for athletic mesh jerseys, tackle-twill appliques, and durable school crest emblems."
    }
  ];

  return (
    <section className="py-20 bg-white border-b border-slate-200">
      <Container>
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <Badge variant="blue" icon={Briefcase}>Industry Tailored</Badge>
          <h2 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
            Specialized Digitizing for Your <span className="gradient-accent">Exact Industry</span>
          </h2>
          <p className="text-slate-600 text-sm sm:text-base">
            We adapt thread density, underlays, and machine parameters to match your market requirements.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {industries.map((ind, idx) => {
            const Icon = ind.icon;
            return (
              <Card key={idx} className="flex flex-col justify-between hover:border-blue-500/50 group">
                <div className="space-y-4">
                  <div className="w-12 h-12 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center font-bold group-hover:bg-blue-600 group-hover:text-white transition-all duration-300">
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-lg font-bold text-slate-900 group-hover:text-blue-600 transition-colors">
                    {ind.title}
                  </h3>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    {ind.desc}
                  </p>
                </div>

                <div className="pt-6 mt-4 border-t border-slate-100">
                  <a
                    href={`/industries/${ind.slug}`}
                    onClick={(e) => { e.preventDefault(); onNavigate(`/industries/${ind.slug}`); }}
                    className="text-xs font-bold text-blue-600 hover:text-blue-700 flex items-center gap-1"
                  >
                    View Industry Solutions <ArrowRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </Card>
            );
          })}
        </div>
      </Container>
    </section>
  );
}

export default Industries;
