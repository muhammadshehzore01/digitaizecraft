import React from 'react';
import Container from '../ui/Container';
import Badge from '../ui/Badge';
import { Layers, ShieldCheck } from 'lucide-react';

export function Materials() {
  const materials = [
    { title: "Structured Cotton Caps", detail: "Center-out stitching sequence to prevent center seam bunching" },
    { title: "Pique Cotton Polo Shirts", detail: "Edge-walk underlays to stop fabric puckering around letter outlines" },
    { title: "Moisture-Wicking Polyester", detail: "Mesh grid underlays to lock stretchy athletic fibers during stitching" },
    { title: "Heavy Fleece & Hoodies", detail: "Raised Tatami density so stitches do not sink into plush fabric fleece" },
    { title: "Denim & Workwear Jackets", detail: "Heavy push-pull distortion correction for stiff canvas & denim" },
    { title: "Genuine Leather & Suede", detail: "Lower stitch density and sharp needle paths to prevent fabric tearing" }
  ];

  return (
    <section className="py-16 bg-slate-50 border-b border-slate-200">
      <Container>
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
          <Badge variant="emerald" icon={Layers}>Fabric Distortion Control</Badge>
          <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
            Calibrated For <span className="gradient-accent">Every Garment Fabric</span>
          </h2>
          <p className="text-slate-600 text-sm">
            Different fabrics stretch differently. Our digitizers calculate exact thread pull for your specific garment.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {materials.map((mat, idx) => (
            <div key={idx} className="p-5 rounded-2xl bg-white border border-slate-200 shadow-xs space-y-2">
              <div className="text-sm font-bold text-slate-900 flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-emerald-600" />
                {mat.title}
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">
                {mat.detail}
              </p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}

export default Materials;
