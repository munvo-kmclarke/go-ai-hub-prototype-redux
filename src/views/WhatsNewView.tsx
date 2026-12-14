import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Calendar, ArrowRight, CheckCircle2, ExternalLink } from 'lucide-react';
import { EditableElement } from '../components/EditableElement';
import { AddNewsItemModal } from '../components/AddNewsItemModal';
import { AdminAddButton } from '../components/AdminAddButton';
import { ActiveNavTab, WhatsNewItem } from '../types';

interface WhatsNewViewProps {
  isEditMode?: boolean;
}

const BASE_UPDATES_EN: WhatsNewItem[] = [
  {
    id: 'update-1',
    date: 'October 12, 2026',
    badge: 'Platform release',
    type: 'Platform',
    title: 'Gemini Enterprise is now live across all 11 agency workspaces',
    summary: 'Full network deployment completed for Cossette, K72, Septième, Magic Circle Workshop, Cossette Media, Jungle Media, Munvo, Impact Recherche, Plus Partners, AIM, and Visionnaire.',
    details: [
      'Zero training retention: Company briefs and prompts are never used to train foundational models.',
      'SSO integration auto-detects agency clearance and provisions shared team prompt libraries.',
      '3-tier cascade resolution enabled in Go AI Hub Ask AI search engine.'
    ],
    action: { label: 'Try in Ask AI', tab: 'home' }
  },
  {
    id: 'update-2',
    date: 'October 5, 2026',
    badge: 'Model update',
    type: 'Models',
    title: 'Multimodal Deep Research added to Gemini sidepanel',
    summary: 'Analyze complex PDF brand guidelines, 100-slide competitor decks, and multi-hour audio interviews with source-grounded inline citations.',
    details: [
      'Direct citation numbers linked to source page and paragraph.',
      'Automatic synthesis into executive pitch bullets or narrative arcs.'
    ],
    action: { label: 'Watch 8 min tutorial', tab: 'learn' }
  },
  {
    id: 'update-3',
    date: 'September 28, 2026',
    badge: 'Security & policy',
    type: 'Security',
    title: 'Updated Generative AI Client Safety & IP Guidelines published',
    summary: 'Clear rules on commercial asset creation with Adobe Firefly indemnity, Midjourney internal scamp boundaries, and client PII masking protocols.',
    details: [
      'Mandatory security guardrail banners embedded on all external model relays.',
      'Automated content gap flagging pipeline for unanswered policy questions.'
    ],
    action: { label: 'Explore tools directory', tab: 'tools-plugins' }
  }
];

