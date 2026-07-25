import React from 'react';
import { Flame, ExternalLink, ShieldCheck, Heart } from 'lucide-react';

export const Footer = () => {
  return (
    <footer className="mt-16 border-t border-slate-800/80 bg-slate-950/90 py-12 text-slate-400 text-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-base-blue/20 flex items-center justify-center border border-base-blue/30">
                <Flame className="w-4 h-4 text-base-cyan" />
              </div>
              <span className="font-extrabold text-lg text-white font-sans">
                Trending<span className="text-base-cyan">OnBASE</span>
              </span>
            </div>
            <p className="text-slate-400 max-w-md">
              The ultimate real-time analytics terminal for Base Layer-2 tokens, DEX volumes, TVL trajectories, and whale trader leaderboards.
            </p>
          </div>

          <div className="flex flex-wrap gap-6 text-slate-300">
            <a href="https://base.org" target="_blank" rel="noreferrer" className="hover:text-base-cyan flex items-center gap-1 transition-colors">
              <span>Base Official</span>
              <ExternalLink className="w-3 h-3" />
            </a>
            <a href="https://basescan.org" target="_blank" rel="noreferrer" className="hover:text-base-cyan flex items-center gap-1 transition-colors">
              <span>Basescan Explorer</span>
              <ExternalLink className="w-3 h-3" />
            </a>
            <a href="https://aerodrome.finance" target="_blank" rel="noreferrer" className="hover:text-base-cyan flex items-center gap-1 transition-colors">
              <span>Aerodrome Finance</span>
              <ExternalLink className="w-3 h-3" />
            </a>
            <a href="https://app.uniswap.org" target="_blank" rel="noreferrer" className="hover:text-base-cyan flex items-center gap-1 transition-colors">
              <span>Uniswap Base</span>
              <ExternalLink className="w-3 h-3" />
            </a>
          </div>
        </div>

        <div className="pt-6 border-t border-slate-900 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-slate-500">
          <div>
            © 2026 TrendingOnBASE • Built for Base L2 Builders & Degens.
          </div>
          <div className="flex items-center gap-1">
            <span>Powered by Base Mainnet & Coinbase L2 Infrastructure</span>
          </div>
        </div>

      </div>
    </footer>
  );
};
