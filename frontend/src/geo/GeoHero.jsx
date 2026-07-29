"use client";

import React from 'react';
import { MapPin, ShieldCheck, Clock, Star, Zap, CheckCircle2 } from 'lucide-react';
import Button from '../components/ui/Button';

export function GeoHero({ location, onOpenQuote }) {
  const city = location?.city || "Los Angeles";
  const state = location?.state || "California";

  return (
    <section className="relative overflow-hidden bg-slate-950 text-white pt-12 pb-20 border-b border-slate-800 bg-grid-pattern">
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-1/3 w-80 h-80 bg-indigo-600/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/30 text-blue-400 text-xs font-semibold backdrop-blur-md">
              <MapPin className="w-4 h-4 text-amber-400" />
              <span>Dedicated Embroidery Digitizing Hub for {city}, {state}</span>
            </div>

            <h1 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight text-white leading-tight">
              Premier Embroidery Digitizing & Vector Service in <span className="gradient-accent">{city}, {state}</span>
            </h1>

            <p className="text-slate-300 text-sm sm:text-base leading-relaxed max-w-2xl">
              Powering {city} embroidery shops, apparel manufacturers, hat decorators, and promotional product suppliers with Tajima & Barudan compliant embroidery files in <strong>2 to 4 hours</strong>.
            </p>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-2">
              <div className="p-3 rounded-xl bg-slate-900/80 border border-slate-800 text-xs">
                <div className="font-bold text-white flex items-center gap-1.5">
                  <Clock className="w-4 h-4 text-blue-400" /> 2-4 Hr Rush
                </div>
                <div className="text-slate-400 text-[11px]">Local {city} time support</div>
              </div>

              <div className="p-3 rounded-xl bg-slate-900/80 border border-slate-800 text-xs">
                <div className="font-bold text-white flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-emerald-400" /> 100% Test Sewn
                </div>
                <div className="text-slate-400 text-[11px]">Zero thread break guarantee</div>
              </div>

              <div className="p-3 rounded-xl bg-slate-900/80 border border-slate-800 text-xs col-span-2 sm:col-span-1">
                <div className="font-bold text-white flex items-center gap-1.5">
                  <Star className="w-4 h-4 text-amber-400 fill-amber-400" /> 4.9/5 Rating
                </div>
                <div className="text-slate-400 text-[11px]">From 1,200+ USA shops</div>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-4 pt-4">
              <Button variant="primary" size="lg" onClick={onOpenQuote} icon={Zap}>
                Upload Logo for {city} Quote
              </Button>
              <div className="text-xs text-slate-400 flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                <span>Starts at $10.00 • Free Machine DST Included</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 relative">
            <div className="relative rounded-3xl overflow-hidden border border-slate-700/80 shadow-2xl group">
              <img 
                src={location?.hero_image || "https://images.unsplash.com/photo-1588850561407-ed78c282e89b?auto=format&fit=crop&w=1200&q=80"} 
                alt={`Embroidery digitizing service in ${city} ${state}`}
                className="w-full h-80 sm:h-96 object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent opacity-80" />
              <div className="absolute bottom-6 left-6 right-6 p-4 rounded-2xl glass-panel text-slate-900 text-xs space-y-1">
                <div className="font-bold text-sm text-slate-900">Local Delivery Hub: {city}</div>
                <div className="text-slate-600">Compatible with all local commercial multi-head machines.</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default GeoHero;
