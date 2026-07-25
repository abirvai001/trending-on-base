import React from 'react';
import { useApp } from '../context/AppContext';
import { ShieldCheck, Copy, ExternalLink, Flame, Trophy, Award, Zap, Check } from 'lucide-react';

export const TopDexWalletsLeaderboard = () => {
  const { topWallets, timeframe, showToast } = useApp();

  const formatCurrency = (val) => {
    if (val === undefined || val === null) return '$0';
    const isNegative = val < 0;
    const absVal = Math.abs(val);
    let formatted = `$${absVal.toLocaleString()}`;
    if (absVal >= 1e6) formatted = `$${(absVal / 1e6).toFixed(2)}M`;
    else if (absVal >= 1e3) formatted = `$${(absVal / 1e3).toFixed(1)}K`;
    return isNegative ? `-${formatted}` : `+${formatted}`;
  };

  const copyAddress = (addr) => {
    navigator.clipboard.writeText(addr);
    showToast(`Copied wallet address: ${addr}`, 'success');
  };

  return (
    <div className="space-y-6">
      
      {/* Header Banner */}
      <div className="glass-panel p-6 rounded-2xl border border-slate-800 bg-gradient-to-r from-slate-900 via-base-bg to-slate-900">
        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
          <div>
            <div className="flex items-center gap-2">
              <span className="p-2 rounded-xl bg-amber-500/20 text-amber-300 border border-amber-500/30">
                <Trophy className="w-5 h-5" />
              </span>
              <h2 className="text-xl font-bold text-white">
                Top Base DEX Wallets & Smart Money Whale Ranks
              </h2>
            </div>
            <p className="text-sm text-slate-400 mt-2 max-w-2xl">
              Real-time leaderboard of the highest volume and most profitable traders, liquidity providers, and smart money alpha whales on Base L2 DEXs.
            </p>
          </div>

          <div className="flex items-center gap-2 text-xs text-amber-300 bg-amber-500/10 px-3.5 py-2 rounded-xl border border-amber-500/20 font-mono">
            <Zap className="w-4 h-4 fill-amber-300" />
            <span>Updated Real-Time via On-Chain Scanner</span>
          </div>
        </div>
      </div>

      {/* Leaderboard Data Table */}
      <div className="glass-panel rounded-2xl border border-slate-800 overflow-hidden shadow-2xl">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm text-slate-300">
            <thead className="bg-slate-950/90 text-[11px] uppercase tracking-wider font-semibold text-slate-400 border-b border-slate-800">
              <tr>
                <th className="py-3.5 px-4 text-center">Rank</th>
                <th className="py-3.5 px-4">Wallet & Alias</th>
                <th className="py-3.5 px-4 text-center">Archetype Tag</th>
                <th className="py-3.5 px-4 text-right">{timeframe === '24h' ? '24h Volume' : '7d Volume'}</th>
                <th className="py-3.5 px-4 text-right">{timeframe === '24h' ? '24h Profit' : '7d Profit'}</th>
                <th className="py-3.5 px-4 text-center">Win Rate</th>
                <th className="py-3.5 px-4 text-center">24h Trades</th>
                <th className="py-3.5 px-4 text-center">Top Asset</th>
                <th className="py-3.5 px-4 text-center">Primary DEX</th>
                <th className="py-3.5 px-4 text-center">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60">
              {topWallets.map((wallet) => {
                const vol = timeframe === '24h' ? wallet.volume24hUsd : wallet.volume7dUsd;
                const pnl = timeframe === '24h' ? wallet.pnl24hUsd : wallet.pnl7dUsd;
                const isProfitable = pnl >= 0;

                return (
                  <tr key={wallet.rank} className="hover:bg-slate-900/80 transition-colors">
                    {/* Rank Badge */}
                    <td className="py-4 px-4 text-center font-mono">
                      {wallet.rank === 1 && <span className="text-xl">🥇</span>}
                      {wallet.rank === 2 && <span className="text-xl">🥈</span>}
                      {wallet.rank === 3 && <span className="text-xl">🥉</span>}
                      {wallet.rank > 3 && (
                        <span className="font-bold text-slate-400">#{wallet.rank}</span>
                      )}
                    </td>

                    {/* Wallet Address & Alias */}
                    <td className="py-4 px-4">
                      <div>
                        <div className="font-bold text-white font-sans text-sm flex items-center gap-1.5">
                          <span>{wallet.alias}</span>
                          {wallet.isWhale && (
                            <span className="text-xs text-blue-400" title="Whale Verified">🐋</span>
                          )}
                        </div>
                        <div className="flex items-center gap-1.5 mt-0.5">
                          <span className="font-mono text-xs text-slate-400">{wallet.address}</span>
                          <button
                            onClick={() => copyAddress(wallet.fullAddress)}
                            className="text-slate-500 hover:text-base-cyan transition-colors"
                            title="Copy address"
                          >
                            <Copy className="w-3 h-3" />
                          </button>
                        </div>
                      </div>
                    </td>

                    {/* Tag */}
                    <td className="py-4 px-4 text-center">
                      <span className="px-2.5 py-1 rounded-lg text-xs font-semibold bg-slate-900 text-base-cyan border border-slate-800">
                        {wallet.tag}
                      </span>
                    </td>

                    {/* Volume */}
                    <td className="py-4 px-4 text-right font-mono font-bold text-white">
                      ${(vol / 1e6).toFixed(2)}M
                    </td>

                    {/* Profit / PnL */}
                    <td className={`py-4 px-4 text-right font-mono font-bold text-sm ${
                      isProfitable ? 'text-emerald-400' : 'text-rose-400'
                    }`}>
                      {formatCurrency(pnl)}
                    </td>

                    {/* Win Rate */}
                    <td className="py-4 px-4 text-center font-mono text-xs">
                      <span className="px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 font-bold">
                        {wallet.winRate}%
                      </span>
                    </td>

                    {/* Trades */}
                    <td className="py-4 px-4 text-center font-mono text-xs text-slate-300">
                      {wallet.trades24h} Txs
                    </td>

                    {/* Top Token */}
                    <td className="py-4 px-4 text-center font-mono text-xs font-bold text-base-cyan">
                      ${wallet.favoriteToken}
                    </td>

                    {/* DEX */}
                    <td className="py-4 px-4 text-center text-xs text-slate-300">
                      {wallet.favoriteDex}
                    </td>

                    {/* Action Link to Basescan */}
                    <td className="py-4 px-4 text-center">
                      <a
                        href={`https://basescan.org/address/${wallet.fullAddress}`}
                        target="_blank"
                        rel="noreferrer"
                        className="p-2 rounded-lg bg-slate-900 hover:bg-base-blue text-slate-400 hover:text-white transition-all inline-flex items-center justify-center border border-slate-800"
                        title="View on Basescan"
                      >
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    </td>

                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
};
