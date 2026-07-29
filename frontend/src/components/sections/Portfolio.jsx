"use client";

import React, { useState } from 'react';
import Container from '../ui/Container';
import Badge from '../ui/Badge';
import Card from '../ui/Card';
import Button from '../ui/Button';
import BeforeAfterSlider from '../ui/BeforeAfterSlider';
import { Image, Sparkles, ArrowRight, Eye } from 'lucide-react';

export function Portfolio({ portfolio = [], onNavigate, onOpenQuote }) {
  const [filter, setFilter] = useState('all');

  const displayItems = portfolio.length > 0 ? portfolio : [
    {
      id: 201,
      title: "Apex Streetwear 3D Puff Snapback",
      slug: "apex-streetwear-3d-puff-snapback",
      before_image: "https://images.unsplash.com/photo-1572375992501-4b0892d50c69?auto=format&fit=crop&w=800&q=80",
      after_image: "https://images.unsplash.com/photo-1588850561407-ed78c282e89b?auto=format&fit=crop&w=800&q=80",
      description: "Multi-layered 3D EVA foam digitizing for custom high-end streetwear snapback hat.",
      stitch_count: "14,820 Stitches",
      color_count: "3 Colors",
      category: "3d-puff"
    },
    {
      id: 202,
      title: "Valkyrie Motorcycle Club Biker Jacket Back",
      slug: "valkyrie-motorcycle-club-biker-jacket-back",
      before_image: "https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?auto=format&fit=crop&w=800&q=80",
      after_image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=800&q=80",
      description: "Full-size 15x16 inch biker vest jacket back digitizing with Tatami shading.",
      stitch_count: "86,400 Stitches",
      color_count: "6 Colors",
      category: "jacket-back"
    },
    {
      id: 203,
      title: "Global Tech Enterprise Left Chest Polo Logo",
      slug: "global-tech-enterprise-left-chest-polo-logo",
      before_image: "https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&w=800&q=80",
      after_image: "https://images.unsplash.com/photo-1618354691373-d851c5c3a990?auto=format&fit=crop&w=800&q=80",
      description: "Micro-lettered corporate logo digitized specifically for pique knit cotton polo shirts.",
      stitch_count: "6,250 Stitches",
      color_count: "2 Colors",
      category: "left-chest"
    }
  ];

  const filtered = filter === 'all' ? displayItems : displayItems.filter(i => i.category === filter);

  return (
    <section className="py-20 bg-white border-b border-slate-200">
      <Container>
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
          <Badge variant="purple" icon={Image}>Real Test-Sew Portfolio</Badge>
          <h2 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
            See The <span className="gradient-accent">Stitch Quality</span> Yourself
          </h2>
          <p className="text-slate-600 text-sm">
            Drag the comparison slider on any sample to see vector artwork transformed into high-density embroidery.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-2 pt-4">
            <button 
              onClick={() => setFilter('all')}
              className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-colors ${filter === 'all' ? 'bg-blue-600 text-white' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'}`}
            >
              All Works
            </button>
            <button 
              onClick={() => setFilter('3d-puff')}
              className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-colors ${filter === '3d-puff' ? 'bg-blue-600 text-white' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'}`}
            >
              3D Puff Hats
            </button>
            <button 
              onClick={() => setFilter('jacket-back')}
              className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-colors ${filter === 'jacket-back' ? 'bg-blue-600 text-white' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'}`}
            >
              Jacket Backs
            </button>
            <button 
              onClick={() => setFilter('left-chest')}
              className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-colors ${filter === 'left-chest' ? 'bg-blue-600 text-white' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'}`}
            >
              Left Chest Polos
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {filtered.map((item, idx) => (
            <Card key={idx} className="flex flex-col justify-between p-4 space-y-4">
              <BeforeAfterSlider 
                beforeImage={item.before_image}
                afterImage={item.after_image}
                beforeLabel="Raw Vector"
                afterLabel="Digitized Stitch"
              />

              <div className="space-y-2 px-2">
                <div className="flex items-center justify-between text-xs text-slate-500">
                  <Badge variant="blue">{item.stitch_count}</Badge>
                  <span className="font-medium text-slate-700">{item.color_count}</span>
                </div>

                <h3 className="text-base font-bold text-slate-900">{item.title}</h3>
                <p className="text-xs text-slate-600 leading-relaxed">{item.description}</p>
              </div>

              <div className="pt-3 border-t border-slate-100 flex items-center justify-between px-2">
                <a
                  href={`/portfolio/${item.slug}`}
                  onClick={(e) => { e.preventDefault(); onNavigate(`/portfolio/${item.slug}`); }}
                  className="text-xs font-bold text-blue-600 hover:text-blue-700 flex items-center gap-1"
                >
                  Inspect File Specs <ArrowRight className="w-3.5 h-3.5" />
                </a>

                <Button variant="primary" size="sm" onClick={onOpenQuote}>
                  Order Similar
                </Button>
              </div>
            </Card>
          ))}
        </div>
      </Container>
    </section>
  );
}

export default Portfolio;

