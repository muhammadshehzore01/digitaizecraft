import React, { useState, useEffect } from 'react';
import { Sparkles, MapPin, Scissors, ArrowRight, ShieldCheck, CheckCircle, FileText, Code2 } from 'lucide-react';

export const PageContentStudio: React.FC = () => {
  const [locations, setLocations] = useState<any[]>([]);
  const [services, setServices] = useState<any[]>([]);
  
  const [selectedLocSlug, setSelectedLocSlug] = useState('austin-tx');
  const [selectedSvcSlug, setSelectedSvcSlug] = useState('custom-logo-embroidery-digitizing');

  const [pageData, setPageData] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [showRawJson, setShowRawJson] = useState(false);

  useEffect(() => {
    fetch('/api/v1/locations/')
      .then((res) => res.json())
      .then((data) => {
        if (data.data) setLocations(data.data);
      });

    fetch('/api/v1/services/')
      .then((res) => res.json())
      .then((data) => {
        if (data.data) setServices(data.data);
      });
  }, []);

  const fetchPageContent = () => {
    setLoading(true);
    fetch(`/api/v1/pages/location-service/${selectedLocSlug}/${selectedSvcSlug}/`)
      .then((res) => res.json())
      .then((data) => {
        setPageData(data.data);
      })
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    fetchPageContent();
  }, [selectedLocSlug, selectedSvcSlug]);

  return (
    <div className="space-y-6">
      
      {/* Top Controller Bar */}
      <div className="bg-slate-900 p-6 rounded-2xl border border-slate-800 space-y-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h2 className="text-xl font-bold text-white flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-emerald-400" />
              Programmatic SEO PageContent Engine
            </h2>
            <p className="text-sm text-slate-400 mt-1">
              Select any city and service combination to trigger Django's dynamic page synthesis or database override.
            </p>
          </div>

          <button
            onClick={() => setShowRawJson(!showRawJson)}
            className="flex items-center space-x-2 bg-slate-800 hover:bg-slate-700 text-slate-200 px-4 py-2 rounded-xl text-xs font-mono transition-all border border-slate-700 cursor-pointer self-start md:self-auto"
          >
            <Code2 className="w-4 h-4 text-emerald-400" />
            <span>{showRawJson ? 'View Visual Render' : 'View PageContent JSON'}</span>
          </button>
        </div>

        {/* Dropdown Selectors */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
          
          <div className="bg-slate-950 p-3 rounded-xl border border-slate-800 space-y-1">
            <label className="text-xs font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-emerald-400" />
              1. Target City / Location
            </label>
            <select
              value={selectedLocSlug}
              onChange={(e) => setSelectedLocSlug(e.target.value)}
              className="w-full bg-transparent text-white font-semibold text-sm focus:outline-none cursor-pointer"
            >
              {locations.map((loc) => (
                <option key={loc.id} value={loc.slug} className="bg-slate-900">
                  {loc.city}, {loc.state} ({loc.slug})
                </option>
              ))}
            </select>
          </div>

          <div className="bg-slate-950 p-3 rounded-xl border border-slate-800 space-y-1">
            <label className="text-xs font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
              <Scissors className="w-3.5 h-3.5 text-cyan-400" />
              2. Target Service Line
            </label>
            <select
              value={selectedSvcSlug}
              onChange={(e) => setSelectedSvcSlug(e.target.value)}
              className="w-full bg-transparent text-white font-semibold text-sm focus:outline-none cursor-pointer"
            >
              {services.map((svc) => (
                <option key={svc.id} value={svc.slug} className="bg-slate-900">
                  {svc.name} (${svc.starting_price}+)
                </option>
              ))}
            </select>
          </div>

        </div>
      </div>

      {/* Main Preview Container */}
      {showRawJson ? (
        <div className="bg-slate-900 p-6 rounded-2xl border border-slate-800 font-mono text-xs text-slate-200 overflow-auto max-h-[600px]">
          <pre>{JSON.stringify(pageData, null, 2)}</pre>
        </div>
      ) : loading || !pageData ? (
        <div className="bg-slate-900 p-12 rounded-2xl border border-slate-800 text-center flex flex-col items-center justify-center space-y-3">
          <div className="w-6 h-6 border-2 border-emerald-500 border-t-transparent rounded-full animate-spin" />
          <p className="text-slate-400 text-sm">Synthesizing Django PageContent...</p>
        </div>
      ) : (
        <div className="bg-slate-950 rounded-2xl border border-slate-800 overflow-hidden shadow-2xl">
          
          {/* SEO Metadata Bar */}
          <div className="bg-slate-900/90 px-6 py-3 border-b border-slate-800 text-xs font-mono flex flex-wrap items-center justify-between gap-3 text-slate-400">
            <div className="flex items-center space-x-2">
              <span className="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 font-bold">
                META TITLE
              </span>
              <span className="text-slate-200 truncate max-w-md">{pageData.meta_title}</span>
            </div>
            <div className="flex items-center space-x-2">
              <span className="text-slate-500">Slug:</span>
              <span className="text-emerald-400">/pages/location-service/{pageData.slug}/</span>
            </div>
          </div>

          {/* Hero Render */}
          <div className="p-8 sm:p-12 bg-gradient-to-b from-slate-900 to-slate-950 border-b border-slate-800/80 relative overflow-hidden">
            <div className="max-w-3xl space-y-4">
              <div className="inline-flex items-center space-x-2 bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-semibold px-3 py-1 rounded-full">
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>{pageData.sections[0]?.badge || "Local Service Verified"}</span>
              </div>
              <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight leading-tight">
                {pageData.h1}
              </h1>
              <p className="text-slate-300 text-base leading-relaxed">
                {pageData.hero_subtitle}
              </p>
              <div className="pt-2 flex flex-wrap items-center gap-4">
                <button className="bg-emerald-600 hover:bg-emerald-500 text-white font-bold px-6 py-3 rounded-xl shadow-lg shadow-emerald-950/50 flex items-center gap-2 cursor-pointer transition-all">
                  <span>{pageData.sections[0]?.cta_text || "Get Fast Quote"}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <div className="text-xs text-slate-400 font-mono">
                  Guaranteed 2-4 Hour Rush Delivery
                </div>
              </div>
            </div>
          </div>

          {/* Dynamic Sections Grid */}
          <div className="p-8 space-y-8">
            
            {/* Features Block */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {pageData.sections[1]?.items?.map((feat: string, idx: number) => (
                <div key={idx} className="bg-slate-900 p-4 rounded-xl border border-slate-800 space-y-2">
                  <CheckCircle className="w-5 h-5 text-emerald-400" />
                  <p className="text-sm font-semibold text-slate-200">{feat}</p>
                </div>
              ))}
            </div>

            {/* Workflow Process Steps */}
            {pageData.sections[2]?.steps && (
              <div className="space-y-4">
                <h3 className="text-lg font-bold text-white">4-Step Express Digitizing Process</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                  {pageData.sections[2].steps.map((step: any) => (
                    <div key={step.step} className="bg-slate-900/80 p-5 rounded-xl border border-slate-800 space-y-2">
                      <div className="w-7 h-7 rounded-lg bg-emerald-500/10 text-emerald-400 flex items-center justify-center font-bold text-xs border border-emerald-500/20">
                        0{step.step}
                      </div>
                      <h4 className="font-semibold text-white text-sm">{step.title}</h4>
                      <p className="text-xs text-slate-400">{step.desc}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Internal Links Matrix for SEO */}
            {pageData.related_links?.length > 0 && (
              <div className="pt-4 border-t border-slate-800/80 space-y-3">
                <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                  Programmatic Internal Linking Matrix
                </h4>
                <div className="flex flex-wrap gap-2">
                  {pageData.related_links.map((link: any, idx: number) => (
                    <span
                      key={idx}
                      className="px-3 py-1 bg-slate-900 hover:bg-slate-800 text-slate-300 text-xs rounded-lg border border-slate-800 flex items-center gap-1 cursor-pointer"
                    >
                      <FileText className="w-3 h-3 text-emerald-400" />
                      {link.anchor}
                    </span>
                  ))}
                </div>
              </div>
            )}

          </div>

        </div>
      )}

    </div>
  );
};
