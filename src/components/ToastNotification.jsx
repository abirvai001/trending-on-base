import React from 'react';
import { useApp } from '../context/AppContext';
import { CheckCircle2, Info, AlertTriangle } from 'lucide-react';

export const ToastNotification = () => {
  const { toastMessage } = useApp();

  if (!toastMessage) return null;

  return (
    <div className="fixed bottom-6 right-6 z-50 animate-bounce">
      <div className={`px-4 py-3 rounded-2xl glass-panel border shadow-2xl flex items-center gap-3 text-xs font-semibold text-white ${
        toastMessage.type === 'success' ? 'border-emerald-500/50 bg-emerald-950/80' : 'border-base-blue/50 bg-slate-900/90'
      }`}>
        {toastMessage.type === 'success' ? (
          <CheckCircle2 className="w-5 h-5 text-emerald-400" />
        ) : (
          <Info className="w-5 h-5 text-base-cyan" />
        )}
        <span>{toastMessage.text}</span>
      </div>
    </div>
  );
};
