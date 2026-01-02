
import React from 'react';
import { SIM, SIMStatus, SIMType } from '../types';

interface SIMCardProps {
  sim: SIM;
  onSell?: (sim: SIM) => void;
  onDelete?: (id: string) => void;
  variant: 'inventory' | 'marketplace';
}

const SIMCard: React.FC<SIMCardProps> = ({ sim, onSell, onDelete, variant }) => {
  const isExpired = new Date(sim.expiryDate) < new Date();
  const dataPercentage = (sim.remainingDataGB / sim.dataLimitGB) * 100;

  return (
    <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100 hover:shadow-md transition-shadow relative overflow-hidden">
      <div className={`absolute top-0 right-0 px-3 py-1 text-[10px] font-bold uppercase ${
        sim.type === SIMType.ESIM ? 'bg-indigo-100 text-indigo-700' : 'bg-amber-100 text-amber-700'
      }`}>
        {sim.type}
      </div>

      <div className="flex justify-between items-start mb-4">
        <div>
          <h3 className="text-lg font-bold text-slate-800">{sim.carrier}</h3>
          <p className="text-xs text-slate-400 font-mono">SN: {sim.serialNumber}</p>
        </div>
        <div className="text-right">
          <p className="text-xl font-bold text-blue-600">${sim.price.toFixed(2)}</p>
          <span className={`text-[10px] px-2 py-0.5 rounded-full font-semibold ${
            sim.status === SIMStatus.AVAILABLE ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
          }`}>
            {sim.status}
          </span>
        </div>
      </div>

      <div className="space-y-4">
        <div>
          <div className="flex justify-between text-xs text-slate-500 mb-1">
            <span>Data Balance</span>
            <span className="font-semibold text-slate-700">{sim.remainingDataGB}GB / {sim.dataLimitGB}GB</span>
          </div>
          <div className="w-full bg-slate-100 rounded-full h-2">
            <div 
              className={`h-2 rounded-full transition-all duration-500 ${dataPercentage < 20 ? 'bg-red-500' : 'bg-blue-500'}`}
              style={{ width: `${dataPercentage}%` }}
            ></div>
          </div>
        </div>

        <div className="flex items-center text-xs text-slate-500">
          <i className="far fa-calendar-alt mr-2"></i>
          Expires: <span className={`ml-1 font-medium ${isExpired ? 'text-red-500' : 'text-slate-700'}`}>{sim.expiryDate}</span>
        </div>

        {sim.description && (
          <p className="text-xs text-slate-600 bg-slate-50 p-3 rounded-lg border border-slate-100 italic">
            "{sim.description}"
          </p>
        )}

        <div className="flex gap-2 pt-2">
          {variant === 'marketplace' && sim.status === SIMStatus.AVAILABLE && (
            <button 
              onClick={() => onSell?.(sim)}
              className="flex-1 bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-xl text-sm font-bold transition-colors"
            >
              Purchase Now
            </button>
          )}
          {variant === 'inventory' && (
            <>
              <button 
                className="flex-1 bg-slate-100 hover:bg-slate-200 text-slate-700 py-2 rounded-xl text-sm font-bold transition-colors"
                onClick={() => {}} // Edit Logic
              >
                Edit
              </button>
              <button 
                onClick={() => onDelete?.(sim.id)}
                className="bg-red-50 hover:bg-red-100 text-red-600 p-2 rounded-xl transition-colors"
              >
                <i className="fas fa-trash-alt"></i>
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default SIMCard;
