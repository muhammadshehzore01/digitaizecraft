import React from 'react';
import Container from '../ui/Container';
import Badge from '../ui/Badge';
import { Upload, Cpu, CheckCircle, Download, ArrowRight, Sparkles } from 'lucide-react';

export function Process({ onOpenQuote }) {
  const steps = [
    {
      num: "01",
      icon: Upload,
      title: "1. Upload Your Artwork",
      desc: "Submit your logo or vector image (AI, EPS, SVG, PNG, JPG). Specify target garment fabric, placement size, and machine format."
    },
    {
      num: "02",
      icon: Cpu,
      title: "2. Master Wilcom Digitizing",
      desc: "Our senior embroidery engineers manually assign satin paths, tatami fills, and push-pull compensation calibrated for your fabric."
    },
    {
      num: "03",
      icon: CheckCircle,
      title: "3. Machine Test Sewing",
      desc: "We test-sew your file on commercial Tajima & Barudan multi-head machines to verify thread tension and zero thread breaks."
    },
    {
      num: "04",
      icon: Download,
      title: "4. Download Ready DST / EMB",
      desc: "Receive your production-ready embroidery files (DST, EMB, PES) in 2-4 hours along with thread color run sheets."
    }
  ];

  return (
    <section className="py-20 bg-slate-900 text-white border-b border-slate-800">
      <Container>
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <Badge variant="gold" icon={Sparkles}>Seamless Workflow</Badge>
          <h2 className="text-3xl sm:text-4xl font-black text-white tracking-tight">
            How Our Digitizing Process <span className="gradient-accent">Guarantees Perfection</span>
          </h2>
          <p className="text-slate-400 text-sm sm:text-base">
            4 simple steps turning artwork into flawless production embroidery.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((step, idx) => {
            const Icon = step.icon;
            return (
              <div 
                key={idx}
                className="relative p-6 rounded-2xl bg-slate-950 border border-slate-800 space-y-4 hover:border-blue-500/50 transition-all duration-300"
              >
                <div className="flex items-center justify-between">
                  <div className="w-10 h-10 rounded-xl bg-blue-600/20 text-blue-400 flex items-center justify-center font-bold">
                    <Icon className="w-5 h-5" />
                  </div>
                  <span className="text-3xl font-black text-slate-800">{step.num}</span>
                </div>

                <h3 className="text-base font-bold text-white">{step.title}</h3>
                <p className="text-xs text-slate-400 leading-relaxed">{step.desc}</p>
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}

export default Process;
