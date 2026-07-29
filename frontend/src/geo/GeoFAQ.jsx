"use client";

import React, { useState } from 'react';
import { Container } from '../components/ui/Container';
import { ChevronDown, HelpCircle } from 'lucide-react';
import JsonLd from '../seo/JsonLd';
import { generateFaqSchema } from '../seo/SchemaGenerator';

export function GeoFAQ({ location }) {
  const city = location?.city || "Los Angeles";
  const state = location?.state || "California";
  const [openIndex, setOpenIndex] = useState(0);

  const faqs = [
    {
      question: `How fast can I receive my digitized embroidery file in ${city}, ${state}?`,
      answer: `Our standard turnaround time is 2 to 4 hours. If you have an urgent rush order for your ${city} shop, we offer expedited 2-hour priority delivery 24/7.`
    },
    {
      question: `What embroidery machine file formats do you deliver for ${city} shops?`,
      answer: `We deliver all major commercial machine formats including Tajima (.DST), Wilcom (.EMB), Barudan (.DAT/.DST), Brother (.PES), Melco (.EXP), Pulse (.PXF), and Janome (.JEF). You also receive a Wilcom EMB master source file for easy editing.`
    },
    {
      question: `What if the digitized file needs size adjustments or stitch tweaks for my ${city} client?`,
      answer: `All edits, minor size resizes (up to 20%), thread density tweaks, and color changes are 100% free of charge with unlimited revisions.`
    },
    {
      question: `Do you offer 3D Puff cap digitizing specifically for ${city} hat shops?`,
      answer: `Yes! We specialize in 3D foam puff digitizing with specialized EVA foam slicing underlays and satin top-caps engineered for curved hat frames.`
    }
  ];

  const faqSchema = generateFaqSchema(faqs);

  return (
    <section className="py-16 bg-white border-b border-slate-200">
      <JsonLd schema={faqSchema} />
      <Container>
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-10 space-y-2">
            <span className="text-xs font-bold text-blue-600 uppercase tracking-widest flex items-center justify-center gap-1.5">
              <HelpCircle className="w-4 h-4" /> Frequently Asked Questions
            </span>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900">
              Digitizing FAQs for <span className="gradient-accent">{city}, {state}</span>
            </h2>
          </div>

          <div className="space-y-3">
            {faqs.map((faq, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div 
                  key={idx}
                  className="border border-slate-200 rounded-2xl overflow-hidden transition-all duration-200 bg-slate-50/50"
                >
                  <button
                    onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                    className="w-full text-left p-5 flex items-center justify-between gap-4 font-bold text-slate-900 text-sm sm:text-base hover:text-blue-600 transition-colors"
                  >
                    <span>{faq.question}</span>
                    <ChevronDown className={`w-5 h-5 text-slate-400 shrink-0 transition-transform duration-200 ${isOpen ? 'rotate-180 text-blue-600' : ''}`} />
                  </button>

                  {isOpen && (
                    <div className="px-5 pb-5 pt-1 text-xs sm:text-sm text-slate-600 border-t border-slate-200/60 leading-relaxed bg-white">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </Container>
    </section>
  );
}

export default GeoFAQ;

