"use client";

import React from 'react';
import { Sparkles, ShieldCheck, Clock, Award, Zap, CheckCircle2, ArrowRight } from 'lucide-react';
import Container from '../ui/Container';
import Button from '../ui/Button';
import BeforeAfterSlider from '../ui/BeforeAfterSlider';

export function Hero({ onOpenQuote }) {
  return (
    <section className="relative bg-slate-950 text-white pt-12 pb-20 overflow-hidden border-b border-slate-800 bg-grid-pattern">
      <div className="absolute top-0 right-1/4 w-[500px] h-[500px] bg-blue-600/15 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-1/4 w-[400px] h-[400px] bg-indigo-600/15 rounded-full blur-3xl pointer-events-none" />

      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Column Text & CTAs */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/30 text-blue-400 text-xs font-semibold backdrop-blur-md">
              <Sparkles className="w-4 h-4 text-amber-300" />
              <span>USA's #1 Commercial Embroidery Digitizing Service</span>
            </div>

            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black tracking-tight text-white leading-[1.1]">
              Flawless Embroidery Digitizing <span className="gradient-accent">In 2 to 4 Hours.</span>
            </h1>

            <p className="text-slate-300 text-sm sm:text-base leading-relaxed max-w-2xl mx-auto lg:mx-0">
              Transform vector logos into production-ready Tajima & Barudan files. Guaranteed zero thread breaks, precise density compensation, and <strong>100% machine test-sewn proof reports</strong> before file delivery.
            </p>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
              <div className="p-3 rounded-2xl bg-slate-900/90 border border-slate-800 text-left">
                <div className="text-xl sm:text-2xl font-black text-blue-400">2 - 4 Hrs</div>
                <div className="text-[11px] text-slate-400 font-medium">Rush Delivery</div>
              </div>
              <div className="p-3 rounded-2xl bg-slate-900/90 border border-slate-800 text-left">
                <div className="text-xl sm:text-2xl font-black text-amber-400">$10.00</div>
                <div className="text-[11px] text-slate-400 font-medium">Starting Price</div>
              </div>
              <div className="p-3 rounded-2xl bg-slate-900/90 border border-slate-800 text-left">
                <div className="text-xl sm:text-2xl font-black text-emerald-400">100%</div>
                <div className="text-[11px] text-slate-400 font-medium">Test Sewn Proof</div>
              </div>
              <div className="p-3 rounded-2xl bg-slate-900/90 border border-slate-800 text-left">
                <div className="text-xl sm:text-2xl font-black text-indigo-400">150k+</div>
                <div className="text-[11px] text-slate-400 font-medium">Files Digitized</div>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 pt-4">
              <Button variant="gold" size="lg" onClick={onOpenQuote} icon={Zap}>
                Get Instant Quote & Upload Artwork
              </Button>
              <Button variant="outline" size="lg" onClick={onOpenQuote} icon={Clock}>
                2-4 Hr Rush Order
              </Button>
            </div>

            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 text-xs text-slate-400 pt-2">
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" /> Tajima DST & Wilcom EMB
              </span>
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" /> Free Unlimited Edits
              </span>
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" /> 1,200+ USA Shops Partnered
              </span>
            </div>
          </div>

          {/* Right Column Interactive Before/After Digitizing Preview */}
          <div className="lg:col-span-5 relative">
            <div className="space-y-3">
              <div className="text-xs font-semibold text-slate-400 text-center lg:text-left flex items-center justify-center lg:justify-start gap-1.5">
                <Sparkles className="w-4 h-4 text-blue-400" /> Slide to compare raw vector vs. digitized stitch preview:
              </div>
              <BeforeAfterSlider 
                beforeImage="https://images.unsplash.com/photo-1572375992501-4b0892d50c69?auto=format&fit=crop&w=800&q=80"
                afterImage="https://images.unsplash.com/photo-1588850561407-ed78c282e89b?auto=format&fit=crop&w=800&q=80"
                beforeLabel="Raw Vector Artwork"
                afterLabel="3D Puff Digitized Stitching"
              />
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

export default Hero;
