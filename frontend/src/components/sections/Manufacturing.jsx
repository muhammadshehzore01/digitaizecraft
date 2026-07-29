import React from 'react';
import Container from '../ui/Container';
import Badge from '../ui/Badge';
import { Cpu, CheckCircle2 } from 'lucide-react';

export function Manufacturing() {
  const machines = [
    { name: "Tajima Multi-Head", desc: "Native Tajima .DST format with needle sequence commands" },
    { name: "Barudan Commercial", desc: "Barudan DAT & DST files with automatic thread trim codes" },
    { name: "Brother Industrial", desc: "Brother PES & PEC format with accurate color palette matching" },
    { name: "SWF High-Speed", desc: "SWF SST format calibrated for fast stitching acceleration" },
    { name: "Melco EMT & EMT16", desc: "Melco EXP format with acti-feed tension compensation" },
    { name: "ZSK & Ricoma", desc: "Universal DST format with optimal tie-off lock stitches" }
  ];

  return (
    <section className="py-16 bg-white border-b border-slate-200">
      <Container>
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
          <Badge variant="blue" icon={Cpu}>Industrial Machine Compatibility</Badge>
          <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
            Engineered For Every Major <span className="gradient-accent">Commercial Machine</span>
          </h2>
          <p className="text-slate-600 text-sm">
            We format files specifically for your exact embroidery machine brand, hoop dimensions, and driver specs.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {machines.map((m, idx) => (
            <div key={idx} className="p-5 rounded-2xl bg-slate-50 border border-slate-200/80 flex items-start gap-3">
              <CheckCircle2 className="w-5 h-5 text-blue-600 shrink-0 mt-0.5" />
              <div>
                <h3 className="text-sm font-bold text-slate-900">{m.name}</h3>
                <p className="text-xs text-slate-500 mt-1">{m.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}

export default Manufacturing;
