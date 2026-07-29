"use client";

import React from 'react';
import { Cpu, Phone, Mail, MapPin, ShieldCheck, Award, ArrowRight, CheckCircle2 } from 'lucide-react';

export function Footer({ onNavigate }) {
  const serviceLinks = [
    { name: "3D Puff Embroidery Digitizing", slug: "3d-puff-embroidery-digitizing" },
    { name: "Jacket Back Digitizing", slug: "jacket-back-embroidery-digitizing" },
    { name: "Left Chest Logo Digitizing", slug: "left-chest-logo-digitizing" },
    { name: "Cap & Hat Frame Digitizing", slug: "cap-hat-digitizing" },
    { name: "Vector Art Tracing Service", slug: "vector-conversion-service" },
    { name: "Leather Patch Applique", slug: "leather-applique-patch-digitizing" },
  ];

  const locationLinks = [
    { name: "Los Angeles, CA", slug: "los-angeles-ca" },
    { name: "Houston, TX", slug: "austin-tx" },
    { name: "New York City, NY", slug: "new-york-ny" },
    { name: "Miami, FL", slug: "miami-fl" },
    { name: "Chicago, IL", slug: "illinois-chicago" },
    { name: "Atlanta, GA", slug: "georgia-atlanta" },
    { name: "Dallas, TX", slug: "texas-dallas" },
    { name: "Charlotte, NC", slug: "north-carolina-charlotte" },
  ];

  const industryLinks = [
    { name: "Commercial Embroidery Shops", slug: "embroidery-shops" },
    { name: "Apparel & Clothing Brands", slug: "clothing-brands" },
    { name: "Luxury Fashion Companies", slug: "fashion-companies" },
    { name: "Sportswear Uniforms", slug: "sportswear" },
  ];

  const formats = ["Tajima (.DST)", "Wilcom (.EMB)", "Barudan (.DAT)", "Brother (.PES)", "Melco (.EXP)", "Pulse (.PXF)", "Adobe (.AI)", "Vector (.EPS/.SVG)"];

  return (
    <footer className="bg-slate-950 text-slate-300 pt-16 pb-12 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Main Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
          {/* Brand Info */}
          <div className="lg:col-span-2 space-y-4">
            <a href="/" onClick={(e) => { e.preventDefault(); onNavigate('/'); }} className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-blue-600 flex items-center justify-center text-white shadow-md">
                <Cpu className="w-6 h-6 text-white" />
              </div>
              <span className="text-2xl font-black tracking-tight text-white">
                Digitize<span className="text-blue-500">Craft</span>
              </span>
            </a>
            <p className="text-xs sm:text-sm text-slate-400 leading-relaxed max-w-sm">
              America's leading embroidery digitizing & vector conversion technology partner. Delivering Tajima, Barudan & Brother compliant embroidery files with guaranteed test-sewn precision in 2-4 hours.
            </p>
            <div className="pt-2 space-y-2 text-xs text-slate-300">
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-amber-400 shrink-0" />
                <span>+1 (800) 555-CRAFT (2723)</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-blue-400 shrink-0" />
                <span>orders@digitizecraft.com</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-indigo-400 shrink-0" />
                <span>100 Fashion Ave, Suite 1200, Los Angeles, CA 90015</span>
              </div>
            </div>
          </div>

          {/* Service Links */}
          <div className="space-y-3">
            <h4 className="text-sm font-bold text-white uppercase tracking-wider">Digitizing Services</h4>
            <ul className="space-y-2 text-xs">
              {serviceLinks.map((link) => (
                <li key={link.slug}>
                  <a 
                    href={`/services/${link.slug}`} 
                    onClick={(e) => { e.preventDefault(); onNavigate(`/services/${link.slug}`); }}
                    className="hover:text-blue-400 transition-colors"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Industry Links */}
          <div className="space-y-3">
            <h4 className="text-sm font-bold text-white uppercase tracking-wider">Target Industries</h4>
            <ul className="space-y-2 text-xs">
              {industryLinks.map((link) => (
                <li key={link.slug}>
                  <a 
                    href={`/industries/${link.slug}`} 
                    onClick={(e) => { e.preventDefault(); onNavigate(`/industries/${link.slug}`); }}
                    className="hover:text-blue-400 transition-colors"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Geo SEO Locations */}
          <div className="space-y-3">
            <h4 className="text-sm font-bold text-white uppercase tracking-wider">Top USA Hubs</h4>
            <ul className="space-y-2 text-xs">
              {locationLinks.map((loc) => (
                <li key={loc.slug}>
                  <a 
                    href={`/locations/${loc.slug}`} 
                    onClick={(e) => { e.preventDefault(); onNavigate(`/locations/${loc.slug}`); }}
                    className="hover:text-blue-400 transition-colors flex items-center gap-1"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-blue-500"></span>
                    {loc.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Machine File Formats Supported */}
        <div className="pt-8 border-t border-slate-800">
          <div className="text-center sm:text-left mb-3 text-xs font-bold text-slate-400 uppercase tracking-widest">
            Supported Embroidery Machine Formats & Software Source Files
          </div>
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-400">
            {formats.map((fmt, i) => (
              <span key={i} className="flex items-center gap-1.5 bg-slate-900 border border-slate-800 px-3 py-1.5 rounded-lg">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                {fmt}
              </span>
            ))}
          </div>
        </div>

        {/* Bottom Bar & Copyright */}
        <div className="pt-8 border-t border-slate-800/80 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <div>
            © {new Date().getFullYear()} DigitizeCraft.com. All rights reserved. Enterprise Embroidery & Vector Services.
          </div>
          <div className="flex items-center gap-4 text-slate-400">
            <span className="flex items-center gap-1">
              <ShieldCheck className="w-4 h-4 text-emerald-400" /> 256-Bit Encrypted Ordering
            </span>
            <span>•</span>
            <span className="flex items-center gap-1">
              <Award className="w-4 h-4 text-amber-400" /> 100% Quality Guarantee
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
