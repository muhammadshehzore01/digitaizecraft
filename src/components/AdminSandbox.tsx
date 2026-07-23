import React, { useState, useEffect } from 'react';
import { Shield, Plus, CheckCircle, Search, RefreshCw, Scissors, MapPin, ShoppingBag } from 'lucide-react';

export const AdminSandbox: React.FC = () => {
  const [activeSubTab, setActiveSubTab] = useState<'services' | 'locations' | 'orders'>('services');
  
  const [services, setServices] = useState<any[]>([]);
  const [locations, setLocations] = useState<any[]>([]);
  const [orders, setOrders] = useState<any[]>([]);

  const [loading, setLoading] = useState(false);

  // New Service Form state
  const [newSvcName, setNewSvcName] = useState('');
  const [newSvcPrice, setNewSvcPrice] = useState('12.00');
  const [newSvcDesc, setNewSvcDesc] = useState('');

  // New Location Form state
  const [newCity, setNewCity] = useState('');
  const [newState, setNewState] = useState('');

  const loadAllData = () => {
    setLoading(true);
    Promise.all([
      fetch('/api/v1/services/').then(r => r.json()),
      fetch('/api/v1/locations/').then(r => r.json()),
      fetch('/api/v1/orders/').then(r => r.json())
    ]).then(([svcRes, locRes, ordRes]) => {
      if (svcRes.data) setServices(svcRes.data);
      if (locRes.data) setLocations(locRes.data);
      if (ordRes.data) setOrders(ordRes.data);
    }).finally(() => setLoading(false));
  };

  useEffect(() => {
    loadAllData();
  }, []);

  const handleAddService = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newSvcName) return;

    fetch('/api/v1/services/', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: newSvcName,
        slug: newSvcName.toLowerCase().replace(/\s+/g, '-'),
        starting_price: newSvcPrice,
        short_description: newSvcDesc || 'Custom embroidery digitizing service.'
      })
    }).then(() => {
      setNewSvcName('');
      setNewSvcDesc('');
      loadAllData();
    });
  };

  const handleAddLocation = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCity || !newState) return;

    fetch('/api/v1/locations/', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        city: newCity,
        state: newState,
        slug: `${newCity.toLowerCase().replace(/\s+/g, '-')}-${newState.toLowerCase()}`
      })
    }).then(() => {
      setNewCity('');
      setNewState('');
      loadAllData();
    });
  };

  return (
    <div className="space-y-6">
      
      {/* Admin Header */}
      <div className="bg-slate-900 p-6 rounded-2xl border border-slate-800 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-white flex items-center gap-2">
            <Shield className="w-5 h-5 text-emerald-400" />
            Django Admin Control Panel Simulation
          </h2>
          <p className="text-sm text-slate-400 mt-1">
            Simulates `/admin/` view state management for services, geographic locations, and customer quote orders.
          </p>
        </div>

        <button
          onClick={loadAllData}
          disabled={loading}
          className="flex items-center space-x-2 bg-slate-800 hover:bg-slate-700 text-slate-200 px-4 py-2 rounded-xl text-xs font-mono transition-all border border-slate-700 cursor-pointer"
        >
          <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin text-emerald-400' : ''}`} />
          <span>Refresh Records</span>
        </button>
      </div>

      {/* Sub tabs */}
      <div className="flex border-b border-slate-800 space-x-4">
        <button
          onClick={() => setActiveSubTab('services')}
          className={`pb-3 px-2 font-semibold text-sm transition-all border-b-2 cursor-pointer flex items-center gap-2 ${
            activeSubTab === 'services'
              ? 'border-emerald-500 text-emerald-400'
              : 'border-transparent text-slate-400 hover:text-slate-200'
          }`}
        >
          <Scissors className="w-4 h-4" />
          <span>Services Catalog ({services.length})</span>
        </button>

        <button
          onClick={() => setActiveSubTab('locations')}
          className={`pb-3 px-2 font-semibold text-sm transition-all border-b-2 cursor-pointer flex items-center gap-2 ${
            activeSubTab === 'locations'
              ? 'border-emerald-500 text-emerald-400'
              : 'border-transparent text-slate-400 hover:text-slate-200'
          }`}
        >
          <MapPin className="w-4 h-4" />
          <span>Locations Directory ({locations.length})</span>
        </button>

        <button
          onClick={() => setActiveSubTab('orders')}
          className={`pb-3 px-2 font-semibold text-sm transition-all border-b-2 cursor-pointer flex items-center gap-2 ${
            activeSubTab === 'orders'
              ? 'border-emerald-500 text-emerald-400'
              : 'border-transparent text-slate-400 hover:text-slate-200'
          }`}
        >
          <ShoppingBag className="w-4 h-4" />
          <span>Quote Orders ({orders.length})</span>
        </button>
      </div>

      {/* Sub Tab Contents */}
      {activeSubTab === 'services' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          
          {/* Add Service Form */}
          <div className="lg:col-span-4 bg-slate-900 p-5 rounded-2xl border border-slate-800 space-y-4">
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              <Plus className="w-4 h-4 text-emerald-400" /> Add New Service Entity
            </h3>
            <form onSubmit={handleAddService} className="space-y-3">
              <div>
                <label className="text-xs font-semibold text-slate-400 block mb-1">Service Title</label>
                <input
                  type="text"
                  placeholder="e.g. Applique Embroidery Digitizing"
                  value={newSvcName}
                  onChange={(e) => setNewSvcName(e.target.value)}
                  className="w-full bg-slate-950 text-slate-200 text-xs px-3 py-2 rounded-lg border border-slate-800 focus:outline-none focus:border-emerald-500"
                  required
                />
              </div>
              <div>
                <label className="text-xs font-semibold text-slate-400 block mb-1">Starting Price ($ USD)</label>
                <input
                  type="number"
                  step="0.50"
                  value={newSvcPrice}
                  onChange={(e) => setNewSvcPrice(e.target.value)}
                  className="w-full bg-slate-950 text-slate-200 text-xs px-3 py-2 rounded-lg border border-slate-800 focus:outline-none focus:border-emerald-500"
                  required
                />
              </div>
              <div>
                <label className="text-xs font-semibold text-slate-400 block mb-1">Short Description</label>
                <textarea
                  placeholder="Brief summary..."
                  value={newSvcDesc}
                  onChange={(e) => setNewSvcDesc(e.target.value)}
                  rows={3}
                  className="w-full bg-slate-950 text-slate-200 text-xs px-3 py-2 rounded-lg border border-slate-800 focus:outline-none focus:border-emerald-500"
                />
              </div>
              <button
                type="submit"
                className="w-full bg-emerald-600 hover:bg-emerald-500 text-white font-semibold py-2 rounded-lg text-xs transition-all cursor-pointer"
              >
                Save to Database
              </button>
            </form>
          </div>

          {/* Service List Table */}
          <div className="lg:col-span-8 bg-slate-900 rounded-2xl border border-slate-800 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs text-slate-300">
                <thead className="bg-slate-950/80 uppercase font-mono text-[11px] text-slate-400 border-b border-slate-800">
                  <tr>
                    <th className="p-3">ID</th>
                    <th className="p-3">Service Name</th>
                    <th className="p-3">Slug</th>
                    <th className="p-3">Starting Price</th>
                    <th className="p-3">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/60 font-mono">
                  {services.map((svc) => (
                    <tr key={svc.id} className="hover:bg-slate-800/40">
                      <td className="p-3 text-slate-500">#{svc.id}</td>
                      <td className="p-3 font-semibold text-white">{svc.name}</td>
                      <td className="p-3 text-emerald-400">{svc.slug}</td>
                      <td className="p-3 text-amber-400">${svc.starting_price}</td>
                      <td className="p-3">
                        <span className="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-400 text-[10px] font-bold">
                          Active
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

        </div>
      )}

      {activeSubTab === 'locations' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          
          <div className="lg:col-span-4 bg-slate-900 p-5 rounded-2xl border border-slate-800 space-y-4">
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              <Plus className="w-4 h-4 text-emerald-400" /> Add Geographic City Target
            </h3>
            <form onSubmit={handleAddLocation} className="space-y-3">
              <div>
                <label className="text-xs font-semibold text-slate-400 block mb-1">City Name</label>
                <input
                  type="text"
                  placeholder="e.g. Phoenix"
                  value={newCity}
                  onChange={(e) => setNewCity(e.target.value)}
                  className="w-full bg-slate-950 text-slate-200 text-xs px-3 py-2 rounded-lg border border-slate-800 focus:outline-none focus:border-emerald-500"
                  required
                />
              </div>
              <div>
                <label className="text-xs font-semibold text-slate-400 block mb-1">State Abbreviation</label>
                <input
                  type="text"
                  placeholder="e.g. AZ"
                  value={newState}
                  onChange={(e) => setNewState(e.target.value)}
                  className="w-full bg-slate-950 text-slate-200 text-xs px-3 py-2 rounded-lg border border-slate-800 focus:outline-none focus:border-emerald-500"
                  required
                />
              </div>
              <button
                type="submit"
                className="w-full bg-emerald-600 hover:bg-emerald-500 text-white font-semibold py-2 rounded-lg text-xs transition-all cursor-pointer"
              >
                Register Target City
              </button>
            </form>
          </div>

          <div className="lg:col-span-8 bg-slate-900 rounded-2xl border border-slate-800 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs text-slate-300">
                <thead className="bg-slate-950/80 uppercase font-mono text-[11px] text-slate-400 border-b border-slate-800">
                  <tr>
                    <th className="p-3">ID</th>
                    <th className="p-3">City</th>
                    <th className="p-3">State</th>
                    <th className="p-3">URL Slug</th>
                    <th className="p-3">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/60 font-mono">
                  {locations.map((loc) => (
                    <tr key={loc.id} className="hover:bg-slate-800/40">
                      <td className="p-3 text-slate-500">#{loc.id}</td>
                      <td className="p-3 font-semibold text-white">{loc.city}</td>
                      <td className="p-3 text-slate-300">{loc.state}</td>
                      <td className="p-3 text-emerald-400">{loc.slug}</td>
                      <td className="p-3">
                        <span className="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-400 text-[10px] font-bold">
                          Active
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

        </div>
      )}

      {activeSubTab === 'orders' && (
        <div className="bg-slate-900 rounded-2xl border border-slate-800 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs text-slate-300">
              <thead className="bg-slate-950/80 uppercase font-mono text-[11px] text-slate-400 border-b border-slate-800">
                <tr>
                  <th className="p-3">Order #</th>
                  <th className="p-3">Customer</th>
                  <th className="p-3">Stitch Count</th>
                  <th className="p-3">Turnaround</th>
                  <th className="p-3">Price Quoted</th>
                  <th className="p-3">Workflow Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/60 font-mono">
                {orders.map((ord) => (
                  <tr key={ord.id} className="hover:bg-slate-800/40">
                    <td className="p-3 font-bold text-emerald-400">{ord.order_number}</td>
                    <td className="p-3">
                      <div className="font-semibold text-white">{ord.customer_name}</div>
                      <div className="text-[10px] text-slate-500">{ord.customer_email}</div>
                    </td>
                    <td className="p-3 text-slate-300">{ord.estimated_stitch_count.toLocaleString()} stitches</td>
                    <td className="p-3 text-amber-300">{ord.turnaround_hours} Hours</td>
                    <td className="p-3 font-bold text-white">${ord.price_quoted}</td>
                    <td className="p-3">
                      <span className="px-2 py-0.5 rounded bg-blue-500/20 text-blue-300 text-[10px] font-bold">
                        {ord.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

    </div>
  );
};
