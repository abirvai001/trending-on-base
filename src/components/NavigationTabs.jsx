import React from 'react';
import { useApp } from '../context/AppContext';
import { Flame, PieChart, Landmark, Users, ShieldCheck, Star, Bot, Sparkles, Compass } from 'lucide-react';

export const NavigationTabs = () => {
  const { 
    activeTab, 
    setActiveTab, 
    categoryFilter, 
    setCategoryFilter,
    watchlist
  } = useApp();

  const primaryTabs = [
    { id: 'trending', label: 'Trending Tokens', icon: Flame, badge: 'Live' },
    { id: 'dexes', label: 'Most Used DEXs & Volume', icon: PieChart, badge: null },
    { id: 'tvl', label: 'Base TVL Analytics', icon: Landmark, badge: null },
    { id: 'wallets', label: 'Total Base Wallets', icon: Users, badge: null },
    { id: 'top-traders', label: 'Top DEX Wallets (Whales)', icon: ShieldCheck, badge: 'Hot' },
  ];

  const categories = [
    { id: 'All', label: 'All Tokens' },
    { id: 'Watchlist', label: `⭐ Watchlist (${watchlist.length})` },
    { id: 'AI Agent', label: '🤖 AI Agents' },
    { id: 'Meme', label: '🐸 Meme Coins' },
    { id: 'DeFi', label: '⚡ DeFi Protocols' },
    { id: 'SocialFi', label: '💜 SocialFi' },
    { id: 'New Pair', label: '🌊 New Pairs' },
  ];

  return (
    <div className="space-y-4 my-6">
      
      {/* Primary Navigation Tabs */}
      <div className="flex items-center overflow-x-auto no-scrollbar gap-2 pb-2 border-b border-slate-800">
        {primaryTabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2.5 px-4 py-3 rounded-xl font-medium text-sm whitespace-nowrap transition-all duration-200 border ${
                isActive
                  ? 'bg-gradient-to-r from-base-blue/90 via-blue-600/90 to-base-cyan/80 text-white border-base-cyan/50 shadow-lg shadow-base-blue/20'
                  : 'bg-slate-900/60 text-slate-400 border-slate-800/80 hover:bg-slate-800/80 hover:text-slate-200'
              }`}
            >
              <Icon className={`w-4 h-4 ${isActive ? 'text-white' : 'text-slate-400'}`} />
              <span>{tab.label}</span>
              {tab.badge && (
                <span className={`px-1.5 py-0.5 text-[10px] font-bold font-mono rounded ${
                  tab.badge === 'Live' ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30' : 'bg-amber-500/20 text-amber-300 border border-amber-500/30'
                }`}>
                  {tab.badge}
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* Secondary Category Filters (only shown when Trending Tokens tab active) */}
      {activeTab === 'trending' && (
        <div className="flex items-center overflow-x-auto no-scrollbar gap-2 py-1">
          <span className="text-xs font-semibold text-slate-400 mr-1 flex items-center gap-1">
            <Compass className="w-3.5 h-3.5 text-base-cyan" />
            Filter:
          </span>
          {categories.map((cat) => {
            const isCatActive = categoryFilter === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => setCategoryFilter(cat.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap transition-all ${
                  isCatActive
                    ? 'bg-base-blue text-white font-semibold shadow-md shadow-base-blue/30'
                    : 'bg-slate-900/80 text-slate-400 hover:text-slate-200 hover:bg-slate-800'
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>
      )}

    </div>
  );
};
