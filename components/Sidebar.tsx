
import React from 'react';

interface SidebarProps {
  activeTab: 'inventory' | 'marketplace' | 'analytics';
  setActiveTab: (tab: 'inventory' | 'marketplace' | 'analytics') => void;
}

const Sidebar: React.FC<SidebarProps> = ({ activeTab, setActiveTab }) => {
  const navItems = [
    { id: 'inventory', label: 'Inventory', icon: 'fa-box' },
    { id: 'marketplace', label: 'Marketplace', icon: 'fa-shop' },
    { id: 'analytics', label: 'Analytics', icon: 'fa-chart-line' },
  ];

  return (
    <div className="w-64 bg-slate-900 h-screen fixed left-0 top-0 text-white flex flex-col p-6 shadow-xl z-20">
      <div className="flex items-center space-x-3 mb-12">
        <div className="bg-blue-600 p-2 rounded-lg">
          <i className="fas fa-sim-card text-2xl"></i>
        </div>
        <h1 className="text-xl font-bold tracking-tight">SimHub</h1>
      </div>

      <nav className="flex-1 space-y-2">
        {navItems.map((item) => (
          <button
            key={item.id}
            onClick={() => setActiveTab(item.id as any)}
            className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl transition-all duration-200 ${
              activeTab === item.id
                ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/30'
                : 'text-slate-400 hover:bg-slate-800 hover:text-white'
            }`}
          >
            <i className={`fas ${item.icon} w-5 text-lg`}></i>
            <span className="font-medium">{item.label}</span>
          </button>
        ))}
      </nav>

      <div className="mt-auto pt-6 border-t border-slate-800">
        <div className="bg-slate-800 rounded-xl p-4">
          <p className="text-xs text-slate-500 uppercase font-bold mb-2">Pro Plan</p>
          <p className="text-sm text-slate-300 mb-4">You have used 85% of your storage.</p>
          <button className="w-full bg-slate-700 hover:bg-slate-600 py-2 rounded-lg text-sm font-medium transition-colors">
            Upgrade
          </button>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
