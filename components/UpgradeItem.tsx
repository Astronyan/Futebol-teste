
import React from 'react';
import { Upgrade } from '../types';

interface UpgradeItemProps {
  upgrade: Upgrade;
  count: number;
  canAfford: boolean;
  cost: number;
  onBuy: (id: string) => void;
}

export const UpgradeItem: React.FC<UpgradeItemProps> = ({ upgrade, count, canAfford, cost, onBuy }) => {
  return (
    <button
      disabled={!canAfford}
      onClick={() => onBuy(upgrade.id)}
      className={`w-full p-4 mb-3 rounded-xl border-2 flex items-center justify-between transition-all active:scale-95 ${
        canAfford 
          ? 'bg-white/10 border-green-500 hover:bg-white/20' 
          : 'bg-black/20 border-white/5 opacity-50 grayscale'
      }`}
    >
      <div className="flex items-center gap-4">
        <div className="w-12 h-12 rounded-lg bg-green-900/50 flex items-center justify-center text-2xl text-yellow-400">
          <i className={`fas ${upgrade.icon}`}></i>
        </div>
        <div className="text-left">
          <h3 className="font-bold text-white text-sm md:text-base">{upgrade.name}</h3>
          <p className="text-xs text-white/60 line-clamp-1">{upgrade.description}</p>
          <div className="flex gap-2 text-[10px] mt-1">
            {upgrade.baseGps > 0 && <span className="text-blue-400">+{upgrade.baseGps} GPS</span>}
            {upgrade.baseGpc > 0 && <span className="text-yellow-400">+{upgrade.baseGpc} GPC</span>}
          </div>
        </div>
      </div>
      <div className="text-right">
        <div className="text-yellow-400 font-bold text-sm">
          {cost.toLocaleString()} <i className="fas fa-futbol ml-1"></i>
        </div>
        <div className="text-white/40 text-xs font-mono">Qtd: {count}</div>
      </div>
    </button>
  );
};
