import React from 'react';
import { useApp } from '../context/AppContext';
import { Activity, ArrowUpRight, ArrowDownRight, ExternalLink } from 'lucide-react';

export const LiveTradesStream = () => {
  const { liveTrades } = useApp();

  return (
    <div className="glass-panel p-4 rounded-2xl border border-slate-800 space-y-3">
      <div className="flex items-center justify-between border-b border-slate-800/80 pb-2.5">
        <div className="flex items-center gap-2">
          <span className="relative flex h-2.5 w-2.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
          </span>
          <h3 className="text-xs font-bold text-white uppercase tracking-wider font-mono">
            Live Base Trade Stream
          </h3>
        </div>
        <span className="text-[11px] text-slate-400 font-mono">DEX Aggregator Radar</span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
        {liveTrades.slice(0, 6).map((trade) => {
          const isBuy = trade.type === 'BUY';
          return (
            <div
              key={trade.id}
              className={`p-2.5 rounded-xl border flex items-center justify-between text-xs transition-all animate-fadeIn ${
                isBuy 
                  ? 'bg-emerald-950/20 border-emerald-500/30 text-emerald-300' 
                  : 'bg-rose-950/20 border-rose-500/30 text-rose-300'
              }`}
            >
              <div className="flex items-center gap-2">
                <span className={`px-1.5 py-0.5 rounded text-[10px] font-bold font-mono ${
                  isBuy ? 'bg-emerald-500/20 text-emerald-400' : 'bg-rose-500/20 text-rose-400'
                }`}>
                  {trade.type}
                </span>
                <div>
                  <span className="font-bold text-white font-mono">${trade.symbol}</span>
                  <span className="text-[10px] text-slate-400 block font-mono">
                    {trade.tokenAmount} tokens
                  </span>
                </div>
              </div>

              <div className="text-right">
                <span className="font-mono font-bold text-white block">${trade.usdAmount}</span>
                <span className="text-[10px] text-slate-400 font-mono">{trade.dex} • {trade.time}</span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
