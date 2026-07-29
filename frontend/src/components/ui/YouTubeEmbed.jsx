"use client";

import React, { useState } from 'react';
import { Play } from 'lucide-react';

export function YouTubeEmbed({ videoId = "u31qwQUeGuM", title = "DigitizeCraft Embroidery Test Sewing Video", className = "" }) {
  const [isPlaying, setIsPlaying] = useState(false);

  const thumbnailUrl = `https://img.youtube.com/vi/${videoId}/maxresdefault.jpg`;

  return (
    <div className={`relative overflow-hidden rounded-2xl bg-slate-900 border border-slate-800 shadow-xl aspect-video ${className}`}>
      {!isPlaying ? (
        <div 
          onClick={() => setIsPlaying(true)}
          className="relative w-full h-full cursor-pointer group flex items-center justify-center overflow-hidden"
        >
          <img 
            src={thumbnailUrl} 
            alt={title}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105 opacity-90 group-hover:opacity-100"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-slate-950/30" />
          
          <div className="absolute w-16 h-16 sm:w-20 sm:h-20 bg-blue-600/90 hover:bg-blue-600 text-white rounded-full flex items-center justify-center shadow-2xl transition-all duration-300 group-hover:scale-110 border-2 border-white/40">
            <Play className="w-8 h-8 ml-1 fill-white" />
          </div>

          <div className="absolute bottom-4 left-4 right-4 text-white text-xs sm:text-sm font-medium drop-shadow-md truncate">
            {title}
          </div>
        </div>
      ) : (
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&rel=0`}
          title={title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          className="w-full h-full border-0"
        />
      )}
    </div>
  );
}

export default YouTubeEmbed;

