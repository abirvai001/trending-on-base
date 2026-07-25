import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { X, ArrowDown, Zap, Settings, RefreshCw, CheckCircle2, ExternalLink } from 'lucide-react';
import confetti from 'canvas-confetti';

export const SwapWidgetModal = () => {
  const { swapModalOpen, setSwapModalOpen, swapToken, tokens, walletConnected, connectWallet, showToast } = useApp();
  const [payAmount, setPayAmount] = useState('1');
  const [slippage, setSlippage] = useState('0.5');
  const [isSwapping, setIsSwapping] = useState(false);
  const [swapSuccess, setSwapSuccess] = useState(null);

  if (!swapModalOpen || !swapToken) return null;

  const receiveAmount = (parseFloat(payAmount || 0) * (3480.50 / (swapToken.price || 1))).toFixed(2);

  const handleExecuteSwap = () => {
    if (!walletConnected) {
      connectWallet();
      return;
    }

    setIsSwapping(true);

    setTimeout(() => {
      setIsSwapping(false);
      const mockTxHash = `0x${Math.random().toString(16).substr(2, 40)}`;
      setSwapSuccess(mockTxHash);
      showToast(`Successfully swapped ${payAmount} ETH for ${receiveAmount} ${swapToken.symbol}!`, 'success');

      // Trigger celebration confetti
      try {
        confetti({
          particleCount: 80,
          spread: 70,
          origin: { y: 0.6 }
        });
      } catch (e) {}
    }, 1800);
  };

  const handleClose = () => {
    setSwapModalOpen(false);
    setSwapSuccess(null);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-fadeIn">
      <div className="glass-panel w-full max-w-md rounded-3xl border border-slate-700 shadow-2xl p-6 relative">
        
        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b border-slate-800">
          <div className="flex items-center gap-2">
            <Zap className="w-5 h-5 text-amber-300 fill-amber-300" />
            <h3 className="text-lg font-bold text-white">Base DEX Instant Router</h3>
          </div>
          <button onClick={handleClose} className="p-2 rounded-xl bg-slate-900 text-slate-400 hover:text-white">
            <X className="w-5 h-5" />
          </button>
        </div>

        {swapSuccess ? (
          <div className="py-8 text-center space-y-4">
            <div className="w-16 h-16 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center mx-auto border border-emerald-500/30">
              <CheckCircle2 className="w-10 h-10" />
            </div>
            <h4 className="text-xl font-bold text-white">Swap Confirmed on Base!</h4>
            <p className="text-xs text-slate-300">
              Swapped {payAmount} ETH for <span className="font-bold text-base-cyan">{receiveAmount} ${swapToken.symbol}</span>
            </p>
            <div className="p-3 rounded-xl bg-slate-900 border border-slate-800 text-xs font-mono text-slate-400 break-all">
              Tx: {swapSuccess}
            </div>
            <div className="flex items-center gap-3 pt-2">
              <a
                href={`https://basescan.org/tx/${swapSuccess}`}
                target="_blank"
                rel="noreferrer"
                className="flex-1 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-xs text-white font-semibold flex items-center justify-center gap-1 border border-slate-800"
              >
                <span>Basescan</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
              <button
                onClick={() => setSwapSuccess(null)}
                className="flex-1 py-2.5 rounded-xl bg-base-blue text-xs text-white font-bold"
              >
                Another Swap
              </button>
            </div>
          </div>
        ) : (
          <div className="space-y-4 pt-4">
            
            {/* Pay Box */}
            <div className="p-4 rounded-2xl bg-slate-900/90 border border-slate-800 space-y-2">
              <div className="flex justify-between text-xs text-slate-400">
                <span>You Pay</span>
                <span>Balance: 3.42 ETH</span>
              </div>
              <div className="flex items-center justify-between gap-2">
                <input
                  type="number"
                  value={payAmount}
                  onChange={(e) => setPayAmount(e.target.value)}
                  className="w-full bg-transparent text-2xl font-bold font-mono text-white focus:outline-none"
                />
                <span className="px-3 py-1.5 rounded-xl bg-slate-800 text-white font-bold text-sm flex items-center gap-1.5 border border-slate-700">
                  <span>🔵 WETH</span>
                </span>
              </div>
            </div>

            {/* Divider arrow */}
            <div className="flex justify-center -my-2 relative z-10">
              <div className="w-9 h-9 rounded-xl bg-slate-900 border border-slate-700 text-base-cyan flex items-center justify-center shadow-lg">
                <ArrowDown className="w-4 h-4" />
              </div>
            </div>

            {/* Receive Box */}
            <div className="p-4 rounded-2xl bg-slate-900/90 border border-slate-800 space-y-2">
              <div className="flex justify-between text-xs text-slate-400">
                <span>You Receive (Estimated)</span>
                <span>Best Route: Aerodrome</span>
              </div>
              <div className="flex items-center justify-between gap-2">
                <div className="text-2xl font-bold font-mono text-base-cyan">
                  {receiveAmount}
                </div>
                <span className="px-3 py-1.5 rounded-xl bg-slate-800 text-white font-bold text-sm flex items-center gap-1.5 border border-slate-700">
                  <span>{swapToken.logo}</span>
                  <span>{swapToken.symbol}</span>
                </span>
              </div>
            </div>

            {/* Router info */}
            <div className="p-3 rounded-xl bg-slate-950/60 border border-slate-800 text-xs space-y-1.5">
              <div className="flex justify-between text-slate-400">
                <span>Slippage Tolerance:</span>
                <div className="flex items-center gap-1">
                  {['0.1', '0.5', '1.0'].map((s) => (
                    <button
                      key={s}
                      onClick={() => setSlippage(s)}
                      className={`px-1.5 py-0.5 rounded text-[10px] font-mono ${
                        slippage === s ? 'bg-base-blue text-white font-bold' : 'text-slate-500 hover:text-slate-300'
                      }`}
                    >
                      {s}%
                    </button>
                  ))}
                </div>
              </div>
              <div className="flex justify-between text-slate-400">
                <span>Estimated Base Gas:</span>
                <span className="font-mono text-emerald-400 font-bold">$0.0018 (0.05 Gwei)</span>
              </div>
            </div>

            {/* Swap Button */}
            <button
              onClick={handleExecuteSwap}
              disabled={isSwapping}
              className="w-full py-3.5 rounded-2xl bg-gradient-to-r from-base-blue via-blue-600 to-base-cyan hover:brightness-110 text-white font-extrabold text-sm shadow-xl shadow-base-blue/30 transition-all flex items-center justify-center gap-2"
            >
              {isSwapping ? (
                <>
                  <RefreshCw className="w-4 h-4 animate-spin text-white" />
                  <span>Routing & Swapping on Base...</span>
                </>
              ) : !walletConnected ? (
                <span>Connect Wallet to Swap</span>
              ) : (
                <>
                  <Zap className="w-4 h-4 fill-amber-300 text-amber-300" />
                  <span>Execute Swap Now</span>
                </>
              )}
            </button>

          </div>
        )}

      </div>
    </div>
  );
};
