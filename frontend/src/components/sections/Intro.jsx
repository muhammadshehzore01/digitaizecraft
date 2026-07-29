import React from 'react';
import Container from '../ui/Container';
import Card from '../ui/Card';
import Badge from '../ui/Badge';
import { ShieldCheck, Cpu, Award, Zap, CheckCircle2, SlidersHorizontal, RefreshCw } from 'lucide-react';

export function Intro() {
  const valueProps = [
    {
      icon: Cpu,
      title: "Wilcom Master Digitizing",
      desc: "Every file is engineered on Wilcom Studio e4.5 with custom density underlays, push-pull compensation, and stitch sequencing."
    },
    {
      icon: ShieldCheck,
      title: "100% Test-Sewn Guarantee",
      desc: "We test-sew your design on commercial multi-head machines before sending the file. Zero puckering or thread breaks."
    },
    {
      icon: Zap,
      title: "2-4 Hour Rush Turnaround",
      desc: "Instant delivery for urgent commercial production runs. Receive Tajima DST and Wilcom EMB source files fast."
    },
    {
      icon: RefreshCw,
      title: "Free Lifetime Revisions",
      desc: "Need thread tension adjustments or size tweaks for a new garment? Enjoy 100% free unlimited modifications."
    }
  ];

  return (
    <section className="py-20 bg-white border-b border-slate-200">
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-5 space-y-6">
            <Badge variant="blue" icon={Award}>The DigitizeCraft Advantage</Badge>
            <h2 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight leading-tight">
              Built Specifically For High-Volume <span className="gradient-accent">Embroidery Decorators</span>
            </h2>
            <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
              Outsourcing digitizing shouldn't feel like a gamble. DigitizeCraft serves as your dedicated white-label digitizing department. We understand that every minute your machine sits idle costs you money.
            </p>
            <div className="space-y-3 pt-2 text-sm text-slate-700">
              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                <span>Compatible with Tajima, Barudan, Brother, SWF, Melco, ZSK & Ricoma.</span>
              </div>
              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                <span>Includes color run order sequence sheets with thread pantone codes.</span>
              </div>
              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                <span>Wholesale rates starting at $10 flat for left chest and cap designs.</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
            {valueProps.map((item, idx) => {
              const Icon = item.icon;
              return (
                <Card key={idx} className="space-y-3 hover:border-blue-500/40">
                  <div className="w-12 h-12 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center font-bold">
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-base font-bold text-slate-900">{item.title}</h3>
                  <p className="text-xs text-slate-600 leading-relaxed">{item.desc}</p>
                </Card>
              );
            })}
          </div>
        </div>
      </Container>
    </section>
  );
}

export default Intro;
