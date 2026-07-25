import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { TrendingUp, Search, Wallet, Star, Shield, Flame, Activity, Zap, ExternalLink, Check, ChevronDown, Radio } from 'lucide-react';

export const Navbar = () => {
  const { 
    timeframe, 
    setTimeframe, 
    searchQuery, 
    setSearchQuery, 
    watchlist, 
    walletConnected, 
    walletAddress, 
    ethBalance, 
    connectWallet,
    setActiveTab,
    isLiveApiConnected
  } = useApp();

  const [showWalletMenu, setShowWalletMenu] = useState(false);

  return (
    <header className="sticky top-0 z-40 glass-panel border-b border-slate-800/80 bg-base-bg/80 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 gap-4">
          
          {/* Brand / Logo */}
          <div 
            onClick={() => setActiveTab('trending')}
            className="flex items-center gap-3 cursor-pointer group"
          >
            <div className="relative flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-tr from-base-blue to-base-cyan p-0.5 shadow-lg group-hover:shadow-base-blue/50 transition-all duration-300">
              <div className="w-full h-full bg-base-bg rounded-[10px] flex items-center justify-center">
                <Flame className="w-6 h-6 text-base-cyan group-hover:scale-110 transition-transform text-cyan-400" />
              </div>
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="font-extrabold text-xl tracking-tight text-white font-sans">
                  Trending<span className="text-transparent bg-clip-text bg-gradient-to-r from-base-blue via-base-cyan to-blue-400">OnBASE</span>
                </span>
                <span className="px-1.5 py-0.5 text-[10px] font-mono font-bold bg-base-blue/20 text-base-cyan rounded border border-base-blue/30 uppercase tracking-wider flex items-center gap-1">
                  <Radio className="w-2.5 h-2.5 text-emerald-400 animate-pulse" />
                  {isLiveApiConnected ? 'DEXScreener API' : 'Base L2 Live'}
                </span>
              </div>
              <p className="text-[11px] text-slate-400 font-medium hidden sm:block">
                Base L2 Real-time DEX Analytics & Whale Radar
              </p>
            </div>
          </div>

          {/* Search Bar */}
          <div className="flex-1 max-w-md hidden md:block">
            <div className="relative">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search symbol, token name or 0x contract address..."
                className="w-full bg-slate-900/90 border border-slate-800 rounded-xl pl-10 pr-4 py-2 text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:border-base-blue focus:ring-1 focus:ring-base-blue transition-all"
              />
              <kbd className="absolute right-3 top-1/2 -translate-y-1/2 hidden lg:inline-block px-1.5 py-0.5 text-[10px] font-mono text-slate-400 bg-slate-800 rounded border border-slate-700">
                /
              </kbd>
            </div>
          </div>

          {/* Right Action Controls */}
          <div className="flex items-center gap-3">
            
            {/* Timeframe selector pill */}
            <div className="flex items-center p-1 bg-slate-900/90 border border-slate-800 rounded-xl">
              <button
                onClick={() => setTimeframe('24h')}
                className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-all ${
                  timeframe === '24h'
                    ? 'bg-gradient-to-r from-base-blue to-blue-600 text-white shadow-md'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                ⚡ 24h
              </button>
              <button
                onClick={() => setTimeframe('7d')}
                className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-all ${
                  timeframe === '7d'
                    ? 'bg-gradient-to-r from-base-blue to-blue-600 text-white shadow-md'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                📅 1 Week (7d)
              </button>
            </div>

            {/* Watchlist Counter */}
            <button
              onClick={() => setActiveTab('trending')}
              className="relative p-2.5 rounded-xl bg-slate-900/90 border border-slate-800 text-slate-300 hover:text-amber-400 hover:border-slate-700 transition-all"
              title="Watchlist"
            >
              <Star className="w-4 h-4" />
              {watchlist.length > 0 && (
                <span className="absolute -top-1 -right-1 w-4 h-4 bg-amber-500 text-slate-950 font-bold text-[10px] flex items-center justify-center rounded-full">
                  {watchlist.length}
                </span>
              )}
            </button>

            {/* Wallet Connect button */}
            <div className="relative">
              {!walletConnected ? (
                <button
                  onClick={() => connectWallet('Coinbase Wallet')}
                  className="flex items-center gap-2 px-4 py-2 rounded-xl bg-gradient-to-r from-base-blue via-blue-600 to-cyan-500 hover:brightness-110 text-white text-xs font-semibold shadow-lg shadow-base-blue/20 transition-all"
                >
                  <Wallet className="w-4 h-4" />
                  <span>Connect Wallet</span>
                </button>
              ) : (
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setShowWalletMenu(!showWalletMenu)}
                    className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-slate-900 border border-base-blue/40 text-xs font-mono text-white hover:border-base-blue transition-all"
                  >
                    <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                    <span>{walletAddress}</span>
                    <span className="text-slate-400 font-sans">({ethBalance} ETH)</span>
                    <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
                  </button>

                  {showWalletMenu && (
                    <div className="absolute right-0 top-11 w-48 py-2 glass-panel rounded-xl shadow-2xl z-50 border border-slate-700">
                      <div className="px-3 py-1.5 border-b border-slate-800 text-[11px] text-slate-400">
                        Connected: Base Mainnet
                      </div>
                      <button
                        onClick={() => {
                          connectWallet();
                          setShowWalletMenu(false);
                        }}
                        className="w-full text-left px-3 py-2 text-xs text-rose-400 hover:bg-rose-500/10 transition-colors"
                      >
                        Disconnect Wallet
                      </button>
                    </div>
                  )}
                </div>
              )}
            </div>

          </div>

        </div>
      </div>
    </header>
  );
};
