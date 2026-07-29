"use client";

import React, { useState, useEffect } from 'react';
import Metadata from '../../../seo/Metadata';
import JsonLd from '../../../seo/JsonLd';
import BreadcrumbSchema from '../../../seo/BreadcrumbSchema';
import { generateArticleSchema } from '../../../seo/SchemaGenerator';
import { getBlogBySlug, getBlogs } from '../../../lib/api/blogs';

import Container from '../../../components/ui/Container';
import Badge from '../../../components/ui/Badge';
import Card from '../../../components/ui/Card';
import Button from '../../../components/ui/Button';
import CTA from '../../../components/sections/CTA';

import { FileText, User, Calendar, ArrowRight, Zap, Share2 } from 'lucide-react';

export function BlogPage({ slug = 'mastering-3d-puff-embroidery-digitizing-guide', onOpenQuote, onNavigate }) {
  const [blog, setBlog] = useState(null);
  const [related, setRelated] = useState([]);

  useEffect(() => {
    async function fetchData() {
      const b = await getBlogBySlug(slug);
      const all = await getBlogs();
      setBlog(b);
      setRelated((all || []).filter(item => item.slug !== slug));
    }
    fetchData();
  }, [slug]);

  if (!blog) return <div className="py-20 text-center text-slate-500">Loading digitizing guide...</div>;

  const breadcrumbs = [
    { name: "Home", url: "/" },
    { name: "Blog", url: "/blogs" },
    { name: blog.title, url: `/blogs/${blog.slug}` }
  ];

  const articleSchema = generateArticleSchema(blog);

  return (
    <>
      <Metadata 
        title={blog.meta_title || `${blog.title} | DigitizeCraft Blog`}
        description={blog.meta_description || blog.excerpt}
        image={blog.featured_image}
        type="article"
        canonical={`/blogs/${blog.slug}`}
      />
      {articleSchema && <JsonLd schema={articleSchema} />}

      <section className="bg-slate-950 text-white pt-12 pb-16 border-b border-slate-800 bg-grid-pattern">
        <Container>
          <BreadcrumbSchema items={breadcrumbs} />

          <div className="max-w-3xl mx-auto space-y-6 pt-4 text-center">
            <div className="flex flex-wrap items-center justify-center gap-2 text-xs text-blue-400 font-semibold">
              <span className="flex items-center gap-1"><Calendar className="w-3.5 h-3.5" /> {blog.published_at}</span>
              <span>•</span>
              <span className="flex items-center gap-1"><User className="w-3.5 h-3.5" /> By {blog.author}</span>
            </div>

            <h1 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight text-white leading-tight">
              {blog.title}
            </h1>

            <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
              {blog.excerpt}
            </p>
          </div>
        </Container>
      </section>

      {/* Featured Image & Article Body */}
      <section className="py-16 bg-white border-b border-slate-200">
        <Container>
          <div className="max-w-3xl mx-auto space-y-8">
            <div className="rounded-3xl overflow-hidden shadow-xl border border-slate-200 h-80 sm:h-96">
              <img 
                src={blog.featured_image} 
                alt={blog.title} 
                className="w-full h-full object-cover"
              />
            </div>

            <div 
              className="prose prose-slate max-w-none text-slate-700 text-sm sm:text-base leading-relaxed space-y-6"
              dangerouslySetInnerHTML={{ __html: blog.content }}
            />

            {blog.tags && (
              <div className="pt-6 border-t border-slate-100 flex flex-wrap items-center gap-2">
                <span className="text-xs font-bold text-slate-400">Tags:</span>
                {blog.tags.map((tag, i) => (
                  <Badge key={i} variant="blue">{tag}</Badge>
                ))}
              </div>
            )}
          </div>
        </Container>
      </section>

      {/* Related Posts */}
      {related.length > 0 && (
        <section className="py-16 bg-slate-50 border-b border-slate-200">
          <Container>
            <h2 className="text-2xl font-bold text-slate-900 mb-8 text-center">Related Digitizing Guides</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
              {related.slice(0, 2).map((rel, idx) => (
                <Card key={idx} className="space-y-3">
                  <h3 className="font-bold text-slate-900 text-base">{rel.title}</h3>
                  <p className="text-xs text-slate-600 line-clamp-2">{rel.excerpt}</p>
                  <a 
                    href={`/blogs/${rel.slug}`} 
                    onClick={(e) => { e.preventDefault(); onNavigate(`/blogs/${rel.slug}`); }}
                    className="text-xs font-bold text-blue-600 hover:text-blue-700 flex items-center gap-1 pt-2"
                  >
                    Read Guide <ArrowRight className="w-3.5 h-3.5" />
                  </a>
                </Card>
              ))}
            </div>
          </Container>
        </section>
      )}

      <CTA onOpenQuote={onOpenQuote} />
    </>
  );
}

export default BlogPage;
