"use client";

import React from 'react';
import { Sparkles, MessageSquare } from 'lucide-react';

export function FloatingQuoteButton({ onClick }) {
  return (
    <button
      onClick={onClick}
      aria-label="Get Instant Digitizing Quote"
      className="fixed bottom-6 right-6 z-40 bg-gradient-to-r from-blue-600 via-indigo-600 to-blue-700 hover:from-blue-700 hover:to-indigo-800 text-white font-semibold px-5 py-3.5 rounded-full shadow-2xl hover:shadow-blue-500/50 flex items-center gap-2.5 transition-all duration-300 hover:scale-105 border border-white/20 active:scale-95 group cursor-pointer"
    >
      <div className="relative">
        <Sparkles className="w-5 h-5 text-amber-300 animate-pulse" />
      </div>
      <span className="text-xs sm:text-sm tracking-wide">Get Instant Quote</span>
      <span className="hidden sm:inline-block bg-white/20 text-white text-[10px] uppercase font-bold px-2 py-0.5 rounded-full">
        2-4 Hrs
      </span>
    </button>
  );
}

export default FloatingQuoteButton;
