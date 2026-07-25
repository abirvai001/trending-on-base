import React from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { Navbar } from './components/Navbar';
import { BaseStatsTicker } from './components/BaseStatsTicker';
import { NavigationTabs } from './components/NavigationTabs';
import { TrendingTokensTable } from './components/TrendingTokensTable';
import { DexVolumeOverview } from './components/DexVolumeOverview';
import { BaseTvlAnalytics } from './components/BaseTvlAnalytics';
import { WalletAnalyticsOverview } from './components/WalletAnalyticsOverview';
import { TopDexWalletsLeaderboard } from './components/TopDexWalletsLeaderboard';
import { LiveTradesStream } from './components/LiveTradesStream';
import { TokenDetailModal } from './components/TokenDetailModal';
import { SwapWidgetModal } from './components/SwapWidgetModal';
import { ToastNotification } from './components/ToastNotification';
import { Footer } from './components/Footer';

const MainContent = () => {
  const { activeTab } = useApp();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6 min-h-screen pb-12">
      
      <NavigationTabs />

      {activeTab === 'trending' && (
        <div className="space-y-6 animate-fadeIn">
          <TrendingTokensTable />
          <LiveTradesStream />
        </div>
      )}

      {activeTab === 'dexes' && (
        <div className="animate-fadeIn">
          <DexVolumeOverview />
        </div>
      )}

      {activeTab === 'tvl' && (
        <div className="animate-fadeIn">
          <BaseTvlAnalytics />
        </div>
      )}

      {activeTab === 'wallets' && (
        <div className="animate-fadeIn">
          <WalletAnalyticsOverview />
        </div>
      )}

      {activeTab === 'top-traders' && (
        <div className="animate-fadeIn">
          <TopDexWalletsLeaderboard />
        </div>
      )}

      <TokenDetailModal />
      <SwapWidgetModal />
      <ToastNotification />
    </div>
  );
};

export function App() {
  return (
    <AppProvider>
      <div className="min-h-screen flex flex-col justify-between">
        <div>
          <Navbar />
          <BaseStatsTicker />
          <MainContent />
        </div>
        <Footer />
      </div>
    </AppProvider>
  );
}

export default App;
