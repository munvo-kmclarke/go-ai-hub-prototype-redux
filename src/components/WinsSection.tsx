import React from 'react';
import { useApp } from '../context/AppContext';
import { ArrowRight, ChevronLeft, ChevronRight, Triangle, Trophy } from 'lucide-react';
import { WinItem } from '../types';
import { EditableElement } from './EditableElement';
import { AdminAddButton } from './AdminAddButton';

interface WinsSectionProps {
  isEditMode?: boolean;
}

export const WinsSection: React.FC<WinsSectionProps> = ({ isEditMode = false }) => {
  const {
    wins,
    upvoteWin,
    setSelectedWin,
    setIsWinDetailOpen,
    setIsSubmitWinOpen,
    setActiveTab,
    isAuthenticated,
    openAuthModal,
    t,
    updateHomeContent,
    homeContent
  } = useApp();

  const previewWins = wins.slice(0, 3);

  const handleLearnHow = (win: WinItem) => {
    setSelectedWin(win);
    setIsWinDetailOpen(true);
  };

  return (
    <section className="py-16 surface-page border-b border-hairline" id="wins-wall-teaser">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 gap-4">
          <div>
            <div className="font-mono text-xs text-muted mb-2 flex items-center gap-1.5">
              <span className="tabular-nums">05</span>
              <span>·</span>
              <EditableElement
                isEditMode={isEditMode}
                value={homeContent.winsKicker || t.winsKicker}
                onSave={(val) => updateHomeContent({ winsKicker: val })}
                label="section eyebrow"
                as="span"
                className="inline-block"
              />
            </div>
            <EditableElement
              isEditMode={isEditMode}
              value={homeContent.winsTitle || t.winsTitle}
              onSave={(val) => updateHomeContent({ winsTitle: val })}
              label="section heading"
              as="h2"
              className="text-2xl sm:text-3xl font-medium tracking-[-0.02em] text-primary block"
            />
            <EditableElement
              isEditMode={isEditMode}
              multiline
              value={homeContent.winsSubtitle || t.winsSubtitle}
              onSave={(val) => updateHomeContent({ winsSubtitle: val })}
              label="section text"
              as="p"
              className="text-sm text-secondary mt-1.5 block"
            />
          </div>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => {
                if (isEditMode) return;
                setActiveTab('wins');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="btn-secondary inline-flex items-center gap-2 h-9 px-3.5 rounded-lg text-xs sm:text-sm font-medium cursor-pointer group"
            >
              <EditableElement
                isEditMode={isEditMode}
                value={homeContent.seeAllWins || t.seeAllWins}
                onSave={(val) => updateHomeContent({ seeAllWins: val })}
                label="button label"
                as="span"
                className="inline-block"
              />
              <ArrowRight className="w-3.5 h-3.5 text-muted group-hover:translate-x-0.5 transition-transform duration-150 ease-unslop" strokeWidth={1.5} />
            </button>

            <div className="flex items-center gap-1">
              <button
                type="button"
                className="btn-secondary w-8 h-8 rounded-lg flex items-center justify-center cursor-pointer"
                aria-label="Previous wins"
              >
                <ChevronLeft className="w-4 h-4" strokeWidth={1.5} />
              </button>
              <button
                type="button"
                className="btn-secondary w-8 h-8 rounded-lg flex items-center justify-center cursor-pointer"
                aria-label="Next wins"
              >
                <ChevronRight className="w-4 h-4" strokeWidth={1.5} />
              </button>
            </div>
          </div>
        </div>

        {/* 3 Peer Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {previewWins.map((win) => (
            <div
              key={win.id}
              className="surface-card rounded-2xl border border-hairline hover:border-hairline-strong p-6 shadow-card transition-colors duration-150 ease-unslop flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-3 mb-4">
                  <div className="flex items-center gap-3 min-w-0">
                    <img
                      src={win.avatarUrl || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=100&h=100&q=80'}
                      alt={win.authorName}
                      className="w-10 h-10 rounded-full object-cover border border-hairline shrink-0"
                    />
                    <div className="min-w-0">
                      <h4 className="text-sm font-medium text-primary truncate">{win.authorName}</h4>
                      <p className="text-xs text-muted truncate">
                        {win.authorRole} · {win.location}
                      </p>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => upvoteWin(win.id)}
                    className={`inline-flex items-center gap-1.5 px-2.5 h-8 rounded-lg font-medium text-xs tabular-nums cursor-pointer shrink-0 ${
                      win.userHasUpvoted ? 'btn-primary' : 'btn-secondary'
                    }`}
                    title="Give kudos"
                  >
                    <Triangle className="w-3 h-3 fill-current" strokeWidth={1.5} />
                    <span>{win.kudos}</span>
                  </button>
                </div>

                <div className="my-2">
                  <h5 className="text-sm font-medium text-primary leading-snug mb-2 line-clamp-2">
                    {win.title}
                  </h5>
                  <p className="text-xs text-secondary leading-relaxed surface-raised p-3 rounded-xl border border-hairline">
                    "{win.summary}"
                  </p>
                </div>
              </div>

              <div className="pt-4 mt-4 border-t border-hairline flex items-center justify-between gap-2">
                <button
                  type="button"
                  onClick={() => handleLearnHow(win)}
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-accent hover:underline cursor-pointer group"
                >
                  <span>{t.learnHowBtn}</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform duration-150 ease-unslop" strokeWidth={1.5} />
                </button>

                <span className="text-[11px] font-medium text-secondary surface-raised border border-hairline px-2 py-0.5 rounded-md">
                  {win.toolUsed}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Peer Win Submission Banner */}
        <div className="mt-8 surface-raised rounded-2xl p-6 border border-hairline flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5">
          <div className="flex items-center gap-3.5">
            <div className="w-10 h-10 rounded-lg bg-accent-subtle border flex items-center justify-center shrink-0">
              <Trophy className="w-4 h-4 text-accent" strokeWidth={1.5} />
            </div>
            <div>
              <h4 className="text-sm font-medium text-primary">
                {t.winsBannerPrompt}
              </h4>
              <p className="text-xs text-secondary mt-0.5">
                {t.winsBannerSub}
              </p>
            </div>
          </div>

          <div>
            {isAuthenticated ? (
              <AdminAddButton
                onClick={() => setIsSubmitWinOpen(true)}
                label={isEditMode ? 'Add win' : t.submitAWin}
                title={isEditMode ? 'Add win' : t.submitAWin}
              />
            ) : (
              <AdminAddButton
                disabled={true}
                onClick={() => openAuthModal('login')}
                label={isEditMode ? 'Add win' : (t.loginToSubmitBtn || t.submitAWin)}
                title={t.submitAWinDisabled}
              />
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
