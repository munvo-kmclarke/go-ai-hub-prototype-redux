import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { ArrowUp, Layers } from 'lucide-react';
import { ContentGap } from '../types';
import { AdminAddButton } from '../components/AdminAddButton';
import { EditableElement } from '../components/EditableElement';

interface GapQueueViewProps {
  isAdmin?: boolean;
  isEditMode?: boolean;
}

export const GapQueueView: React.FC<GapQueueViewProps> = ({ isAdmin = false, isEditMode = false }) => {
  const {
    contentGaps,
    updateContentGap,
    upvoteContentGap,
    addContentGap,
    currentUser,
    setActiveTab,
    executeSearch,
    t,
    isAuthenticated,
    homeContent,
    updateHomeContent,
    currentPath
  } = useApp();

  const inEditMode = Boolean((isEditMode || currentPath === '/site-administration') && isAuthenticated);

  const [statusFilter, setStatusFilter] = useState<string>('All');
  const [isAddingCustom, setIsAddingCustom] = useState(false);
  const [newTopic, setNewTopic] = useState('');
  const [newNotes, setNewNotes] = useState('');

  const statuses = [
    { key: 'All', label: 'All' },
    { key: 'Under Review', label: 'Under review' },
    { key: 'Curriculum Planned', label: 'Curriculum planned' },
    { key: 'In Production', label: 'In production' },
    { key: 'Published', label: 'Published' }
  ];

  const filteredGaps = contentGaps.filter((gap) => {
    return statusFilter === 'All' || gap.status === statusFilter;
  });

  const handleCreateCustom = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTopic.trim()) return;

    addContentGap({
      queryText: newTopic.trim(),
      routingTrace: [
        { step: 1, source: 'Manual submission', status: 'CHECKING', confidence: 0, latencyMs: 0 }
      ],
      userEmail: currentUser.email,
      userAgency: currentUser.agency,
      userRole: currentUser.role,
      notes: newNotes.trim() || 'Direct L&D topic proposal from staff.',
      priority: 'High'
    });

    setNewTopic('');
    setNewNotes('');
    setIsAddingCustom(false);
  };

  const handleTestInAskAI = (queryText: string) => {
    executeSearch(queryText);
    setActiveTab('home');
    window.scrollTo({ top: 320, behavior: 'smooth' });
  };

  const getStatusBadge = (status: ContentGap['status']) => {
    switch (status) {
      case 'Under Review':
        return 'bg-[var(--warning-bg)] text-[var(--warning)] border-[var(--warning-border)]';
      case 'Curriculum Planned':
        return 'bg-accent-subtle';
      case 'In Production':
        return 'surface-raised text-primary border-hairline-strong';
      case 'Published':
        return 'bg-[var(--positive-bg)] text-[var(--positive)] border-[var(--positive-border)]';
      default:
        return 'surface-raised text-secondary border-hairline';
    }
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
                Click any eyebrow, title, description, or gap topic below to edit copy and save.
              </span>
            </div>
            <span className="text-[11px] font-medium px-2 py-0.5 rounded-md border bg-accent-subtle shrink-0">
              Live preview
            </span>
          </div>
        )}

        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between pb-8 border-b border-hairline gap-4">
          <div>
            <div className="font-mono text-xs text-muted mb-2 flex items-center gap-1.5">
              <span className="tabular-nums">06</span>
              <span>·</span>
              <EditableElement
                isEditMode={inEditMode}
                value={homeContent.gapQueueKicker || t.gapQueueKicker}
                onSave={(val) => updateHomeContent({ gapQueueKicker: val })}
                label="section eyebrow"
                as="span"
                className="inline-block"
              />
            </div>
            <EditableElement
              isEditMode={inEditMode}
              value={homeContent.gapQueueTitle || t.gapQueueTitle}
              onSave={(val) => updateHomeContent({ gapQueueTitle: val })}
              label="main title"
              as="h1"
              className="text-3xl sm:text-4xl font-medium tracking-[-0.025em] text-primary block leading-tight"
            />
            <EditableElement
              isEditMode={inEditMode}
              multiline
              value={homeContent.gapQueueSubtitle || t.gapQueueSubtitle}
              onSave={(val) => updateHomeContent({ gapQueueSubtitle: val })}
              label="description text"
              as="p"
              className="text-sm sm:text-base text-secondary mt-1.5 max-w-2xl block leading-relaxed"
            />
          </div>

          {(isAdmin || isEditMode) && (
            <AdminAddButton
              onClick={() => setIsAddingCustom(!isAddingCustom)}
              label="Add topic"
              title="Add topic to queue"
            />
          )}
        </div>

        {/* Custom Topic Drawer */}
        {(isAdmin || isEditMode) && isAuthenticated && isAddingCustom && (
          <div className="mt-6 surface-card p-6 rounded-2xl border border-hairline-strong shadow-card animate-unslop-enter">
            <h3 className="text-sm font-medium text-primary mb-1">{t.suggestTopicModalTitle}</h3>
            <p className="text-xs text-secondary mb-4">
              {t.suggestTopicModalDesc}
            </p>
            <form onSubmit={handleCreateCustom} className="space-y-3">
              <input
                type="text"
                required
                value={newTopic}
                onChange={(e) => setNewTopic(e.target.value)}
                placeholder={t.suggestTopicInputPlaceholder}
                className="w-full h-10 px-3.5 rounded-lg border border-hairline-strong surface-page text-xs sm:text-sm text-primary focus:outline-none focus:border-[var(--accent)]"
              />
              <textarea
                rows={2}
                value={newNotes}
                onChange={(e) => setNewNotes(e.target.value)}
                placeholder={t.suggestTopicNotesPlaceholder}
                className="w-full p-3.5 rounded-lg border border-hairline-strong surface-page text-xs sm:text-sm text-primary focus:outline-none focus:border-[var(--accent)] resize-none"
              />
              <div className="flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setIsAddingCustom(false)}
                  className="btn-secondary h-8 px-3 rounded-lg text-xs font-medium cursor-pointer"
                >
                  {t.cancelBtn}
                </button>
                <button
                  type="submit"
                  className="btn-primary h-8 px-4 rounded-lg text-xs font-medium cursor-pointer"
                >
                  {t.submitToQueueBtn}
                </button>
              </div>
            </form>
          </div>
        )}

        {/* Status Filters */}
        <div className="mt-8 flex items-center gap-2 overflow-x-auto no-scrollbar">
          {statuses.map((st) => {
            const active = statusFilter === st.key;
            return (
              <button
                key={st.key}
                type="button"
                onClick={() => setStatusFilter(st.key)}
                className={`h-8 px-3.5 rounded-lg text-xs font-medium transition-colors cursor-pointer shrink-0 ${
                  active ? 'bg-accent text-[var(--accent-fg)]' : 'btn-secondary'
                }`}
              >
                {st.label}
              </button>
            );
          })}
        </div>

        {/* Gaps List */}
        <div className="mt-6 space-y-4">
          {filteredGaps.map((gap) => (
            <div
              key={gap.id}
              className="surface-card rounded-2xl border border-hairline hover:border-hairline-strong p-5 sm:p-6 shadow-card transition-colors duration-150 ease-unslop flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5"
            >
              <div className="space-y-2 flex-1 min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <span className={`px-2 py-0.5 rounded-md text-[11px] font-medium border ${getStatusBadge(gap.status)}`}>
                    {gap.status}
                  </span>
                  <span className="text-[11px] font-mono text-secondary tabular-nums">
                    {t.priorityLabel} <span className="font-medium text-primary">{gap.priority}</span>
                  </span>
                  <span className="text-[11px] text-muted">
                    · {t.flaggedByLabel} {gap.userEmail} ({gap.userAgency})
                  </span>
                </div>

                <EditableElement
                  isEditMode={inEditMode}
                  value={gap.queryText}
                  onSave={(val) => updateContentGap(gap.id, { queryText: val })}
                  label="topic query"
                  as="h3"
                  className="text-base font-medium text-primary block"
                />

                {inEditMode ? (
                  <EditableElement
                    isEditMode={inEditMode}
                    multiline
                    value={gap.notes || ''}
                    onSave={(val) => updateContentGap(gap.id, { notes: val })}
                    label="context notes"
                    as="div"
                    className="text-xs text-secondary block"
                  />
                ) : gap.notes ? (
                  <p className="text-xs text-secondary">
                    <span className="font-medium text-muted">{t.contextLabel}</span> {gap.notes}
                  </p>
                ) : null}

                {gap.routingTrace && gap.routingTrace.length > 0 && (
                  <div className="flex items-center gap-2 text-[11px] text-muted font-mono tabular-nums pt-0.5">
                    <Layers className="w-3.5 h-3.5 text-muted shrink-0" strokeWidth={1.5} />
                    <span>{t.resolutionTraceLabel}</span>
                    <span className="truncate">
                      {gap.routingTrace.map((r) => `${r.source} [${r.status}]`).join(' → ')}
                    </span>
                  </div>
                )}
              </div>

              {/* Upvote & Test Actions */}
              <div className="flex sm:flex-col items-center sm:items-end justify-between w-full sm:w-auto gap-2.5 shrink-0">
                <button
                  type="button"
                  onClick={() => upvoteContentGap(gap.id)}
                  className="btn-secondary inline-flex items-center gap-1.5 px-3 h-8 rounded-lg text-xs font-medium tabular-nums cursor-pointer"
                  title="Upvote demand for this module"
                >
                  <ArrowUp className="w-3.5 h-3.5 text-accent" strokeWidth={1.5} />
                  <span>{gap.upvotes} {t.votesLabel}</span>
                </button>

                <button
                  type="button"
                  onClick={() => handleTestInAskAI(gap.queryText)}
                  className="text-xs text-accent hover:underline font-medium cursor-pointer"
                >
                  {t.retestInAskAi}
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
