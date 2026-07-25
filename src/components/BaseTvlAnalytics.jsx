import React from 'react';
import { useApp } from '../context/AppContext';
import { BASE_TVL_HISTORY } from '../data/mockData';
import { Landmark, TrendingUp, ShieldCheck, Flame, Cpu, DollarSign, Layers, ArrowUpRight } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';

export const BaseTvlAnalytics = () => {
  const { baseStats } = useApp();

  const formatCurrency = (val) => {
    if (val >= 1e9) return `$${(val / 1e9).toFixed(2)}B`;
    if (val >= 1e6) return `$${(val / 1e6).toFixed(1)}M`;
    return `$${val.toLocaleString()}`;
  };

  const topProtocolsByTvl = [
    { name: 'Aerodrome Finance', category: 'DEX / AMM', tvl: '$890.4M', share: '47.1%', color: '#0052FF' },
    { name: 'Uniswap V3 Base', category: 'DEX', tvl: '$512.0M', share: '27.1%', color: '#FF007A' },
    { name: 'Seamless Protocol', category: 'Lending', tvl: '$184.2M', share: '9.7%', color: '#00D1FF' },
    { name: 'Moonwell', category: 'Lending & Borrowing', tvl: '$128.5M', share: '6.8%', color: '#3B82F6' },
    { name: 'Extra Finance', category: 'Yield Farming', tvl: '$74.2M', share: '3.9%', color: '#10B981' },
    { name: 'Morpho Base', category: 'Optimized Lending', tvl: '$58.1M', share: '3.1%', color: '#8B5CF6' },
  ];

  return (
    <div className="space-y-6">
      
      {/* Header Banner */}
      <div className="glass-panel p-6 rounded-2xl border border-slate-800 bg-gradient-to-r from-slate-900 via-base-bg to-slate-900">
        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
          <div>
            <div className="flex items-center gap-2">
              <span className="p-2 rounded-xl bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
                <Landmark className="w-5 h-5" />
              </span>
              <h2 className="text-xl font-bold text-white">
                Base L2 Total Value Locked (TVL) & Growth Metrics
              </h2>
            </div>
            <p className="text-sm text-slate-400 mt-2 max-w-2xl">
              Comprehensive analysis of total capital locked across Base L2 smart contracts, liquid staking, DEX liquidity pools, and money markets.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="bg-slate-950/80 px-4 py-3 rounded-xl border border-slate-800">
              <span className="text-xs text-slate-400 font-medium block">Base Total TVL</span>
              <span className="text-2xl font-bold font-mono text-emerald-400">
                {formatCurrency(baseStats.tvl)}
              </span>
            </div>
            <div className="bg-slate-950/80 px-4 py-3 rounded-xl border border-slate-800">
              <span className="text-xs text-slate-400 font-medium block">7D Growth</span>
              <span className="text-2xl font-bold font-mono text-emerald-400">
                +{baseStats.tvlChange7d}%
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Chart & Highlights Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left 2 Cols: TVL Growth Chart */}
        <div className="lg:col-span-2 glass-panel p-6 rounded-2xl border border-slate-800 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-base font-bold text-white flex items-center gap-2">
              <TrendingUp className="w-4 h-4 text-base-cyan" />
              Base TVL Historical Trajectory ($ Billions)
            </h3>
            <span className="text-xs font-mono px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
              +33.1% 30-Day Surge
            </span>
          </div>

          <div className="h-72 w-full pt-4">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={BASE_TVL_HISTORY}>
                <defs>
                  <linearGradient id="tvlGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#0052FF" stopOpacity={0.8}/>
                    <stop offset="95%" stopColor="#00D1FF" stopOpacity={0.0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                <XAxis dataKey="date" stroke="#64748b" tick={{ fontSize: 12 }} />
                <YAxis stroke="#64748b" tick={{ fontSize: 12 }} domain={[1.2, 2.0]} unit="B" />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '12px', color: '#fff' }}
                  formatter={(value) => [`$${value} Billion`, 'Base TVL']}
                />
                <Area 
                  type="monotone" 
                  dataKey="tvl" 
                  stroke="#0052FF" 
                  strokeWidth={3}
                  fillOpacity={1} 
                  fill="url(#tvlGradient)" 
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Right 1 Col: Top TVL Protocols */}
        <div className="glass-panel p-6 rounded-2xl border border-slate-800 space-y-4 flex flex-col justify-between">
          <div>
            <h3 className="text-base font-bold text-white flex items-center gap-2 pb-3 border-b border-slate-800">
              <Layers className="w-4 h-4 text-base-blue" />
              Top Base Protocols by TVL
            </h3>

            <div className="space-y-3 mt-4">
              {topProtocolsByTvl.map((p, idx) => (
                <div key={idx} className="flex items-center justify-between text-xs p-2.5 rounded-xl bg-slate-900/60 border border-slate-800/80">
                  <div className="flex items-center gap-2.5">
                    <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: p.color }} />
                    <div>
                      <div className="font-bold text-white">{p.name}</div>
                      <div className="text-[10px] text-slate-400">{p.category}</div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="font-mono font-bold text-emerald-400">{p.tvl}</div>
                    <div className="text-[10px] font-mono text-slate-400">{p.share} Share</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

      </div>

    </div>
  );
};
