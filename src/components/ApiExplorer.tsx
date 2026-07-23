import React, { useState } from 'react';
import { Send, Clock, CheckCircle2, AlertCircle, Copy, Check, Sparkles } from 'lucide-react';

export const ApiExplorer: React.FC = () => {
  const [selectedEndpoint, setSelectedEndpoint] = useState('/api/v1/services/');
  const [method, setMethod] = useState<'GET' | 'POST'>('GET');
  const [requestBody, setRequestBody] = useState(
    JSON.stringify(
      {
        customer_name: "Texas Custom Apparel",
        customer_email: "orders@texascustomapparel.com",
        service: 1,
        placement: "left_chest",
        estimated_stitch_count: 9500,
        turnaround_hours: 2,
        notes: "Heavy polo shirts. Need anti-puckering underlay."
      },
      null,
      2
    )
  );

  const [response, setResponse] = useState<any>(null);
  const [status, setStatus] = useState<number | null>(null);
  const [loading, setLoading] = useState(false);
  const [responseTime, setResponseTime] = useState<number | null>(null);
  const [copied, setCopied] = useState(false);

  const endpoints = [
    { label: 'System Health Check', url: '/api/v1/health/', method: 'GET' },
    { label: 'Services Catalog List', url: '/api/v1/services/', method: 'GET' },
    { label: 'Single Service Detail', url: '/api/v1/services/custom-logo-embroidery-digitizing/', method: 'GET' },
    { label: 'Geographic Locations', url: '/api/v1/locations/', method: 'GET' },
    { label: 'Programmatic Page Synthesis', url: '/api/v1/pages/location-service/austin-tx/custom-logo-embroidery-digitizing/', method: 'GET' },
    { label: 'Submit Digitizing Quote Order', url: '/api/v1/orders/create/', method: 'POST' },
    { label: 'Customer Orders Listing', url: '/api/v1/orders/', method: 'GET' },
    { label: 'Track Order Status', url: '/api/v1/orders/track/EMB-2026-8941/', method: 'GET' },
    { label: 'Portfolio Gallery Showcase', url: '/api/v1/portfolio/', method: 'GET' },
    { label: 'Blog Articles Listing', url: '/api/v1/blogs/', method: 'GET' },
  ];

  const handleSelectPreset = (preset: { url: string; method: string }) => {
    setSelectedEndpoint(preset.url);
    setMethod(preset.method as 'GET' | 'POST');
  };

  const handleExecuteRequest = async () => {
    setLoading(true);
    const start = performance.now();
    try {
      const options: RequestInit = {
        method,
        headers: { 'Content-Type': 'application/json' },
      };
      if (method === 'POST') {
        options.body = requestBody;
      }

      const res = await fetch(selectedEndpoint, options);
      const data = await res.json();
      const end = performance.now();

      setStatus(res.status);
      setResponse(data);
      setResponseTime(Math.round(end - start));
    } catch (err: any) {
      setStatus(500);
      setResponse({ error: err.message });
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = () => {
    if (response) {
      navigator.clipboard.writeText(JSON.stringify(response, null, 2));
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="space-y-6">
      
      {/* Header Banner */}
      <div className="bg-slate-900 p-6 rounded-2xl border border-slate-800 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-white flex items-center gap-2">
            Django REST Framework API Explorer
            <span className="px-2 py-0.5 text-xs font-mono bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 rounded-full">
              DRF v1.0
            </span>
          </h2>
          <p className="text-sm text-slate-400 mt-1">
            Test live function-based views (FBVs) backed by Redis caching & PostgreSQL response schemas.
          </p>
        </div>
        <button
          onClick={handleExecuteRequest}
          disabled={loading}
          className="flex items-center space-x-2 bg-emerald-600 hover:bg-emerald-500 text-white font-semibold px-5 py-2.5 rounded-xl shadow-lg shadow-emerald-950/50 transition-all hover:scale-[1.02] active:scale-95 disabled:opacity-50 cursor-pointer"
        >
          <Send className="w-4 h-4" />
          <span>{loading ? 'Executing Request...' : 'Send API Request'}</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left Column: Preset Selector & Request Controls */}
        <div className="lg:col-span-5 space-y-4">
          
          <div className="bg-slate-900 p-4 rounded-xl border border-slate-800 space-y-3">
            <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider">
              Quick Endpoint Presets
            </h3>
            <div className="space-y-1.5 max-h-72 overflow-y-auto pr-1">
              {endpoints.map((ep, idx) => (
                <button
                  key={idx}
                  onClick={() => handleSelectPreset(ep)}
                  className={`w-full text-left px-3 py-2 rounded-lg text-xs font-mono transition-all flex items-center justify-between ${
                    selectedEndpoint === ep.url && method === ep.method
                      ? 'bg-emerald-500/10 text-emerald-300 border border-emerald-500/30'
                      : 'bg-slate-950/60 text-slate-300 hover:bg-slate-800 border border-transparent'
                  }`}
                >
                  <span className="truncate pr-2">{ep.label}</span>
                  <span
                    className={`px-1.5 py-0.5 rounded text-[10px] font-bold ${
                      ep.method === 'POST'
                        ? 'bg-amber-500/20 text-amber-300'
                        : 'bg-blue-500/20 text-blue-300'
                    }`}
                  >
                    {ep.method}
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* Custom Endpoint URL Input */}
          <div className="bg-slate-900 p-4 rounded-xl border border-slate-800 space-y-3">
            <label className="text-xs font-bold text-slate-400 uppercase tracking-wider block">
              HTTP Method & Endpoint Path
            </label>
            <div className="flex space-x-2">
              <select
                value={method}
                onChange={(e) => setMethod(e.target.value as 'GET' | 'POST')}
                className="bg-slate-950 text-white font-mono text-xs px-3 py-2 rounded-lg border border-slate-800 focus:outline-none focus:border-emerald-500"
              >
                <option value="GET">GET</option>
                <option value="POST">POST</option>
              </select>
              <input
                type="text"
                value={selectedEndpoint}
                onChange={(e) => setSelectedEndpoint(e.target.value)}
                className="flex-1 bg-slate-950 text-emerald-400 font-mono text-xs px-3 py-2 rounded-lg border border-slate-800 focus:outline-none focus:border-emerald-500"
              />
            </div>
          </div>

          {/* Request Body Payload Editor if POST */}
          {method === 'POST' && (
            <div className="bg-slate-900 p-4 rounded-xl border border-slate-800 space-y-2">
              <label className="text-xs font-bold text-slate-400 uppercase tracking-wider block">
                JSON Request Payload (POST Body)
              </label>
              <textarea
                value={requestBody}
                onChange={(e) => setRequestBody(e.target.value)}
                rows={8}
                className="w-full bg-slate-950 text-slate-200 font-mono text-xs p-3 rounded-lg border border-slate-800 focus:outline-none focus:border-emerald-500"
              />
            </div>
          )}
        </div>

        {/* Right Column: Response Viewer */}
        <div className="lg:col-span-7 bg-slate-900 rounded-2xl border border-slate-800 p-5 flex flex-col min-h-[450px]">
          
          <div className="flex items-center justify-between pb-3 border-b border-slate-800">
            <div className="flex items-center space-x-3">
              <span className="text-sm font-semibold text-white">Response Payload</span>
              {status && (
                <span
                  className={`px-2 py-0.5 text-xs font-mono font-bold rounded-md flex items-center gap-1 ${
                    status >= 200 && status < 300
                      ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
                      : 'bg-rose-500/20 text-rose-400 border border-rose-500/30'
                  }`}
                >
                  {status >= 200 && status < 300 ? <CheckCircle2 className="w-3 h-3" /> : <AlertCircle className="w-3 h-3" />}
                  HTTP {status}
                </span>
              )}
              {responseTime !== null && (
                <span className="text-xs text-slate-400 font-mono flex items-center gap-1">
                  <Clock className="w-3 h-3 text-slate-500" /> {responseTime}ms
                </span>
              )}
            </div>

            {response && (
              <button
                onClick={handleCopy}
                className="flex items-center space-x-1.5 px-3 py-1 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-lg text-xs transition-all cursor-pointer"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copied ? 'Copied' : 'Copy JSON'}</span>
              </button>
            )}
          </div>

          <div className="flex-1 mt-4 bg-slate-950 p-4 rounded-xl border border-slate-800 font-mono text-xs overflow-auto max-h-[400px]">
            {loading ? (
              <div className="h-full flex items-center justify-center text-slate-500 space-x-2">
                <div className="w-4 h-4 border-2 border-emerald-500 border-t-transparent rounded-full animate-spin" />
                <span>Executing DRF View...</span>
              </div>
            ) : response ? (
              <pre className="text-slate-200 leading-relaxed">
                {JSON.stringify(response, null, 2)}
              </pre>
            ) : (
              <div className="h-full flex flex-col items-center justify-center text-slate-500 space-y-2 py-16 text-center">
                <Sparkles className="w-8 h-8 text-slate-600 mb-1" />
                <p>Click "Send API Request" or choose a preset on the left to execute.</p>
              </div>
            )}
          </div>

        </div>

      </div>
    </div>
  );
};
