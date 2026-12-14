import React from 'react';
import { useApp } from '../context/AppContext';
import { INITIAL_TOOLS } from '../data/mockData';
import { ArrowRight, ChevronRight, Cpu, Shield, Disc, Layers } from 'lucide-react';
import { EditableElement } from './EditableElement';

interface ToolsSectionProps {
  isEditMode?: boolean;
}

export const ToolsSection: React.FC<ToolsSectionProps> = ({ isEditMode = false }) => {
  const { setActiveTab, executeSearch, t, updateHomeContent, homeContent } = useApp();

  const handleLaunchHelp = (toolName: string) => {
    executeSearch(`How to use ${toolName}`);
    setActiveTab('home');
    window.scrollTo({ top: 320, behavior: 'smooth' });
  };

  const previewTools = INITIAL_TOOLS.slice(0, 4);

  const getToolIcon = (iconType: string) => {
    if (iconType === 'workspace') {
      return (
        <div className="w-10 h-10 rounded-[10px] surface-raised border border-hairline flex items-center justify-center shrink-0">
          <svg className="w-[18px] h-[18px]" viewBox="0 0 24 24" aria-hidden="true">
            <path
              fill="#4285F4"
              d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
            />
            <path
              fill="#34A853"
              d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
            />
            <path
              fill="#FBBC05"
              d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
            />
            <path
              fill="#EA4335"
              d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
            />
          </svg>
        </div>
      );
    }

    const IconComponent =
      iconType === 'enterprise' ? Shield : iconType === 'gemini' ? Cpu : iconType === 'notebooklm' ? Disc : Layers;

    return (
      <div className="w-10 h-10 rounded-[10px] surface-raised border border-hairline flex items-center justify-center shrink-0 text-secondary">
        <IconComponent className="w-[18px] h-[18px]" strokeWidth={1.5} />
      </div>
    );
  };

  return (
    <section className="py-16 surface-page border-b border-hairline">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Left Column */}
          <div className="lg:col-span-5 space-y-4">
            <div className="font-mono text-xs text-muted flex items-center gap-1.5">
              <span className="tabular-nums">03</span>
              <span>·</span>
              <EditableElement
                isEditMode={isEditMode}
                value={homeContent.toolsKicker || t.toolsKicker}
                onSave={(val) => updateHomeContent({ toolsKicker: val })}
                label="section eyebrow"
                as="span"
                className="inline-block"
              />
            </div>

            <EditableElement
              isEditMode={isEditMode}
              value={homeContent.toolsTitle || t.toolsTitle}
              onSave={(val) => updateHomeContent({ toolsTitle: val })}
              label="section heading"
              as="h2"
              className="text-2xl sm:text-3xl font-medium tracking-[-0.02em] text-primary block"
            />

            <EditableElement
              isEditMode={isEditMode}
              multiline
              value={homeContent.toolsSubtitle || t.toolsSubtitle}
              onSave={(val) => updateHomeContent({ toolsSubtitle: val })}
              label="section text"
              as="p"
              className="text-sm sm:text-base text-secondary leading-relaxed block"
            />

            <div className="pt-2">
              <button
                type="button"
                onClick={() => {
                  if (isEditMode) return;
                  setActiveTab('tools-plugins');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="btn-secondary inline-flex items-center gap-2 h-9 px-3.5 rounded-lg text-xs sm:text-sm font-medium cursor-pointer group"
              >
                <EditableElement
                  isEditMode={isEditMode}
                  value={homeContent.browseAllTools || t.browseAllTools}
                  onSave={(val) => updateHomeContent({ browseAllTools: val })}
                  label="button label"
                  as="span"
                  className="inline-block"
                />
                <ArrowRight className="w-3.5 h-3.5 text-muted group-hover:translate-x-0.5 transition-transform duration-150 ease-unslop" strokeWidth={1.5} />
              </button>
            </div>
          </div>

          {/* Right Column: Stacked List */}
          <div className="lg:col-span-7 space-y-3">
            {previewTools.map((tool) => (
              <button
                key={tool.id}
                type="button"
                onClick={() => handleLaunchHelp(tool.name)}
                className="w-full text-left group surface-card rounded-2xl border border-hairline hover:border-hairline-strong p-4 sm:p-5 shadow-card transition-colors duration-150 ease-unslop cursor-pointer flex items-center justify-between gap-4"
              >
                <div className="flex items-center gap-4 min-w-0">
                  {getToolIcon(tool.iconType)}
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <h4 className="text-sm sm:text-base font-medium text-primary group-hover:text-accent transition-colors">
                        {tool.name}
                      </h4>
                      <span className="text-[11px] font-medium px-2 py-0.5 rounded-md border border-hairline surface-raised text-secondary">
                        {tool.category}
                      </span>
                    </div>
                    <p className="text-xs text-secondary mt-0.5 line-clamp-1">
                      {tool.tagline}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-1.5 text-xs font-medium text-accent shrink-0">
                  <span className="hidden sm:inline">{t.askAiHowToUse}</span>
                  <ChevronRight className="w-4 h-4 text-muted group-hover:text-accent group-hover:translate-x-0.5 transition-[transform,colors] duration-150 ease-unslop" strokeWidth={1.5} />
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
