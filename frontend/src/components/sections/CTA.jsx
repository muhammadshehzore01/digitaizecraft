"use client";

import React from 'react';
import Container from '../ui/Container';
import Button from '../ui/Button';
import { Zap, ShieldCheck, Clock, ArrowRight, Sparkles } from 'lucide-react';

export function CTA({ onOpenQuote }) {
  return (
    <section className="py-20 bg-gradient-to-br from-slate-950 via-slate-900 to-blue-950 text-white border-t border-slate-800 relative overflow-hidden bg-grid-pattern">
      <div className="absolute top-1/2 right-10 -translate-y-1/2 w-96 h-96 bg-blue-600/20 rounded-full blur-3xl pointer-events-none" />

      <Container>
        <div className="max-w-4xl mx-auto text-center space-y-6 relative z-10">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/30 text-blue-400 text-xs font-semibold backdrop-blur-md">
            <Sparkles className="w-4 h-4 text-amber-300" />
            <span>Ready for Today's Production Schedule?</span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-black tracking-tight text-white leading-tight">
            Upload Your Logo & Get Machine-Ready Digitizing <span className="gradient-accent">In 2 Hours</span>
          </h2>

          <p className="text-slate-300 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed">
            Join 1,200+ USA embroidery shops, clothing brands, and hat manufacturers. Get 100% test-sewn Tajima DST files with free unlimited revisions.
          </p>

          <div className="pt-4 flex flex-wrap items-center justify-center gap-4">
            <Button variant="gold" size="lg" onClick={onOpenQuote} icon={Zap}>
              Get Instant Quote & Upload Artwork
            </Button>
            <Button variant="outline" size="lg" onClick={onOpenQuote} icon={Clock}>
              2-4 Hr Rush Order
            </Button>
          </div>

          <div className="pt-6 flex flex-wrap items-center justify-center gap-6 text-xs text-slate-400">
            <span className="flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-emerald-400" /> 100% Stitch Quality Guarantee
            </span>
            <span className="flex items-center gap-1.5">
              <Clock className="w-4 h-4 text-blue-400" /> 24/7 Production Support
            </span>
          </div>
        </div>
      </Container>
    </section>
  );
}

export default CTA;
