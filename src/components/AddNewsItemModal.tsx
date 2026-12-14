import React, { useState, useRef, useEffect } from 'react';
import {
  X,
  PlusCircle,
  Check,
  Trash2,
  CheckCircle2,
  Megaphone,
  Calendar,
  ArrowRight,
  Save,
  Link as LinkIcon,
  ExternalLink
} from 'lucide-react';
import { WhatsNewItem } from '../types';

export interface AddNewsItemModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (newItem: WhatsNewItem) => void;
}

export const AddNewsItemModal: React.FC<AddNewsItemModalProps> = ({
  isOpen,
  onClose,
  onSave
}) => {
  const [classification, setClassification] = useState<'Platform' | 'Models' | 'Security'>('Platform');
  const [badgeLabel, setBadgeLabel] = useState<string>('Platform Release');
  const [title, setTitle] = useState('');
  const [summary, setSummary] = useState('');
  const [highlights, setHighlights] = useState<string[]>([]);
  const [editingHighlightIndex, setEditingHighlightIndex] = useState<number | null>(null);
  const [tempHighlightText, setTempHighlightText] = useState('');
  const [buttonLabel, setButtonLabel] = useState('Try in Ask AI');
  const [buttonTab, setButtonTab] = useState<string>('home');
  const [buttonUrl, setButtonUrl] = useState<string>('');
  const [dateStr, setDateStr] = useState('');
  const [validationError, setValidationError] = useState<string | null>(null);

  const inputHighlightRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen) {
      const now = new Date();
      const monthsEn = [
        'January', 'February', 'March', 'April', 'May', 'June',
        'July', 'August', 'September', 'October', 'November', 'December'
      ];
      setDateStr(`${monthsEn[now.getMonth()]} ${now.getDate()}, ${now.getFullYear()}`);

      setTitle('');
      setSummary('');
      setHighlights([]);
      setEditingHighlightIndex(null);
      setTempHighlightText('');
      setClassification('Platform');
      setBadgeLabel('Platform Release');
      setButtonLabel('Try in Ask AI');
      setButtonTab('home');
      setButtonUrl('');
      setValidationError(null);
    }
  }, [isOpen]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  const handleClassificationChange = (selected: 'Platform' | 'Models' | 'Security') => {
    setClassification(selected);
    if (selected === 'Platform') {
      setBadgeLabel('Platform Release');
    } else if (selected === 'Models') {
      setBadgeLabel('Model Update');
    } else if (selected === 'Security') {
      setBadgeLabel('Security & Policy');
    }
  };

  const handleAddNewHighlight = () => {
    const nextIndex = highlights.length;
    setHighlights((prev) => [...prev, '']);
    setTempHighlightText('');
    setEditingHighlightIndex(nextIndex);
  };

  const handleSaveHighlight = (idx: number) => {
    const trimmed = tempHighlightText.trim();
    if (trimmed) {
      const updated = [...highlights];
      updated[idx] = trimmed;
      setHighlights(updated);
    } else {
      setHighlights((prev) => prev.filter((_, i) => i !== idx));
    }
    setEditingHighlightIndex(null);
    setTempHighlightText('');
  };

  const handleCancelHighlight = (idx: number) => {
    if (!highlights[idx] || !highlights[idx].trim()) {
      setHighlights((prev) => prev.filter((_, i) => i !== idx));
    }
    setEditingHighlightIndex(null);
    setTempHighlightText('');
  };

  const handleDeleteHighlight = (idx: number, e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    setHighlights((prev) => prev.filter((_, i) => i !== idx));
    if (editingHighlightIndex === idx) {
      setEditingHighlightIndex(null);
      setTempHighlightText('');
    } else if (editingHighlightIndex !== null && editingHighlightIndex > idx) {
      setEditingHighlightIndex(editingHighlightIndex - 1);
    }
  };

  const handleSaveAndClose = (e?: React.FormEvent) => {
    if (e) e.preventDefault();

    if (!title.trim()) {
      setValidationError('Enter a main title');
      return;
    }

    if (!summary.trim()) {
      setValidationError('Enter a description');
      return;
    }

    if (buttonTab === 'url' && !buttonUrl.trim()) {
      setValidationError('Enter the URL destination for the button');
      return;
    }

    let finalHighlights = [...highlights];
    if (editingHighlightIndex !== null && tempHighlightText.trim()) {
      finalHighlights[editingHighlightIndex] = tempHighlightText.trim();
    }
    finalHighlights = finalHighlights.map((h) => h.trim()).filter(Boolean);

    let formattedUrl = buttonUrl.trim();
    if (buttonTab === 'url' && formattedUrl && !/^https?:\/\//i.test(formattedUrl)) {
      formattedUrl = `https://${formattedUrl}`;
    }

    const newItem: WhatsNewItem = {
      id: `whatsnew-${Date.now()}`,
      date: dateStr || 'October 16, 2026',
      badge: badgeLabel,
      type: classification,
      title: title.trim(),
      summary: summary.trim(),
      details: finalHighlights,
      action: {
        label: buttonLabel.trim() || 'Try in Ask AI',
        tab: buttonTab,
        url: buttonTab === 'url' ? formattedUrl : undefined
      },
      isCustom: true
    };

    onSave(newItem);
    onClose();
  };

  if (!isOpen) return null;

  const inputClass =
    'w-full px-3.5 py-2.5 rounded-lg surface-page border border-hairline-strong text-[13px] text-primary focus:outline-none focus:border-[var(--accent)] transition-colors';

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="add-news-modal-title"
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/55 animate-unslop-enter overflow-y-auto"
    >
      <div
        className="surface-card rounded-[18px] max-w-2xl w-full max-h-[92vh] overflow-y-auto shadow-float border border-hairline-strong p-6 sm:p-8 relative my-8 text-primary"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute top-5 right-5 w-8 h-8 rounded-lg flex items-center justify-center text-muted hover:text-primary hover:bg-[var(--bg-raised)] transition-colors cursor-pointer"
          aria-label="Close"
          title="Close"
        >
          <X className="w-4 h-4" strokeWidth={1.5} />
        </button>

        {/* Modal Header */}
        <div className="flex items-center gap-3 mb-6 pb-4 border-b border-hairline pr-8">
          <div className="w-9 h-9 rounded-xl bg-accent-subtle border flex items-center justify-center shrink-0">
            <Megaphone className="w-4.5 h-4.5 text-accent" strokeWidth={1.5} />
          </div>
          <div>
            <h3 id="add-news-modal-title" className="text-lg sm:text-xl font-medium tracking-[-0.01em] text-primary">
              Add news item
            </h3>
            <p className="text-xs text-secondary mt-0.5">
              Publish a new update at the top of the What’s New timeline.
            </p>
          </div>
        </div>

        {validationError && (
          <div className="mb-4 p-3 rounded-xl border border-[var(--negative-border)] bg-[var(--negative-bg)] text-xs text-[var(--negative)] font-medium flex items-center justify-between">
            <span>{validationError}</span>
            <button
              type="button"
              onClick={() => setValidationError(null)}
              className="p-1 text-[var(--negative)] hover:opacity-80 cursor-pointer"
              aria-label="Dismiss error"
            >
              <X className="w-4 h-4" strokeWidth={1.5} />
            </button>
          </div>
        )}

        <form onSubmit={handleSaveAndClose} className="space-y-5 text-left">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-secondary mb-1.5">
                Classification
              </label>
              <select
                value={classification}
                onChange={(e) => handleClassificationChange(e.target.value as 'Platform' | 'Models' | 'Security')}
                className={`${inputClass} cursor-pointer`}
              >
                <option value="Platform">Platform Release</option>
                <option value="Models">Model Update</option>
                <option value="Security">Security & Policy</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-medium text-secondary mb-1.5">
                Publication date
              </label>
              <div className="relative">
                <Calendar className="w-4 h-4 text-muted absolute left-3 top-1/2 -translate-y-1/2" strokeWidth={1.5} />
                <input
                  type="text"
                  value={dateStr}
                  onChange={(e) => setDateStr(e.target.value)}
                  placeholder="October 16, 2026"
                  className="w-full pl-9 pr-3.5 py-2.5 rounded-lg surface-page border border-hairline-strong text-[13px] text-primary focus:outline-none focus:border-[var(--accent)] transition-colors"
                />
              </div>
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-secondary mb-1.5">
              Main title
            </label>
            <input
              type="text"
              required
              value={title}
              onChange={(e) => {
                setTitle(e.target.value);
                if (validationError) setValidationError(null);
              }}
              placeholder="Gemini Enterprise is now live across all 11 agency workspaces"
              className={inputClass}
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-secondary mb-1.5">
              Description
            </label>
            <textarea
              required
              rows={3}
              value={summary}
              onChange={(e) => {
                setSummary(e.target.value);
                if (validationError) setValidationError(null);
              }}
              placeholder="Full network deployment completed for Cossette, K72, Septième, Magic Circle Workshop, Cossette Media, and Jungle Media."
              className={`${inputClass} leading-relaxed resize-none`}
            />
          </div>

          {/* Key Highlights */}
          <div className="p-4 rounded-xl surface-raised border border-hairline text-xs space-y-3">
            <div className="flex items-center justify-between">
              <span className="font-medium text-primary">Key highlights</span>
              <span className="text-muted">Click any item to edit</span>
            </div>

            {highlights.length === 0 && editingHighlightIndex === null && (
              <p className="text-muted text-xs py-1">
                No highlights added yet. Use the button below to add bullet takeaways.
              </p>
            )}

            <div className="space-y-2">
              {highlights.map((point, idx) => {
                const isEditingThis = editingHighlightIndex === idx;

                if (isEditingThis) {
                  return (
                    <div
                      key={`highlight-edit-${idx}-${point}`}
                      className="flex items-center gap-2 p-1.5 surface-card rounded-lg border border-[var(--accent)]"
                    >
                      <CheckCircle2 className="w-4 h-4 text-accent shrink-0 ml-1" strokeWidth={1.5} />
                      <input
                        ref={inputHighlightRef}
                        type="text"
                        autoFocus
                        value={tempHighlightText}
                        onChange={(e) => setTempHighlightText(e.target.value)}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter') {
                            e.preventDefault();
                            handleSaveHighlight(idx);
                          }
                          if (e.key === 'Escape') {
                            e.preventDefault();
                            handleCancelHighlight(idx);
                          }
                        }}
                        className="bg-transparent text-[13px] text-primary outline-none flex-1 px-2 py-0.5"
                        placeholder="Zero training retention: company briefs are never used to train models"
                      />
                      <button
                        type="button"
                        onClick={() => handleSaveHighlight(idx)}
                        className="btn-primary w-7 h-7 rounded-md flex items-center justify-center cursor-pointer shrink-0"
                        title="Save highlight"
                      >
                        <Check className="w-3.5 h-3.5" strokeWidth={1.5} />
                      </button>
                      <button
                        type="button"
                        onClick={() => handleCancelHighlight(idx)}
                        className="btn-secondary w-7 h-7 rounded-md flex items-center justify-center cursor-pointer shrink-0"
                        title="Cancel"
                      >
                        <X className="w-3.5 h-3.5" strokeWidth={1.5} />
                      </button>
                    </div>
                  );
                }

                return (
                  <div
                    key={`highlight-${idx}-${point}`}
                    onClick={() => {
                      setTempHighlightText(point);
                      setEditingHighlightIndex(idx);
                    }}
                    className="group flex items-start justify-between gap-2 p-2 rounded-lg hover:bg-[var(--bg-card)] transition-colors cursor-pointer border border-transparent hover:border-hairline"
                    title="Click to edit highlight"
                  >
                    <div className="flex items-start gap-2.5 overflow-hidden flex-1">
                      <CheckCircle2 className="w-4 h-4 text-accent shrink-0 mt-0.5" strokeWidth={1.5} />
                      <span className="text-secondary text-[13px] leading-relaxed">{point}</span>
                    </div>
                    <button
                      type="button"
                      onClick={(e) => handleDeleteHighlight(idx, e)}
                      className="text-muted hover:text-[var(--negative)] p-1 rounded-md opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer"
                      title="Delete"
                    >
                      <Trash2 className="w-3.5 h-3.5" strokeWidth={1.5} />
                    </button>
                  </div>
                );
              })}
            </div>

            <div className="pt-2 border-t border-hairline flex items-center justify-between">
              <button
                type="button"
                onClick={handleAddNewHighlight}
                className="inline-flex items-center gap-1.5 text-xs text-accent hover:underline font-medium cursor-pointer"
              >
                <PlusCircle className="w-3.5 h-3.5" strokeWidth={1.5} />
                <span>Add key highlight</span>
              </button>
            </div>
          </div>

          {/* Action Button Settings */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-secondary mb-1.5">
                Button label
              </label>
              <input
                type="text"
                required
                value={buttonLabel}
                onChange={(e) => setButtonLabel(e.target.value)}
                placeholder="Try in Ask AI"
                className={inputClass}
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-secondary mb-1.5">
                Destination tab
              </label>
              <select
                value={buttonTab}
                onChange={(e) => setButtonTab(e.target.value)}
                className={`${inputClass} cursor-pointer`}
              >
                <option value="home">Home / Ask AI</option>
                <option value="learn">Learn / Masterclasses</option>
                <option value="tools-plugins">Tools Directory</option>
                <option value="try-this">Try This / Prompts</option>
                <option value="wins">Wins Gallery</option>
                <option value="url">Resource URL</option>
              </select>
            </div>

            {buttonTab === 'url' && (
              <div className="sm:col-span-2">
                <label className="block text-xs font-medium text-secondary mb-1.5">
                  Resource URL
                </label>
                <div className="relative">
                  <LinkIcon className="w-4 h-4 text-muted absolute left-3 top-1/2 -translate-y-1/2" strokeWidth={1.5} />
                  <input
                    type="url"
                    required
                    value={buttonUrl}
                    onChange={(e) => {
                      setButtonUrl(e.target.value);
                      if (validationError) setValidationError(null);
                    }}
                    placeholder="https://example.com/resource"
                    className="w-full pl-9 pr-3.5 py-2.5 rounded-lg surface-page border border-hairline-strong text-[13px] text-primary focus:outline-none focus:border-[var(--accent)] transition-colors"
                  />
                </div>
                <p className="text-xs text-muted mt-1">
                  Opens this destination URL in a new browser tab.
                </p>
              </div>
            )}
          </div>

          {/* Live Preview */}
          <div className="pt-4 border-t border-hairline">
            <span className="block text-xs font-medium text-muted mb-2">
              Preview
            </span>
            <div className="surface-page rounded-xl border border-hairline p-4 text-left space-y-2.5">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-medium bg-accent-subtle border px-2 py-0.5 rounded-md">
                  {badgeLabel || 'Platform Release'}
                </span>
                <span className="text-xs text-muted font-mono tabular-nums inline-flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5" strokeWidth={1.5} />
                  <span>{dateStr || 'October 16, 2026'}</span>
                </span>
              </div>
              <h4 className="text-base font-medium text-primary">
                {title.trim() || 'Update headline preview'}
              </h4>
              <p className="text-xs text-secondary line-clamp-2">
                {summary.trim() || 'Summary of the release, features, or agency guardrails.'}
              </p>
              <div className="flex items-center justify-end pt-1">
                <span className="btn-secondary inline-flex items-center gap-1.5 h-7 px-3 rounded-lg text-xs font-medium">
                  <span>{buttonLabel || 'Try in Ask AI'}</span>
                  {buttonTab === 'url' ? (
                    <ExternalLink className="w-3.5 h-3.5" strokeWidth={1.5} />
                  ) : (
                    <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.5} />
                  )}
                </span>
              </div>
            </div>
          </div>

          <div className="pt-4 border-t border-hairline flex items-center justify-end gap-2">
            <button
              type="button"
              onClick={onClose}
              className="btn-secondary h-9 px-4 rounded-lg text-xs font-medium cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="btn-primary inline-flex items-center gap-1.5 h-9 px-4 rounded-lg text-xs font-medium cursor-pointer"
            >
              <Save className="w-4 h-4" strokeWidth={1.5} />
              <span>Save & close</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
