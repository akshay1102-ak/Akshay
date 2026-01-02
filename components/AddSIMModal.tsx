
import React, { useState } from 'react';
import { SIM, SIMType, SIMStatus } from '../types';
import { CARRIERS } from '../constants';
import { generateSIMDescription } from '../services/geminiService';

interface AddSIMModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAdd: (sim: SIM) => void;
}

const AddSIMModal: React.FC<AddSIMModalProps> = ({ isOpen, onClose, onAdd }) => {
  const [formData, setFormData] = useState<Partial<SIM>>({
    carrier: CARRIERS[0],
    type: SIMType.PHYSICAL,
    dataLimitGB: 20,
    price: 15.00,
    expiryDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
    serialNumber: '',
    description: ''
  });
  const [isGenerating, setIsGenerating] = useState(false);

  if (!isOpen) return null;

  const handleGenerateAI = async () => {
    setIsGenerating(true);
    const desc = await generateSIMDescription(formData);
    setFormData(prev => ({ ...prev, description: desc }));
    setIsGenerating(false);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newSim: SIM = {
      id: Math.random().toString(36).substr(2, 9),
      serialNumber: formData.serialNumber || 'SN-' + Math.floor(Math.random() * 1000000),
      carrier: formData.carrier!,
      type: formData.type!,
      dataLimitGB: Number(formData.dataLimitGB),
      remainingDataGB: Number(formData.dataLimitGB),
      expiryDate: formData.expiryDate!,
      price: Number(formData.price),
      status: SIMStatus.AVAILABLE,
      description: formData.description
    };
    onAdd(newSim);
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-3xl w-full max-w-lg shadow-2xl overflow-hidden animate-in fade-in zoom-in duration-200">
        <div className="p-8">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold text-slate-800">Add New SIM</h2>
            <button onClick={onClose} className="text-slate-400 hover:text-slate-600 text-xl">
              <i className="fas fa-times"></i>
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-500 uppercase">Carrier</label>
                <select 
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2 focus:ring-2 focus:ring-blue-500 outline-none"
                  value={formData.carrier}
                  onChange={e => setFormData({ ...formData, carrier: e.target.value })}
                >
                  {CARRIERS.map(c => <option key={c} value={c}>{c}</option>)}
                </select>
              </div>
              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-500 uppercase">Type</label>
                <select 
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2 focus:ring-2 focus:ring-blue-500 outline-none"
                  value={formData.type}
                  onChange={e => setFormData({ ...formData, type: e.target.value as SIMType })}
                >
                  <option value={SIMType.PHYSICAL}>Physical SIM</option>
                  <option value={SIMType.ESIM}>eSIM</option>
                </select>
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-500 uppercase">Serial Number (ICCID)</label>
              <input 
                type="text"
                placeholder="Enter serial number"
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2 focus:ring-2 focus:ring-blue-500 outline-none"
                value={formData.serialNumber}
                onChange={e => setFormData({ ...formData, serialNumber: e.target.value })}
                required
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-500 uppercase">Data Limit (GB)</label>
                <input 
                  type="number"
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2 focus:ring-2 focus:ring-blue-500 outline-none"
                  value={formData.dataLimitGB}
                  onChange={e => setFormData({ ...formData, dataLimitGB: Number(e.target.value) })}
                  required
                />
              </div>
              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-500 uppercase">Price ($)</label>
                <input 
                  type="number"
                  step="0.01"
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2 focus:ring-2 focus:ring-blue-500 outline-none"
                  value={formData.price}
                  onChange={e => setFormData({ ...formData, price: Number(e.target.value) })}
                  required
                />
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-500 uppercase">Expiry Date</label>
              <input 
                type="date"
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2 focus:ring-2 focus:ring-blue-500 outline-none"
                value={formData.expiryDate}
                onChange={e => setFormData({ ...formData, expiryDate: e.target.value })}
                required
              />
            </div>

            <div className="space-y-1">
              <div className="flex justify-between items-center mb-1">
                <label className="text-xs font-bold text-slate-500 uppercase">Description</label>
                <button 
                  type="button"
                  onClick={handleGenerateAI}
                  disabled={isGenerating}
                  className="text-[10px] bg-indigo-50 text-indigo-600 px-2 py-1 rounded-md font-bold hover:bg-indigo-100 transition-colors flex items-center gap-1"
                >
                  <i className={`fas ${isGenerating ? 'fa-spinner fa-spin' : 'fa-wand-magic-sparkles'}`}></i>
                  {isGenerating ? 'Generating...' : 'AI Enhance'}
                </button>
              </div>
              <textarea 
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2 focus:ring-2 focus:ring-blue-500 outline-none h-24 resize-none"
                value={formData.description}
                onChange={e => setFormData({ ...formData, description: e.target.value })}
                placeholder="Describe your plan..."
              />
            </div>

            <button 
              type="submit"
              className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 rounded-2xl shadow-lg shadow-blue-500/20 transition-all active:scale-[0.98]"
            >
              Add SIM to Inventory
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default AddSIMModal;
