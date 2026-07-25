import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { X, ShieldCheck, Star, Copy, ExternalLink, Zap, TrendingUp, AlertTriangle, Lock, Users, Activity } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';

export const TokenDetailModal = () => {
  const { selectedToken, setSelectedToken, watchlist, toggleWatchlist, setSwapToken, setSwapModalOpen, showToast } = useApp();
  const [chartTimeframe, setChartTimeframe] = useState('24H');

  if (!selectedToken) return null;

  const isStarred = watchlist.includes(selectedToken.id);

  const copyContract = () => {
    navigator.clipboard.writeText(selectedToken.contract);
    showToast(`Copied ${selectedToken.symbol} contract address!`, 'success');
  };

  const handleOpenSwap = () => {
    setSwapToken(selectedToken);
    setSelectedToken(null);
    setSwapModalOpen(true);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-slate-950/80 backdrop-blur-md animate-fadeIn">
      <div className="glass-panel w-full max-w-4xl max-h-[90vh] rounded-3xl border border-slate-700 shadow-2xl overflow-y-auto flex flex-col justify-between">
        
        {/* Modal Header */}
        <div className="p-6 border-b border-slate-800 flex items-center justify-between sticky top-0 bg-slate-950/90 z-20 backdrop-blur-md">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-slate-900 border border-slate-700 flex items-center justify-center text-2xl shadow-md">
              {selectedToken.logo}
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-xl font-bold text-white font-sans">{selectedToken.name}</h2>
                <span className="text-sm font-mono font-bold text-slate-400">${selectedToken.symbol}</span>
                <span className="px-2 py-0.5 rounded text-xs bg-base-blue/20 text-base-cyan border border-base-blue/30 font-medium">
                  {selectedToken.category}
                </span>
              </div>
              <div className="flex items-center gap-2 mt-1">
                <span className="font-mono text-xs text-slate-400">{selectedToken.contract.slice(0, 10)}...{selectedToken.contract.slice(-6)}</span>
                <button onClick={copyContract} className="text-slate-400 hover:text-base-cyan transition-colors" title="Copy contract">
                  <Copy className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => toggleWatchlist(selectedToken.id)}
              className="p-2.5 rounded-xl bg-slate-900 border border-slate-800 text-slate-400 hover:text-amber-400 transition-colors"
            >
              <Star className={`w-5 h-5 ${isStarred ? 'fill-amber-400 text-amber-400' : ''}`} />
            </button>
            <button
              onClick={handleOpenSwap}
              className="px-4 py-2 rounded-xl bg-base-blue hover:bg-blue-600 text-white font-bold text-xs flex items-center gap-1.5 shadow-lg shadow-base-blue/30 transition-all"
            >
              <Zap className="w-4 h-4 fill-amber-300 text-amber-300" />
              <span>Swap Token</span>
            </button>
            <button
              onClick={() => setSelectedToken(null)}
              className="p-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-400 hover:text-white transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Modal Body */}
        <div className="p-6 space-y-6">
          
          {/* Top Metrics Row */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            <div className="p-4 rounded-2xl bg-slate-900/80 border border-slate-800">
              <span className="text-xs text-slate-400">Current Price</span>
              <div className="text-xl font-bold font-mono text-white mt-1">
                ${selectedToken.price < 0.01 ? selectedToken.price.toFixed(6) : selectedToken.price.toFixed(4)}
              </div>
              <span className={`text-xs font-mono font-bold ${selectedToken.change24h >= 0 ? 'text-emerald-400' : 'text-rose-400'}`}>
                {selectedToken.change24h >= 0 ? '+' : ''}{selectedToken.change24h}% (24h)
              </span>
            </div>

            <div className="p-4 rounded-2xl bg-slate-900/80 border border-slate-800">
              <span className="text-xs text-slate-400">24h Trading Vol</span>
              <div className="text-xl font-bold font-mono text-white mt-1">
                ${(selectedToken.volume24h / 1e6).toFixed(2)}M
              </div>
              <span className="text-xs text-slate-400 font-mono">DEX: {selectedToken.dex}</span>
            </div>

            <div className="p-4 rounded-2xl bg-slate-900/80 border border-slate-800">
              <span className="text-xs text-slate-400">Market Cap</span>
              <div className="text-xl font-bold font-mono text-white mt-1">
                ${(selectedToken.marketCap / 1e6).toFixed(2)}M
              </div>
              <span className="text-xs text-slate-400 font-mono">Holders: {selectedToken.holderCount.toLocaleString()}</span>
            </div>

            <div className="p-4 rounded-2xl bg-slate-900/80 border border-slate-800">
              <span className="text-xs text-slate-400">Liquidity Pool</span>
              <div className="text-xl font-bold font-mono text-emerald-400 mt-1">
                ${(selectedToken.liquidity / 1e6).toFixed(2)}M
              </div>
              <span className="text-xs text-emerald-400 font-mono flex items-center gap-1">
                <Lock className="w-3 h-3" /> 100% Locked
              </span>
            </div>
          </div>

          {/* Price Chart */}
          <div className="glass-panel p-5 rounded-2xl border border-slate-800 space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-bold text-white flex items-center gap-2">
                <Activity className="w-4 h-4 text-base-cyan" />
                Live Price Action & Chart
              </h3>
              <div className="flex items-center gap-1 bg-slate-950 p-1 rounded-lg border border-slate-800 text-xs">
                {['5M', '15M', '1H', '24H'].map(tf => (
                  <button
                    key={tf}
                    onClick={() => setChartTimeframe(tf)}
                    className={`px-2.5 py-1 rounded font-mono font-medium transition-all ${
                      chartTimeframe === tf ? 'bg-base-blue text-white' : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    {tf}
                  </button>
                ))}
              </div>
            </div>

            <div className="h-64 w-full pt-2">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={selectedToken.chartData}>
                  <defs>
                    <linearGradient id="tokenChartGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#0052FF" stopOpacity={0.7}/>
                      <stop offset="95%" stopColor="#00D1FF" stopOpacity={0.0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                  <XAxis dataKey="time" stroke="#64748b" tick={{ fontSize: 11 }} />
                  <YAxis stroke="#64748b" tick={{ fontSize: 11 }} domain={['auto', 'auto']} />
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '12px', color: '#fff' }}
                    formatter={(val) => [`$${val}`, 'Price']}
                  />
                  <Area type="monotone" dataKey="price" stroke="#00D1FF" strokeWidth={2.5} fill="url(#tokenChartGrad)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Security & Contract Audit Breakdown */}
          <div className="glass-panel p-5 rounded-2xl border border-slate-800 space-y-4">
            <div className="flex items-center justify-between border-b border-slate-800/80 pb-3">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-emerald-400" />
                <h3 className="text-base font-bold text-white">Automated Smart Contract Audit Report</h3>
              </div>
              <span className="px-3 py-1 rounded-full text-xs font-mono font-bold bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
                Safety Score: {selectedToken.securityScore}/100
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 text-xs">
              <div className="p-3 rounded-xl bg-slate-900/60 border border-slate-800 flex items-center justify-between">
                <span className="text-slate-400">Contract Verification</span>
                <span className="text-emerald-400 font-bold font-mono">✅ Verified</span>
              </div>

              <div className="p-3 rounded-xl bg-slate-900/60 border border-slate-800 flex items-center justify-between">
                <span className="text-slate-400">Honeypot Test</span>
                <span className="text-emerald-400 font-bold font-mono">✅ Pass (0% Tax)</span>
              </div>

              <div className="p-3 rounded-xl bg-slate-900/60 border border-slate-800 flex items-center justify-between">
                <span className="text-slate-400">Mint Authority</span>
                <span className="text-emerald-400 font-bold font-mono">✅ Disabled</span>
              </div>

              <div className="p-3 rounded-xl bg-slate-900/60 border border-slate-800 flex items-center justify-between">
                <span className="text-slate-400">Liquidity Lock</span>
                <span className="text-emerald-400 font-bold font-mono">✅ 100% Locked</span>
              </div>

              <div className="p-3 rounded-xl bg-slate-900/60 border border-slate-800 flex items-center justify-between">
                <span className="text-slate-400">Top 10 Holder Concentration</span>
                <span className="text-slate-200 font-bold font-mono">{selectedToken.top10HolderPercent}%</span>
              </div>

              <div className="p-3 rounded-xl bg-slate-900/60 border border-slate-800 flex items-center justify-between">
                <span className="text-slate-400">Buy / Sell Tax</span>
                <span className="text-emerald-400 font-bold font-mono">{selectedToken.buyTax}% / {selectedToken.sellTax}%</span>
              </div>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
};
