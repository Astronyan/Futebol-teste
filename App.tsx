
import React, { useState, useEffect, useCallback, useRef } from 'react';
import { UPGRADES, INITIAL_STATE } from './constants';
import { GameState, Upgrade } from './types';
import { UpgradeItem } from './components/UpgradeItem';
import { FloatingText } from './components/FloatingText';
import { getFootballCommentary } from './services/gemini';

const App: React.FC = () => {
  const [state, setState] = useState<GameState>(() => {
    const saved = localStorage.getItem('futclicker_save');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        return { ...INITIAL_STATE, ...parsed, lastUpdate: Date.now() };
      } catch (e) {
        return INITIAL_STATE;
      }
    }
    return INITIAL_STATE;
  });

  const [floaters, setFloaters] = useState<{ id: number; x: number; y: number; value: string }[]>([]);
  const [isCommentaryLoading, setIsCommentaryLoading] = useState(false);
  
  // Audio Refs (Simulated for now, could be added easily)
  const lastCommentaryTime = useRef<number>(0);

  // Auto-save
  useEffect(() => {
    localStorage.setItem('futclicker_save', JSON.stringify(state));
  }, [state]);

  // Main Game Loop (GPS)
  useEffect(() => {
    const interval = setInterval(() => {
      setState(prev => ({
        ...prev,
        goals: prev.goals + (prev.gps / 10),
        totalGoalsLifetime: prev.totalGoalsLifetime + (prev.gps / 10),
        lastUpdate: Date.now()
      }));
    }, 100);
    return () => clearInterval(interval);
  }, []);

  // AI Commentary Logic
  const triggerCommentary = useCallback(async (lastItem?: string) => {
    const now = Date.now();
    if (now - lastCommentaryTime.current < 30000 && !lastItem) return; // Limit random commentary to 30s
    
    setIsCommentaryLoading(true);
    const text = await getFootballCommentary(Math.floor(state.goals), lastItem);
    setState(prev => ({ ...prev, lastCommentary: text }));
    setIsCommentaryLoading(false);
    lastCommentaryTime.current = now;
  }, [state.goals]);

  // Periodic random commentary
  useEffect(() => {
    const timer = setInterval(() => triggerCommentary(), 45000);
    return () => clearInterval(timer);
  }, [triggerCommentary]);

  const handleBallClick = (e: React.MouseEvent | React.TouchEvent) => {
    const clientX = 'touches' in e ? e.touches[0].clientX : (e as React.MouseEvent).clientX;
    const clientY = 'touches' in e ? e.touches[0].clientY : (e as React.MouseEvent).clientY;

    const clickValue = state.gpc;
    setState(prev => ({
      ...prev,
      goals: prev.goals + clickValue,
      totalGoalsLifetime: prev.totalGoalsLifetime + clickValue
    }));

    const id = Date.now();
    setFloaters(prev => [...prev, { id, x: clientX, y: clientY, value: clickValue.toLocaleString() }]);
  };

  const getUpgradeCost = (upgrade: Upgrade) => {
    const count = state.inventory[upgrade.id] || 0;
    return Math.floor(upgrade.baseCost * Math.pow(1.15, count));
  };

  const buyUpgrade = (upgradeId: string) => {
    const upgrade = UPGRADES.find(u => u.id === upgradeId);
    if (!upgrade) return;

    const cost = getUpgradeCost(upgrade);
    if (state.goals >= cost) {
      setState(prev => {
        const newInventory = { ...prev.inventory, [upgradeId]: (prev.inventory[upgradeId] || 0) + 1 };
        
        // Recalculate GPS and GPC
        let newGps = 0;
        let newGpc = 1;
        UPGRADES.forEach(u => {
          const uCount = newInventory[u.id] || 0;
          newGps += uCount * u.baseGps;
          newGpc += uCount * u.baseGpc;
        });

        return {
          ...prev,
          goals: prev.goals - cost,
          inventory: newInventory,
          gps: newGps,
          gpc: newGpc
        };
      });
      triggerCommentary(upgrade.name);
    }
  };

  const formatNumber = (num: number) => {
    if (num >= 1000000) return (num / 1000000).toFixed(2) + 'M';
    if (num >= 1000) return (num / 1000).toFixed(1) + 'K';
    return Math.floor(num).toString();
  };

  return (
    <div className="h-screen w-full flex flex-col md:flex-row bg-[#052e16] text-white grass-pattern overflow-hidden">
      
      {/* Left Panel: Clicker Zone */}
      <div className="flex-1 flex flex-col items-center justify-between p-6 relative">
        
        {/* Header Stats */}
        <div className="w-full max-w-md bg-black/40 backdrop-blur-md p-4 rounded-2xl border border-white/10 text-center shadow-2xl mt-4">
          <h1 className="text-gray-400 text-xs font-bold uppercase tracking-widest mb-1">Total de Gols</h1>
          <div className="text-4xl md:text-5xl font-black text-yellow-400 tabular-nums">
            {formatNumber(state.goals)}
          </div>
          <div className="flex justify-between mt-3 px-4 text-xs font-semibold">
            <div className="text-blue-400">GPS: {formatNumber(state.gps)}</div>
            <div className="text-green-400">GPC: {formatNumber(state.gpc)}</div>
          </div>
        </div>

        {/* The Ball */}
        <div className="relative group flex items-center justify-center flex-1 w-full">
           <button 
            onMouseDown={handleBallClick}
            className="ball-bounce transition-transform hover:scale-105 active:scale-90"
           >
            <img 
              src="https://pngimg.com/uploads/football/football_PNG52789.png" 
              alt="Soccer Ball"
              className="w-48 h-48 md:w-80 md:h-80 drop-shadow-[0_25px_25px_rgba(0,0,0,0.5)] pointer-events-none"
            />
           </button>
        </div>

        {/* AI Commentary */}
        <div className="w-full max-w-xl mb-6">
          <div className="bg-blue-900/60 backdrop-blur-sm border-l-4 border-yellow-400 p-4 rounded-r-lg shadow-lg relative min-h-[80px] flex items-center">
            {isCommentaryLoading && (
              <div className="absolute top-2 right-2 animate-spin text-xs opacity-50">
                <i className="fas fa-circle-notch"></i>
              </div>
            )}
            <p className="italic text-sm md:text-lg font-bold leading-tight">
              &quot;{state.lastCommentary}&quot;
            </p>
          </div>
        </div>

        {/* Floating Numbers Container */}
        <div className="fixed inset-0 pointer-events-none overflow-hidden">
          {floaters.map(f => (
            <FloatingText 
              key={f.id} 
              x={f.x} 
              y={f.y} 
              value={f.value} 
              onComplete={() => setFloaters(prev => prev.filter(x => x.id !== f.id))} 
            />
          ))}
        </div>
      </div>

      {/* Right Panel: Shop */}
      <div className="w-full md:w-96 lg:w-[450px] bg-black/50 backdrop-blur-xl border-l border-white/10 flex flex-col h-1/2 md:h-full">
        <div className="p-6 border-b border-white/10 flex items-center justify-between">
          <h2 className="text-xl font-black uppercase tracking-tight flex items-center gap-2">
            <i className="fas fa-shopping-cart text-green-500"></i> Loja do Clube
          </h2>
          <div className="text-xs text-white/50 bg-white/10 px-2 py-1 rounded">
            {/* Fix: Explicitly type the reduce parameters as numbers to resolve the "Operator '+' cannot be applied to types 'unknown' and 'unknown'" error */}
            Nível do Império: {Object.values(state.inventory).reduce((a: number, b: number) => a + b, 0)}
          </div>
        </div>
        
        <div className="flex-1 overflow-y-auto p-4 custom-scrollbar">
          {UPGRADES.map(upgrade => (
            <UpgradeItem 
              key={upgrade.id}
              upgrade={upgrade}
              count={state.inventory[upgrade.id] || 0}
              cost={getUpgradeCost(upgrade)}
              canAfford={state.goals >= getUpgradeCost(upgrade)}
              onBuy={buyUpgrade}
            />
          ))}
        </div>

        <div className="p-4 bg-green-900/20 text-center text-[10px] text-white/40 uppercase tracking-widest font-bold">
          Dica: Compre treinadores para aumentar o GPS automático!
        </div>
      </div>

      {/* Persistent Mobile Call to Action */}
      <div className="md:hidden fixed bottom-4 right-4 z-50">
        <button 
          onClick={() => {
             const shop = document.querySelector('.overflow-y-auto');
             shop?.scrollIntoView({ behavior: 'smooth' });
          }}
          className="w-14 h-14 bg-yellow-500 rounded-full shadow-2xl flex items-center justify-center text-black text-xl border-4 border-[#052e16]"
        >
          <i className="fas fa-arrow-down"></i>
        </button>
      </div>

    </div>
  );
};

export default App;
