import React from 'react';
import { useApp } from '../context/AppContext';
import { Users, UserPlus, Zap, Flame, ShieldAlert, Cpu, CheckCircle2, ArrowRight } from 'lucide-react';

export const WalletAnalyticsOverview = () => {
  const { baseStats } = useApp();

  const formatNumber = (val) => {
    if (!val) return '0';
    return val.toLocaleString();
  };

  return (
    <div className="space-y-6">
      
      {/* Header Banner */}
      <div className="glass-panel p-6 rounded-2xl border border-slate-800 bg-gradient-to-r from-slate-900 via-base-bg to-slate-900">
        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
          <div>
            <div className="flex items-center gap-2">
              <span className="p-2 rounded-xl bg-purple-500/20 text-purple-400 border border-purple-500/30">
                <Users className="w-5 h-5" />
              </span>
              <h2 className="text-xl font-bold text-white">
                Total Base Wallets & Active On-Chain User Growth
              </h2>
            </div>
            <p className="text-sm text-slate-400 mt-2 max-w-2xl">
              Tracking unique wallet address creation, daily & weekly active transacting users, and Coinbase Smart Wallet integration velocity across Base Layer-2.
            </p>
          </div>

          <div className="bg-slate-950/80 px-5 py-4 rounded-xl border border-slate-800 flex items-center gap-4">
            <div>
              <span className="text-xs text-slate-400 font-medium block">Total Base Cumulative Wallets</span>
              <span className="text-3xl font-bold font-mono text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-base-cyan">
                {formatNumber(baseStats.totalWallets)}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Grid of Key Wallet Metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        
        {/* Metric 1 */}
        <div className="glass-panel p-6 rounded-2xl border border-slate-800 space-y-2">
          <div className="flex items-center justify-between text-slate-400 text-xs">
            <span className="flex items-center gap-1.5 font-medium">
              <UserPlus className="w-4 h-4 text-emerald-400" />
              New Wallets (24h)
            </span>
            <span className="text-emerald-400 font-mono font-bold">+0.29%</span>
          </div>
          <div className="text-2xl font-extrabold font-mono text-white pt-1">
            +{formatNumber(baseStats.newWallets24h)}
          </div>
          <p className="text-[11px] text-slate-400 pt-1 border-t border-slate-800/60">
            Freshly funded wallet addresses on Base L2 today.
          </p>
        </div>

        {/* Metric 2 */}
        <div className="glass-panel p-6 rounded-2xl border border-slate-800 space-y-2">
          <div className="flex items-center justify-between text-slate-400 text-xs">
            <span className="flex items-center gap-1.5 font-medium">
              <Zap className="w-4 h-4 text-base-cyan" />
              24h Active Wallets
            </span>
            <span className="text-base-cyan font-mono font-bold">4.9% Ratio</span>
          </div>
          <div className="text-2xl font-extrabold font-mono text-white pt-1">
            {formatNumber(baseStats.activeWallets24h)}
          </div>
          <p className="text-[11px] text-slate-400 pt-1 border-t border-slate-800/60">
            Unique addresses executing at least 1 swap or transfer.
          </p>
        </div>

        {/* Metric 3 */}
        <div className="glass-panel p-6 rounded-2xl border border-slate-800 space-y-2">
          <div className="flex items-center justify-between text-slate-400 text-xs">
            <span className="flex items-center gap-1.5 font-medium">
              <Users className="w-4 h-4 text-amber-400" />
              7-Day Active Wallets
            </span>
            <span className="text-amber-400 font-mono font-bold">20.6%</span>
          </div>
          <div className="text-2xl font-extrabold font-mono text-white pt-1">
            {formatNumber(baseStats.activeWallets7d)}
          </div>
          <p className="text-[11px] text-slate-400 pt-1 border-t border-slate-800/60">
            Active transacting users over the past 7 days.
          </p>
        </div>

        {/* Metric 4 */}
        <div className="glass-panel p-6 rounded-2xl border border-slate-800 space-y-2">
          <div className="flex items-center justify-between text-slate-400 text-xs">
            <span className="flex items-center gap-1.5 font-medium">
              <Flame className="w-4 h-4 text-rose-400" />
              Gas Savings vs ETH
            </span>
            <span className="text-rose-400 font-mono font-bold">99.2% Cheaper</span>
          </div>
          <div className="text-2xl font-extrabold font-mono text-emerald-400 pt-1">
            ${(baseStats.gasSaved24hUsd / 1e6).toFixed(1)}M
          </div>
          <p className="text-[11px] text-slate-400 pt-1 border-t border-slate-800/60">
            Estimated user gas fee savings in 24 hours.
          </p>
        </div>

      </div>

      {/* Wallet Drivers Info */}
      <div className="glass-panel p-6 rounded-2xl border border-slate-800 space-y-4">
        <h3 className="text-base font-bold text-white flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 text-base-cyan" />
          Key Drivers of Base Wallet Onboarding & Retention
        </h3>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2">
          <div className="p-4 rounded-xl bg-slate-900/60 border border-slate-800 space-y-2">
            <span className="text-xs font-bold text-base-cyan uppercase tracking-wider block">1. Coinbase Passkey Smart Wallets</span>
            <p className="text-xs text-slate-300">
              Native webauthn passkey creation allows 110M+ Coinbase mobile app users to launch a Base L2 wallet in 2 seconds with FaceID.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-slate-900/60 border border-slate-800 space-y-2">
            <span className="text-xs font-bold text-purple-400 uppercase tracking-wider block">2. Sub-Cent DEX Swap Fees</span>
            <p className="text-xs text-slate-300">
              Average swap cost of $0.0018 enables micro-trading, daily DCA, AI agent micro-transactions, and high-frequency liquidity provision.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-slate-900/60 border border-slate-800 space-y-2">
            <span className="text-xs font-bold text-amber-300 uppercase tracking-wider block">3. Farcaster Frames & SocialFi</span>
            <p className="text-xs text-slate-300">
              Seamless 1-click token swaps and minting inside Warpcast feed frames drives massive daily active wallet engagement.
            </p>
          </div>
        </div>
      </div>

    </div>
  );
};