export const WhatsNewView: React.FC<WhatsNewViewProps> = ({ isEditMode = false }) => {
  const {
    setActiveTab,
    t,
    currentPath,
    isAuthenticated,
    updateHomeContent,
    homeContent,
    showToast,
    whatsNewItems,
    addWhatsNewItem,
    updateWhatsNewItem
  } = useApp();

  const [filter, setFilter] = useState<'All' | 'Platform' | 'Models' | 'Security'>('All');
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);

  const inEditMode = Boolean((isEditMode || currentPath === '/site-administration') && isAuthenticated);

  const filterLabels: Record<string, string> = {
    All: 'All',
    Platform: 'Platform',
    Models: 'Models',
    Security: 'Security'
  };

  const handleSaveNewItem = (newItem: WhatsNewItem) => {
    addWhatsNewItem(newItem);
    showToast('New item added to feed', 'success');
  };

  const allUpdates: WhatsNewItem[] = whatsNewItems && whatsNewItems.length > 0 ? whatsNewItems : BASE_UPDATES_EN;

  const filteredUpdates = allUpdates.filter(
    (u) => filter === 'All' || u.type === filter
  );

  return (
    <div className="min-h-screen py-12 surface-page">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {inEditMode && (
          <div className="mb-6 surface-raised border border-hairline rounded-xl px-4 sm:px-6 py-3 flex items-center justify-between gap-3 text-xs">
            <div className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent)] shrink-0" />
              <span className="font-medium text-primary">Interactive edit mode:</span>
              <span className="text-secondary hidden sm:inline">
                Click any eyebrow, title, or description to edit page copy. Click &ldquo;Add news item&rdquo; to publish a new update.
              </span>
            </div>
            <span className="text-[11px] font-medium px-2 py-0.5 rounded-md border bg-accent-subtle shrink-0">
              Live preview
            </span>
          </div>
        )}

        {/* Header */}
        <div className="pb-8 border-b border-hairline space-y-2">
          <div className="font-mono text-xs text-muted flex items-center gap-1.5">
            <span className="tabular-nums">02</span>
            <span>·</span>
            <EditableElement
              isEditMode={inEditMode}
              value={homeContent.whatsNewKicker || t.whatsNewKicker}
              onSave={(val) => updateHomeContent({ whatsNewKicker: val })}
              label="section eyebrow"
              as="span"
              className="inline-block"
            />
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4">
            <EditableElement
              isEditMode={inEditMode}
              value={homeContent.whatsNewTitle || t.whatsNewTitle}
              onSave={(val) => updateHomeContent({ whatsNewTitle: val })}
              label="main title"
              as="h1"
              className="text-3xl sm:text-4xl font-medium tracking-[-0.025em] text-primary block leading-tight"
            />
            {inEditMode && (
              <AdminAddButton
                onClick={() => setIsAddModalOpen(true)}
                label="Add news item"
                title="Add news item"
              />
            )}
          </div>

          <div>
            <EditableElement
              isEditMode={inEditMode}
              multiline
              value={homeContent.whatsNewSubtitle || t.whatsNewSubtitle}
              onSave={(val) => updateHomeContent({ whatsNewSubtitle: val })}
              label="description text"
              as="p"
              className="text-sm sm:text-base text-secondary mt-1 max-w-2xl block leading-relaxed"
            />
          </div>
        </div>

        {/* Filter Tabs */}
        <div className="mt-8 flex items-center gap-2 overflow-x-auto no-scrollbar">
          {(['All', 'Platform', 'Models', 'Security'] as const).map((cat) => {
            const active = filter === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setFilter(cat)}
                className={`h-8 px-3.5 rounded-lg text-xs font-medium transition-colors cursor-pointer shrink-0 ${
                  active ? 'bg-accent text-[var(--accent-fg)]' : 'btn-secondary'
                }`}
              >
                {filterLabels[cat]}
              </button>
            );
          })}
        </div>

        {/* Timeline Updates */}
        <div className="mt-8 space-y-5">
          {filteredUpdates.map((item) => (
            <div
              key={item.id}
              className="surface-card rounded-2xl border border-hairline hover:border-hairline-strong p-6 sm:p-7 shadow-card transition-colors duration-150 ease-unslop text-left"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                <span className="text-xs font-medium px-2.5 py-0.5 rounded-md border bg-accent-subtle">
                  {item.badge}
                </span>
                <span className="text-xs text-muted font-mono tabular-nums flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5" strokeWidth={1.5} />
                  <span>{item.date}</span>
                </span>
              </div>

              <EditableElement
                isEditMode={inEditMode}
                value={item.title}
                onSave={(val) => updateWhatsNewItem(item.id, { title: val })}
                label="news title"
                as="h2"
                className="text-xl sm:text-2xl font-medium tracking-[-0.02em] text-primary leading-snug mb-2 block"
              />

              <EditableElement
                isEditMode={inEditMode}
                multiline
                value={item.summary}
                onSave={(val) => updateWhatsNewItem(item.id, { summary: val })}
                label="news summary"
                as="p"
                className="text-sm text-secondary leading-relaxed mb-4 block"
              />

              {item.details && item.details.length > 0 && (
                <div className="p-4 surface-raised rounded-xl border border-hairline text-xs text-secondary space-y-2 mb-5">
                  <div className="font-mono text-[11px] text-muted">
                    {t.keyHighlightsLabel || 'Key highlights'}
                  </div>
                  {item.details.map((detail, idx) => (
                    <div key={`detail-${idx}-${detail}`} className="flex items-start gap-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-accent shrink-0 mt-0.5" strokeWidth={1.5} />
                      <span>{detail}</span>
                    </div>
                  ))}
                </div>
              )}

              <div className="flex items-center justify-end">
                {item.action.tab === 'url' || item.action.url ? (
                  <a
                    href={
                      item.action.url?.startsWith('http')
                        ? item.action.url
                        : `https://${item.action.url || ''}`
                    }
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-secondary inline-flex items-center gap-1.5 h-8 px-3 rounded-lg text-xs font-medium cursor-pointer group"
                    title={item.action.url || item.action.label}
                  >
                    <span>{item.action.label}</span>
                    <ExternalLink className="w-3.5 h-3.5 text-muted" strokeWidth={1.5} />
                  </a>
                ) : (
                  <button
                    type="button"
                    onClick={() => {
                      setActiveTab((item.action.tab as ActiveNavTab) || 'home');
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className="btn-secondary inline-flex items-center gap-1.5 h-8 px-3 rounded-lg text-xs font-medium cursor-pointer group"
                  >
                    <span>{item.action.label}</span>
                    <ArrowRight className="w-3.5 h-3.5 text-muted group-hover:translate-x-0.5 transition-transform duration-150 ease-unslop" strokeWidth={1.5} />
                  </button>
                )}
              </div>
            </div>
          ))}

          {filteredUpdates.length === 0 && (
            <div className="text-center py-12 surface-card rounded-2xl border border-hairline p-8">
              <p className="text-secondary text-sm">
                No updates found for this category.
              </p>
            </div>
          )}
        </div>
      </div>

      <AddNewsItemModal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        onSave={handleSaveNewItem}
      />
    </div>
  );
};
