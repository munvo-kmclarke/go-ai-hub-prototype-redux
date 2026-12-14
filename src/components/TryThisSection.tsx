import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Copy, Check, ArrowRight, Play, RefreshCw } from 'lucide-react';
import { EditableElement } from './EditableElement';

interface TryThisSectionProps {
  isEditMode?: boolean;
}

export const TryThisSection: React.FC<TryThisSectionProps> = ({ isEditMode = false }) => {
  const { setActiveTab, showToast, t, updateHomeContent, homeContent } = useApp();
  const [copied, setCopied] = useState(false);
  const [isSimulating, setIsSimulating] = useState(false);
  const [showSimulatedOutput, setShowSimulatedOutput] = useState(false);

  const rawPromptCode = `You are my meeting assistant. Here is a raw call transcript.

Produce, in this order:
1) A 3-sentence summary a client could read
2) Key decisions made
3) Action items - owner + due date each
4) Open questions to follow up

Keep it tight and jargon-free.

Transcript:
[ paste transcript here ]`;

  const sampleOutputText = `1) 3-sentence client summary:
The team finalized the Q4 omni-channel media budget at $320k, reallocating $45k into TikTok Spark Ads to maximize holiday conversion velocity. Creative video variants are on track for Thursday noon delivery, with client legal terms sign-off slated for Friday morning. The campaign flight remains set for November 1 launch.

2) Key decisions made:
• Approved reallocation of $45k from static social banners to TikTok Spark Ads.
• Maintained the hard launch date for November 1 without schedule slippage.

3) Action items (owner + due date):
• Priya S. — Deliver final color-graded 15s cuts to media operations team by Thursday, 12:00 PM.
• Daniel K. — Coordinate contest terms and legal disclaimer sign-off with client by Friday, 10:00 AM.

4) Open questions to follow up:
• Will the client marketing VP require a secondary executive review of the voiceover before recording?`;

  const handleCopyPrompt = () => {
    navigator.clipboard.writeText(rawPromptCode);
    setCopied(true);
    showToast('Prompt copied to clipboard', 'success');
    setTimeout(() => setCopied(false), 2000);
  };

  const handleRunSimulation = () => {
    setIsSimulating(true);
    setTimeout(() => {
      setIsSimulating(false);
      setShowSimulatedOutput(true);
      showToast('Sample output generated', 'info');
    }, 600);
  };

  return (
    <section className="py-16 surface-deep border-b border-hairline">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Left Column */}
          <div className="lg:col-span-5 space-y-4">
            <div className="font-mono text-xs text-muted flex items-center gap-1.5">
              <span className="tabular-nums">04</span>
              <span>·</span>
              <EditableElement
                isEditMode={isEditMode}
                value={homeContent.tryThisKicker || t.tryThisKicker}
                onSave={(val) => updateHomeContent({ tryThisKicker: val })}
                label="section eyebrow"
                as="span"
                className="inline-block"
              />
            </div>

            <EditableElement
              isEditMode={isEditMode}
              value={homeContent.tryThisTitle || t.tryThisTitle}
              onSave={(val) => updateHomeContent({ tryThisTitle: val })}
              label="section heading"
              as="h2"
              className="text-2xl sm:text-3xl font-medium tracking-[-0.02em] text-primary leading-tight block"
            />

            <EditableElement
              isEditMode={isEditMode}
              multiline
              value={homeContent.tryThisSubtitle || t.tryThisSubtitle}
              onSave={(val) => updateHomeContent({ tryThisSubtitle: val })}
              label="section text"
              as="p"
              className="text-sm sm:text-base text-secondary leading-relaxed block"
            />

            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 pt-1 font-mono text-xs text-muted">
              <span>#Gemini</span>
              <span>·</span>
              <span>#Productivity</span>
              <span>·</span>
              <span>#Client-Comms</span>
            </div>

            <div className="pt-2">
              <button
                type="button"
                onClick={() => {
                  if (isEditMode) return;
                  setActiveTab('try-this');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="btn-secondary inline-flex items-center gap-2 h-9 px-3.5 rounded-lg text-xs sm:text-sm font-medium cursor-pointer group"
              >
                <EditableElement
                  isEditMode={isEditMode}
                  value={homeContent.tryThisExploreBtn || t.tryThisExploreBtn || 'Explore more agency prompts'}
                  onSave={(val) => updateHomeContent({ tryThisExploreBtn: val })}
                  label="button label"
                  as="span"
                  className="inline-block"
                />
                <ArrowRight className="w-3.5 h-3.5 text-muted group-hover:translate-x-0.5 transition-transform duration-150 ease-unslop" strokeWidth={1.5} />
              </button>
            </div>
          </div>

          {/* Right Column: Prompt Sheet */}
          <div className="lg:col-span-7">
            <div className="surface-card rounded-2xl p-5 sm:p-7 border border-hairline shadow-card">
              <div className="flex items-center justify-between pb-4 border-b border-hairline gap-3">
                <EditableElement
                  isEditMode={isEditMode}
                  value={homeContent.thePromptLabel || t.thePromptLabel}
                  onSave={(val) => updateHomeContent({ thePromptLabel: val })}
                  label="card eyebrow"
                  as="span"
                  className="font-mono text-xs text-muted inline-block"
                />

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={handleRunSimulation}
                    disabled={isSimulating}
                    className="btn-primary inline-flex items-center gap-1.5 px-3 h-8 text-xs font-medium rounded-lg cursor-pointer disabled:opacity-60"
                  >
                    {isSimulating ? (
                      <>
                        <RefreshCw className="w-3.5 h-3.5 animate-spin" strokeWidth={1.5} />
                        <span>{t.simulatingBtn}</span>
                      </>
                    ) : (
                      <>
                        <Play className="w-3.5 h-3.5 fill-current" strokeWidth={1.5} />
                        <span>{t.testPromptBtn}</span>
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={handleCopyPrompt}
                    className="btn-secondary w-8 h-8 rounded-lg flex items-center justify-center cursor-pointer"
                    title="Copy prompt template"
                    aria-label="Copy prompt template"
                  >
                    {copied ? <Check className="w-4 h-4 text-[var(--positive)]" strokeWidth={1.5} /> : <Copy className="w-4 h-4" strokeWidth={1.5} />}
                  </button>
                </div>
              </div>

              <div className="mt-4 p-4 sm:p-5 rounded-xl surface-raised border border-hairline">
                <pre className="font-mono text-xs sm:text-[13px] leading-relaxed whitespace-pre-wrap text-primary">
                  {rawPromptCode}
                </pre>
              </div>

              {showSimulatedOutput && (
                <div className="mt-4 pt-4 border-t border-hairline animate-unslop-enter">
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-mono text-xs text-[var(--positive)] font-medium">
                      {t.simulatedOutputLabel}
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        navigator.clipboard.writeText(sampleOutputText);
                        showToast('Sample output copied', 'info');
                      }}
                      className="text-xs font-medium text-accent hover:underline cursor-pointer"
                    >
                      {t.copyOutputBtn}
                    </button>
                  </div>
                  <div className="p-4 rounded-xl border border-[var(--positive-border)] bg-[var(--positive-bg)] text-primary text-xs font-mono whitespace-pre-wrap leading-relaxed max-h-56 overflow-y-auto">
                    {sampleOutputText}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
