"use client";

import React, { useState } from 'react';
import { UploadCloud, FileCheck, X, AlertCircle } from 'lucide-react';

export function FileUpload({ onFilesChange, allowedFormats = ".jpg,.jpeg,.png,.ai,.eps,.svg,.pdf,.dst,.emb" }) {
  const [files, setFiles] = useState([]);
  const [isDragging, setIsDragging] = useState(false);

  const handleDragOver = (e) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      addFiles(Array.from(e.dataTransfer.files));
    }
  };

  const handleFileInput = (e) => {
    if (e.target.files && e.target.files.length > 0) {
      addFiles(Array.from(e.target.files));
    }
  };

  const addFiles = (newFiles) => {
    const updated = [...files, ...newFiles];
    setFiles(updated);
    if (onFilesChange) onFilesChange(updated);
  };

  const removeFile = (index) => {
    const updated = files.filter((_, i) => i !== index);
    setFiles(updated);
    if (onFilesChange) onFilesChange(updated);
  };

  return (
    <div className="w-full space-y-3">
      <div 
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        className={`relative border-2 border-dashed rounded-2xl p-6 text-center transition-all duration-200 ${
          isDragging ? 'border-blue-500 bg-blue-50/50' : 'border-slate-300 hover:border-slate-400 bg-slate-50/50'
        }`}
      >
        <input 
          type="file" 
          multiple 
          accept={allowedFormats}
          onChange={handleFileInput}
          className="absolute inset-0 opacity-0 cursor-pointer w-full h-full" 
        />
        <div className="flex flex-col items-center justify-center space-y-2">
          <div className="w-12 h-12 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center">
            <UploadCloud className="w-6 h-6" />
          </div>
          <div>
            <span className="font-semibold text-slate-800 text-sm">Click to upload artwork</span>
            <span className="text-slate-500 text-sm"> or drag & drop</span>
          </div>
          <p className="text-xs text-slate-500">
            Supports AI, EPS, SVG, PNG, JPG, PDF, EMB, DST (Max 50MB per file)
          </p>
        </div>
      </div>

      {files.length > 0 && (
        <div className="space-y-2 max-h-40 overflow-y-auto pr-1">
          {files.map((file, idx) => (
            <div key={idx} className="flex items-center justify-between p-2.5 bg-white border border-slate-200 rounded-xl text-xs sm:text-sm">
              <div className="flex items-center gap-2 overflow-hidden">
                <FileCheck className="w-4 h-4 text-emerald-600 shrink-0" />
                <span className="font-medium text-slate-800 truncate max-w-[200px]">{file.name}</span>
                <span className="text-slate-400 text-xs shrink-0">({(file.size / 1024 / 1024).toFixed(2)} MB)</span>
              </div>
              <button 
                type="button" 
                onClick={() => removeFile(idx)}
                className="text-slate-400 hover:text-red-500 p-1 transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default FileUpload;

