import React from 'react';
import { useApp } from '../context/AppContext';
import { Star, ShieldCheck, ArrowUpRight, Copy, Check, ExternalLink, Zap, TrendingUp, BarChart2, Flame, Loader2 } from 'lucide-react';

export const TrendingTokensTable = () => {
  const { 
    tokens,
    loadingTokens,
    timeframe, 
    categoryFilter, 
    searchQuery, 
    watchlist, 
    toggleWatchlist, 
    setSelectedToken,
    setSwapModalOpen,
    setSwapToken,
    showToast,
    isLiveApiConnected,
    lastUpdatedTime
  } = useApp();

  // Filter tokens based on search and category
  const filteredTokens = tokens.filter(t => {
    const matchesSearch = 
      t.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      t.symbol.toLowerCase().includes(searchQuery.toLowerCase()) ||
      t.contract.toLowerCase().includes(searchQuery.toLowerCase());

    if (categoryFilter === 'Watchlist') {
      return matchesSearch && watchlist.includes(t.id);
    }
    if (categoryFilter !== 'All') {
      return matchesSearch && t.category === categoryFilter;
    }
    return matchesSearch;
  });

  // Sort tokens by timeframe trending score / volume
  const sortedTokens = [...filteredTokens].sort((a, b) => {
    if (timeframe === '7d') {
      return b.trendingScore7d - a.trendingScore7d;
    }
    return b.trendingScore24h - a.trendingScore24h;
  });

  const formatCurrency = (num) => {
    if (!num) return '$0';
    if (num >= 1e9) return `$${(num / 1e9).toFixed(2)}B`;
    if (num >= 1e6) return `$${(num / 1e6).toFixed(2)}M`;
    if (num >= 1e3) return `$${(num / 1e3).toFixed(1)}K`;
    if (num < 0.0001) return `$${num.toFixed(8)}`;
    if (num < 0.01) return `$${num.toFixed(6)}`;
    return `$${num.toFixed(4)}`;
  };

  const copyContract = (e, contract) => {
    e.stopPropagation();
    navigator.clipboard.writeText(contract);
    showToast(`Copied contract: ${contract.slice(0, 6)}...${contract.slice(-4)}`, 'success');
  };

  const handleOpenSwap = (e, token) => {
    e.stopPropagation();
    setSwapToken(token);
    setSwapModalOpen(true);
  };

  return (
    <div className="glass-panel rounded-2xl border border-slate-800 overflow-hidden shadow-2xl">
      
      {/* Table Header Controls */}
      <div className="p-4 sm:p-6 border-b border-slate-800/80 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 bg-slate-900/40">
        <div>
          <h2 className="text-lg font-bold text-white flex items-center gap-2">
            <Flame className="w-5 h-5 text-amber-400" />
            <span>{timeframe === '24h' ? '24-Hour Trending Base Tokens' : '1-Week (7D) Trending Tokens'}</span>
            <span className="text-xs font-mono font-medium px-2 py-0.5 rounded bg-base-blue/20 text-base-cyan border border-base-blue/30">
              {sortedTokens.length} Live Tokens
            </span>
          </h2>
          <p className="text-xs text-slate-400 mt-1">
            Real-time Base L2 DEX metrics powered by DEXScreener API. Updated every 12s.
          </p>
        </div>

        <div className="flex items-center gap-3 text-xs text-slate-400">
          {lastUpdatedTime && (
            <span className="text-[11px] font-mono text-slate-400 hidden md:inline-block">
              Last Sync: {lastUpdatedTime}
            </span>
          )}
          <span className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 font-mono font-bold text-[11px]">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
            {isLiveApiConnected ? 'DEXScreener Live' : 'Live Feed'}
          </span>
        </div>
      </div>

      {/* Main Table */}
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm text-slate-300">
          <thead className="bg-slate-950/80 text-[11px] uppercase tracking-wider font-semibold text-slate-400 border-b border-slate-800">
            <tr>
              <th className="py-3.5 px-4 text-center">#</th>
              <th className="py-3.5 px-4">Token Name</th>
              <th className="py-3.5 px-4 text-right">Price ($)</th>
              <th className="py-3.5 px-4 text-right">{timeframe === '24h' ? '24h %' : '7d %'}</th>
              <th className="py-3.5 px-4 text-right">{timeframe === '24h' ? '24h Volume' : '7d Volume'}</th>
              <th className="py-3.5 px-4 text-right">FDV / MCap</th>
              <th className="py-3.5 px-4 text-center">Security Score</th>
              <th className="py-3.5 px-4 text-center">Primary DEX</th>
              <th className="py-3.5 px-4 text-center">Price Action</th>
              <th className="py-3.5 px-4 text-center">Quick Trade</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800/60">
            {loadingTokens && tokens.length === 0 ? (
              <tr>
                <td colSpan="10" className="text-center py-16 text-slate-400">
                  <div className="flex flex-col items-center justify-center gap-2">
                    <Loader2 className="w-7 h-7 text-base-cyan animate-spin" />
                    <span className="text-sm font-mono text-slate-300">Fetching live Base Mainnet tokens...</span>
                  </div>
                </td>
              </tr>
            ) : sortedTokens.length === 0 ? (
              <tr>
                <td colSpan="10" className="text-center py-12 text-slate-400">
                  No tokens found matching search or filter criteria.
                </td>
              </tr>
            ) : (
              sortedTokens.map((token, index) => {
                const isStarred = watchlist.includes(token.id);
                const pct = timeframe === '24h' ? token.change24h : token.change7d;
                const vol = timeframe === '24h' ? token.volume24h : token.volume7d;
                const isPositive = pct >= 0;

                return (
                  <tr
                    key={token.id || index}
                    onClick={() => setSelectedToken(token)}
                    className="hover:bg-slate-900/80 transition-colors cursor-pointer group"
                  >
                    {/* Rank & Star */}
                    <td className="py-4 px-4 text-center">
                      <div className="flex items-center justify-center gap-2">
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            toggleWatchlist(token.id);
                          }}
                          className="text-slate-500 hover:text-amber-400 transition-colors"
                        >
                          <Star className={`w-4 h-4 ${isStarred ? 'fill-amber-400 text-amber-400' : ''}`} />
                        </button>
                        <span className="font-mono text-xs font-semibold text-slate-400">
                          {index + 1}
                        </span>
                      </div>
                    </td>

                    {/* Token Info */}
                    <td className="py-4 px-4">
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-full bg-slate-900 border border-slate-700 flex items-center justify-center text-lg shadow-inner group-hover:scale-110 transition-transform">
                          {token.logo}
                        </div>
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="font-bold text-white font-sans text-sm group-hover:text-base-cyan transition-colors">
                              {token.name}
                            </span>
                            <span className="text-xs font-mono font-semibold text-slate-400">
                              ${token.symbol}
                            </span>
                          </div>
                          <div className="flex items-center gap-2 mt-0.5">
                            <span className="text-[10px] px-1.5 py-0.2 rounded bg-slate-800 text-slate-300 font-medium">
                              {token.category}
                            </span>
                            <button
                              onClick={(e) => copyContract(e, token.contract)}
                              className="text-[10px] font-mono text-slate-500 hover:text-base-cyan flex items-center gap-0.5"
                              title="Copy contract"
                            >
                              <span>{token.contract.slice(0, 4)}...{token.contract.slice(-4)}</span>
                              <Copy className="w-2.5 h-2.5" />
                            </button>
                          </div>
                        </div>
                      </div>
                    </td>

                    {/* Price */}
                    <td className="py-4 px-4 text-right font-mono font-bold text-sm text-white">
                      <div className={token.lastTickUp ? 'text-emerald-400' : token.lastTickUp === false ? 'text-rose-400' : ''}>
                        {formatCurrency(token.price)}
                      </div>
                    </td>

                    {/* 24h / 7d Change % */}
                    <td className="py-4 px-4 text-right font-mono font-bold text-sm">
                      <span className={`inline-flex items-center px-2 py-0.5 rounded text-xs ${
                        isPositive 
                          ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' 
                          : 'bg-rose-500/10 text-rose-400 border border-rose-500/20'
                      }`}>
                        {isPositive ? '+' : ''}{pct}%
                      </span>
                    </td>

                    {/* Volume */}
                    <td className="py-4 px-4 text-right font-mono text-xs font-medium text-slate-200">
                      {formatCurrency(vol)}
                    </td>

                    {/* Market Cap */}
                    <td className="py-4 px-4 text-right font-mono text-xs font-medium text-slate-300">
                      {formatCurrency(token.marketCap)}
                    </td>

                    {/* Security Score */}
                    <td className="py-4 px-4 text-center">
                      <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded text-[11px] font-mono font-bold ${
                        token.securityScore >= 90
                          ? 'bg-emerald-500/15 text-emerald-400 border border-emerald-500/30'
                          : 'bg-amber-500/15 text-amber-300 border border-amber-500/30'
                      }`}>
                        <ShieldCheck className="w-3 h-3" />
                        {token.securityScore}/100
                      </span>
                    </td>

                    {/* DEX Tag */}
                    <td className="py-4 px-4 text-center">
                      <span className="text-xs font-medium text-slate-300 px-2 py-1 rounded-lg bg-slate-900 border border-slate-800">
                        {token.dex}
                      </span>
                    </td>

                    {/* Trend Sparkline */}
                    <td className="py-4 px-4 text-center">
                      <div className="w-24 h-7 mx-auto flex items-end justify-between gap-0.5 pt-1">
                        {token.sparkline?.map((val, idx) => {
                          const min = Math.min(...token.sparkline);
                          const max = Math.max(...token.sparkline);
                          const heightPct = Math.max(20, ((val - min) / (max - min || 1)) * 100);
                          return (
                            <div
                              key={idx}
                              style={{ height: `${heightPct}%` }}
                              className={`w-full rounded-t-sm ${isPositive ? 'bg-emerald-400/80' : 'bg-rose-400/80'}`}
                            />
                          );
                        })}
                      </div>
                    </td>

                    {/* Quick Trade Trigger */}
                    <td className="py-4 px-4 text-center">
                      <button
                        onClick={(e) => handleOpenSwap(e, token)}
                        className="px-3 py-1.5 rounded-lg bg-base-blue/90 hover:bg-base-blue text-white text-xs font-bold shadow-md shadow-base-blue/20 hover:scale-105 transition-all flex items-center justify-center gap-1 mx-auto"
                      >
                        <Zap className="w-3 h-3 fill-amber-300 text-amber-300" />
                        <span>Swap</span>
                      </button>
                    </td>

                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>

    </div>
  );
};
