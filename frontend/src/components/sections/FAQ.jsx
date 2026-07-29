"use client";

import React, { useState } from 'react';
import Container from '../ui/Container';
import Badge from '../ui/Badge';
import { HelpCircle, ChevronDown } from 'lucide-react';
import JsonLd from '../../seo/JsonLd';
import { generateFaqSchema } from '../../seo/SchemaGenerator';

export function FAQ() {
  const [openIdx, setOpenIdx] = useState(0);

  const faqs = [
    {
      question: "What is the standard turnaround time for embroidery digitizing?",
      answer: "Our standard turnaround time is 2 to 4 hours. For commercial shops with urgent rush jobs, we offer expedited 2-hour priority delivery 24/7/365."
    },
    {
      question: "Which machine file formats will I receive?",
      answer: "You will receive Tajima (.DST), Wilcom (.EMB), Barudan (.DAT), Brother (.PES), Melco (.EXP), Pulse (.PXF), and Janome (.JEF). You also receive the master Wilcom EMB source file for free."
    },
    {
      question: "How do you ensure files won't pucker or break threads on my machines?",
      answer: "Every design is manually digitized by senior engineers using Wilcom Studio e4.5 with fabric distortion compensation. We test-sew files on commercial Tajima & Barudan multi-head machines before file dispatch."
    },
    {
      question: "What is your revision policy if I need a size or thread tweak?",
      answer: "All revisions, size scaling (up to 20%), stitch density adjustments, and format changes are 100% free of charge with unlimited lifetime support."
    },
    {
      question: "Do you offer wholesale contract pricing for commercial embroidery shops?",
      answer: "Yes! We partner with over 1,200 USA commercial embroidery shops. We offer high-volume batch accounts starting at wholesale flat rates per design."
    }
  ];

  const faqSchema = generateFaqSchema(faqs);

  return (
    <section className="py-20 bg-slate-50 border-b border-slate-200">
      <JsonLd schema={faqSchema} />
      <Container>
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-12 space-y-3">
            <Badge variant="blue" icon={HelpCircle}>Clear Answers</Badge>
            <h2 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
              Frequently Asked <span className="gradient-accent">Questions</span>
            </h2>
            <p className="text-slate-600 text-sm">
              Everything you need to know about our embroidery digitizing & vector tracing services.
            </p>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, idx) => {
              const isOpen = openIdx === idx;
              return (
                <div 
                  key={idx}
                  className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-xs transition-all duration-200"
                >
                  <button
                    onClick={() => setOpenIdx(isOpen ? -1 : idx)}
                    className="w-full text-left p-5 flex items-center justify-between gap-4 font-bold text-slate-900 text-sm sm:text-base hover:text-blue-600 transition-colors"
                  >
                    <span>{faq.question}</span>
                    <ChevronDown className={`w-5 h-5 text-slate-400 shrink-0 transition-transform duration-200 ${isOpen ? 'rotate-180 text-blue-600' : ''}`} />
                  </button>

                  {isOpen && (
                    <div className="px-5 pb-5 pt-1 text-xs sm:text-sm text-slate-600 border-t border-slate-100 leading-relaxed">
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

export default FAQ;

