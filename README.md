# ⚡ TrendingOnBASE

> Real-Time Base L2 Token & DEX Analytics, TVL Radar, Wallet Tracker, and Instant DEX Router

![Base Network](https://img.shields.io/badge/Network-Base%20L2-0052FF?style=for-the-badge&logo=ethereum&logoColor=white)
![React](https://img.shields.io/badge/Frontend-React%2018-61DAFB?style=for-the-badge&logo=react&logoColor=black)
![Vite](https://img.shields.io/badge/Build-Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![TailwindCSS](https://img.shields.io/badge/Styling-Tailwind%20CSS-38BDF8?style=for-the-badge&logo=tailwindcss&logoColor=white)
![License](https://img.shields.io/badge/License-MIT-green?style=for-the-badge)

**TrendingOnBASE** is a modern, high-performance web application designed for tracking real-time trending tokens, meme coins, DEX volumes, protocol TVL trajectories, cumulative wallet growth, smart money whale traders, and instant token swaps specifically on **Base Network** (Coinbase Layer-2).

---

## 🔥 Features & Highlights

### 1. ⚡ 24h & 1-Week (7D) Trending Tokens
- **Timeframe Toggle**: Easily switch between `24h` and `7d (1-Week)` volume, price velocity, and trending score algorithms.
- **Category Filter Tabs**: Filter tokens by *All Tokens*, *⭐ Watchlist*, *🤖 AI Agents*, *🐸 Meme Coins*, *⚡ DeFi Protocols*, *💜 SocialFi*, and *🌊 New Pairs*.
- **Interactive Data Grid**: Real-time tick price animations, market cap, liquidity, contract audit score badge, sparkline charts, and instant clipboard contract copying.
- **Instant Search**: Search tokens by symbol (e.g. `$VIRTUAL`, `$BRETT`, `$DEGEN`, `$AERO`), name, or contract address (`0x...`).

### 2. 📊 Most Used Base DEXs & Volume Leaderboard
- **DEX Rankings**: Detailed metrics for **Aerodrome Finance** (61.5% market share), **Uniswap V3 Base** (25.8%), **BaseSwap** (5.1%), **PancakeSwap Base** (3.6%), **SwapBased** (2.3%), and **SlipStream** (1.7%).
- **Market Share Visualizer**: Interactive progress bar illustrating volume dominance across major Base DEXs.
- **DEX Insights**: 24h & 7d volume, protocol fees generated, active liquidity pools, and top volume trading pairs.

### 3. 🏦 Base Total Value Locked (TVL) Analytics
- **Historical Trajectory Chart**: Interactive Recharts chart tracking Base L2 TVL from $1.42B to **$1.89B+**.
- **Protocol Breakdown**: Allocation across Aerodrome, Uniswap, Seamless Protocol, Moonwell, Extra Finance, and Morpho Base.

### 4. 👥 Total Base Wallets & Active User Metrics
- **Wallet Growth Tracking**: Cumulative Base wallets count (**28,742,910+**), 24h new wallets (**+84,320**), 24h active transacting wallets (**1,420,890**), and 7d active users (**5.93M**).
- **Layer-1 Gas Savings Calculator**: Highlighting **$42.8M in 24h gas fee savings** compared to Ethereum L1.

### 5. 🐋 Top DEX Wallets & Smart Money Leaderboard
- **Whale Radar**: Leaderboard ranking top Base DEX traders by 24h & 7d trading volume, realized profit ($), win rate %, total transactions, favorite token, and DEX.
- **Archetype Badges**: *Smart LP*, *AI Alpha*, *Early Sniper*, *Whale Fund*, and *MEV Bot*.
- **Explorer Integration**: Direct 1-click links to inspect any wallet address on `basescan.org`.

### 6. ⚡ Base DEX Swap Router & Security Inspector
- **Instant DEX Router**: Automated swap rate calculation, price impact alerts, customizable slippage tolerance (0.1%, 0.5%, 1.0%), gas estimator ($0.0018 / 0.05 Gwei), and confetti execution effects.
- **Contract Security Report**: Verified status check, honeypot test simulation, mint authority status, liquidity lock %, and top 10 holder concentration.

---

## 🛠️ Technology Stack

- **Framework**: [React 18](https://react.dev/) + [Vite](https://vitejs.dev/)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/) (Custom Base Blue `#0052FF` dark glassmorphism theme)
- **Charts**: [Recharts](https://recharts.org/)
- **Icons**: [Lucide React](https://lucide.dev/)
- **Effects**: `canvas-confetti`

---

## 💻 Getting Started

### Prerequisites
- Node.js (v18.0.0 or higher)
- npm or yarn

### Installation & Local Setup

1. **Clone or Navigate to the Project**:
   ```bash
   cd C:\Users\ACER\.gemini\antigravity-ide\scratch\trending-on-base
   ```

2. **Install Dependencies**:
   ```bash
   npm install
   ```

3. **Start Development Server**:
   ```bash
   npm run dev
   ```
   Open `http://localhost:3000` in your web browser.

4. **Build for Production**:
   ```bash
   npm run build
   ```

---

## 📁 Project Architecture

```
trending-on-base/
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
├── src/
│   ├── main.jsx
│   ├── App.jsx
│   ├── index.css
│   ├── context/
│   │   └── AppContext.jsx
│   ├── data/
│   │   └── mockData.js
│   └── components/
│       ├── Navbar.jsx
│       ├── BaseStatsTicker.jsx
│       ├── NavigationTabs.jsx
│       ├── TrendingTokensTable.jsx
│       ├── DexVolumeOverview.jsx
│       ├── BaseTvlAnalytics.jsx
│       ├── WalletAnalyticsOverview.jsx
│       ├── TopDexWalletsLeaderboard.jsx
│       ├── LiveTradesStream.jsx
│       ├── TokenDetailModal.jsx
│       ├── SwapWidgetModal.jsx
│       ├── ToastNotification.jsx
│       └── Footer.jsx
└── README.md
```

---

## 📜 License

Distributed under the MIT License. Built for the Base L2 Community & Developers.
