import React from 'react';
import { useApp } from '../context/AppContext';
import { PieChart, Activity, ExternalLink, Layers, ArrowUpRight, DollarSign, Repeat, ShieldAlert } from 'lucide-react';

export const DexVolumeOverview = () => {
  const { topDexes, timeframe } = useApp();

  const totalVolume24h = topDexes.reduce((acc, d) => acc + d.volume24h, 0);
  const totalVolume7d = topDexes.reduce((acc, d) => acc + d.volume7d, 0);
  const currentTotalVolume = timeframe === '24h' ? totalVolume24h : totalVolume7d;

  const formatCurrency = (val) => {
    if (val >= 1e9) return `$${(val / 1e9).toFixed(2)}B`;
    if (val >= 1e6) return `$${(val / 1e6).toFixed(1)}M`;
    return `$${val.toLocaleString()}`;
  };

  return (
    <div className="space-y-6">
      
      {/* Header Banner */}
      <div className="glass-panel p-6 rounded-2xl border border-slate-800 relative overflow-hidden bg-gradient-to-r from-slate-900 via-base-bg to-slate-900">
        <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <div className="flex items-center gap-2">
              <span className="p-2 rounded-xl bg-base-blue/20 text-base-cyan border border-base-blue/30">
                <PieChart className="w-5 h-5" />
              </span>
              <h2 className="text-xl font-bold text-white font-sans">
                Most Used Base DEXs & Volume Leaderboard
              </h2>
            </div>
            <p className="text-sm text-slate-400 mt-2 max-w-2xl">
              Base L2 Decentralized Exchange analytics tracking 24h & 7D volume, market dominance share, liquidity pool counts, and protocol fee generation.
            </p>
          </div>

          <div className="flex items-center gap-4 bg-slate-950/80 p-4 rounded-xl border border-slate-800">
            <div>
              <span className="text-xs text-slate-400 font-medium">Total Base DEX Volume ({timeframe.toUpperCase()})</span>
              <div className="text-2xl font-bold font-mono text-transparent bg-clip-text bg-gradient-to-r from-base-cyan to-base-blue">
                {formatCurrency(currentTotalVolume)}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Market Share Visual Progress Bar */}
      <div className="glass-panel p-6 rounded-2xl border border-slate-800 space-y-4">
        <h3 className="text-sm font-bold text-white uppercase tracking-wider flex items-center justify-between">
          <span>Base DEX Volume Share Breakdown</span>
          <span className="text-xs font-mono text-base-cyan">6 Major DEX Protocols</span>
        </h3>
        
        <div className="w-full h-5 rounded-xl bg-slate-950 flex overflow-hidden p-0.5 border border-slate-800">
          {topDexes.map((dex) => {
            const pct = ((timeframe === '24h' ? dex.volume24h : dex.volume7d) / currentTotalVolume) * 100;
            return (
              <div
                key={dex.id}
                style={{ width: `${pct}%`, backgroundColor: dex.color }}
                className="h-full transition-all duration-500 first:rounded-l-lg last:rounded-r-lg hover:brightness-125 relative group cursor-pointer"
                title={`${dex.name}: ${pct.toFixed(1)}%`}
              />
            );
          })}
        </div>

        {/* Legend */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-3 pt-2">
          {topDexes.map((dex) => {
            const pct = ((timeframe === '24h' ? dex.volume24h : dex.volume7d) / currentTotalVolume) * 100;
            return (
              <div key={dex.id} className="flex items-center gap-2 text-xs">
                <span className="w-3 h-3 rounded-full flex-shrink-0" style={{ backgroundColor: dex.color }} />
                <span className="text-slate-300 font-medium truncate">{dex.name.split(' ')[0]}</span>
                <span className="font-mono text-slate-400 ml-auto">{pct.toFixed(1)}%</span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Detailed DEX Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {topDexes.map((dex, rank) => {
          const vol = timeframe === '24h' ? dex.volume24h : dex.volume7d;
          const sharePct = (vol / currentTotalVolume) * 100;

          return (
            <div
              key={dex.id}
              className="glass-panel glass-panel-hover p-6 rounded-2xl border border-slate-800 relative flex flex-col justify-between group"
            >
              <div>
                {/* Header */}
                <div className="flex items-center justify-between pb-4 border-b border-slate-800/80">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-slate-900 border border-slate-700 flex items-center justify-center text-2xl group-hover:scale-110 transition-transform">
                      {dex.logo}
                    </div>
                    <div>
                      <h4 className="font-bold text-white text-base group-hover:text-base-cyan transition-colors">
                        {dex.name}
                      </h4>
                      <span className="text-xs font-mono text-slate-400">
                        Rank #{rank + 1} DEX on Base
                      </span>
                    </div>
                  </div>
                  <span 
                    className="px-2.5 py-1 rounded-full text-xs font-mono font-bold text-white"
                    style={{ backgroundColor: `${dex.color}33`, borderColor: dex.color, borderWidth: 1 }}
                  >
                    {sharePct.toFixed(1)}% Dominance
                  </span>
                </div>

                {/* Metrics Grid */}
                <div className="grid grid-cols-2 gap-4 my-4">
                  <div className="p-3 rounded-xl bg-slate-900/60 border border-slate-800">
                    <span className="text-[11px] text-slate-400 block">{timeframe === '24h' ? '24h Trading Vol' : '7d Trading Vol'}</span>
                    <span className="text-base font-bold font-mono text-white mt-0.5 block">
                      {formatCurrency(vol)}
                    </span>
                  </div>

                  <div className="p-3 rounded-xl bg-slate-900/60 border border-slate-800">
                    <span className="text-[11px] text-slate-400 block">Locked TVL</span>
                    <span className="text-base font-bold font-mono text-emerald-400 mt-0.5 block">
                      {formatCurrency(dex.tvl)}
                    </span>
                  </div>

                  <div className="p-3 rounded-xl bg-slate-900/60 border border-slate-800">
                    <span className="text-[11px] text-slate-400 block">24h Protocol Fees</span>
                    <span className="text-sm font-bold font-mono text-amber-300 mt-0.5 block">
                      {formatCurrency(dex.fees24h)}
                    </span>
                  </div>

                  <div className="p-3 rounded-xl bg-slate-900/60 border border-slate-800">
                    <span className="text-[11px] text-slate-400 block">Active Pools</span>
                    <span className="text-sm font-bold font-mono text-slate-200 mt-0.5 block">
                      {dex.poolsCount.toLocaleString()} Pools
                    </span>
                  </div>
                </div>

                {/* Additional Stats */}
                <div className="space-y-2 text-xs text-slate-400 border-t border-slate-800/60 pt-3">
                  <div className="flex justify-between">
                    <span>Top Volume Pair:</span>
                    <span className="font-mono font-bold text-white">{dex.topPair} ({dex.topPairVolume})</span>
                  </div>
                  <div className="flex justify-between">
                    <span>24h Swaps Count:</span>
                    <span className="font-mono text-slate-300">{dex.swaps24h.toLocaleString()} txs</span>
                  </div>
                </div>
              </div>

              {/* Action */}
              <div className="mt-5 pt-3 border-t border-slate-800/80">
                <a
                  href={`https://${dex.id}.org`}
                  target="_blank"
                  rel="noreferrer"
                  className="w-full py-2 px-4 rounded-xl bg-slate-900 hover:bg-base-blue text-white text-xs font-semibold flex items-center justify-center gap-2 border border-slate-800 hover:border-base-blue transition-all"
                >
                  <span>Trade on {dex.name}</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          );
        })}
      </div>

    </div>
  );
};
