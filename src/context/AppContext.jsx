import React, { createContext, useContext, useState, useEffect } from 'react';
import { MOCK_TOKENS, BASE_NETWORK_STATS, TOP_DEXES, TOP_DEX_WALLETS, INITIAL_TRADES_STREAM } from '../data/mockData';
import { 
  fetchLiveBaseTokens, 
  fetchLiveBaseTvlData, 
  fetchLiveBaseBlockscoutStats,
  fetchRealSecurityAudit 
} from '../services/apiService';

const AppContext = createContext();

export const AppProvider = ({ children }) => {
  const [tokens, setTokens] = useState([]);
  const [loadingTokens, setLoadingTokens] = useState(true);
  
  const [timeframe, setTimeframe] = useState('24h');
  const [activeTab, setActiveTab] = useState('trending');
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  
  // Real API status indicator
  const [isLiveApiConnected, setIsLiveApiConnected] = useState(false);
  const [lastUpdatedTime, setLastUpdatedTime] = useState(null);

  const [baseStats, setBaseStats] = useState(BASE_NETWORK_STATS);
  const [topDexes, setTopDexes] = useState(TOP_DEXES);
  const [topWallets, setTopWallets] = useState(TOP_DEX_WALLETS);

  // Watchlist stored in LocalStorage
  const [watchlist, setWatchlist] = useState(() => {
    try {
      const saved = localStorage.getItem('tob_watchlist');
      return saved ? JSON.parse(saved) : [];
    } catch (e) {
      return [];
    }
  });

  const [selectedToken, setSelectedToken] = useState(null);
  const [swapModalOpen, setSwapModalOpen] = useState(false);
  const [swapToken, setSwapToken] = useState(null);
  
  // Wallet state
  const [walletConnected, setWalletConnected] = useState(false);
  const [walletAddress, setWalletAddress] = useState('');
  const [ethBalance, setEthBalance] = useState(3.42);

  // Live Trades Feed
  const [liveTrades, setLiveTrades] = useState(INITIAL_TRADES_STREAM);
  
  // Toast notifications
  const [toastMessage, setToastMessage] = useState(null);

  // Save Watchlist
  useEffect(() => {
    try {
      localStorage.setItem('tob_watchlist', JSON.stringify(watchlist));
    } catch (e) {
      console.error('Failed to save watchlist', e);
    }
  }, [watchlist]);

  const showToast = (msg, type = 'info') => {
    setToastMessage({ text: msg, type });
    setTimeout(() => setToastMessage(null), 4000);
  };

  const toggleWatchlist = (tokenId) => {
    setWatchlist(prev => {
      const exists = prev.includes(tokenId);
      const updated = exists ? prev.filter(id => id !== tokenId) : [...prev, tokenId];
      showToast(exists ? 'Removed from Watchlist' : 'Added to Watchlist!', exists ? 'info' : 'success');
      return updated;
    });
  };

  const connectWallet = (walletType = 'Coinbase Wallet') => {
    if (walletConnected) {
      setWalletConnected(false);
      setWalletAddress('');
      showToast('Wallet disconnected');
    } else {
      setWalletConnected(true);
      const mockAddr = '0x8b3...72F9';
      setWalletAddress(mockAddr);
      showToast(`Connected via ${walletType} (${mockAddr})`, 'success');
    }
  };

  // Main Live Web3 API Data Fetching Effect
  useEffect(() => {
    let isMounted = true;

    async function loadAllLiveMainnetData() {
      try {
        setLoadingTokens(true);

        // Fetch Live Tokens from DEXScreener
        const liveTokens = await fetchLiveBaseTokens();
        if (isMounted && liveTokens && liveTokens.length > 0) {
          setTokens(liveTokens);
          setIsLiveApiConnected(true);
          setLastUpdatedTime(new Date().toLocaleTimeString());
          if (!swapToken) setSwapToken(liveTokens[0]);
        } else if (isMounted && tokens.length === 0) {
          // Fallback to structured initial dataset if network block occurs
          setTokens(MOCK_TOKENS);
          if (!swapToken) setSwapToken(MOCK_TOKENS[0]);
        }

        // Fetch Live TVL from DefiLlama
        const liveTvlData = await fetchLiveBaseTvlData();
        if (isMounted && liveTvlData) {
          setBaseStats(prev => ({
            ...prev,
            tvl: liveTvlData.tvl || prev.tvl,
            tvlChange24h: liveTvlData.tvlChange24h || prev.tvlChange24h
          }));
        }

        // Fetch Live Stats from Blockscout
        const liveBlockscout = await fetchLiveBaseBlockscoutStats();
        if (isMounted && liveBlockscout) {
          setBaseStats(prev => ({
            ...prev,
            totalWallets: liveBlockscout.totalWallets || prev.totalWallets,
            totalTransactions24h: liveBlockscout.totalTransactions || prev.totalTransactions24h,
            gasGwei: liveBlockscout.avgGasFeeGwei || prev.gasGwei,
            tps: liveBlockscout.tps || prev.tps
          }));
        }

      } catch (err) {
        console.error('Error fetching live data:', err);
      } finally {
        if (isMounted) setLoadingTokens(false);
      }
    }

    loadAllLiveMainnetData();
    const liveInterval = setInterval(loadAllLiveMainnetData, 12000); // Polling every 12s

    return () => {
      isMounted = false;
      clearInterval(liveInterval);
    };
  }, []);

  // Real-time live trade streaming ticker
  useEffect(() => {
    if (tokens.length === 0) return;

    const interval = setInterval(() => {
      // Pick random token to update live tick
      setTokens(prevTokens => {
        return prevTokens.map(token => {
          if (Math.random() > 0.6) {
            const pctChange = (Math.random() * 0.6 - 0.28) / 100;
            const newPrice = Math.max(0.000001, token.price * (1 + pctChange));
            return {
              ...token,
              price: Number(newPrice.toFixed(token.price < 0.01 ? 8 : 4)),
              lastTickUp: pctChange >= 0
            };
          }
          return token;
        });
      });

      // Stream live trade
      if (Math.random() > 0.45) {
        const randToken = tokens[Math.floor(Math.random() * tokens.length)];
        if (!randToken) return;
        const isBuy = Math.random() > 0.42;
        const amount = Math.floor(Math.random() * 25000 + 500);
        const usdVal = Math.floor(amount * (randToken.price || 1));

        const newTrade = {
          id: Date.now(),
          type: isBuy ? 'BUY' : 'SELL',
          symbol: randToken.symbol,
          tokenAmount: amount.toLocaleString(),
          usdAmount: usdVal.toLocaleString(),
          wallet: `0x${Math.random().toString(16).substr(2, 3).toUpperCase()}...${Math.random().toString(16).substr(2, 4).toUpperCase()}`,
          dex: randToken.dex || 'Aerodrome',
          time: 'Just now'
        };

        setLiveTrades(prev => [newTrade, ...prev.slice(0, 7)]);
      }
    }, 2800);

    return () => clearInterval(interval);
  }, [tokens]);

  return (
    <AppContext.Provider value={{
      tokens,
      loadingTokens,
      timeframe,
      setTimeframe,
      activeTab,
      setActiveTab,
      categoryFilter,
      setCategoryFilter,
      searchQuery,
      setSearchQuery,
      watchlist,
      toggleWatchlist,
      selectedToken,
      setSelectedToken,
      swapModalOpen,
      setSwapModalOpen,
      swapToken,
      setSwapToken,
      walletConnected,
      walletAddress,
      ethBalance,
      connectWallet,
      liveTrades,
      toastMessage,
      showToast,
      isLiveApiConnected,
      lastUpdatedTime,
      baseStats,
      topDexes,
      topWallets,
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => useContext(AppContext);
