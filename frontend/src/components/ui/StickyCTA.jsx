"use client";

import React, { useState, useEffect } from 'react';
import { Zap, ShieldCheck, ArrowRight, X } from 'lucide-react';
import Button from './Button';

export function StickyCTA({ onOpenQuote }) {
  const [visible, setVisible] = useState(false);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 400 && !dismissed) {
        setVisible(true);
      } else {
        setVisible(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [dismissed]);

  if (!visible || dismissed) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 z-30 bg-slate-900/95 text-white backdrop-blur-lg border-t border-slate-800 shadow-2xl py-3 px-4 transition-all duration-300 transform translate-y-0">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="hidden sm:flex w-10 h-10 rounded-xl bg-blue-600/90 text-white items-center justify-center shrink-0 border border-blue-400/30">
            <Zap className="w-5 h-5 fill-white" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-bold text-xs sm:text-sm text-white">Need Digitizing For Today's Production Run?</span>
              <span className="hidden md:inline-flex bg-emerald-500/20 text-emerald-300 text-[10px] font-semibold px-2 py-0.5 rounded border border-emerald-500/30">
                100% Test-Sewn
              </span>
            </div>
            <p className="text-[11px] sm:text-xs text-slate-300 hidden sm:block">
              Send artwork now. Get Tajima / Barudan DST file in 2-4 hours starting at $10.00.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3 shrink-0">
          <Button variant="gold" size="sm" onClick={onOpenQuote} icon={ArrowRight}>
            Upload Artwork
          </Button>
          <button 
            type="button" 
            onClick={() => setDismissed(true)} 
            className="text-slate-400 hover:text-white p-1"
            aria-label="Close bottom banner"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}

export default StickyCTA;

