import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { FileText, BarChart3, Layers, ChevronLeft, ChevronRight, Copy, Check, ArrowRight } from 'lucide-react';
import { EditableElement } from './EditableElement';

interface ThisWeekSectionProps {
  isEditMode?: boolean;
}

export const ThisWeekSection: React.FC<ThisWeekSectionProps> = ({ isEditMode = false }) => {
  const { setActiveTab, showToast, t, updateHomeContent, homeContent } = useApp();
  const [copied, setCopied] = useState(false);

  const weeklyPromptCode = `You are my meeting assistant. Here is a raw call transcript.

Produce, in this order:
1) A 3-sentence summary a client could read
2) Key decisions made
3) Action items - owner + due date each
4) Open questions to follow up

Keep it tight and jargon-free.

Transcript:
[ paste transcript here ]`;

  const handleCopyPrompt = () => {
    navigator.clipboard.writeText(weeklyPromptCode);
    setCopied(true);
    showToast('Prompt copied. Paste into Gemini or Docs.', 'success');
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section className="py-14 surface-page border-b border-hairline">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 gap-4">
          <div>
            <EditableElement
              isEditMode={isEditMode}
              value={homeContent.thisWeekTitle || t.thisWeekTitle}
              onSave={(val) => updateHomeContent({ thisWeekTitle: val })}
              label="section heading"
              as="h2"
              className="text-2xl sm:text-3xl font-medium tracking-[-0.02em] text-primary inline-block"
            />
            <EditableElement
              isEditMode={isEditMode}
              multiline
              value={homeContent.thisWeekSubtitle || t.thisWeekSubtitle}
              onSave={(val) => updateHomeContent({ thisWeekSubtitle: val })}
              label="section text"
              as="p"
              className="text-sm text-secondary mt-1.5 block"
            />
          </div>

          <div className="flex items-center gap-3 text-xs text-muted">
            <span className="font-mono tabular-nums surface-raised border border-hairline px-2.5 py-1 rounded-md text-primary">
              2026.10.12
            </span>
            <div className="flex items-center gap-1">
              <button
                type="button"
                className="btn-secondary w-8 h-8 rounded-lg flex items-center justify-center cursor-pointer"
                aria-label="Previous week"
              >
                <ChevronLeft className="w-4 h-4" strokeWidth={1.5} />
              </button>
              <button
                type="button"
                className="btn-secondary w-8 h-8 rounded-lg flex items-center justify-center cursor-pointer"
                aria-label="Next week"
              >
                <ChevronRight className="w-4 h-4" strokeWidth={1.5} />
              </button>
            </div>
          </div>
        </div>

        {/* Unified 3-Card Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Card 1: Prompt of the week */}
          <div className="surface-card rounded-2xl border border-hairline hover:border-hairline-strong p-6 shadow-card transition-colors duration-150 ease-unslop flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-1.5 font-mono text-[11px] text-muted tabular-nums">
                  <span>01</span>
                  <span>·</span>
                  <EditableElement
                    isEditMode={isEditMode}
                    value={homeContent.promptOfWeekBadge || t.promptOfWeekBadge}
                    onSave={(val) => updateHomeContent({ promptOfWeekBadge: val })}
                    label="card eyebrow"
                    as="span"
                    className="inline-block"
                  />
                </div>
                <div className="w-9 h-9 rounded-lg surface-raised border border-hairline flex items-center justify-center text-accent shrink-0">
                  <FileText className="w-4 h-4" strokeWidth={1.5} />
                </div>
              </div>

              <EditableElement
                isEditMode={isEditMode}
                value={homeContent.promptOfWeekTitle || t.promptOfWeekTitle}
                onSave={(val) => updateHomeContent({ promptOfWeekTitle: val })}
                label="card heading"
                as="h3"
                className="text-lg font-medium text-primary leading-snug block"
              />

              <pre className="mt-3 p-3 rounded-lg surface-raised border border-hairline font-mono text-[11px] text-secondary leading-relaxed line-clamp-2 whitespace-pre-wrap">
                {weeklyPromptCode}
              </pre>
            </div>

            <div className="pt-4 mt-5 border-t border-hairline flex items-center justify-between gap-2">
              <button
                type="button"
                onClick={handleCopyPrompt}
                className="btn-primary h-9 px-3.5 rounded-lg text-xs font-medium inline-flex items-center gap-1.5 cursor-pointer"
              >
                {copied ? <Check className="w-3.5 h-3.5" strokeWidth={1.5} /> : <Copy className="w-3.5 h-3.5" strokeWidth={1.5} />}
                <span>{copied ? t.copiedToClipboard : t.copyPromptBtn}</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  setActiveTab('try-this');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="text-xs font-medium text-secondary hover:text-primary transition-colors cursor-pointer"
              >
                {t.inspectPromptBtn}
              </button>
            </div>
          </div>

          {/* Card 2: New this week */}
          <div className="surface-card rounded-2xl border border-hairline hover:border-hairline-strong p-6 shadow-card transition-colors duration-150 ease-unslop flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-1.5 font-mono text-[11px] text-muted tabular-nums">
                  <span>02</span>
                  <span>·</span>
                  <EditableElement
                    isEditMode={isEditMode}
                    value={homeContent.newThisWeekBadge || t.newThisWeekBadge}
                    onSave={(val) => updateHomeContent({ newThisWeekBadge: val })}
                    label="card eyebrow"
                    as="span"
                    className="inline-block"
                  />
                </div>
                <div className="w-9 h-9 rounded-lg surface-raised border border-hairline flex items-center justify-center text-accent shrink-0">
                  <BarChart3 className="w-4 h-4" strokeWidth={1.5} />
                </div>
              </div>

              <EditableElement
                isEditMode={isEditMode}
                value={homeContent.newThisWeekTitle || t.newThisWeekTitle}
                onSave={(val) => updateHomeContent({ newThisWeekTitle: val })}
                label="card heading"
                as="h3"
                className="text-lg font-medium text-primary leading-snug mb-2 block"
              />

              <EditableElement
                isEditMode={isEditMode}
                multiline
                value={homeContent.newThisWeekDesc || t.newThisWeekDesc}
                onSave={(val) => updateHomeContent({ newThisWeekDesc: val })}
                label="card text"
                as="p"
                className="text-xs sm:text-[13px] text-secondary leading-relaxed block"
              />
            </div>

            <div className="pt-4 mt-5 border-t border-hairline">
              <button
                type="button"
                onClick={() => {
                  setActiveTab('whats-new');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="btn-secondary h-9 px-3.5 rounded-lg text-xs font-medium inline-flex items-center gap-1.5 cursor-pointer group"
              >
                <span>{t.readUpdateDetails}</span>
                <ArrowRight className="w-3.5 h-3.5 text-muted group-hover:translate-x-0.5 transition-transform duration-150 ease-unslop" strokeWidth={1.5} />
              </button>
            </div>
          </div>

          {/* Card 3: Tools spotlight */}
          <div className="surface-card rounded-2xl border border-hairline hover:border-hairline-strong p-6 shadow-card transition-colors duration-150 ease-unslop flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-1.5 font-mono text-[11px] text-muted tabular-nums">
                  <span>03</span>
                  <span>·</span>
                  <EditableElement
                    isEditMode={isEditMode}
                    value={homeContent.toolsSpotlightBadge || t.toolsSpotlightBadge}
                    onSave={(val) => updateHomeContent({ toolsSpotlightBadge: val })}
                    label="card eyebrow"
                    as="span"
                    className="inline-block"
                  />
                </div>
                <div className="w-9 h-9 rounded-lg surface-raised border border-hairline flex items-center justify-center text-accent shrink-0">
                  <Layers className="w-4 h-4" strokeWidth={1.5} />
                </div>
              </div>

              <EditableElement
                isEditMode={isEditMode}
                value={homeContent.toolsSpotlightTitle || t.toolsSpotlightTitle}
                onSave={(val) => updateHomeContent({ toolsSpotlightTitle: val })}
                label="card heading"
                as="h3"
                className="text-lg font-medium text-primary leading-snug mb-2 block"
              />

              <EditableElement
                isEditMode={isEditMode}
                multiline
                value={homeContent.toolsSpotlightDesc || t.toolsSpotlightDesc}
                onSave={(val) => updateHomeContent({ toolsSpotlightDesc: val })}
                label="card text"
                as="p"
                className="text-xs sm:text-[13px] text-secondary leading-relaxed block"
              />
            </div>

            <div className="pt-4 mt-5 border-t border-hairline">
              <button
                type="button"
                onClick={() => {
                  setActiveTab('tools-plugins');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="btn-secondary h-9 px-3.5 rounded-lg text-xs font-medium inline-flex items-center gap-1.5 cursor-pointer group"
              >
                <span>{t.exploreToolGuide}</span>
                <ArrowRight className="w-3.5 h-3.5 text-muted group-hover:translate-x-0.5 transition-transform duration-150 ease-unslop" strokeWidth={1.5} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
