import React from 'react';
import { useApp } from '../context/AppContext';
import { Layers, Users, Activity, Flame, ShieldAlert, Cpu, ArrowUpRight, DollarSign } from 'lucide-react';

export const BaseStatsTicker = () => {
  const { baseStats, setActiveTab, activeTab } = useApp();

  const formatCurrency = (val) => {
    if (val >= 1e9) return `$${(val / 1e9).toFixed(2)}B`;
    if (val >= 1e6) return `$${(val / 1e6).toFixed(1)}M`;
    return `$${val.toLocaleString()}`;
  };

  const formatNumber = (val) => {
    if (val >= 1e6) return `${(val / 1e6).toFixed(2)}M`;
    if (val >= 1e3) return `${(val / 1e3).toFixed(1)}K`;
    return val.toLocaleString();
  };

  return (
    <div className="bg-slate-950/70 border-b border-slate-800/60 py-3">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
          
          {/* Card 1: Base TVL */}
          <div 
            onClick={() => setActiveTab('tvl')}
            className={`p-3 rounded-xl glass-panel glass-panel-hover cursor-pointer border ${
              activeTab === 'tvl' ? 'border-base-blue bg-base-blue/10' : 'border-slate-800/80'
            }`}
          >
            <div className="flex items-center justify-between text-xs text-slate-400 font-medium">
              <span className="flex items-center gap-1.5">
                <Layers className="w-3.5 h-3.5 text-base-cyan" />
                Base TVL
              </span>
              <span className="text-emerald-400 font-bold font-mono text-[11px] flex items-center">
                +{baseStats.tvlChange24h}%
              </span>
            </div>
            <div className="mt-1 flex items-baseline justify-between">
              <span className="text-lg font-bold text-white font-mono tracking-tight">
                {formatCurrency(baseStats.tvl)}
              </span>
              <span className="text-[10px] text-slate-400">Rank #2 L2</span>
            </div>
          </div>

          {/* Card 2: Total Base Wallets */}
          <div 
            onClick={() => setActiveTab('wallets')}
            className={`p-3 rounded-xl glass-panel glass-panel-hover cursor-pointer border ${
              activeTab === 'wallets' ? 'border-base-blue bg-base-blue/10' : 'border-slate-800/80'
            }`}
          >
            <div className="flex items-center justify-between text-xs text-slate-400 font-medium">
              <span className="flex items-center gap-1.5">
                <Users className="w-3.5 h-3.5 text-purple-400" />
                Total Wallets
              </span>
              <span className="text-emerald-400 font-bold font-mono text-[11px]">
                +{formatNumber(baseStats.newWallets24h)}
              </span>
            </div>
            <div className="mt-1 flex items-baseline justify-between">
              <span className="text-lg font-bold text-white font-mono tracking-tight">
                {formatNumber(baseStats.totalWallets)}
              </span>
              <span className="text-[10px] text-slate-400">1.42M Active</span>
            </div>
          </div>

          {/* Card 3: Top DEX Volume (Aerodrome) */}
          <div 
            onClick={() => setActiveTab('dexes')}
            className={`p-3 rounded-xl glass-panel glass-panel-hover cursor-pointer border ${
              activeTab === 'dexes' ? 'border-base-blue bg-base-blue/10' : 'border-slate-800/80'
            }`}
          >
            <div className="flex items-center justify-between text-xs text-slate-400 font-medium">
              <span className="flex items-center gap-1.5">
                <Activity className="w-3.5 h-3.5 text-blue-400" />
                Top DEX (Aerodrome)
              </span>
              <span className="text-base-cyan font-bold font-mono text-[11px]">
                61.5% Share
              </span>
            </div>
            <div className="mt-1 flex items-baseline justify-between">
              <span className="text-lg font-bold text-white font-mono tracking-tight">
                $584.2M
              </span>
              <span className="text-[10px] text-slate-400">24h Vol</span>
            </div>
          </div>

          {/* Card 4: Base Transactions & TPS */}
          <div className="p-3 rounded-xl glass-panel border border-slate-800/80 hidden sm:block">
            <div className="flex items-center justify-between text-xs text-slate-400 font-medium">
              <span className="flex items-center gap-1.5">
                <Cpu className="w-3.5 h-3.5 text-emerald-400" />
                Network Speed
              </span>
              <span className="text-emerald-400 font-bold font-mono text-[11px]">
                {baseStats.tps} TPS
              </span>
            </div>
            <div className="mt-1 flex items-baseline justify-between">
              <span className="text-lg font-bold text-white font-mono tracking-tight">
                {formatNumber(baseStats.totalTransactions24h)}
              </span>
              <span className="text-[10px] text-slate-400">24h Txs</span>
            </div>
          </div>

          {/* Card 5: Base L2 Gas Savings */}
          <div className="p-3 rounded-xl glass-panel border border-slate-800/80 hidden lg:block">
            <div className="flex items-center justify-between text-xs text-slate-400 font-medium">
              <span className="flex items-center gap-1.5">
                <Flame className="w-3.5 h-3.5 text-amber-400" />
                Avg Gas Fee
              </span>
              <span className="text-amber-400 font-bold font-mono text-[11px]">
                {baseStats.gasGwei} Gwei
              </span>
            </div>
            <div className="mt-1 flex items-baseline justify-between">
              <span className="text-lg font-bold text-white font-mono tracking-tight">
                ${baseStats.avgGasFeeUsd}
              </span>
              <span className="text-[10px] text-emerald-400 font-medium">
                Saved $42.8M vs ETH
              </span>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};
