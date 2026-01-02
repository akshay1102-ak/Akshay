
import React, { useState, useEffect, useMemo } from 'react';
import Sidebar from './components/Sidebar';
import SIMCard from './components/SIMCard';
import AddSIMModal from './components/AddSIMModal';
import { SIM, SIMStatus, SalesRecord } from './types';
import { INITIAL_SIMS } from './constants';
import { getMarketInsights } from './services/geminiService';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell, PieChart, Pie } from 'recharts';

const App: React.FC = () => {
  const [sims, setSims] = useState<SIM[]>(INITIAL_SIMS);
  const [sales, setSales] = useState<SalesRecord[]>([]);
  const [activeTab, setActiveTab] = useState<'inventory' | 'marketplace' | 'analytics'>('inventory');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [aiInsights, setAiInsights] = useState<string>('');
  const [isGeneratingInsights, setIsGeneratingInsights] = useState(false);

  const filteredSims = useMemo(() => {
    return sims.filter(s => 
      s.carrier.toLowerCase().includes(searchQuery.toLowerCase()) || 
      s.serialNumber.includes(searchQuery)
    );
  }, [sims, searchQuery]);

  const availableSims = useMemo(() => {
    return filteredSims.filter(s => s.status === SIMStatus.AVAILABLE);
  }, [filteredSims]);

  const handleAddSIM = (newSim: SIM) => {
    setSims([newSim, ...sims]);
  };

  const handleSellSIM = (sim: SIM) => {
    setSims(prev => prev.map(s => s.id === sim.id ? { ...s, status: SIMStatus.SOLD } : s));
    const sale: SalesRecord = {
      id: Math.random().toString(36).substr(2, 9),
      simId: sim.id,
      soldAt: new Date().toISOString(),
      soldPrice: sim.price,
      customerName: 'Guest User'
    };
    setSales([sale, ...sales]);
  };

  const handleDeleteSIM = (id: string) => {
    if (window.confirm('Are you sure you want to remove this SIM?')) {
      setSims(prev => prev.filter(s => s.id !== id));
    }
  };

  const fetchInsights = async () => {
    setIsGeneratingInsights(true);
    const insights = await getMarketInsights(sims);
    setAiInsights(insights);
    setIsGeneratingInsights(false);
  };

  const chartData = useMemo(() => {
    const carrierCount: Record<string, number> = {};
    sims.forEach(s => {
      carrierCount[s.carrier] = (carrierCount[s.carrier] || 0) + 1;
    });
    return Object.entries(carrierCount).map(([name, count]) => ({ name, count }));
  }, [sims]);

  const COLORS = ['#3b82f6', '#6366f1', '#f59e0b', '#ef4444', '#10b981', '#8b5cf6'];

  return (
    <div className="flex min-h-screen bg-slate-50">
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />

      <main className="flex-1 ml-64 p-8">
        {/* Header Section */}
        <div className="flex justify-between items-center mb-10">
          <div>
            <h2 className="text-3xl font-black text-slate-800 tracking-tight">
              {activeTab === 'inventory' && 'Inventory Control'}
              {activeTab === 'marketplace' && 'Global Marketplace'}
              {activeTab === 'analytics' && 'Performance Analytics'}
            </h2>
            <p className="text-slate-500 mt-1 font-medium">Manage your digital assets and physical SIM cards seamlessly.</p>
          </div>

          <div className="flex items-center space-x-4">
            <div className="relative">
              <i className="fas fa-search absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"></i>
              <input 
                type="text" 
                placeholder="Search ICCID or Carrier..."
                className="bg-white border border-slate-200 rounded-full pl-11 pr-6 py-2.5 outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent w-72 shadow-sm transition-all"
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
              />
            </div>
            {activeTab === 'inventory' && (
              <button 
                onClick={() => setIsModalOpen(true)}
                className="bg-blue-600 hover:bg-blue-700 text-white font-bold px-6 py-2.5 rounded-full shadow-lg shadow-blue-500/20 flex items-center space-x-2 transition-all active:scale-95"
              >
                <i className="fas fa-plus"></i>
                <span>Add SIM</span>
              </button>
            )}
          </div>
        </div>

        {/* Tab Content */}
        <div className="space-y-8">
          {activeTab === 'inventory' && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredSims.length > 0 ? (
                filteredSims.map(sim => (
                  <SIMCard 
                    key={sim.id} 
                    sim={sim} 
                    variant="inventory" 
                    onDelete={handleDeleteSIM}
                  />
                ))
              ) : (
                <div className="col-span-full py-20 text-center">
                  <div className="bg-slate-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
                    <i className="fas fa-search text-3xl text-slate-300"></i>
                  </div>
                  <h3 className="text-xl font-bold text-slate-700">No SIM cards found</h3>
                  <p className="text-slate-500">Try adjusting your search or add a new card.</p>
                </div>
              )}
            </div>
          )}

          {activeTab === 'marketplace' && (
            <div className="space-y-8">
              <div className="bg-gradient-to-br from-indigo-600 to-blue-700 rounded-3xl p-8 text-white shadow-xl flex items-center justify-between">
                <div className="max-w-xl">
                  <h3 className="text-2xl font-bold mb-2">Powering Global Connectivity</h3>
                  <p className="opacity-90 leading-relaxed">Choose from our curated collection of high-performance SIMs. All eSIMs are delivered instantly upon purchase.</p>
                  <div className="mt-6 flex gap-4">
                    <div className="bg-white/10 backdrop-blur-md px-4 py-2 rounded-xl text-sm font-bold border border-white/10">
                      <i className="fas fa-bolt mr-2"></i> Instant Delivery
                    </div>
                    <div className="bg-white/10 backdrop-blur-md px-4 py-2 rounded-xl text-sm font-bold border border-white/10">
                      <i className="fas fa-shield-halved mr-2"></i> Verified Carriers
                    </div>
                  </div>
                </div>
                <div className="hidden lg:block">
                  <i className="fas fa-globe-americas text-8xl opacity-30"></i>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {availableSims.length > 0 ? (
                  availableSims.map(sim => (
                    <SIMCard 
                      key={sim.id} 
                      sim={sim} 
                      variant="marketplace" 
                      onSell={handleSellSIM}
                    />
                  ))
                ) : (
                  <div className="col-span-full py-20 text-center bg-white rounded-3xl border border-dashed border-slate-200">
                    <h3 className="text-xl font-bold text-slate-700">The Marketplace is Empty</h3>
                    <p className="text-slate-500">Add SIMs to your inventory and set them as Available to sell them here.</p>
                  </div>
                )}
              </div>
            </div>
          )}

          {activeTab === 'analytics' && (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100">
                <h3 className="text-xl font-bold text-slate-800 mb-6">Inventory by Carrier</h3>
                <div className="h-80 w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={chartData}>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                      <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} />
                      <YAxis axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} />
                      <Tooltip 
                        contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                        cursor={{ fill: '#f8fafc' }}
                      />
                      <Bar dataKey="count" radius={[8, 8, 0, 0]}>
                        {chartData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                        ))}
                      </Bar>
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>

              <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100 flex flex-col">
                <div className="flex justify-between items-center mb-6">
                  <h3 className="text-xl font-bold text-slate-800">AI Market Insights</h3>
                  <button 
                    onClick={fetchInsights}
                    disabled={isGeneratingInsights}
                    className="text-xs bg-indigo-50 text-indigo-600 px-3 py-1.5 rounded-full font-bold hover:bg-indigo-100 transition-colors flex items-center gap-2"
                  >
                    <i className={`fas ${isGeneratingInsights ? 'fa-sync fa-spin' : 'fa-wand-magic-sparkles'}`}></i>
                    Refresh Analysis
                  </button>
                </div>
                <div className="flex-1 bg-slate-50 rounded-2xl p-6 overflow-y-auto">
                  {aiInsights ? (
                    <div className="prose prose-sm text-slate-600 leading-relaxed whitespace-pre-line">
                      {aiInsights}
                    </div>
                  ) : (
                    <div className="h-full flex flex-col items-center justify-center text-center opacity-40">
                      <i className="fas fa-brain text-5xl mb-4"></i>
                      <p className="font-medium">Get AI-driven tips on your inventory value and market trends.</p>
                    </div>
                  )}
                </div>
              </div>

              <div className="lg:col-span-2 grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-blue-50 border border-blue-100 p-6 rounded-3xl">
                  <p className="text-blue-600 text-sm font-bold uppercase tracking-wider mb-1">Total Assets</p>
                  <p className="text-3xl font-black text-blue-900">{sims.length}</p>
                </div>
                <div className="bg-green-50 border border-green-100 p-6 rounded-3xl">
                  <p className="text-green-600 text-sm font-bold uppercase tracking-wider mb-1">Items Sold</p>
                  <p className="text-3xl font-black text-green-900">{sales.length}</p>
                </div>
                <div className="bg-amber-50 border border-amber-100 p-6 rounded-3xl">
                  <p className="text-amber-600 text-sm font-bold uppercase tracking-wider mb-1">Est. Revenue</p>
                  <p className="text-3xl font-black text-amber-900">
                    ${sales.reduce((acc, sale) => acc + sale.soldPrice, 0).toFixed(2)}
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>
      </main>

      <AddSIMModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        onAdd={handleAddSIM} 
      />
    </div>
  );
};

export default App;
