import React from 'react';
import { HeroSection } from '../components/HeroSection';
import { ThisWeekSection } from '../components/ThisWeekSection';
import { LearnSection } from '../components/LearnSection';
import { ToolsSection } from '../components/ToolsSection';
import { TryThisSection } from '../components/TryThisSection';
import { WinsSection } from '../components/WinsSection';
import { CallToActionBanner } from '../components/CallToActionBanner';

interface HomeViewProps {
  isEditMode?: boolean;
}

export const HomeView: React.FC<HomeViewProps> = ({ isEditMode = false }) => {
  return (
    <div className="min-h-screen surface-page">
      {isEditMode && (
        <div className="surface-raised border-b border-hairline px-4 sm:px-6 py-2.5 flex items-center justify-between gap-3 text-xs sticky top-0 z-10">
          <div className="flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent)] shrink-0" />
            <span className="font-medium text-primary">Interactive edit mode:</span>
            <span className="text-secondary hidden sm:inline">
              Click any eyebrow, heading, text, or button below to edit. Click &quot;Save changes&quot; above when done.
            </span>
          </div>
          <span className="text-[11px] font-medium px-2 py-0.5 rounded-md border bg-accent-subtle shrink-0">
            Live preview
          </span>
        </div>
      )}
      <HeroSection isEditMode={isEditMode} />
      <ThisWeekSection isEditMode={isEditMode} />
      <LearnSection isEditMode={isEditMode} />
      <ToolsSection isEditMode={isEditMode} />
      <TryThisSection isEditMode={isEditMode} />
      <WinsSection isEditMode={isEditMode} />
      <CallToActionBanner isEditMode={isEditMode} />
    </div>
  );
};
