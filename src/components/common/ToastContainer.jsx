import React from 'react';
import { useApp } from '../../context/AppContext';
import { CheckCircle2, AlertTriangle, AlertCircle, Info, X, Blocks } from 'lucide-react';

export default function ToastContainer() {
  const { toasts, removeToast } = useApp();

  if (!toasts || toasts.length === 0) return null;

  return (
    <div className="fixed bottom-16 right-4 z-50 flex flex-col gap-2 max-w-md w-full pointer-events-none">
      {toasts.map((toast) => {
        const isBlockchain = toast.type === 'blockchain';
        const isError = toast.type === 'error';
        const isWarning = toast.type === 'warning';
        const isSuccess = toast.type === 'success';

        let icon = <Info className="w-5 h-5 text-blue-500" />;
        let borderClass = "border-blue-200 dark:border-blue-800 bg-white/95 dark:bg-slate-900/95";

        if (isBlockchain) {
          icon = <Blocks className="w-5 h-5 text-emerald-500 animate-pulse" />;
          borderClass = "border-emerald-500/30 bg-emerald-50/90 dark:bg-emerald-950/90 text-emerald-900 dark:text-emerald-100";
        } else if (isSuccess) {
          icon = <CheckCircle2 className="w-5 h-5 text-tealbrand-500" />;
          borderClass = "border-tealbrand-500/30 bg-tealbrand-50/90 dark:bg-tealbrand-950/90 text-teal-900 dark:text-teal-100";
        } else if (isWarning) {
          icon = <AlertTriangle className="w-5 h-5 text-amber-500" />;
          borderClass = "border-amber-500/30 bg-amber-50/90 dark:bg-amber-950/90 text-amber-900 dark:text-amber-100";
        } else if (isError) {
          icon = <AlertCircle className="w-5 h-5 text-rose-500" />;
          borderClass = "border-rose-500/30 bg-rose-50/90 dark:bg-rose-950/90 text-rose-900 dark:text-rose-100";
        }

        return (
          <div
            key={toast.id}
            className={`pointer-events-auto shadow-xl rounded-2xl border backdrop-blur-md p-4 transition-all duration-300 transform translate-y-0 ${borderClass}`}
          >
            <div className="flex items-start gap-3">
              <div className="flex-shrink-0 mt-0.5">{icon}</div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between">
                  <h4 className="text-sm font-semibold truncate">{toast.title}</h4>
                  <button
                    onClick={() => removeToast(toast.id)}
                    className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 p-0.5 transition-colors"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                </div>
                <p className="text-xs text-slate-600 dark:text-slate-300 mt-0.5 leading-relaxed">
                  {toast.message}
                </p>
                {toast.hash && (
                  <div className="mt-1.5 flex items-center gap-1.5 font-mono text-[11px] bg-black/5 dark:bg-white/10 px-2 py-0.5 rounded-md w-fit">
                    <span className="text-slate-400">hash:</span>
                    <span className="text-emerald-600 dark:text-emerald-400 font-medium">
                      {toast.hash.slice(0, 10)}...{toast.hash.slice(-8)}
                    </span>
                  </div>
                )}
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
