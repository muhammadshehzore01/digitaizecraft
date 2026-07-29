import React from 'react';
import { Phone, Mail, Clock, ShieldCheck, Award } from 'lucide-react';

export function Header() {
  return (
    <div className="bg-slate-950 text-slate-300 text-xs py-2 border-b border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-4 text-slate-400">
          <span className="flex items-center gap-1.5 hover:text-white transition-colors">
            <Clock className="w-3.5 h-3.5 text-blue-400" />
            <span className="hidden sm:inline">2-4 Hr Rush Turnaround Available 24/7</span>
            <span className="sm:hidden">2-4 Hr Rush Delivery</span>
          </span>
          <span className="hidden md:flex items-center gap-1.5 text-slate-400">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
            100% Free Machine Test Sew Included
          </span>
        </div>

        <div className="flex items-center gap-4">
          <a href="tel:+18005552723" className="flex items-center gap-1.5 hover:text-white transition-colors font-medium text-slate-300">
            <Phone className="w-3.5 h-3.5 text-amber-400" />
            <span>+1 (800) 555-CRAFT</span>
          </a>
          <a href="mailto:orders@digitizecraft.com" className="hidden sm:flex items-center gap-1.5 hover:text-white transition-colors">
            <Mail className="w-3.5 h-3.5 text-indigo-400" />
            <span>orders@digitizecraft.com</span>
          </a>
          <div className="hidden lg:flex items-center gap-1 bg-amber-500/10 text-amber-300 px-2 py-0.5 rounded text-[10px] font-semibold border border-amber-500/20">
            <Award className="w-3 h-3" />
            USA #1 Digitizing Service
          </div>
        </div>
      </div>
    </div>
  );
}

export default Header;
