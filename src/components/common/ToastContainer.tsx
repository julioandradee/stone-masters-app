import React from 'react';
import { useGame } from '../../context/GameContext';
import { CheckCircle2, AlertCircle, Info, XCircle } from 'lucide-react';

export const ToastContainer: React.FC = () => {
  const { toasts } = useGame();

  if (toasts.length === 0) return null;

  const icons = {
    success: <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />,
    warning: <AlertCircle className="w-5 h-5 text-amber-400 shrink-0" />,
    error: <XCircle className="w-5 h-5 text-rose-400 shrink-0" />,
    info: <Info className="w-5 h-5 text-sky-400 shrink-0" />,
  };

  const borderColors = {
    success: 'border-emerald-500/50 bg-emerald-950/80',
    warning: 'border-amber-500/50 bg-amber-950/80',
    error: 'border-rose-500/50 bg-rose-950/80',
    info: 'border-sky-500/50 bg-sky-950/80',
  };

  return (
    <div className="fixed top-4 right-4 left-4 sm:left-auto z-[70] flex flex-col gap-2 pointer-events-none max-w-sm ml-auto">
      {toasts.map((toast) => (
        <div
          key={toast.id}
          className={`flex items-center gap-3 p-3.5 rounded-xl border shadow-xl backdrop-blur-md text-sm text-slate-100 transition-all transform animate-in slide-in-from-top duration-200 ${borderColors[toast.type]}`}
        >
          {icons[toast.type]}
          <span className="font-medium">{toast.message}</span>
        </div>
      ))}
    </div>
  );
};
