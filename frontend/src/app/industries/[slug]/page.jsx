// D:\digitaizecraft\frontend\src\app\industries\[slug]\page.jsx
"use client";

import React, { useState, useEffect } from 'react';
import Metadata from '../../../seo/Metadata';
import BreadcrumbSchema from '../../../seo/BreadcrumbSchema';
import { getIndustryBySlug } from '../../../lib/api/pages';

import Container from '../../../components/ui/Container';
import Card from '../../../components/ui/Card';
import Badge from '../../../components/ui/Badge';
import Button from '../../../components/ui/Button';
import Process from '../../../components/sections/Process';
import Services from '../../../components/sections/Services';
import FAQ from '../../../components/sections/FAQ';
import CTA from '../../../components/sections/CTA';

import { Briefcase, AlertTriangle, CheckCircle2, Zap, ArrowRight, ShieldCheck } from 'lucide-react';

export function IndustryPage({ slug = 'embroidery-shops', onOpenQuote, onNavigate }) {
  const [industry, setIndustry] = useState(null);

  useEffect(() => {
    async function fetchData() {
      const ind = await getIndustryBySlug(slug);
      setIndustry(ind);
    }
    fetchData();
  }, [slug]);

  if (!industry) return <div className="py-20 text-center text-slate-500">Loading industry insights...</div>;

  const problems =
    industry?.sections?.find(section => section.type === "problems")?.items || [];

  const solutions =
    industry?.sections?.find(section => section.type === "solutions")?.items || [];

  const breadcrumbs = [
    { name: "Home", url: "/" },
    { name: "Industries", url: "/industries" },
    { name: industry.title, url: `/industries/${industry.slug}` }
  ];

  return (
    <>
      <Metadata 
        title={industry.meta_title || `${industry.title} | DigitizeCraft`}
        description={industry.meta_description || industry.excerpt}
        image={industry.hero_image}
        canonical={`/industries/${industry.slug}`}
      />

      <section className="bg-slate-950 text-white pt-12 pb-16 border-b border-slate-800 bg-grid-pattern">
        <Container>
          <BreadcrumbSchema items={breadcrumbs} />

          <div className="max-w-4xl mx-auto text-center space-y-6 pt-4">
            <Badge variant="purple" icon={Briefcase}>Industry Tailored Digitizing</Badge>
            <h1 className="text-3xl sm:text-5xl font-black text-white tracking-tight leading-tight">
              {industry.h1 || industry.title}
            </h1>
            <p className="text-slate-300 text-sm sm:text-base leading-relaxed max-w-2xl mx-auto">
              {industry.hero_subtitle || industry.excerpt}
            </p>
            <div className="pt-2 flex justify-center gap-4">
              <Button variant="primary" size="lg" onClick={onOpenQuote} icon={Zap}>
                Get Industry Specific Quote
              </Button>
            </div>
          </div>
        </Container>
      </section>

      {/* Problems vs Solutions */}
      <section className="py-16 bg-white border-b border-slate-200">
        <Container>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="p-8 rounded-3xl bg-rose-50/50 border border-rose-200/80 space-y-4">
              <h2 className="text-xl font-bold text-rose-950 flex items-center gap-2">
                <AlertTriangle className="w-5 h-5 text-rose-600" />
                Industry Challenges You Face
              </h2>
              <ul className="space-y-3 text-xs sm:text-sm text-slate-700">
                {problems.map((p, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <span className="text-rose-500 font-bold">•</span>
                    <span>{p}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="p-8 rounded-3xl bg-emerald-50/50 border border-emerald-200/80 space-y-4">
              <h2 className="text-xl font-bold text-emerald-950 flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                How DigitizeCraft Solves It
              </h2>
              <ul className="space-y-3 text-xs sm:text-sm text-slate-700">
                {solutions.map((s, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    <span>{s}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Container>
      </section>

      <Services onNavigate={onNavigate} onOpenQuote={onOpenQuote} />
      <Process onOpenQuote={onOpenQuote} />
      <FAQ />
      <CTA onOpenQuote={onOpenQuote} />
    </>
  );
}

export default IndustryPage;

