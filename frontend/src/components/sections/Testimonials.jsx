import React from 'react';
import Container from '../ui/Container';
import Card from '../ui/Card';
import Badge from '../ui/Badge';
import { Star, ShieldCheck, Quote } from 'lucide-react';

export function Testimonials() {
  const reviews = [
    {
      name: "Mark Henderson",
      role: "Owner, Apex Embroidery LA",
      city: "Los Angeles, CA",
      comment: "DigitizeCraft transformed our shop production. Their 3D puff cap digitizing stitches cleaner than any in-house digitizer we've hired. Zero thread breaks on our Tajima heads.",
      rating: 5
    },
    {
      name: "Sarah Jenkins",
      role: "Production Director, LoneStar Apparel",
      city: "Houston, TX",
      comment: "The 2-4 hour turnaround is a lifesaver for rush orders. We send complex 80k-stitch jacket back designs and get flawless DST files back before our morning shift starts.",
      rating: 5
    },
    {
      name: "Carlos Rodriguez",
      role: "Head Decorator, Empire Streetwear",
      city: "New York City, NY",
      comment: "Their left chest logo micro-lettering is exceptionally clean. Even 3mm text on Dri-FIT polyester stays perfectly sharp without any fabric puckering.",
      rating: 5
    }
  ];

  return (
    <section className="py-20 bg-white border-b border-slate-200">
      <Container>
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <Badge variant="gold" icon={Star}>Verified Shop Reviews</Badge>
          <h2 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
            Trusted By 1,200+ <span className="gradient-accent">USA Embroidery Shops</span>
          </h2>
          <p className="text-slate-600 text-sm">
            Hear from commercial shop owners and apparel decorators using DigitizeCraft every day.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {reviews.map((rev, idx) => (
            <Card key={idx} className="flex flex-col justify-between space-y-4 relative">
              <Quote className="w-8 h-8 text-blue-100 absolute top-4 right-4" />
              <div className="space-y-3 relative z-10">
                <div className="flex items-center gap-1 text-amber-400">
                  {[...Array(rev.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-400" />
                  ))}
                </div>
                <p className="text-xs sm:text-sm text-slate-700 italic leading-relaxed">
                  "{rev.comment}"
                </p>
              </div>

              <div className="pt-4 border-t border-slate-100">
                <div className="font-bold text-slate-900 text-sm">{rev.name}</div>
                <div className="text-xs text-blue-600 font-medium">{rev.role}</div>
                <div className="text-[11px] text-slate-400">{rev.city}</div>
              </div>
            </Card>
          ))}
        </div>
      </Container>
    </section>
  );
}

export default Testimonials;
