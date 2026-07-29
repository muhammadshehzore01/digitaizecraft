"use client";

import React from 'react';
import Container from '../ui/Container';
import Card from '../ui/Card';
import Badge from '../ui/Badge';
import { FileText, ArrowRight, Clock } from 'lucide-react';

export function BlogPreview({ blogs = [], onNavigate }) {
  const displayBlogs = blogs.length > 0 ? blogs : [
    {
      title: "Mastering 3D Puff Embroidery: Foam Density, Stitch Angles & Machine Setup",
      slug: "mastering-3d-puff-embroidery-digitizing-guide",
      excerpt: "Learn how professional digitizers calculate foam slice paths, underlay density, and satin cap width to achieve crisp 3D puff embroidery.",
      featured_image: "https://images.unsplash.com/photo-1588850561407-ed78c282e89b?auto=format&fit=crop&w=800&q=80",
      published_at: "2026-05-18",
      author: "Marcus Vance"
    },
    {
      title: "Preventing Fabric Puckering on Left Chest Logos: Push-Pull Compensation Secrets",
      slug: "preventing-fabric-puckering-left-chest-embroidery",
      excerpt: "Why do logos pucker on moisture-wicking golf shirts? Discover how push-pull distortion math protects delicate performance knits.",
      featured_image: "https://images.unsplash.com/photo-1618354691373-d851c5c3a990?auto=format&fit=crop&w=800&q=80",
      published_at: "2026-06-02",
      author: "Elena Rostova"
    },
    {
      title: "Vector Art Conversion vs Auto-Tracing: Why Auto-Tracers Fail for Embroidery",
      slug: "vector-art-conversion-vs-autotracing-embroidery",
      excerpt: "Auto-tracing software creates thousands of messy overlapping nodes that ruin embroidery conversion. See why manual node vectorizing is mandatory.",
      featured_image: "https://images.unsplash.com/photo-1626785774573-4b799315345d?auto=format&fit=crop&w=800&q=80",
      published_at: "2026-06-21",
      author: "David Chen"
    }
  ];

  return (
    <section className="py-20 bg-slate-50 border-b border-slate-200">
      <Container>
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
          <div className="space-y-2">
            <Badge variant="blue" icon={FileText}>Digitizing Knowledge Base</Badge>
            <h2 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
              Latest Digitizing <span className="gradient-accent">Guides & Insights</span>
            </h2>
          </div>
          <a
            href="/blogs"
            onClick={(e) => { e.preventDefault(); onNavigate('/blogs'); }}
            className="text-xs font-bold text-blue-600 hover:text-blue-700 flex items-center gap-1 shrink-0"
          >
            View All Articles <ArrowRight className="w-4 h-4" />
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {displayBlogs.slice(0, 3).map((blog, idx) => (
            <Card key={idx} className="flex flex-col justify-between overflow-hidden p-0 group hover:border-blue-500/50">
              <div className="relative h-48 overflow-hidden bg-slate-900">
                <img 
                  src={blog.featured_image} 
                  alt={blog.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  loading="lazy"
                />
              </div>

              <div className="p-6 space-y-3 flex-1 flex flex-col justify-between">
                <div className="space-y-2">
                  <div className="text-[11px] font-semibold text-slate-400 flex items-center gap-2">
                    <span>{blog.published_at}</span>
                    <span>•</span>
                    <span>By {blog.author}</span>
                  </div>
                  <h3 className="text-base font-bold text-slate-900 group-hover:text-blue-600 transition-colors line-clamp-2">
                    {blog.title}
                  </h3>
                  <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed">
                    {blog.excerpt}
                  </p>
                </div>

                <div className="pt-4 border-t border-slate-100">
                  <a
                    href={`/blogs/${blog.slug}`}
                    onClick={(e) => { e.preventDefault(); onNavigate(`/blogs/${blog.slug}`); }}
                    className="text-xs font-bold text-blue-600 hover:text-blue-700 flex items-center gap-1"
                  >
                    Read Full Guide <ArrowRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </Container>
    </section>
  );
}

export default BlogPreview;
