"use client";

import React from 'react';
import { X, Sparkles, MapPin, Layers, Briefcase, FileText, Image, Phone } from 'lucide-react';
import Button from '../ui/Button';

export function MobileMenu({ isOpen, onClose, onNavigate, onOpenQuote }) {
  if (!isOpen) return null;

  const handleNav = (path) => {
    onNavigate(path);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 lg:hidden bg-slate-950/80 backdrop-blur-md animate-fade-in">
      <div className="fixed inset-y-0 right-0 w-full max-w-xs bg-white shadow-2xl flex flex-col justify-between p-6 overflow-y-auto">
        <div className="space-y-6">
          {/* Header */}
          <div className="flex items-center justify-between pb-4 border-b border-slate-100">
            <span className="text-lg font-black text-slate-900">
              Digitize<span className="text-blue-600">Craft</span>
            </span>
            <button 
              onClick={onClose} 
              className="p-2 text-slate-500 hover:text-slate-900 rounded-lg hover:bg-slate-100"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Navigation Items */}
          <div className="space-y-4">
            <div>
              <div className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Services</div>
              <div className="space-y-1 pl-2">
                <a onClick={() => handleNav('/services/3d-puff-embroidery-digitizing')} className="block py-1.5 text-xs font-semibold text-slate-700 hover:text-blue-600 cursor-pointer">3D Puff Embroidery</a>
                <a onClick={() => handleNav('/services/jacket-back-embroidery-digitizing')} className="block py-1.5 text-xs font-semibold text-slate-700 hover:text-blue-600 cursor-pointer">Jacket Back Digitizing</a>
                <a onClick={() => handleNav('/services/left-chest-logo-digitizing')} className="block py-1.5 text-xs font-semibold text-slate-700 hover:text-blue-600 cursor-pointer">Left Chest Logo</a>
                <a onClick={() => handleNav('/services/cap-hat-digitizing')} className="block py-1.5 text-xs font-semibold text-slate-700 hover:text-blue-600 cursor-pointer">Cap & Hat Digitizing</a>
                <a onClick={() => handleNav('/services/vector-conversion-service')} className="block py-1.5 text-xs font-semibold text-slate-700 hover:text-blue-600 cursor-pointer">Vector Art Tracing</a>
              </div>
            </div>

            <div>
              <div className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Popular Cities</div>
              <div className="grid grid-cols-2 gap-1 pl-2">
                <a onClick={() => handleNav('/locations/los-angeles-ca')} className="py-1 text-xs text-slate-700 hover:text-blue-600 cursor-pointer">Los Angeles</a>
                <a onClick={() => handleNav('/locations/austin-tx')} className="py-1 text-xs text-slate-700 hover:text-blue-600 cursor-pointer">Houston</a>
                <a onClick={() => handleNav('/locations/new-york-ny')} className="py-1 text-xs text-slate-700 hover:text-blue-600 cursor-pointer">New York</a>
                <a onClick={() => handleNav('/locations/miami-fl')} className="py-1 text-xs text-slate-700 hover:text-blue-600 cursor-pointer">Miami</a>
              </div>
            </div>

            <div>
              <div className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Industries</div>
              <div className="space-y-1 pl-2">
                <a onClick={() => handleNav('/industries/embroidery-shops')} className="block py-1.5 text-xs font-semibold text-slate-700 hover:text-blue-600 cursor-pointer">Embroidery Shops</a>
                <a onClick={() => handleNav('/industries/clothing-brands')} className="block py-1.5 text-xs font-semibold text-slate-700 hover:text-blue-600 cursor-pointer">Clothing Brands</a>
              </div>
            </div>

            <div className="pt-2 border-t border-slate-100 space-y-2">
              <a onClick={() => handleNav('/portfolio')} className="block py-2 text-sm font-bold text-slate-900 cursor-pointer">Portfolio Gallery</a>
              <a onClick={() => handleNav('/blogs')} className="block py-2 text-sm font-bold text-slate-900 cursor-pointer">Digitizing Blog Guides</a>
            </div>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="pt-6 border-t border-slate-100 space-y-3">
          <Button variant="primary" size="lg" className="w-full" icon={Sparkles} onClick={() => { onOpenQuote(); onClose(); }}>
            Get Instant Quote
          </Button>
          <a href="tel:+18005552723" className="flex items-center justify-center gap-2 py-2 text-xs font-semibold text-slate-700">
            <Phone className="w-4 h-4 text-amber-500" />
            +1 (800) 555-CRAFT
          </a>
        </div>
      </div>
    </div>
  );
}

export default MobileMenu;
