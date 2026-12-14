import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { AGENCIES } from '../data/mockData';
import { WinItem } from '../types';
import { Search, Triangle, ArrowRight } from 'lucide-react';
import { AdminAddButton } from '../components/AdminAddButton';
import { EditableElement } from '../components/EditableElement';

interface WinsViewProps {
  isAdmin?: boolean;
  isEditMode?: boolean;
}

export const WinsView: React.FC<WinsViewProps> = ({ isAdmin = false, isEditMode = false }) => {
  const {
    wins,
    updateWin,
    upvoteWin,
    setSelectedWin,
    setIsWinDetailOpen,
    setIsSubmitWinOpen,
    isAuthenticated,
    t,
    homeContent,
    updateHomeContent,
    currentPath
  } = useApp();

  const inEditMode = Boolean((isEditMode || currentPath === '/site-administration') && isAuthenticated);

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedAgencyFilter, setSelectedAgencyFilter] = useState<string>('All');
  const [selectedToolFilter, setSelectedToolFilter] = useState<string>('All');
  const [sortBy, setSortBy] = useState<'kudos' | 'newest'>('kudos');

  const toolsList = [
    { key: 'All', label: 'All tools' },
    { key: 'Gemini for Workspace', label: 'Gemini for Workspace' },
    { key: 'Gemini Enterprise', label: 'Gemini Enterprise' },
    { key: 'NotebookLM', label: 'NotebookLM' },
    { key: 'Adobe Firefly', label: 'Adobe Firefly' },
    { key: 'Midjourney', label: 'Midjourney' }
  ];

  const filteredWins = wins
    .filter((win) => {
      const matchesSearch =
        win.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        win.summary.toLowerCase().includes(searchQuery.toLowerCase()) ||
        win.authorName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        win.toolUsed.toLowerCase().includes(searchQuery.toLowerCase()) ||
        win.tags.some((tag) => tag.toLowerCase().includes(searchQuery.toLowerCase()));

      const matchesAgency =
        selectedAgencyFilter === 'All' || win.agency === selectedAgencyFilter;

      const matchesTool =
        selectedToolFilter === 'All' || win.toolUsed.toLowerCase().includes(selectedToolFilter.toLowerCase());

      return matchesSearch && matchesAgency && matchesTool;
    })
    .sort((a, b) => {
      if (sortBy === 'kudos') {
        return b.kudos - a.kudos;
      }
      return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
    });

  const handleLearnHow = (win: WinItem) => {
    setSelectedWin(win);
    setIsWinDetailOpen(true);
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
                Click any eyebrow, title, description, or win card to edit copy and save.
              </span>
            </div>
            <span className="text-[11px] font-medium px-2 py-0.5 rounded-md border bg-accent-subtle shrink-0">
              Live preview
            </span>
          </div>
        )}

        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between pb-8 border-b border-hairline gap-6">
          <div>
            <div className="font-mono text-xs text-muted mb-2 flex items-center gap-1.5">
              <span className="tabular-nums">05</span>
              <span>·</span>
              <EditableElement
                isEditMode={inEditMode}
                value={homeContent.winsGalleryKicker || t.winsGalleryKicker}
                onSave={(val) => updateHomeContent({ winsGalleryKicker: val })}
                label="section eyebrow"
                as="span"
                className="inline-block"
              />
            </div>
            <EditableElement
              isEditMode={inEditMode}
              value={homeContent.winsTitle || t.winsTitle}
              onSave={(val) => updateHomeContent({ winsTitle: val })}
              label="main title"
              as="h1"
              className="text-3xl sm:text-4xl font-medium tracking-[-0.025em] text-primary block leading-tight"
            />
            <EditableElement
              isEditMode={inEditMode}
              multiline
              value={homeContent.winsSubtitle || t.winsSubtitle}
              onSave={(val) => updateHomeContent({ winsSubtitle: val })}
              label="description text"
              as="p"
              className="text-sm sm:text-base text-secondary mt-1.5 max-w-2xl block leading-relaxed"
            />
          </div>

          {(isAdmin || isEditMode) && (
            <AdminAddButton
              onClick={() => setIsSubmitWinOpen(true)}
              label="Add win"
              title="Add new win"
            />
          )}
        </div>

        {/* Filter & Search Bar */}
        <div className="mt-8 surface-card rounded-2xl border border-hairline p-4 sm:p-5 shadow-card space-y-4">
          <div className="flex flex-col md:flex-row items-center gap-3">
            <div className="relative flex-1 w-full">
              <Search className="w-4 h-4 text-muted absolute left-3 top-1/2 -translate-y-1/2" strokeWidth={1.5} />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={t.searchWinsPlaceholder}
                className="w-full h-10 pl-9 pr-4 rounded-lg border border-hairline-strong surface-page text-xs sm:text-sm text-primary focus:outline-none focus:border-[var(--accent)]"
              />
            </div>

            <div className="flex items-center gap-2 w-full md:w-auto">
              <span className="text-xs font-medium text-muted shrink-0">{t.sortLabel}</span>
              <div className="flex items-center gap-1 p-1 surface-raised border border-hairline rounded-lg text-xs font-medium">
                <button
                  type="button"
                  onClick={() => setSortBy('kudos')}
                  className={`px-3 h-7 rounded-md transition-colors cursor-pointer ${
                    sortBy === 'kudos' ? 'surface-card text-primary shadow-card' : 'text-secondary hover:text-primary'
                  }`}
                >
                  {t.sortKudos}
                </button>
                <button
                  type="button"
                  onClick={() => setSortBy('newest')}
                  className={`px-3 h-7 rounded-md transition-colors cursor-pointer ${
                    sortBy === 'newest' ? 'surface-card text-primary shadow-card' : 'text-secondary hover:text-primary'
                  }`}
                >
                  {t.sortNewest}
                </button>
              </div>
            </div>
          </div>

          <div className="pt-3 border-t border-hairline flex flex-wrap items-center justify-between gap-3 text-xs">
            <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar py-0.5">
              <span className="font-medium text-muted shrink-0 mr-1">{t.filterAgencyLabel}</span>
              <button
                type="button"
                onClick={() => setSelectedAgencyFilter('All')}
                className={`h-8 px-2.5 rounded-lg font-medium transition-colors shrink-0 cursor-pointer ${
                  selectedAgencyFilter === 'All' ? 'bg-accent text-[var(--accent-fg)]' : 'btn-secondary'
                }`}
              >
                {t.allFilter}
              </button>
              {AGENCIES.slice(0, 6).map((agency) => (
                <button
                  key={agency}
                  type="button"
                  onClick={() => setSelectedAgencyFilter(agency)}
                  className={`h-8 px-2.5 rounded-lg font-medium transition-colors shrink-0 cursor-pointer ${
                    selectedAgencyFilter === agency ? 'bg-accent text-[var(--accent-fg)]' : 'btn-secondary'
                  }`}
                >
                  {agency}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-2">
              <span className="font-medium text-muted">{t.filterToolLabel}</span>
              <select
                value={selectedToolFilter}
                onChange={(e) => setSelectedToolFilter(e.target.value)}
                className="h-8 px-2.5 rounded-lg border border-hairline-strong surface-page font-medium text-primary focus:outline-none focus:border-[var(--accent)] cursor-pointer"
              >
                {toolsList.map((tool) => (
                  <option key={tool.key} value={tool.key}>
                    {tool.label}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Results Counter */}
        <div className="mt-6 flex items-center justify-between text-xs text-muted tabular-nums">
          <div>
            Showing <span className="font-medium text-primary">{filteredWins.length}</span> {t.showingWinsCount}
            {selectedAgencyFilter !== 'All' && (
              <span> for <strong className="font-medium text-accent">{selectedAgencyFilter}</strong></span>
            )}
          </div>
        </div>

        {/* Wins Grid */}
        <div className="mt-5 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredWins.map((win) => (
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
                      <div className="flex items-center gap-1.5">
                        <h4 className="text-sm font-medium text-primary truncate">{win.authorName}</h4>
                        <span className="text-[11px] font-medium bg-accent-subtle border px-1.5 py-0.5 rounded-md shrink-0">
                          {win.agency}
                        </span>
                      </div>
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

                <EditableElement
                  isEditMode={inEditMode}
                  value={win.title}
                  onSave={(val) => updateWin(win.id, { title: val })}
                  label="win title"
                  as="h3"
                  className="text-base font-medium text-primary leading-snug mb-2 block"
                />

                {inEditMode ? (
                  <EditableElement
                    isEditMode={inEditMode}
                    multiline
                    value={win.summary}
                    onSave={(val) => updateWin(win.id, { summary: val })}
                    label="win summary"
                    as="div"
                    className="text-xs text-secondary leading-relaxed surface-raised p-3.5 rounded-xl border border-hairline mb-4 block"
                  />
                ) : (
                  <p className="text-xs text-secondary leading-relaxed surface-raised p-3.5 rounded-xl border border-hairline mb-4">
                    "{win.summary}"
                  </p>
                )}

                <div className="flex flex-wrap gap-2 mb-4 font-mono text-[11px] text-muted">
                  {win.tags.map((tag) => (
                    <span key={tag}>#{tag}</span>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-hairline flex items-center justify-between gap-2">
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
      </div>
    </div>
  );
};
