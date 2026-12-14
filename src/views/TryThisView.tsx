import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Copy, Check, Play, RefreshCw, ShieldCheck, Compass, X } from 'lucide-react';
import { AdminAddButton } from '../components/AdminAddButton';
import { EditableElement } from '../components/EditableElement';

interface TryThisViewProps {
  isAdmin?: boolean;
  isEditMode?: boolean;
}

export const TryThisView: React.FC<TryThisViewProps> = ({ isAdmin = false, isEditMode = false }) => {
  const {
    showToast,
    t,
    tryThisItems,
    addTryThisItem,
    updateTryThisItem,
    homeContent,
    updateHomeContent,
    currentPath,
    isAuthenticated
  } = useApp();

  const inEditMode = Boolean((isEditMode || currentPath === '/site-administration') && isAuthenticated);

  const promptLibrary = [
    {
      id: 'p-1',
      title: 'Client meeting recap & action item extractor',
      category: 'Account Management & Meetings',
      tool: 'Gemini for Workspace & Meet',
      estTime: '3 min turnaround',
      code: `You are my agency meeting assistant. Here is a raw call transcript.

Produce, in this order:
1) A 3-sentence summary a client could read
2) Key decisions made
3) Action items - owner + due date each
4) Open questions to follow up

Keep it tight and jargon-free.

Transcript:
[ paste transcript here ]`,
      sampleInput: `Transcript:
Kevin: We reviewed the Q4 media flight plan. Total budget signed off at $320k.
Priya: Great. Let's reallocate $45k from static display banners into TikTok Spark Ads.
Kevin: Done. Priya, can you deliver the color-graded 15s video cuts by Thursday noon?
Priya: Absolutely, I'll send the Box folder by 11:30am Thursday.
Kevin: Perfect. Client legal will check contest terms Friday morning.`,
      simulatedOutput: `1) Summary:
The team finalized the Q4 omni-channel media budget at $320k, reallocating $45k into TikTok Spark Ads. Creative video assets are on track for Thursday delivery, with client legal terms sign-off slated for Friday.

2) Key decisions:
• $45k budget reallocation into TikTok Spark Ads approved.

3) Action items:
• Priya S. — Deliver color-graded 15s cuts to ad operations by Thursday noon.
• Kevin C. — Coordinate contest terms review with client legal by Friday morning.

4) Open questions:
• Will the client legal team require secondary review for state-specific contest rules?`
    },
    {
      id: 'p-2',
      title: '7-slide executive pitch deck arc generator',
      category: 'Strategy & New Business',
      tool: 'Gemini Enterprise & NotebookLM',
      estTime: '10 min turnaround',
      code: `You are a Principal Brand Strategist at an advertising agency.
Review the following background research and generate a 7-slide presentation narrative arc:
Slide 1: Executive Tension & Industry Context
Slide 2: The Consumer Dilemma (Unspoken fear or friction)
Slide 3: Market White Space Opportunity
Slide 4: Strategic Brand Positioning Pillar
Slide 5: Creative Campaign Platform & Big Idea
Slide 6: Omnichannel Channel Architecture & Phasing
Slide 7: Success Metrics & Business KPIs

For each slide, provide:
• Headline
• 3 data-backed proof points
• Strategic takeaway recommendation`,
      sampleInput: `Agency research context:
Industry: RTD clean energy beverage category.
Tension: 68% of 25-35 year-old knowledge workers want sustained midday focus without caffeine crash or artificial sweeteners.`,
      simulatedOutput: `Slide 1: Industry context
Headline: Modern energy drinks have a trust deficit.
• 72% of buyers want zero refined sugar.
• Category is saturated with extreme sports neon packaging.
• Opportunity: Clean functional energy is outgrowing traditional soda 4x.

Slide 2: The consumer dilemma
Headline: Professionals want focus, not heart palpitations.
• Unspoken feeling: "I need to survive my afternoon meetings, but I hate the jittery chemical rush".
• Strategic takeaway: Position product as mental clarity rather than extreme physical stimulation.`
    },
    {
      id: 'p-3',
      title: 'Multi-tone copywriting headline matrix',
      category: 'Creative & Copywriting',
      tool: 'Gemini for Workspace & Docs',
      estTime: '5 min turnaround',
      code: `You are an award-winning creative copywriter.
For the product and target brief below, write 3 pairs of headlines and body copy across two distinct tones:
Tone 1: Punchy, irreverent, and self-aware.
Tone 2: Understated, architectural, and sophisticated.

Product: Over-ear noise cancelling headphones designed for remote agency workers.`,
      sampleInput: `Product brief: 42dB active cancellation, memory foam earcups, 40-hour battery, minimal matte titanium build.`,
      simulatedOutput: `Tone 1: Punchy & irreverent
Headline: Bye, open-plan office.
Body: Forty hours of pure focus. Let the steam wand scream into the void.

Tone 2: Understated & sophisticated
Headline: Silence, by design.
Body: Architectural sound isolation for minds that build things.`
    }
  ];

  const allPrompts = tryThisItems && tryThisItems.length > 0 ? tryThisItems : promptLibrary;

  const [activePromptIndex, setActivePromptIndex] = useState(0);
  const [copied, setCopied] = useState(false);
  const [isSimulating, setIsSimulating] = useState(false);
  const [activeOutput, setActiveOutput] = useState<string | null>(null);

  const [isAddPromptModalOpen, setIsAddPromptModalOpen] = useState(false);
  const [newPromptTitle, setNewPromptTitle] = useState('');
  const [newPromptCategory, setNewPromptCategory] = useState('Creative & Strategy');
  const [newPromptTool, setNewPromptTool] = useState('Gemini Enterprise');
  const [newPromptEstTime, setNewPromptEstTime] = useState('3 min execution');
  const [newPromptCode, setNewPromptCode] = useState('');
  const [newPromptSampleInput, setNewPromptSampleInput] = useState('');
  const [newPromptOutput, setNewPromptOutput] = useState('');

  const handleCreatePrompt = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newPromptTitle.trim() || !newPromptCode.trim()) {
      showToast('Please enter a title and prompt template.', 'warning');
      return;
    }

    const newPrompt = {
      id: `custom-p-${Date.now()}`,
      title: newPromptTitle.trim(),
      category: newPromptCategory.trim(),
      tool: newPromptTool.trim(),
      estTime: newPromptEstTime.trim(),
      code: newPromptCode.trim(),
      sampleInput: newPromptSampleInput.trim() || 'Custom brief inputs',
      simulatedOutput: newPromptOutput.trim() || 'Simulated response output generated from prompt template.'
    };

    addTryThisItem(newPrompt);

    setActivePromptIndex(0);
    setIsAddPromptModalOpen(false);
    setNewPromptTitle('');
    setNewPromptCode('');
    setNewPromptSampleInput('');
    setNewPromptOutput('');
    showToast('New prompt added to library', 'success');
  };

  const currentPrompt = allPrompts[activePromptIndex] || allPrompts[0] || promptLibrary[0];

  const handleCopy = () => {
    if (!currentPrompt) return;
    navigator.clipboard.writeText(currentPrompt.code);
    setCopied(true);
    showToast('Prompt template copied', 'success');
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSimulate = () => {
    if (!currentPrompt) return;
    setIsSimulating(true);
    setTimeout(() => {
      setIsSimulating(false);
      setActiveOutput(currentPrompt.simulatedOutput);
      showToast('Sample output generated', 'info');
    }, 500);
  };

  return (
    <div className="min-h-screen py-12 surface-page">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {inEditMode && (
          <div className="mb-6 surface-raised border border-hairline rounded-xl px-4 sm:px-6 py-3 flex items-center justify-between gap-3 text-xs">
            <div className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent)] shrink-0" />
              <span className="font-medium text-primary">Interactive edit mode:</span>
              <span className="text-secondary hidden sm:inline">
                Click any eyebrow, title, description, or prompt template below to edit and save.
              </span>
            </div>
            <span className="text-[11px] font-medium px-2 py-0.5 rounded-md border bg-accent-subtle shrink-0">
              Live preview
            </span>
          </div>
        )}

        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-8 border-b border-hairline">
          <div>
            <div className="font-mono text-xs text-muted mb-2 flex items-center gap-1.5">
              <span className="tabular-nums">04</span>
              <span>·</span>
              <EditableElement
                isEditMode={inEditMode}
                value={homeContent.tryThisLabKicker || t.tryThisLabKicker}
                onSave={(val) => updateHomeContent({ tryThisLabKicker: val })}
                label="section eyebrow"
                as="span"
                className="inline-block"
              />
            </div>
            <EditableElement
              isEditMode={inEditMode}
              value={homeContent.tryThisLabTitle || t.tryThisLabTitle}
              onSave={(val) => updateHomeContent({ tryThisLabTitle: val })}
              label="main title"
              as="h1"
              className="text-3xl sm:text-4xl font-medium tracking-[-0.025em] text-primary block leading-tight"
            />
            <EditableElement
              isEditMode={inEditMode}
              multiline
              value={homeContent.tryThisLabSubtitle || t.tryThisLabSubtitle}
              onSave={(val) => updateHomeContent({ tryThisLabSubtitle: val })}
              label="description text"
              as="p"
              className="text-sm sm:text-base text-secondary mt-1.5 max-w-2xl block leading-relaxed"
            />
          </div>
          {(isAdmin || isEditMode) && (
            <AdminAddButton
              onClick={() => setIsAddPromptModalOpen(true)}
              label="Add prompt"
              title="Add new prompt to library"
            />
          )}
        </div>

        {/* Prompt Archetype Tabs */}
        <div className="mt-8 flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
          {allPrompts.map((p, idx) => {
            const active = activePromptIndex === idx;
            return (
              <button
                key={p.id}
                type="button"
                onClick={() => {
                  setActivePromptIndex(idx);
                  setActiveOutput(null);
                }}
                className={`h-9 px-3.5 rounded-lg text-xs sm:text-sm font-medium transition-colors whitespace-nowrap cursor-pointer ${
                  active ? 'bg-accent text-[var(--accent-fg)]' : 'btn-secondary'
                }`}
              >
                {p.title}
              </button>
            );
          })}
        </div>

        {/* Prompt Playground Grid */}
        <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left Column: Template */}
          <div className="lg:col-span-6">
            <div className="surface-card rounded-2xl border border-hairline p-6 shadow-card">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-4 pb-4 border-b border-hairline">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-xs font-medium bg-accent-subtle border px-2 py-0.5 rounded-md">
                    {currentPrompt.category}
                  </span>
                  <span className="text-xs text-muted font-mono tabular-nums">
                    · {currentPrompt.estTime}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={handleCopy}
                  className="btn-secondary inline-flex items-center gap-1.5 h-8 px-3 rounded-lg text-xs font-medium cursor-pointer"
                >
                  {copied ? <Check className="w-3.5 h-3.5 text-[var(--positive)]" strokeWidth={1.5} /> : <Copy className="w-3.5 h-3.5" strokeWidth={1.5} />}
                  <span>{copied ? 'Copied' : t.copyTemplateBtn}</span>
                </button>
              </div>

              <EditableElement
                isEditMode={inEditMode}
                value={currentPrompt.title}
                onSave={(val) => updateTryThisItem(currentPrompt.id, { title: val })}
                label="prompt title"
                as="h3"
                className="text-lg font-medium text-primary mb-2 block"
              />

              <div className="text-xs text-muted mb-4">
                {t.recommendedToolLabel} <span className="font-medium text-primary">{currentPrompt.tool}</span>
              </div>

              {inEditMode ? (
                <EditableElement
                  isEditMode={inEditMode}
                  multiline
                  value={currentPrompt.code}
                  onSave={(val) => updateTryThisItem(currentPrompt.id, { code: val })}
                  label="prompt template code"
                  as="div"
                  className="p-4 surface-raised text-primary rounded-xl font-mono text-xs leading-relaxed overflow-x-auto whitespace-pre-wrap border border-hairline block"
                />
              ) : (
                <div className="p-4 surface-raised text-primary rounded-xl font-mono text-xs leading-relaxed overflow-x-auto whitespace-pre-wrap border border-hairline">
                  {currentPrompt.code}
                </div>
              )}

              <div className="mt-5 pt-4 border-t border-hairline flex flex-wrap items-center justify-between gap-3">
                <p className="text-xs text-muted">
                  Run with agency sample context
                </p>

                <button
                  type="button"
                  onClick={handleSimulate}
                  disabled={isSimulating}
                  className="btn-primary inline-flex items-center gap-1.5 px-4 h-9 rounded-lg text-xs font-medium cursor-pointer disabled:opacity-60"
                >
                  {isSimulating ? (
                    <RefreshCw className="w-3.5 h-3.5 animate-spin" strokeWidth={1.5} />
                  ) : (
                    <Play className="w-3.5 h-3.5 fill-current" strokeWidth={1.5} />
                  )}
                  <span>{isSimulating ? 'Running' : t.testSimulationBtn}</span>
                </button>
              </div>
            </div>
          </div>

          {/* Right Column: Simulated Result */}
          <div className="lg:col-span-6">
            <div className="surface-card rounded-2xl border border-hairline p-6 shadow-card">
              <div className="flex items-center justify-between pb-3 mb-4 border-b border-hairline">
                <span className="font-mono text-xs text-muted">
                  {t.simulatedOutputLabel}
                </span>
                <span className="text-xs text-[var(--positive)] font-medium flex items-center gap-1">
                  <ShieldCheck className="w-3.5 h-3.5" strokeWidth={1.5} />
                  <span>{t.verifiedSafeBadge}</span>
                </span>
              </div>

              {activeOutput ? (
                <div className="animate-unslop-enter">
                  <div className="p-4 bg-[var(--positive-bg)] border border-[var(--positive-border)] rounded-xl font-mono text-xs text-primary whitespace-pre-wrap leading-relaxed max-h-[500px] overflow-y-auto">
                    {activeOutput}
                  </div>
                  <div className="mt-4 flex items-center justify-between text-xs text-muted tabular-nums">
                    <span>Generated in 820ms using enterprise few-shot parameters</span>
                    <button
                      type="button"
                      onClick={() => {
                        navigator.clipboard.writeText(activeOutput);
                        showToast('Output copied', 'info');
                      }}
                      className="text-xs font-medium text-accent hover:underline cursor-pointer"
                    >
                      {t.copyOutputBtn}
                    </button>
                  </div>
                </div>
              ) : (
                <div className="p-8 text-center border border-dashed border-hairline-strong rounded-xl surface-raised">
                  <Play className="w-6 h-6 text-muted mx-auto mb-2" strokeWidth={1.5} />
                  <p className="text-xs text-secondary">
                    Click &ldquo;{t.testSimulationBtn}&rdquo; to preview a sample response.
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Add Prompt Modal */}
      {isAddPromptModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/55 animate-unslop-enter">
          <div className="relative w-full max-w-xl rounded-[18px] p-6 sm:p-7 shadow-float border border-hairline-strong surface-card text-primary">
            <div className="flex items-center justify-between pb-4 border-b border-hairline mb-5">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-lg bg-accent-subtle border flex items-center justify-center text-accent">
                  <Compass className="w-4 h-4" strokeWidth={1.5} />
                </div>
                <div>
                  <h3 className="text-base font-medium text-primary">
                    Add prompt template
                  </h3>
                  <p className="text-xs text-secondary">
                    Add a verified prompt workflow to the agency library.
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setIsAddPromptModalOpen(false)}
                aria-label="Close modal"
                className="w-8 h-8 rounded-lg flex items-center justify-center text-muted hover:text-primary hover:bg-[var(--bg-raised)] cursor-pointer"
              >
                <X className="w-4 h-4" strokeWidth={1.5} />
              </button>
            </div>

            <form onSubmit={handleCreatePrompt} className="space-y-4 text-xs">
              <div>
                <label className="block font-medium mb-1.5 text-secondary">
                  Prompt title *
                </label>
                <input
                  type="text"
                  required
                  value={newPromptTitle}
                  onChange={(e) => setNewPromptTitle(e.target.value)}
                  placeholder="e.g. Omnichannel hook and headline generator"
                  className="w-full h-10 px-3 rounded-lg border border-hairline-strong text-xs text-primary focus:outline-none focus:border-[var(--accent)] surface-page"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="block font-medium mb-1.5 text-secondary">
                    Category
                  </label>
                  <input
                    type="text"
                    value={newPromptCategory}
                    onChange={(e) => setNewPromptCategory(e.target.value)}
                    className="w-full h-10 px-3 rounded-lg border border-hairline-strong text-xs text-primary focus:outline-none focus:border-[var(--accent)] surface-page"
                  />
                </div>
                <div>
                  <label className="block font-medium mb-1.5 text-secondary">
                    Tool / model
                  </label>
                  <input
                    type="text"
                    value={newPromptTool}
                    onChange={(e) => setNewPromptTool(e.target.value)}
                    className="w-full h-10 px-3 rounded-lg border border-hairline-strong text-xs text-primary focus:outline-none focus:border-[var(--accent)] surface-page"
                  />
                </div>
                <div>
                  <label className="block font-medium mb-1.5 text-secondary">
                    Est. run time
                  </label>
                  <input
                    type="text"
                    value={newPromptEstTime}
                    onChange={(e) => setNewPromptEstTime(e.target.value)}
                    className="w-full h-10 px-3 rounded-lg border border-hairline-strong text-xs text-primary focus:outline-none focus:border-[var(--accent)] surface-page"
                  />
                </div>
              </div>

              <div>
                <label className="block font-medium mb-1.5 text-secondary">
                  Prompt template *
                </label>
                <textarea
                  rows={4}
                  required
                  value={newPromptCode}
                  onChange={(e) => setNewPromptCode(e.target.value)}
                  placeholder="You are my agency assistant..."
                  className="w-full p-3 rounded-lg border border-hairline-strong font-mono text-xs text-primary focus:outline-none focus:border-[var(--accent)] surface-page resize-none"
                />
              </div>

              <div>
                <label className="block font-medium mb-1.5 text-secondary">
                  Sample output (optional)
                </label>
                <textarea
                  rows={3}
                  value={newPromptOutput}
                  onChange={(e) => setNewPromptOutput(e.target.value)}
                  placeholder="Sample output preview"
                  className="w-full p-3 rounded-lg border border-hairline-strong font-mono text-xs text-primary focus:outline-none focus:border-[var(--accent)] surface-page resize-none"
                />
              </div>

              <div className="pt-4 border-t border-hairline flex items-center justify-end gap-2.5">
                <button
                  type="button"
                  onClick={() => setIsAddPromptModalOpen(false)}
                  className="btn-secondary h-9 px-4 rounded-lg text-xs font-medium cursor-pointer"
                >
                  Cancel
                </button>
                <AdminAddButton
                  type="submit"
                  label="Add prompt"
                  title="Add prompt"
                />
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
