"use client";

import React, { useState } from 'react';
import { X, CheckCircle, Clock, ShieldCheck, Zap, Sparkles } from 'lucide-react';
import Button from './Button';
import FileUpload from './FileUpload';

export function QuoteModal({ isOpen, onClose }) {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    serviceType: '3d-puff',
    garmentType: 'Caps / Snapbacks',
    placementSize: '2.5" x 4.0" (Standard Cap)',
    format: 'DST + EMB (Wilcom)',
    turnaround: '2-4 Hours (Rush)',
    notes: '',
    files: []
  });

  const [submitted, setSubmitted] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const handleReset = () => {
    setSubmitted(false);
    setStep(1);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-md animate-fade-in">
      <div className="relative w-full max-w-2xl bg-white rounded-3xl shadow-2xl border border-slate-200 overflow-hidden max-h-[90vh] flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 bg-slate-900 text-white border-b border-slate-800">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center text-white">
              <Zap className="w-4 h-4 fill-white" />
            </div>
            <div>
              <h3 className="text-base font-bold text-white">Instant Digitizing Quote</h3>
              <p className="text-xs text-slate-400">Guaranteed 2-4 Hour Turnaround • 100% Test-Sewn Quality</p>
            </div>
          </div>
          <button 
            type="button" 
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-slate-800 hover:bg-slate-700 text-slate-300 flex items-center justify-center transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 overflow-y-auto space-y-5">
          {submitted ? (
            <div className="text-center py-8 space-y-4">
              <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto shadow-inner">
                <CheckCircle className="w-10 h-10" />
              </div>
              <h3 className="text-2xl font-bold text-slate-900">Quote Request Received!</h3>
              <p className="text-sm text-slate-600 max-w-md mx-auto">
                Thank you <strong>{formData.name || 'Valued Partner'}</strong>. Our master digitizing team is analyzing your artwork file. You will receive an official price quote and stitch proof in <strong>{formData.turnaround}</strong>.
              </p>
              <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 text-left text-xs space-y-1 max-w-sm mx-auto">
                <div className="flex justify-between">
                  <span className="text-slate-500">Service:</span>
                  <span className="font-semibold text-slate-800">{formData.serviceType.toUpperCase()}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Delivery Format:</span>
                  <span className="font-semibold text-slate-800">{formData.format}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Target Speed:</span>
                  <span className="font-semibold text-slate-800">{formData.turnaround}</span>
                </div>
              </div>
              <Button variant="primary" onClick={handleReset} className="w-full sm:w-auto">
                Submit Another Quote
              </Button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Your Full Name *</label>
                  <input 
                    type="text" 
                    required 
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="e.g. John Miller" 
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 text-slate-900"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Business Email *</label>
                  <input 
                    type="email" 
                    required 
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="john@embroideryshop.com" 
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 text-slate-900"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Company / Shop Name</label>
                  <input 
                    type="text" 
                    value={formData.company}
                    onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                    placeholder="e.g. Apex Apparel LA" 
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 text-slate-900"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Phone Number (SMS Alert)</label>
                  <input 
                    type="tel" 
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    placeholder="+1 (555) 000-0000" 
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 text-slate-900"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Digitizing Service *</label>
                  <select 
                    value={formData.serviceType}
                    onChange={(e) => setFormData({ ...formData, serviceType: e.target.value })}
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 text-slate-900"
                  >
                    <option value="3d-puff">3D Puff Cap Digitizing ($12.00)</option>
                    <option value="left-chest">Left Chest Logo ($10.00)</option>
                    <option value="jacket-back">Jacket Back / Large Format ($25.00)</option>
                    <option value="cap-hat">Cap Center-Out Digitizing ($12.00)</option>
                    <option value="vector-tracing">Vector Tracing Service ($8.00)</option>
                    <option value="leather-patch">Leather Patch Applique ($15.00)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Primary Machine Format *</label>
                  <select 
                    value={formData.format}
                    onChange={(e) => setFormData({ ...formData, format: e.target.value })}
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 text-slate-900"
                  >
                    <option value="DST + EMB (Wilcom)">DST + EMB (Wilcom Source)</option>
                    <option value="Tajima DST">Tajima DST</option>
                    <option value="Barudan DAT / DST">Barudan DAT / DST</option>
                    <option value="Brother PES">Brother PES / PEC</option>
                    <option value="Melco EXP">Melco EXP</option>
                    <option value="Pulse PXF">Pulse PXF</option>
                    <option value="Vector AI / EPS / SVG">Vector AI / EPS / SVG</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Upload Logo / Artwork Files</label>
                <FileUpload onFilesChange={(files) => setFormData({ ...formData, files })} />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Special Instructions & Thread Notes</label>
                <textarea 
                  rows="2"
                  value={formData.notes}
                  onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                  placeholder="e.g., Fabric type is 100% cotton pique polo. Need 3mm EVA foam support for hat front." 
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 text-slate-900"
                ></textarea>
              </div>

              <div className="pt-2">
                <Button type="submit" variant="primary" size="lg" className="w-full">
                  Submit Quote Request (Get Estimate in 15 Min)
                </Button>
              </div>

              <div className="flex items-center justify-center gap-4 text-xs text-slate-500 pt-2 border-t border-slate-100">
                <span className="flex items-center gap-1">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                  100% Free Trial Revision
                </span>
                <span className="flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5 text-blue-600" />
                  2-4 Hr Delivery
                </span>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}

export default QuoteModal;

