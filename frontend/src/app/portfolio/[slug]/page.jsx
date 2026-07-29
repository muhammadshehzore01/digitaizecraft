"use client";

import React, { useState, useEffect } from 'react';
import Metadata from '../../../seo/Metadata';
import BreadcrumbSchema from '../../../seo/BreadcrumbSchema';
import { getPortfolioBySlug } from '../../../lib/api/portfolio';

import Container from '../../../components/ui/Container';
import Badge from '../../../components/ui/Badge';
import Card from '../../../components/ui/Card';
import Button from '../../../components/ui/Button';
import BeforeAfterSlider from '../../../components/ui/BeforeAfterSlider';
import Process from '../../../components/sections/Process';
import CTA from '../../../components/sections/CTA';

import { Image, CheckCircle2, Zap, ArrowRight, Layers, FileCode } from 'lucide-react';

export function PortfolioDetailPage({ slug = 'apex-streetwear-3d-puff-snapback', onOpenQuote, onNavigate }) {
  const [item, setItem] = useState(null);

  useEffect(() => {
    async function fetchData() {
      const data = await getPortfolioBySlug(slug);
      setItem(data);
    }
    fetchData();
  }, [slug]);

  if (!item) return <div className="py-20 text-center text-slate-500">Loading portfolio inspection...</div>;

  const breadcrumbs = [
    { name: "Home", url: "/" },
    { name: "Portfolio", url: "/portfolio" },
    { name: item.title, url: `/portfolio/${item.slug}` }
  ];

  return (
    <>
      <Metadata 
        title={`${item.title} | Digitized Stitch Proof`}
        description={item.description}
        image={item.after_image}
        canonical={`/portfolio/${item.slug}`}
      />

      <section className="bg-slate-950 text-white pt-12 pb-16 border-b border-slate-800 bg-grid-pattern">
        <Container>
          <BreadcrumbSchema items={breadcrumbs} />

          <div className="max-w-4xl mx-auto space-y-6 pt-4 text-center">
            <Badge variant="gold" icon={Image}>Stitch Proof Inspection Report</Badge>
            <h1 className="text-3xl sm:text-5xl font-black text-white tracking-tight leading-tight">
              {item.title}
            </h1>
            <p className="text-slate-300 text-sm sm:text-base leading-relaxed max-w-2xl mx-auto">
              {item.description}
            </p>
          </div>
        </Container>
      </section>

      {/* Before/After Inspection & Technical Specs */}
      <section className="py-16 bg-white border-b border-slate-200">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7 space-y-4">
              <h2 className="text-xl font-bold text-slate-900 mb-2">Interactive Digitizing Inspection</h2>
              <BeforeAfterSlider 
                beforeImage={item.before_image}
                afterImage={item.after_image}
                beforeLabel="Original Vector Logo"
                afterLabel="Digitized Stitch Proof"
              />
            </div>

            <div className="lg:col-span-5 space-y-6">
              <Card className="space-y-4 bg-slate-50">
                <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                  <FileCode className="w-5 h-5 text-blue-600" /> Technical Digitizing Specs
                </h3>

                <div className="space-y-3 text-xs text-slate-700">
                  <div className="flex items-center justify-between p-2.5 bg-white rounded-xl border border-slate-200">
                    <span className="text-slate-500 font-medium">Stitch Count:</span>
                    <span className="font-bold text-slate-900">{item.stitch_count}</span>
                  </div>

                  <div className="flex items-center justify-between p-2.5 bg-white rounded-xl border border-slate-200">
                    <span className="text-slate-500 font-medium">Color Palette:</span>
                    <span className="font-bold text-slate-900">{item.color_count}</span>
                  </div>

                  <div className="flex items-center justify-between p-2.5 bg-white rounded-xl border border-slate-200">
                    <span className="text-slate-500 font-medium">Formats Included:</span>
                    <span className="font-bold text-blue-600">{item.file_formats?.join(', ')}</span>
                  </div>
                </div>

                <div className="pt-2">
                  <Button variant="primary" size="lg" className="w-full" onClick={onOpenQuote} icon={Zap}>
                    Order Similar Digitizing File
                  </Button>
                </div>
              </Card>
            </div>
          </div>
        </Container>
      </section>

      <Process onOpenQuote={onOpenQuote} />
      <CTA onOpenQuote={onOpenQuote} />
    </>
  );
}

export default PortfolioDetailPage;
