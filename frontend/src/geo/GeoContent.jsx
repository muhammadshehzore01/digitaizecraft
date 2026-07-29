import React from 'react';
import { Container } from '../components/ui/Container';
import { Card } from '../components/ui/Card';
import { Cpu, CheckCircle2, Shield, Wrench, Zap, Layers } from 'lucide-react';

export function GeoContent({ location }) {
  const city = location?.city || "Los Angeles";
  const state = location?.state || "California";

  return (
    <section className="py-16 bg-white text-slate-800 border-b border-slate-200">
      <Container>
        <div className="max-w-4xl mx-auto space-y-12">
          {/* Main Content Article Body */}
          <div className="prose prose-slate max-w-none space-y-6 text-sm sm:text-base leading-relaxed text-slate-700">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
              Why Commercial Embroidery Shops in {city}, {state} Trust DigitizeCraft
            </h2>

            <p>
              The garment decorating market in <strong>{city}, {state}</strong> demands fast turnarounds, low stitch defect rates, and total fabric versatility. Whether your shop is producing 3D puff snapbacks for local streetwear labels, corporate left chest polo logos for executive apparel, or large format biker vest jacket backs, poor digitizing results in costly machine downtime, snapped needles, and ruined garments.
            </p>

            <p>
              At <strong>DigitizeCraft</strong>, we provide a dedicated white-label digitizing department tailored specifically to commercial embroiderers in <strong>{city}</strong>. Every file is manually digitized by senior embroidery engineers using Wilcom Embroidery Studio e4.5 and Hatch Digitizing systems—never automated auto-tracing software.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 my-8 not-prose">
              <Card className="border-l-4 border-l-blue-600 bg-slate-50/80">
                <h3 className="text-base font-bold text-slate-900 mb-2 flex items-center gap-2">
                  <Zap className="w-5 h-5 text-blue-600" />
                  Local {city} Production Turnaround
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  We operate around the clock to support {city} time zones. Submit your logo before leaving your shop, and your machine-ready DST file will be waiting in your inbox before your morning shift starts.
                </p>
              </Card>

              <Card className="border-l-4 border-l-emerald-600 bg-slate-50/80">
                <h3 className="text-base font-bold text-slate-900 mb-2 flex items-center gap-2">
                  <Shield className="w-5 h-5 text-emerald-600" />
                  100% Machine Test-Sew Guarantee
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  We don't just generate software files—we test-sew every digitized pattern on Tajima and Barudan heads to verify push-pull compensation, satin cap density, and lock stitches before delivery.
                </p>
              </Card>
            </div>

            <h3 className="text-xl sm:text-2xl font-bold text-slate-900 pt-4">
              Specialized Digitizing Solutions for {city} Apparel Decorators
            </h3>

            <p>
              Decorating garments in {city} involves a wide array of fabric types, from heavy 14oz denim jackets to thin moisture-wicking polyester athletic jerseys. Our digitizing engineers customize stitch parameters for your exact fabric target:
            </p>

            <ul className="space-y-3 my-6 not-prose">
              <li className="flex items-start gap-3 p-3 bg-slate-50 rounded-xl border border-slate-200/80">
                <CheckCircle2 className="w-5 h-5 text-blue-600 shrink-0 mt-0.5" />
                <div>
                  <strong className="text-sm font-bold text-slate-900">Structured Cap & Hat Digitizing:</strong>
                  <span className="text-xs text-slate-600 block">
                    Center-out, bottom-up stitch paths engineered specifically for 6-panel baseball caps and flexfit hats. Prevents center seam bunching in {city} hat shops.
                  </span>
                </div>
              </li>

              <li className="flex items-start gap-3 p-3 bg-slate-50 rounded-xl border border-slate-200/80">
                <CheckCircle2 className="w-5 h-5 text-blue-600 shrink-0 mt-0.5" />
                <div>
                  <strong className="text-sm font-bold text-slate-900">High-Density 3D Puff Foam:</strong>
                  <span className="text-xs text-slate-600 block">
                    Custom EVA foam slicing underlays and 0.18mm satin cap density to ensure clean raised embroidery without exposed foam edges or thread breaks.
                  </span>
                </div>
              </li>

              <li className="flex items-start gap-3 p-3 bg-slate-50 rounded-xl border border-slate-200/80">
                <CheckCircle2 className="w-5 h-5 text-blue-600 shrink-0 mt-0.5" />
                <div>
                  <strong className="text-sm font-bold text-slate-900">Micro-Lettering Corporate Logos:</strong>
                  <span className="text-xs text-slate-600 block">
                    Ultra-crisp text down to 3mm height for executive polos, workwear shirts, and medical scrubs in {city}, {state}.
                  </span>
                </div>
              </li>
            </ul>

            <h3 className="text-xl font-bold text-slate-900 pt-2">
              Supported Commercial Machinery in {city}
            </h3>
            <p>
              Our digitized files are fully compatible with all commercial and industrial multi-head embroidery machines operating in {city}, including <strong>Tajima, Barudan, SWF, Brother, Melco, ZSK, Happy, and Ricoma</strong>. Delivered with color sequence sheets, stitch count reports, and 100% free lifetime revisions.
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
}

export default GeoContent;
