import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { AddToolOrPluginModal } from '../components/AddToolOrPluginModal';
import { ToolItem } from '../types';
import { Search, CheckCircle2 } from 'lucide-react';
import { AdminAddButton } from '../components/AdminAddButton';
import { EditableElement } from '../components/EditableElement';

interface ToolsViewProps {
  isAdmin?: boolean;
  isEditMode?: boolean;
}

export const ToolsView: React.FC<ToolsViewProps> = ({ isAdmin = false, isEditMode = false }) => {
  const {
    executeSearch,
    setActiveTab,
    t,
    isAddToolModalOpen,
    setIsAddToolModalOpen,
    addTool,
    deleteTool,
    updateTool,
    tools,
    homeContent,
    updateHomeContent,
    currentPath,
    isAuthenticated
  } = useApp();

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const inEditMode = Boolean((isEditMode || currentPath === '/site-administration') && isAuthenticated);

  const categories = [
    { key: 'All', label: 'All tools' },
    { key: 'Spreadsheets & Docs', label: 'Spreadsheets & Docs' },
    { key: 'Text & Reasoning', label: 'Text & Reasoning' },
    { key: 'Research & Notes', label: 'Research & Notes' },
    { key: 'Visual & Creative', label: 'Visual & Creative' }
  ];

  const filteredTools = tools.filter((tool) => {
    const matchesSearch =
      tool.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      tool.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      tool.tagline.toLowerCase().includes(searchQuery.toLowerCase()) ||
      tool.features.some((f) => f.toLowerCase().includes(searchQuery.toLowerCase()));

    const matchesCategory =
      selectedCategory === 'All' || tool.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  const handleLaunchHelp = (toolName: string) => {
    executeSearch(`How to use ${toolName}`);
    setActiveTab('home');
    window.scrollTo({ top: 320, behavior: 'smooth' });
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
                Click any eyebrow, title, description, or tool card to edit copy. Click &ldquo;Add tool or plugin&rdquo; to create a new entry.
              </span>
            </div>
            <span className="text-[11px] font-medium px-2 py-0.5 rounded-md border bg-accent-subtle shrink-0">
              Live preview
            </span>
          </div>
        )}

        {/* Header */}
        <div className="pb-8 border-b border-hairline flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <div className="font-mono text-xs text-muted mb-2 flex items-center gap-1.5">
              <span className="tabular-nums">03</span>
              <span>·</span>
              <EditableElement
                isEditMode={inEditMode}
                value={homeContent.toolsApprovedKicker || homeContent.toolsKicker || t.toolsApprovedKicker}
                onSave={(val) => updateHomeContent({ toolsApprovedKicker: val, toolsKicker: val })}
                label="section eyebrow"
                as="span"
                className="inline-block"
              />
            </div>
            <EditableElement
              isEditMode={inEditMode}
              value={homeContent.toolsTitle || t.toolsTitle}
              onSave={(val) => updateHomeContent({ toolsTitle: val })}
              label="main title"
              as="h1"
              className="text-3xl sm:text-4xl font-medium tracking-[-0.025em] text-primary block leading-tight"
            />
            <EditableElement
              isEditMode={inEditMode}
              multiline
              value={homeContent.toolsSubtitle || t.toolsSubtitle}
              onSave={(val) => updateHomeContent({ toolsSubtitle: val })}
              label="description text"
              as="p"
              className="text-sm sm:text-base text-secondary mt-1.5 max-w-2xl block leading-relaxed"
            />
          </div>
          {(isAdmin || isEditMode) && (
            <AdminAddButton
              onClick={() => setIsAddToolModalOpen(true)}
              label="Add tool or plugin"
              title="Add new tool or plugin"
            />
          )}
        </div>

        {/* Search & Categories */}
        <div className="mt-8 surface-card rounded-2xl border border-hairline p-4 sm:p-5 shadow-card space-y-4">
          <div className="relative">
            <Search className="w-4 h-4 text-muted absolute left-3 top-1/2 -translate-y-1/2" strokeWidth={1.5} />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={t.toolsSearchPlaceholder}
              className="w-full h-10 pl-9 pr-4 rounded-lg border border-hairline-strong surface-page text-xs sm:text-sm text-primary focus:outline-none focus:border-[var(--accent)]"
            />
          </div>

          <div className="pt-3 border-t border-hairline flex items-center gap-2 overflow-x-auto no-scrollbar">
            <span className="text-xs font-medium text-muted shrink-0 mr-1">{t.categoryLabel}</span>
            {categories.map((cat) => {
              const active = selectedCategory === cat.key;
              return (
                <button
                  key={cat.key}
                  type="button"
                  onClick={() => setSelectedCategory(cat.key)}
                  className={`h-8 px-3 rounded-lg text-xs font-medium transition-colors shrink-0 cursor-pointer ${
                    active ? 'bg-accent text-[var(--accent-fg)]' : 'btn-secondary'
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Tools Grid */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredTools.map((tool: ToolItem) => (
            <div
              key={tool.id}
              className="surface-card rounded-2xl border border-hairline hover:border-hairline-strong p-6 shadow-card transition-colors duration-150 ease-unslop flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-3.5">
                  <span className="inline-flex items-center px-2 py-0.5 rounded-md text-[11px] font-medium border border-hairline surface-raised text-secondary">
                    {tool.category}
                  </span>
                </div>

                <EditableElement
                  isEditMode={inEditMode}
                  value={tool.name}
                  onSave={(val) => updateTool(tool.id, { name: val })}
                  label="tool name"
                  as="h3"
                  className="text-lg font-medium text-primary mb-1 block"
                />
                <EditableElement
                  isEditMode={inEditMode}
                  value={tool.tagline}
                  onSave={(val) => updateTool(tool.id, { tagline: val })}
                  label="tool tagline"
                  as="p"
                  className="text-xs font-medium text-accent mb-3 block"
                />
                <EditableElement
                  isEditMode={inEditMode}
                  multiline
                  value={tool.description}
                  onSave={(val) => updateTool(tool.id, { description: val })}
                  label="tool description"
                  as="p"
                  className="text-xs text-secondary leading-relaxed mb-4 block"
                />

                {/* Features */}
                <div className="space-y-1.5 mb-5">
                  <div className="font-mono text-[11px] text-muted">
                    {t.featuresLabel}
                  </div>
                  {tool.features.map((feat) => (
                    <div key={feat} className="flex items-start gap-2 text-xs text-primary">
                      <CheckCircle2 className="w-3.5 h-3.5 text-accent shrink-0 mt-0.5" strokeWidth={1.5} />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>

                {/* Recommended For */}
                <div className="mb-4">
                  <div className="font-mono text-[11px] text-muted mb-1.5">
                    {t.recommendedForLabel}
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {tool.recommendedFor.map((role) => (
                      <span
                        key={role}
                        className="text-[11px] font-medium surface-raised border border-hairline text-secondary px-2 py-0.5 rounded-md"
                      >
                        {role}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Card Actions */}
              <div className="pt-4 border-t border-hairline flex items-center justify-between gap-2">
                <button
                  type="button"
                  onClick={() => handleLaunchHelp(tool.name)}
                  className="text-xs font-medium text-accent hover:underline cursor-pointer"
                >
                  {t.askAiHowToUse}
                </button>
                <div className="flex items-center gap-3">
                  {isAdmin && (
                    <button
                      type="button"
                      onClick={() => deleteTool(tool.id)}
                      className="text-xs font-medium text-[var(--negative)] hover:underline cursor-pointer"
                    >
                      Delete
                    </button>
                  )}
                  <span className="text-[11px] font-mono text-muted">{t.ssoEnabledBadge}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <AddToolOrPluginModal
        isOpen={isAddToolModalOpen}
        onClose={() => setIsAddToolModalOpen(false)}
        onSave={addTool}
      />
    </div>
  );
};
