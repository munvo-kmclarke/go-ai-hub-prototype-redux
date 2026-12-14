import React, { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { AskAISearch } from './AskAISearch';
import { ArrowRight, BookOpen, Check, Edit3, X } from 'lucide-react';
import { EditableElement } from './EditableElement';

interface HeroSectionProps {
  isEditMode?: boolean;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ isEditMode = false }) => {
  const { setActiveTab, t, homeContent, updateHomeContent } = useApp();

  const [editingField, setEditingField] = useState<'heading' | 'text' | 'btn1' | 'btn2' | null>(null);

  const [tempTitle1, setTempTitle1] = useState(homeContent.heroTitle1 || t.heroTitle1);
  const [tempTitle2, setTempTitle2] = useState(homeContent.heroTitle2 || t.heroTitle2);
  const [tempSubtitle, setTempSubtitle] = useState(homeContent.heroSubtitle || t.heroSubtitle);
  const [tempBtn1, setTempBtn1] = useState(homeContent.heroAskAiBtn || t.heroAskAiBtn);
  const [tempBtn2, setTempBtn2] = useState(homeContent.heroExploreBtn || t.heroExploreBtn);

  useEffect(() => {
    setTempTitle1(homeContent.heroTitle1 || t.heroTitle1);
    setTempTitle2(homeContent.heroTitle2 || t.heroTitle2);
    setTempSubtitle(homeContent.heroSubtitle || t.heroSubtitle);
    setTempBtn1(homeContent.heroAskAiBtn || t.heroAskAiBtn);
    setTempBtn2(homeContent.heroExploreBtn || t.heroExploreBtn);
  }, [homeContent, t]);

  const handleSaveHeading = () => {
    updateHomeContent({
      heroTitle1: tempTitle1.trim() || t.heroTitle1,
      heroTitle2: tempTitle2.trim() || t.heroTitle2
    });
    setEditingField(null);
  };

  const handleSaveSubtitle = () => {
    updateHomeContent({ heroSubtitle: tempSubtitle.trim() || t.heroSubtitle });
    setEditingField(null);
  };

  const handleSaveBtn1 = () => {
    updateHomeContent({ heroAskAiBtn: tempBtn1.trim() || t.heroAskAiBtn });
    setEditingField(null);
  };

  const handleSaveBtn2 = () => {
    updateHomeContent({ heroExploreBtn: tempBtn2.trim() || t.heroExploreBtn });
    setEditingField(null);
  };

  const kickerText = (homeContent.heroKicker || t.heroKicker || '').trim();

  return (
    <section className="relative surface-page border-b border-hairline py-12 lg:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Hero Column */}
          <div className="lg:col-span-7 space-y-5">
            {/* Eyebrow Kicker (only shown when non-empty or in edit mode) */}
            {(kickerText.length > 0 || isEditMode) && (
              <div className="font-mono text-xs text-muted flex items-center gap-2">
                <span className="tabular-nums">01</span>
                <span>·</span>
                <EditableElement
                  isEditMode={isEditMode}
                  value={kickerText}
                  onSave={(val) => updateHomeContent({ heroKicker: val })}
                  label="eyebrow kicker"
                  as="span"
                  className="inline-block"
                />
              </div>
            )}

            {/* Heading */}
            <div>
              {isEditMode ? (
                editingField === 'heading' ? (
                  <div className="surface-card p-4 rounded-2xl border-2 border-[var(--accent)] shadow-float space-y-3 relative z-20 max-w-xl">
                    <div className="flex items-center justify-between border-b border-hairline pb-2">
                      <span className="text-xs font-medium text-primary flex items-center gap-1.5">
                        <Edit3 className="w-3.5 h-3.5 text-accent" strokeWidth={1.5} />
                        Edit heading
                      </span>
                      <div className="flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={handleSaveHeading}
                          className="btn-primary px-3 py-1 text-xs font-medium rounded-lg flex items-center gap-1 cursor-pointer"
                        >
                          <Check className="w-3.5 h-3.5" strokeWidth={1.5} />
                          Done
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            setTempTitle1(homeContent.heroTitle1 || t.heroTitle1);
                            setTempTitle2(homeContent.heroTitle2 || t.heroTitle2);
                            setEditingField(null);
                          }}
                          className="btn-secondary px-2.5 py-1 text-xs font-medium rounded-lg cursor-pointer"
                        >
                          Cancel
                        </button>
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-medium text-secondary mb-1">
                        Heading line 1
                      </label>
                      <input
                        type="text"
                        autoFocus
                        value={tempTitle1}
                        onChange={(e) => setTempTitle1(e.target.value)}
                        className="w-full px-3 py-1.5 text-sm font-medium text-primary surface-page border border-hairline-strong rounded-lg focus:outline-none focus:border-[var(--accent)]"
                        placeholder="Heading line 1"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-medium text-secondary mb-1">
                        Heading line 2 (accent)
                      </label>
                      <input
                        type="text"
                        value={tempTitle2}
                        onChange={(e) => setTempTitle2(e.target.value)}
                        className="w-full px-3 py-1.5 text-sm font-medium text-accent surface-page border border-hairline-strong rounded-lg focus:outline-none focus:border-[var(--accent)]"
                        placeholder="Heading line 2"
                      />
                    </div>
                  </div>
                ) : (
                  <div
                    onClick={() => setEditingField('heading')}
                    className="group/heading relative cursor-pointer rounded-xl p-1 -m-1 transition-colors ring-2 ring-transparent hover:ring-[var(--accent)]"
                    title="Click to edit heading"
                  >
                    <h1 className="text-[36px] sm:text-[48px] lg:text-[60px] font-medium tracking-[-0.025em] text-primary leading-[1.06]">
                      {homeContent.heroTitle1 || t.heroTitle1} <br />
                      <span className="text-accent">
                        {homeContent.heroTitle2 || t.heroTitle2}
                      </span>
                    </h1>
                    <span className="absolute -top-7 left-3 hidden group-hover/heading:flex items-center gap-1 surface-card border border-hairline text-primary text-[11px] font-medium px-2 py-0.5 rounded-md shadow-card whitespace-nowrap pointer-events-none z-30">
                      <Edit3 className="w-3 h-3 text-accent" strokeWidth={1.5} /> Click to edit heading
                    </span>
                  </div>
                )
              ) : (
                <h1 className="text-[36px] sm:text-[48px] lg:text-[60px] font-medium tracking-[-0.025em] text-primary leading-[1.06]">
                  {homeContent.heroTitle1 || t.heroTitle1} <br />
                  <span className="text-accent">
                    {homeContent.heroTitle2 || t.heroTitle2}
                  </span>
                </h1>
              )}
            </div>

            {/* Subtitle */}
            <div>
              {isEditMode ? (
                editingField === 'text' ? (
                  <div className="surface-card p-4 rounded-2xl border-2 border-[var(--accent)] shadow-float space-y-3 relative z-20 max-w-xl">
                    <div className="flex items-center justify-between border-b border-hairline pb-2">
                      <span className="text-xs font-medium text-primary flex items-center gap-1.5">
                        <Edit3 className="w-3.5 h-3.5 text-accent" strokeWidth={1.5} />
                        Edit paragraph text
                      </span>
                      <div className="flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={handleSaveSubtitle}
                          className="btn-primary px-3 py-1 text-xs font-medium rounded-lg flex items-center gap-1 cursor-pointer"
                        >
                          <Check className="w-3.5 h-3.5" strokeWidth={1.5} />
                          Done
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            setTempSubtitle(homeContent.heroSubtitle || t.heroSubtitle);
                            setEditingField(null);
                          }}
                          className="btn-secondary px-2.5 py-1 text-xs font-medium rounded-lg cursor-pointer"
                        >
                          Cancel
                        </button>
                      </div>
                    </div>
                    <textarea
                      autoFocus
                      rows={3}
                      value={tempSubtitle}
                      onChange={(e) => setTempSubtitle(e.target.value)}
                      className="w-full px-3 py-2 text-sm text-primary surface-page border border-hairline-strong rounded-lg focus:outline-none focus:border-[var(--accent)] resize-y leading-relaxed"
                      placeholder="Enter subtitle text"
                    />
                  </div>
                ) : (
                  <div
                    onClick={() => setEditingField('text')}
                    className="group/text relative cursor-pointer rounded-xl p-1 -m-1 transition-colors ring-2 ring-transparent hover:ring-[var(--accent)]"
                    title="Click to edit text"
                  >
                    <p className="text-base sm:text-[17px] text-secondary max-w-xl leading-relaxed">
                      {homeContent.heroSubtitle || t.heroSubtitle}
                    </p>
                    <span className="absolute -top-7 left-3 hidden group-hover/text:flex items-center gap-1 surface-card border border-hairline text-primary text-[11px] font-medium px-2 py-0.5 rounded-md shadow-card whitespace-nowrap pointer-events-none z-30">
                      <Edit3 className="w-3 h-3 text-accent" strokeWidth={1.5} /> Click to edit text
                    </span>
                  </div>
                )
              ) : (
                <p className="text-base sm:text-[17px] text-secondary max-w-xl leading-relaxed">
                  {homeContent.heroSubtitle || t.heroSubtitle}
                </p>
              )}
            </div>

            {/* Primary Search Bar + Cascade Results */}
            <div className="pt-2 max-w-2xl">
              <AskAISearch />
            </div>

            {/* Single quiet secondary action link (and editable labels in edit mode) */}
            <div className="flex flex-wrap items-center gap-4 pt-1">
              {isEditMode ? (
                editingField === 'btn2' ? (
                  <div className="inline-flex items-center gap-1.5 surface-card rounded-lg p-1 border-2 border-[var(--accent)] shadow-float z-20">
                    <input
                      type="text"
                      autoFocus
                      value={tempBtn2}
                      onChange={(e) => setTempBtn2(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter') handleSaveBtn2();
                        if (e.key === 'Escape') setEditingField(null);
                      }}
                      className="px-2.5 py-1 text-xs font-medium text-primary bg-transparent outline-none min-w-[150px]"
                      placeholder="Explore link label"
                    />
                    <button
                      type="button"
                      onClick={handleSaveBtn2}
                      className="btn-primary w-6 h-6 rounded-md flex items-center justify-center cursor-pointer"
                    >
                      <Check className="w-3.5 h-3.5" strokeWidth={1.5} />
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setTempBtn2(homeContent.heroExploreBtn || t.heroExploreBtn);
                        setEditingField(null);
                      }}
                      className="btn-secondary w-6 h-6 rounded-md flex items-center justify-center cursor-pointer"
                    >
                      <X className="w-3.5 h-3.5" strokeWidth={1.5} />
                    </button>
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={() => setEditingField('btn2')}
                    className="inline-flex items-center gap-2 text-sm font-medium text-primary hover:text-accent ring-1 ring-[var(--accent-subtle-border)] rounded-lg px-3 py-1.5 cursor-pointer"
                    title="Click to edit secondary link label"
                  >
                    <BookOpen className="w-4 h-4 text-accent" strokeWidth={1.5} />
                    <span>{homeContent.heroExploreBtn || t.heroExploreBtn}</span>
                    <Edit3 className="w-3 h-3 text-muted" strokeWidth={1.5} />
                  </button>
                )
              ) : (
                <button
                  type="button"
                  onClick={() => {
                    setActiveTab('learn');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="inline-flex items-center gap-2 text-sm font-medium text-secondary hover:text-primary transition-colors cursor-pointer group"
                >
                  <BookOpen className="w-4 h-4 text-accent" strokeWidth={1.5} />
                  <span>{homeContent.heroExploreBtn || t.heroExploreBtn}</span>
                  <ArrowRight className="w-3.5 h-3.5 text-muted group-hover:translate-x-0.5 transition-transform duration-150 ease-unslop" strokeWidth={1.5} />
                </button>
              )}

              {isEditMode && (
                editingField === 'btn1' ? (
                  <div className="inline-flex items-center gap-1.5 surface-card rounded-lg p-1 border-2 border-[var(--accent)] shadow-float z-20">
                    <input
                      type="text"
                      autoFocus
                      value={tempBtn1}
                      onChange={(e) => setTempBtn1(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter') handleSaveBtn1();
                        if (e.key === 'Escape') setEditingField(null);
                      }}
                      className="px-2.5 py-1 text-xs font-medium text-primary bg-transparent outline-none min-w-[150px]"
                      placeholder="Ask CTA label"
                    />
                    <button
                      type="button"
                      onClick={handleSaveBtn1}
                      className="btn-primary w-6 h-6 rounded-md flex items-center justify-center cursor-pointer"
                    >
                      <Check className="w-3.5 h-3.5" strokeWidth={1.5} />
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setTempBtn1(homeContent.heroAskAiBtn || t.heroAskAiBtn);
                        setEditingField(null);
                      }}
                      className="btn-secondary w-6 h-6 rounded-md flex items-center justify-center cursor-pointer"
                    >
                      <X className="w-3.5 h-3.5" strokeWidth={1.5} />
                    </button>
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={() => setEditingField('btn1')}
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-muted hover:text-primary ring-1 ring-hairline rounded-lg px-2.5 py-1 cursor-pointer"
                    title="Edit Ask AI CTA label"
                  >
                    <span>CTA: {homeContent.heroAskAiBtn || t.heroAskAiBtn}</span>
                    <Edit3 className="w-3 h-3" strokeWidth={1.5} />
                  </button>
                )
              )}
            </div>
          </div>

          {/* Right Hero Column: Restored Original Hero Illustration + Grounded Brief Preview */}
          <div className="lg:col-span-5">
            <div className="relative">
              <div className="rounded-2xl overflow-hidden border border-hairline surface-card shadow-card">
                <div className="px-4 py-2.5 border-b border-hairline flex items-center justify-between font-mono text-[11px] text-muted tabular-nums">
                  <span>01 · Network Intelligence</span>
                  <span>11 Agencies</span>
                </div>
                <div className="surface-raised px-6 pt-5 pb-0 flex items-end justify-center overflow-hidden">
                  <img
                    src="/assets/aistudio/go-ai-hub-main-hero-img.webp"
                    alt="Go AI Hub neural circuit profile"
                    className="w-full max-w-[280px] sm:max-w-[310px] aspect-[1175/1338] object-contain hero-artwork-img hero-artwork-mask block mx-auto select-none"
                    draggable={false}
                  />
                </div>
              </div>

              <div className="mt-3 surface-card rounded-xl border border-hairline p-4 shadow-card">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[11px] text-muted tabular-nums">
                    01 · Tier 1 Verified · 210ms
                  </span>
                  <span className="px-2 py-0.5 rounded-md text-[11px] font-medium bg-[var(--positive-bg)] text-[var(--positive)] border border-[var(--positive-border)]">
                    Verified
                  </span>
                </div>
                <p className="text-sm font-medium text-primary mt-2">
                  Gemini in Google Workspace
                </p>
                <p className="text-xs text-secondary mt-1 leading-relaxed">
                  Draft client briefs in Docs, summarize threads in Gmail, and build structured tables in Sheets using agency-approved guardrails.
                </p>
                <div className="mt-3 pt-2.5 border-t border-hairline flex items-center justify-between font-mono text-[11px] text-muted tabular-nums">
                  <span>Source: Internal Library</span>
                  <span>Confidence: 98%</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
