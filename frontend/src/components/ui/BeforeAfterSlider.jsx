"use client";

import React, { useState, useRef, useCallback } from 'react';
import { Sliders, Sparkles } from 'lucide-react';

export function BeforeAfterSlider({ 
  beforeImage, 
  afterImage, 
  beforeLabel = "Original Vector Artwork", 
  afterLabel = "Digitized Stitch Preview",
  className = "" 
}) {
  const [sliderPosition, setSliderPosition] = useState(50);
  const [isDragging, setIsDragging] = useState(false);
  const containerRef = useRef(null);

  const handleMove = useCallback((clientX) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    let percentage = (x / rect.width) * 100;
    if (percentage < 0) percentage = 0;
    if (percentage > 100) percentage = 100;
    setSliderPosition(percentage);
  }, []);

  const handleTouchMove = (e) => {
    if (!isDragging) return;
    handleMove(e.touches[0].clientX);
  };

  const handleMouseMove = (e) => {
    if (!isDragging) return;
    handleMove(e.clientX);
  };

  return (
    <div 
      ref={containerRef}
      className={`relative overflow-hidden rounded-2xl select-none cursor-ew-resize border border-slate-200/80 shadow-xl bg-slate-950 ${className}`}
      onMouseDown={() => setIsDragging(true)}
      onMouseUp={() => setIsDragging(false)}
      onMouseLeave={() => setIsDragging(false)}
      onMouseMove={handleMouseMove}
      onTouchStart={() => setIsDragging(true)}
      onTouchEnd={() => setIsDragging(false)}
      onTouchMove={handleTouchMove}
    >
      {/* After / Digitized Stitch Image (Background Base) */}
      <div className="relative w-full h-80 sm:h-96 md:h-[420px]">
        <img 
          src={afterImage || "https://images.unsplash.com/photo-1588850561407-ed78c282e89b?auto=format&fit=crop&w=1200&q=80"} 
          alt={afterLabel}
          className="w-full h-full object-cover"
          loading="lazy"
        />
        <div className="absolute top-4 right-4 bg-blue-600/90 text-white text-xs font-semibold px-3 py-1.5 rounded-full backdrop-blur-md shadow-md flex items-center gap-1.5 border border-blue-400/40">
          <Sparkles className="w-3.5 h-3.5" />
          {afterLabel}
        </div>
      </div>

      {/* Before / Original Artwork Image (Clipped Overlay) */}
      <div 
        className="absolute top-0 left-0 bottom-0 overflow-hidden"
        style={{ width: `${sliderPosition}%` }}
      >
        <img 
          src={beforeImage || "https://images.unsplash.com/photo-1572375992501-4b0892d50c69?auto=format&fit=crop&w=1200&q=80"} 
          alt={beforeLabel}
          className="w-full h-full object-cover max-w-none"
          style={{ width: containerRef.current ? `${containerRef.current.offsetWidth}px` : '100%' }}
          loading="lazy"
        />
        <div className="absolute top-4 left-4 bg-slate-900/90 text-slate-200 text-xs font-semibold px-3 py-1.5 rounded-full backdrop-blur-md shadow-md border border-slate-700">
          {beforeLabel}
        </div>
      </div>

      {/* Vertical Slider Line */}
      <div 
        className="absolute top-0 bottom-0 w-1 bg-white cursor-ew-resize shadow-[0_0_12px_rgba(37,99,235,0.8)] z-20"
        style={{ left: `${sliderPosition}%` }}
      >
        <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-9 h-9 bg-white text-slate-900 rounded-full flex items-center justify-center shadow-lg border-2 border-blue-600">
          <Sliders className="w-4 h-4 text-blue-600" />
        </div>
      </div>
    </div>
  );
}

export default BeforeAfterSlider;

