import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { ApiExplorer } from './components/ApiExplorer';
import { PageContentStudio } from './components/PageContentStudio';
import { AdminSandbox } from './components/AdminSandbox';
import { CodeViewer } from './components/CodeViewer';
import { DockerTopology } from './components/DockerTopology';

export default function App() {
  const [activeTab, setActiveTab] = useState('api');

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans selection:bg-emerald-500 selection:text-slate-950">
      
      {/* Top Sticky Header */}
      <Navbar activeTab={activeTab} setActiveTab={setActiveTab} />

      {/* Main Workspace Body */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {activeTab === 'api' && <ApiExplorer />}
        {activeTab === 'page-studio' && <PageContentStudio />}
        {activeTab === 'admin' && <AdminSandbox />}
        {activeTab === 'code' && <CodeViewer />}
        {activeTab === 'docker' && <DockerTopology />}
      </main>

      {/* Footer Audit Information */}
      <footer className="border-t border-slate-900 bg-slate-950 py-6 text-center text-xs text-slate-500 font-mono">
        <p>Embroidery Digitizing & Vector Design Service • Senior Django 5.x REST Backend Architecture</p>
        <p className="text-[11px] text-slate-600 mt-1">PostgreSQL 16 • Redis Cache • Daphne ASGI • Dockerized (Port 8000 Internal)</p>
      </footer>

    </div>
  );
}
