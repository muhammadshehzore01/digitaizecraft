import React from 'react';
import Container from '../ui/Container';
import Badge from '../ui/Badge';
import YouTubeEmbed from '../ui/YouTubeEmbed';
import { Video } from 'lucide-react';

export function Videos() {
  return (
    <section className="py-16 bg-white border-b border-slate-200">
      <Container>
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
          <Badge variant="amber" icon={Video}>Live Machine Demos</Badge>
          <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
            Watch Our Digitized Files <span className="gradient-accent">In Action</span>
          </h2>
          <p className="text-slate-600 text-sm">
            Watch Tajima and Barudan commercial heads stitching our 3D Puff and Jacket Back digitizing files.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          <div className="space-y-3">
            <YouTubeEmbed 
              videoId="u31qwQUeGuM" 
              title="3D Puff Foam Hat Digitizing Test Sewing - Tajima 6-Head" 
            />
            <h3 className="text-sm font-bold text-slate-900">3D Foam Snapback Test Sewing</h3>
            <p className="text-xs text-slate-500">Demonstrating 3mm EVA foam slicing and satin top cap density settings.</p>
          </div>

          <div className="space-y-3">
            <YouTubeEmbed 
              videoId="dQw4w9WgXcQ" 
              title="Left Chest Logo Micro Lettering Test - Barudan Commercial" 
            />
            <h3 className="text-sm font-bold text-slate-900">Left Chest Micro Lettering Precision</h3>
            <p className="text-xs text-slate-500">Stitching 3mm lettering on pique polo cotton fabric with zero puckering.</p>
          </div>
        </div>
      </Container>
    </section>
  );
}

export default Videos;
