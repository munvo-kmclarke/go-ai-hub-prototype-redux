import React, { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { Play, ArrowRight, CheckCircle2, ChevronRight, Edit3, Check, X } from 'lucide-react';

interface CallToActionBannerProps {
  isEditMode?: boolean;
}

export const CallToActionBanner: React.FC<CallToActionBannerProps> = ({ isEditMode = false }) => {
  const {
    setSelectedVideo,
    setIsVideoModalOpen,
    openAuthModal,
    t,
    homeContent,
    updateHomeContent
  } = useApp();

  const [editingField, setEditingField] = useState<'kicker' | 'title' | 'subtitle' | 'btn1' | 'btn2' | null>(null);

  const [tempKicker, setTempKicker] = useState(homeContent.ctaKicker || t.ctaKicker);
  const [tempTitle1, setTempTitle1] = useState(homeContent.ctaTitle1 || t.ctaTitle1);
  const [tempTitle2, setTempTitle2] = useState(homeContent.ctaTitle2 || t.ctaTitle2);
  const [tempSubtitle, setTempSubtitle] = useState(homeContent.ctaSubtitle || t.ctaSubtitle);
  const [tempBtn1, setTempBtn1] = useState(homeContent.ctaCreateAccount || t.ctaCreateAccount);
  const [tempBtn2, setTempBtn2] = useState(homeContent.ctaWatchTour || t.ctaWatchTour);

  useEffect(() => {
    setTempKicker(homeContent.ctaKicker || t.ctaKicker);
    setTempTitle1(homeContent.ctaTitle1 || t.ctaTitle1);
    setTempTitle2(homeContent.ctaTitle2 || t.ctaTitle2);
    setTempSubtitle(homeContent.ctaSubtitle || t.ctaSubtitle);
    setTempBtn1(homeContent.ctaCreateAccount || t.ctaCreateAccount);
    setTempBtn2(homeContent.ctaWatchTour || t.ctaWatchTour);
  }, [homeContent, t]);

  const handleSaveKicker = () => {
    updateHomeContent({ ctaKicker: tempKicker.trim() || t.ctaKicker });
    setEditingField(null);
  };

  const handleSaveTitle = () => {
    updateHomeContent({
      ctaTitle1: tempTitle1.trim() || t.ctaTitle1,
      ctaTitle2: tempTitle2.trim() || t.ctaTitle2
    });
    setEditingField(null);
  };

  const handleSaveSubtitle = () => {
    updateHomeContent({ ctaSubtitle: tempSubtitle.trim() || t.ctaSubtitle });
    setEditingField(null);
  };

  const handleSaveBtn1 = () => {
    updateHomeContent({ ctaCreateAccount: tempBtn1.trim() || t.ctaCreateAccount });
    setEditingField(null);
  };

  const handleSaveBtn2 = () => {
    updateHomeContent({ ctaWatchTour: tempBtn2.trim() || t.ctaWatchTour });
    setEditingField(null);
  };

  const handleWatchTour = () => {
    setSelectedVideo({
      title: 'Go AI Hub Platform Quick Tour',
      duration: '2 min',
      category: 'Overview',
      youtubeId: 'b4bK_iKq2dY',
      channel: 'Go AI Hub Onboarding',
      views: '5.2k views'
    });
    setIsVideoModalOpen(true);
  };

  const capabilities = [
    'Summarize',
    'Create',
    'Analyse',
    'Generate',
    'Organize'
  ];

  return (
    <section className="py-16 surface-deep">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="surface-card rounded-2xl p-7 sm:p-11 border border-hairline shadow-card">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Left Content */}
            <div className="lg:col-span-7 space-y-4">
              {/* Eyebrow */}
              <div>
                {isEditMode ? (
                  editingField === 'kicker' ? (
                    <div className="inline-flex items-center gap-1.5 surface-card rounded-lg p-1 border-2 border-[var(--accent)] shadow-float">
                      <input
                        type="text"
                        autoFocus
                        value={tempKicker}
                        onChange={(e) => setTempKicker(e.target.value)}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter') handleSaveKicker();
                          if (e.key === 'Escape') setEditingField(null);
                        }}
                        className="px-2.5 py-0.5 text-xs font-mono text-primary bg-transparent outline-none min-w-[200px]"
                        placeholder="CTA eyebrow"
                      />
                      <button
                        type="button"
                        onClick={handleSaveKicker}
                        className="btn-primary w-6 h-6 rounded-md flex items-center justify-center cursor-pointer"
                      >
                        <Check className="w-3.5 h-3.5" strokeWidth={1.5} />
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setTempKicker(homeContent.ctaKicker || t.ctaKicker);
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
                      onClick={() => setEditingField('kicker')}
                      className="group/ctaKicker relative inline-flex items-center gap-1.5 font-mono text-xs text-muted hover:text-primary cursor-pointer"
                      title="Click to edit eyebrow"
                    >
                      <span>{homeContent.ctaKicker || t.ctaKicker}</span>
                      <Edit3 className="w-3 h-3 text-accent" strokeWidth={1.5} />
                    </button>
                  )
                ) : (
                  <p className="font-mono text-xs text-muted">
                    {homeContent.ctaKicker || t.ctaKicker}
                  </p>
                )}
              </div>

              {/* Heading */}
              <div>
                {isEditMode ? (
                  editingField === 'title' ? (
                    <div className="surface-card p-4 rounded-2xl border-2 border-[var(--accent)] shadow-float space-y-3 relative z-20 max-w-xl">
                      <div className="flex items-center justify-between border-b border-hairline pb-2">
                        <span className="text-xs font-medium text-primary flex items-center gap-1.5">
                          <Edit3 className="w-3.5 h-3.5 text-accent" strokeWidth={1.5} />
                          Edit heading
                        </span>
                        <div className="flex items-center gap-1.5">
                          <button
                            type="button"
                            onClick={handleSaveTitle}
                            className="btn-primary px-3 py-1 text-xs font-medium rounded-lg flex items-center gap-1 cursor-pointer"
                          >
                            <Check className="w-3.5 h-3.5" strokeWidth={1.5} />
                            Done
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              setTempTitle1(homeContent.ctaTitle1 || t.ctaTitle1);
                              setTempTitle2(homeContent.ctaTitle2 || t.ctaTitle2);
                              setEditingField(null);
                            }}
                            className="btn-secondary px-2.5 py-1 text-xs font-medium rounded-lg cursor-pointer"
                          >
                            Cancel
                          </button>
                        </div>
                      </div>
                      <input
                        type="text"
                        autoFocus
                        value={tempTitle1}
                        onChange={(e) => setTempTitle1(e.target.value)}
                        className="w-full px-3 py-1.5 text-sm font-medium text-primary surface-page border border-hairline-strong rounded-lg focus:outline-none focus:border-[var(--accent)]"
                        placeholder="Heading line 1"
                      />
                      <input
                        type="text"
                        value={tempTitle2}
                        onChange={(e) => setTempTitle2(e.target.value)}
                        className="w-full px-3 py-1.5 text-sm font-medium text-accent surface-page border border-hairline-strong rounded-lg focus:outline-none focus:border-[var(--accent)]"
                        placeholder="Heading line 2"
                      />
                    </div>
                  ) : (
                    <div
                      onClick={() => setEditingField('title')}
                      className="group/ctaTitle relative cursor-pointer rounded-xl p-1 -m-1 transition-colors ring-2 ring-transparent hover:ring-[var(--accent)]"
                      title="Click to edit heading"
                    >
                      <h2 className="text-3xl sm:text-4xl lg:text-[44px] font-medium tracking-[-0.025em] leading-[1.08] text-primary">
                        {homeContent.ctaTitle1 || t.ctaTitle1} <br />
                        {homeContent.ctaTitle2 || t.ctaTitle2}
                      </h2>
                    </div>
                  )
                ) : (
                  <h2 className="text-3xl sm:text-4xl lg:text-[44px] font-medium tracking-[-0.025em] leading-[1.08] text-primary">
                    {homeContent.ctaTitle1 || t.ctaTitle1} <br />
                    {homeContent.ctaTitle2 || t.ctaTitle2}
                  </h2>
                )}
              </div>

              {/* Subtitle */}
              <div>
                {isEditMode ? (
                  editingField === 'subtitle' ? (
                    <div className="surface-card p-4 rounded-2xl border-2 border-[var(--accent)] shadow-float space-y-3 relative z-20 max-w-xl">
                      <div className="flex items-center justify-between border-b border-hairline pb-2">
                        <span className="text-xs font-medium text-primary flex items-center gap-1.5">
                          <Edit3 className="w-3.5 h-3.5 text-accent" strokeWidth={1.5} />
                          Edit description text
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
                              setTempSubtitle(homeContent.ctaSubtitle || t.ctaSubtitle);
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
                        placeholder="CTA subtitle"
                      />
                    </div>
                  ) : (
                    <div
                      onClick={() => setEditingField('subtitle')}
                      className="group/ctaSub relative cursor-pointer rounded-xl p-1 -m-1 transition-colors ring-2 ring-transparent hover:ring-[var(--accent)]"
                      title="Click to edit text"
                    >
                      <p className="text-sm sm:text-base max-w-lg leading-relaxed text-secondary">
                        {homeContent.ctaSubtitle || t.ctaSubtitle}
                      </p>
                    </div>
                  )
                ) : (
                  <p className="text-sm sm:text-base max-w-lg leading-relaxed text-secondary">
                    {homeContent.ctaSubtitle || t.ctaSubtitle}
                  </p>
                )}
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center gap-3 pt-2">
                {isEditMode ? (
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
                        className="px-3 py-1 text-xs sm:text-sm font-medium text-primary bg-transparent outline-none min-w-[170px]"
                        placeholder="Button label"
                      />
                      <button
                        type="button"
                        onClick={handleSaveBtn1}
                        className="btn-primary w-7 h-7 rounded-md flex items-center justify-center cursor-pointer"
                      >
                        <Check className="w-3.5 h-3.5" strokeWidth={1.5} />
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setTempBtn1(homeContent.ctaCreateAccount || t.ctaCreateAccount);
                          setEditingField(null);
                        }}
                        className="btn-secondary w-7 h-7 rounded-md flex items-center justify-center cursor-pointer"
                      >
                        <X className="w-3.5 h-3.5" strokeWidth={1.5} />
                      </button>
                    </div>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setEditingField('btn1')}
                      className="btn-primary inline-flex items-center gap-2 px-5 h-10 rounded-lg font-medium text-sm cursor-pointer ring-2 ring-transparent hover:ring-[var(--accent-ink)]"
                      title="Click to edit button text"
                    >
                      <span>{homeContent.ctaCreateAccount || t.ctaCreateAccount}</span>
                      <Edit3 className="w-3.5 h-3.5" strokeWidth={1.5} />
                    </button>
                  )
                ) : (
                  <button
                    type="button"
                    onClick={() => openAuthModal('register')}
                    className="btn-primary inline-flex items-center gap-2 px-5 h-10 rounded-lg font-medium text-sm cursor-pointer group"
                  >
                    <span>{homeContent.ctaCreateAccount || t.ctaCreateAccount}</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform duration-150 ease-unslop" strokeWidth={1.5} />
                  </button>
                )}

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
                        className="px-3 py-1 text-xs sm:text-sm font-medium text-primary bg-transparent outline-none min-w-[150px]"
                        placeholder="Button label"
                      />
                      <button
                        type="button"
                        onClick={handleSaveBtn2}
                        className="btn-primary w-7 h-7 rounded-md flex items-center justify-center cursor-pointer"
                      >
                        <Check className="w-3.5 h-3.5" strokeWidth={1.5} />
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setTempBtn2(homeContent.ctaWatchTour || t.ctaWatchTour);
                          setEditingField(null);
                        }}
                        className="btn-secondary w-7 h-7 rounded-md flex items-center justify-center cursor-pointer"
                      >
                        <X className="w-3.5 h-3.5" strokeWidth={1.5} />
                      </button>
                    </div>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setEditingField('btn2')}
                      className="btn-secondary inline-flex items-center gap-2 px-4 h-10 rounded-lg font-medium text-sm cursor-pointer"
                      title="Click to edit button text"
                    >
                      <Play className="w-3.5 h-3.5 text-accent" strokeWidth={1.5} />
                      <span>{homeContent.ctaWatchTour || t.ctaWatchTour}</span>
                      <Edit3 className="w-3 h-3 text-muted" strokeWidth={1.5} />
                    </button>
                  )
                ) : (
                  <button
                    type="button"
                    onClick={handleWatchTour}
                    className="btn-secondary inline-flex items-center gap-2 px-4 h-10 rounded-lg font-medium text-sm cursor-pointer"
                  >
                    <Play className="w-3.5 h-3.5 text-accent" strokeWidth={1.5} />
                    <span>{homeContent.ctaWatchTour || t.ctaWatchTour}</span>
                  </button>
                )}
              </div>

              {/* Agency Single Sign-On Assurance */}
              <div className="pt-1 flex items-center gap-2 text-xs text-muted">
                <CheckCircle2 className="w-4 h-4 text-[var(--positive)] shrink-0" strokeWidth={1.5} />
                <span>{t.ctaSsoNote}</span>
              </div>
            </div>

            {/* Right Visual: Capability Ledger */}
            <div className="lg:col-span-5 flex justify-center">
              <div className="surface-raised rounded-xl p-5 border border-hairline max-w-sm w-full space-y-2">
                <div className="font-mono text-xs text-muted mb-2.5">
                  {t.ctaCapabilityMatrix}
                </div>
                {capabilities.map((name, idx) => (
                  <div
                    key={name}
                    className="flex items-center justify-between px-3 py-2.5 rounded-lg surface-card border border-hairline text-xs font-medium text-primary"
                  >
                    <div className="flex items-center gap-2.5">
                      <span className="font-mono text-[11px] text-muted tabular-nums">0{idx + 1}</span>
                      <span>{name}</span>
                    </div>
                    <ChevronRight className="w-3.5 h-3.5 text-muted" strokeWidth={1.5} />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
