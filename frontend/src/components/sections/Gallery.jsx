import React from 'react';
import Container from '../ui/Container';
import Badge from '../ui/Badge';
import { Camera } from 'lucide-react';

export function Gallery() {
  const images = [
    { url: "https://images.unsplash.com/photo-1588850561407-ed78c282e89b?auto=format&fit=crop&w=800&q=80", title: "3D Puff Satin Foam Cap" },
    { url: "https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=800&q=80", title: "Large Biker Vest Back" },
    { url: "https://images.unsplash.com/photo-1618354691373-d851c5c3a990?auto=format&fit=crop&w=800&q=80", title: "Left Chest Micro-Lettering" },
    { url: "https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&w=800&q=80", title: "Laser Cut Leather Patch" }
  ];

  return (
    <section className="py-16 bg-slate-50 border-b border-slate-200">
      <Container>
        <div className="text-center max-w-2xl mx-auto mb-10 space-y-2">
          <Badge variant="blue" icon={Camera}>Stitch Detail Close-Ups</Badge>
          <h2 className="text-2xl sm:text-3xl font-black text-slate-900">
            Micro-Stitch <span className="gradient-accent">Precision</span>
          </h2>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {images.map((img, idx) => (
            <div key={idx} className="relative rounded-2xl overflow-hidden group shadow-md aspect-square bg-slate-900 border border-slate-200">
              <img 
                src={img.url} 
                alt={img.title}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                <span className="text-xs font-bold text-white drop-shadow-md">{img.title}</span>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}

export default Gallery;
