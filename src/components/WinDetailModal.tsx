import React, { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { X, Copy, Check, Triangle } from 'lucide-react';

export const WinDetailModal: React.FC = () => {
  const { selectedWin, isWinDetailOpen, setIsWinDetailOpen, upvoteWin, showToast, t } = useApp();
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isWinDetailOpen) {
        setIsWinDetailOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isWinDetailOpen, setIsWinDetailOpen]);

  if (!isWinDetailOpen || !selectedWin) return null;

  const handleCopyPrompt = () => {
    navigator.clipboard.writeText(selectedWin.promptCode);
    setCopied(true);
    showToast('Prompt copied to clipboard', 'success');
    setTimeout(() => setCopied(false), 2000);
  };

  const localizedWin = selectedWin;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="win-detail-modal-title"
      onClick={() => setIsWinDetailOpen(false)}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/55 animate-unslop-enter"
    >
      <div
        className="surface-card rounded-[18px] max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-float border border-hairline-strong p-6 sm:p-8 relative text-primary"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={() => setIsWinDetailOpen(false)}
          className="absolute top-5 right-5 w-8 h-8 rounded-lg flex items-center justify-center text-muted hover:text-primary hover:bg-[var(--bg-raised)] transition-colors cursor-pointer"
          aria-label="Close"
        >
          <X className="w-4 h-4" strokeWidth={1.5} />
        </button>

        {/* Header with Author and Kudos */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-hairline pr-10">
          <div className="flex items-center gap-3.5">
            <img
              src={
                localizedWin.avatarUrl ||
                'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=120&h=120&q=80'
              }
              alt={localizedWin.authorName}
              className="w-12 h-12 rounded-full object-cover border border-hairline"
            />
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-base font-medium text-primary">{localizedWin.authorName}</h3>
                <span className="text-[11px] font-medium px-2 py-0.5 rounded-md bg-accent-subtle border">
                  {localizedWin.agency}
                </span>
              </div>
              <p className="text-xs text-secondary mt-0.5">
                {localizedWin.authorRole} · {localizedWin.location}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => upvoteWin(localizedWin.id)}
            className={`inline-flex items-center gap-2 h-9 px-3.5 rounded-lg font-medium text-xs tabular-nums transition-colors cursor-pointer ${
              localizedWin.userHasUpvoted
                ? 'btn-primary'
                : 'btn-subtle'
            }`}
          >
            <Triangle className="w-3.5 h-3.5 fill-current" strokeWidth={1.5} />
            <span>
              {localizedWin.kudos} {t.kudosLabel}
            </span>
          </button>
        </div>

        {/* Title & Core Impact */}
        <div className="mt-5">
          <h2
            id="win-detail-modal-title"
            className="text-2xl font-medium tracking-[-0.02em] text-primary leading-snug"
          >
            {localizedWin.title}
          </h2>

          <div className="mt-3 p-4 surface-raised rounded-xl border border-hairline text-sm font-medium text-primary">
            “{localizedWin.summary}”
          </div>
        </div>

        {/* Backstory */}
        <div className="mt-6 space-y-1.5">
          <h4 className="text-xs font-medium text-muted">
            {t.winDetailBackstoryTitle}
          </h4>
          <p className="text-sm text-secondary leading-relaxed">
            {localizedWin.backstory}
          </p>
        </div>

        {/* Tool Used & Tags */}
        <div className="mt-5 flex flex-wrap items-center gap-2">
          <span className="text-xs text-muted mr-1">{t.winDetailToolUsed}</span>
          <span className="px-2.5 py-1 bg-accent-subtle border font-medium text-xs rounded-md">
            {localizedWin.toolUsed}
          </span>
          {localizedWin.tags.map((tag) => (
            <span
              key={tag}
              className="px-2.5 py-1 surface-raised border border-hairline text-secondary text-xs font-mono rounded-md"
            >
              #{tag}
            </span>
          ))}
        </div>

        {/* Exact Prompt Template Used */}
        <div className="mt-6 pt-5 border-t border-hairline space-y-3">
          <div className="flex items-center justify-between gap-2">
            <h4 className="text-xs font-medium text-secondary">
              {t.winDetailPromptTitle}
            </h4>

            <button
              type="button"
              onClick={handleCopyPrompt}
              className="btn-primary inline-flex items-center gap-1.5 h-8 px-3 rounded-lg text-xs font-medium cursor-pointer"
            >
              {copied ? (
                <Check className="w-3.5 h-3.5" strokeWidth={1.5} />
              ) : (
                <Copy className="w-3.5 h-3.5" strokeWidth={1.5} />
              )}
              <span>{copied ? t.winDetailCopied : t.winDetailCopyPrompt}</span>
            </button>
          </div>

          <pre className="p-4 surface-raised text-primary rounded-xl font-mono text-xs leading-relaxed overflow-x-auto whitespace-pre-wrap border border-hairline">
            {localizedWin.promptCode}
          </pre>
        </div>
      </div>
    </div>
  );
};
