import React, { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { X, Flag, Layers, Send } from 'lucide-react';

export const ContentGapModal: React.FC = () => {
  const {
    isGapModalOpen,
    setIsGapModalOpen,
    queryResult,
    currentUser,
    flagCurrentQueryAsGap,
    t
  } = useApp();

  const [notes, setNotes] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isGapModalOpen) {
        setIsGapModalOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isGapModalOpen, setIsGapModalOpen]);

  if (!isGapModalOpen || !queryResult) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    setTimeout(() => {
      flagCurrentQueryAsGap(notes.trim());
      setIsSubmitting(false);
      setIsGapModalOpen(false);
      setNotes('');
    }, 350);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="gap-modal-title"
      onClick={() => setIsGapModalOpen(false)}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/55 animate-unslop-enter"
    >
      <div
        className="surface-card rounded-[18px] max-w-lg w-full shadow-float border border-hairline-strong p-6 sm:p-7 relative text-primary"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={() => setIsGapModalOpen(false)}
          className="absolute top-5 right-5 w-8 h-8 rounded-lg flex items-center justify-center text-muted hover:text-primary hover:bg-[var(--bg-raised)] transition-colors cursor-pointer"
          aria-label="Close"
        >
          <X className="w-4 h-4" strokeWidth={1.5} />
        </button>

        {/* Modal Header */}
        <div className="flex items-center gap-3 mb-5 pr-8">
          <div className="w-9 h-9 rounded-xl border border-[var(--warning-border)] bg-[var(--warning-bg)] text-[var(--warning)] flex items-center justify-center shrink-0">
            <Flag className="w-4.5 h-4.5" strokeWidth={1.5} />
          </div>
          <div>
            <h3 id="gap-modal-title" className="text-lg font-medium tracking-[-0.01em] text-primary">
              {t.gapModalTitle}
            </h3>
            <p className="text-xs text-secondary mt-0.5">
              {t.gapModalSubtitle}
            </p>
          </div>
        </div>

        {/* Query Summary */}
        <div className="p-3.5 surface-raised rounded-xl border border-hairline mb-4 text-xs space-y-2">
          <div className="font-medium text-secondary">{t.gapModalQueryText}</div>
          <div className="text-primary font-medium">“{queryResult.input}”</div>

          <div className="pt-2 border-t border-hairline flex items-center gap-2 text-[11px] font-mono text-muted">
            <Layers className="w-3.5 h-3.5 text-accent shrink-0" strokeWidth={1.5} />
            <span className="truncate">
              {queryResult.routingTrace.map((r) => `${r.source} (${r.status})`).join(' -> ')}
            </span>
          </div>
        </div>

        {/* Submitter Context */}
        <div className="p-3 surface-raised rounded-xl border border-hairline text-xs text-secondary mb-4 grid grid-cols-2 gap-2">
          <div>
            <span className="text-muted">Submitter: </span>
            <span className="text-primary font-medium">{currentUser.name}</span>
          </div>
          <div>
            <span className="text-muted">Agency: </span>
            <span className="text-primary font-medium">{currentUser.agency}</span>
          </div>
          <div>
            <span className="text-muted">Role: </span>
            <span className="text-primary font-medium">{currentUser.role}</span>
          </div>
          <div>
            <span className="text-muted">Queue: </span>
            <span className="font-mono text-primary">/api/v1/gaps</span>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-medium text-secondary mb-1.5">
              {t.gapModalContextLabel}
            </label>
            <textarea
              rows={3}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder={t.gapModalPlaceholder}
              className="w-full p-3 rounded-lg surface-page border border-hairline-strong text-[13px] text-primary focus:outline-none focus:border-[var(--accent)] resize-none transition-colors"
            />
          </div>

          <div className="flex items-center justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={() => setIsGapModalOpen(false)}
              className="btn-secondary h-9 px-4 rounded-lg text-xs font-medium cursor-pointer"
            >
              {t.cancelBtn}
            </button>
            <button
              type="submit"
              disabled={isSubmitting}
              className="btn-primary inline-flex items-center gap-1.5 h-9 px-4 rounded-lg text-xs font-medium cursor-pointer disabled:opacity-50"
            >
              <Send className="w-3.5 h-3.5" strokeWidth={1.5} />
              <span>{isSubmitting ? 'Submitting...' : t.gapModalSubmitBtn}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
