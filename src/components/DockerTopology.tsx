import React from 'react';
import { Database, Cpu, ShieldCheck, HardDrive, Network, CheckCircle2, Lock, ArrowDown } from 'lucide-react';

export const DockerTopology: React.FC = () => {
  return (
    <div className="space-y-6">
      
      {/* Title Header */}
      <div className="bg-slate-900 p-6 rounded-2xl border border-slate-800">
        <h2 className="text-xl font-bold text-white flex items-center gap-2">
          <Cpu className="w-5 h-5 text-emerald-400" />
          Production Docker Infrastructure & Network Topology
        </h2>
        <p className="text-sm text-slate-400 mt-1">
          Visual representation of internal Docker network, non-root security rules, healthchecks, and startup dependency order.
        </p>
      </div>

      {/* Startup Sequence Stepper */}
      <div className="bg-slate-900 p-6 rounded-2xl border border-slate-800 space-y-4">
        <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider">
          Container Startup Lifecycle & Dependency Graph
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-4 gap-3 font-mono text-xs">
          
          <div className="bg-slate-950 p-3 rounded-xl border border-slate-800 space-y-1">
            <span className="text-emerald-400 font-bold">1. Start PostgreSQL</span>
            <p className="text-slate-400 text-[11px]">Boots postgres:16-alpine. Waits for pg_isready healthcheck.</p>
          </div>

          <div className="bg-slate-950 p-3 rounded-xl border border-slate-800 space-y-1">
            <span className="text-emerald-400 font-bold">2. Start Redis</span>
            <p className="text-slate-400 text-[11px]">Boots redis:7-alpine. Verifies PING status.</p>
          </div>

          <div className="bg-slate-950 p-3 rounded-xl border border-slate-800 space-y-1">
            <span className="text-emerald-400 font-bold">3. Entrypoint Script</span>
            <p className="text-slate-400 text-[11px]">Runs manage.py migrate, collectstatic, & seed_data.</p>
          </div>

          <div className="bg-slate-950 p-3 rounded-xl border border-slate-800 space-y-1">
            <span className="text-emerald-400 font-bold">4. Launch Daphne</span>
            <p className="text-slate-400 text-[11px]">Daphne ASGI server binds to internal port 8000.</p>
          </div>

        </div>
      </div>

      {/* Network & Service Containers Topology Diagram */}
      <div className="bg-slate-950 p-8 rounded-2xl border border-slate-800 space-y-8 relative overflow-hidden">
        
        <div className="flex items-center justify-between border-b border-slate-800 pb-4">
          <div className="flex items-center space-x-2">
            <Network className="w-5 h-5 text-emerald-400" />
            <span className="font-bold text-white text-sm">Isolated Docker Bridge Network:</span>
            <span className="font-mono text-emerald-400 text-xs">embroidery_network</span>
          </div>
          <div className="flex items-center space-x-2 text-xs text-slate-400 font-mono">
            <Lock className="w-3.5 h-3.5 text-emerald-400" />
            <span>no-new-privileges:true Enforced</span>
          </div>
        </div>

        {/* Containers Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          
          {/* PostgreSQL Container Card */}
          <div className="bg-slate-900 p-5 rounded-xl border border-emerald-500/30 space-y-3 relative shadow-lg">
            <div className="flex items-center justify-between">
              <span className="px-2 py-0.5 rounded bg-blue-500/20 text-blue-300 font-mono text-[10px] font-bold">
                SERVICE: db
              </span>
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
            </div>
            <div className="space-y-1">
              <h4 className="font-bold text-white text-base flex items-center gap-2">
                <Database className="w-5 h-5 text-blue-400" /> PostgreSQL 16
              </h4>
              <p className="text-xs text-slate-400 font-mono">Image: postgres:16-alpine</p>
            </div>
            <div className="pt-2 border-t border-slate-800 text-[11px] font-mono space-y-1 text-slate-300">
              <p>• Internal Port: 5432</p>
              <p>• Volume: postgres_data</p>
              <p>• Healthcheck: pg_isready</p>
            </div>
          </div>

          {/* Redis Cache Container Card */}
          <div className="bg-slate-900 p-5 rounded-xl border border-rose-500/30 space-y-3 relative shadow-lg">
            <div className="flex items-center justify-between">
              <span className="px-2 py-0.5 rounded bg-rose-500/20 text-rose-300 font-mono text-[10px] font-bold">
                SERVICE: redis
              </span>
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
            </div>
            <div className="space-y-1">
              <h4 className="font-bold text-white text-base flex items-center gap-2">
                <Cpu className="w-5 h-5 text-rose-400" /> Redis Cache
              </h4>
              <p className="text-xs text-slate-400 font-mono">Image: redis:7-alpine</p>
            </div>
            <div className="pt-2 border-t border-slate-800 text-[11px] font-mono space-y-1 text-slate-300">
              <p>• Internal Port: 6379</p>
              <p>• Used for View Response Caching</p>
              <p>• Healthcheck: redis-cli ping</p>
            </div>
          </div>

          {/* Django Backend Container Card */}
          <div className="bg-slate-900 p-5 rounded-xl border border-emerald-500/50 space-y-3 relative shadow-lg shadow-emerald-950/40">
            <div className="flex items-center justify-between">
              <span className="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 font-mono text-[10px] font-bold">
                SERVICE: web
              </span>
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
            </div>
            <div className="space-y-1">
              <h4 className="font-bold text-white text-base flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-emerald-400" /> Django 5.x ASGI
              </h4>
              <p className="text-xs text-slate-400 font-mono">Server: Daphne / Gunicorn</p>
            </div>
            <div className="pt-2 border-t border-slate-800 text-[11px] font-mono space-y-1 text-slate-300">
              <p>• expose: - "8000"</p>
              <p>• Non-root User: appuser</p>
              <p>• Volumes: static_volume, media_volume</p>
            </div>
          </div>

        </div>

      </div>

    </div>
  );
};
