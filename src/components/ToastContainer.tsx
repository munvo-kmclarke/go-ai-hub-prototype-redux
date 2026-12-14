import React from 'react';
import { useApp } from '../context/AppContext';
import { CheckCircle2, AlertCircle, Info, X } from 'lucide-react';

export const ToastContainer: React.FC = () => {
  const { toasts, dismissToast } = useApp();

  if (toasts.length === 0) return null;

  return (
    <div className="fixed bottom-18 right-5 z-50 flex flex-col gap-2 pointer-events-none">
      {toasts.map((toast) => (
        <div
          key={toast.id}
          className="pointer-events-auto flex items-center gap-3 px-4 py-2.5 rounded-xl surface-card border border-hairline-strong shadow-float text-xs sm:text-sm font-medium text-primary animate-unslop-enter"
        >
          {toast.type === 'success' && <CheckCircle2 className="w-4 h-4 text-[var(--positive)] shrink-0" strokeWidth={1.5} />}
          {toast.type === 'error' && <AlertCircle className="w-4 h-4 text-[var(--negative)] shrink-0" strokeWidth={1.5} />}
          {toast.type === 'warning' && <AlertCircle className="w-4 h-4 text-[var(--warning)] shrink-0" strokeWidth={1.5} />}
          {toast.type === 'info' && <Info className="w-4 h-4 text-accent shrink-0" strokeWidth={1.5} />}

          <span>{toast.message}</span>

          <button
            type="button"
            onClick={() => dismissToast(toast.id)}
            aria-label="Dismiss notification"
            className="p-1 rounded-md text-muted hover:text-primary transition-colors cursor-pointer"
          >
            <X className="w-3.5 h-3.5" strokeWidth={1.5} />
          </button>
        </div>
      ))}
    </div>
  );
};
