import React, { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { ActiveNavTab } from '../types';
import { HomeView } from './HomeView';
import { LearnView } from './LearnView';
import { WhatsNewView } from './WhatsNewView';
import { ToolsView } from './ToolsView';
import { TryThisView } from './TryThisView';
import { WinsView } from './WinsView';
import { GapQueueView } from './GapQueueView';
import {
  Home,
  BookOpen,
  Megaphone,
  Cpu,
  Compass,
  Trophy,
  ListTodo,
  Lock,
  ArrowLeft,
  ExternalLink,
  Edit3,
  ShieldCheck,
  CheckCircle2,
  Save,
  Check,
  History
} from 'lucide-react';
import { ChangeLogView } from './ChangeLogView';
import { UserActivityView } from './UserActivityView';
import { BrandMark } from '../components/BrandMark';

interface AdminPageItem {
  id: ActiveNavTab;
  label: string;
  icon: React.ComponentType<{ className?: string; strokeWidth?: number }>;
  badge?: number;
}

export const SiteAdministrationView: React.FC = () => {
  const {
    isAuthenticated,
    currentUser,
    contentGaps,
    navigateTo,
    openAuthModal,
    showToast,
    saveHomeContent,
    hasUnsavedHomeChanges,
    lessons,
    whatsNewItems,
    tryThisItems,
    tools,
    wins,
    persistToServer
  } = useApp();

  const [selectedPage, setSelectedPage] = useState<ActiveNavTab>('home');
  const [justSaved, setJustSaved] = useState<boolean>(false);

  const handleSave = () => {
    saveHomeContent();
    if (selectedPage === 'learn') {
      persistToServer({ lessons });
      showToast('Learn page content and modules saved', 'success');
    } else if (selectedPage === 'whats-new') {
      persistToServer({ whatsNewItems });
      showToast("What's New content saved", 'success');
    } else if (selectedPage === 'tools-plugins') {
      persistToServer({ tools });
      showToast('Tools directory changes saved', 'success');
    } else if (selectedPage === 'try-this') {
      persistToServer({ tryThisItems });
      showToast('Prompt templates saved', 'success');
    } else if (selectedPage === 'wins') {
      persistToServer({ wins });
      showToast('Wins changes saved', 'success');
    } else if (selectedPage === 'gaps') {
      persistToServer({ contentGaps });
      showToast('Gap queue changes saved', 'success');
    }
    setJustSaved(true);
    setTimeout(() => {
      setJustSaved(false);
    }, 2500);
  };

  useEffect(() => {
    if (!isAuthenticated) {
      showToast('Authentication required to access site administration', 'warning');
    }
  }, [isAuthenticated, showToast]);

  const adminPages: AdminPageItem[] = [
    { id: 'home', label: 'Home', icon: Home },
    { id: 'learn', label: 'Learn', icon: BookOpen },
    { id: 'whats-new', label: "What's New", icon: Megaphone },
    { id: 'tools-plugins', label: 'Tools & Plugins', icon: Cpu },
    { id: 'try-this', label: 'Try This', icon: Compass },
    { id: 'wins', label: 'Wins', icon: Trophy },
    {
      id: 'gaps',
      label: 'Gap Queue',
      icon: ListTodo,
      badge: contentGaps.filter((g) => g.status === 'Under Review').length || undefined
    },
    { id: 'change-log', label: 'Change Log', icon: History }
  ];

  if (currentUser?.isSuperAdmin) {
    adminPages.push({ id: 'user-activity', label: 'User Activity', icon: ShieldCheck });
  }

  const currentPage = adminPages.find((p) => p.id === selectedPage) || adminPages[0];

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4 surface-page">
        <div className="max-w-md w-full rounded-[18px] shadow-float border border-hairline surface-card p-8 text-center">
          <div className="w-12 h-12 mx-auto mb-5 rounded-xl bg-[var(--warning-bg)] border border-[var(--warning-border)] flex items-center justify-center text-[var(--warning)]">
            <Lock className="w-5 h-5" strokeWidth={1.5} />
          </div>
          <span className="inline-block px-2.5 py-0.5 rounded-md text-xs font-medium bg-[var(--negative-bg)] text-[var(--negative)] border border-[var(--negative-border)] mb-3">
            Admin access required
          </span>
          <h1 className="text-2xl font-medium tracking-[-0.02em] text-primary mb-2">
            Site administration
          </h1>
          <p className="text-sm mb-6 leading-relaxed text-secondary">
            Sign in with your administrative account credentials to edit pages and publish changes.
          </p>
          <div className="space-y-2.5">
            <button
              type="button"
              onClick={() => openAuthModal('login')}
              className="btn-primary w-full h-10 px-4 rounded-lg text-sm font-medium cursor-pointer"
            >
              Log in as administrator
            </button>
            <button
              type="button"
              onClick={() => navigateTo('/')}
              className="btn-secondary w-full h-10 px-4 rounded-lg text-sm font-medium cursor-pointer inline-flex items-center justify-center gap-2"
            >
              <ArrowLeft className="w-4 h-4" strokeWidth={1.5} />
              <span>Return to public hub</span>
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col md:flex-row w-full surface-page">
      {/* Left Navigation Sidebar (256px) */}
      <aside className="w-full md:w-64 shrink-0 md:h-screen md:sticky md:top-0 surface-deep border-b md:border-b-0 md:border-r border-hairline flex flex-col justify-between z-30">
        <div>
          <div className="px-5 py-4 border-b border-hairline flex items-center">
            <BrandMark />
          </div>

          <div className="px-3 pb-4">
            <p className="mt-6 mb-2 px-2.5 text-xs font-medium text-muted">
              Site pages
            </p>
            <nav className="space-y-1" aria-label="Site administration pages">
              {adminPages.map((page) => {
                const IconComponent = page.icon;
                const isActive = selectedPage === page.id;

                return (
                  <button
                    key={page.id}
                    type="button"
                    onClick={() => {
                      setSelectedPage(page.id);
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className={`w-full flex items-center justify-between px-2.5 h-[34px] rounded-lg text-[13px] font-medium transition-colors duration-150 ease-unslop cursor-pointer ${
                      isActive
                        ? 'bg-accent-subtle text-accent border'
                        : 'text-secondary hover:text-primary hover:bg-[var(--bg-card)] border border-transparent'
                    }`}
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <IconComponent
                        className={`w-4 h-4 shrink-0 ${isActive ? 'text-accent' : 'text-muted'}`}
                        strokeWidth={1.5}
                      />
                      <span className="truncate">{page.label}</span>
                    </div>

                    {page.badge !== undefined && page.badge > 0 && (
                      <span className="ml-2 inline-flex items-center justify-center px-1.5 py-0.5 text-[11px] font-mono tabular-nums rounded-md bg-[var(--warning-bg)] text-[var(--warning)] border border-[var(--warning-border)] leading-none">
                        {page.badge}
                      </span>
                    )}
                  </button>
                );
              })}
            </nav>
          </div>
        </div>

        {/* Sidebar Footer */}
        <div className="p-4 border-t border-hairline space-y-3">
          <div className="flex items-center justify-between px-1">
            <div className="min-w-0">
              <p className="text-xs font-medium text-primary truncate">
                {currentUser?.name || 'Administrator'}
              </p>
              <p className="text-[11px] font-mono text-muted truncate">
                {currentUser?.isSuperAdmin ? 'Super admin' : 'Admin'}
              </p>
            </div>
            <ShieldCheck className="w-4 h-4 text-[var(--positive)] shrink-0" strokeWidth={1.5} />
          </div>

          <button
            type="button"
            onClick={() => navigateTo('/')}
            className="btn-secondary w-full h-8 px-3 rounded-lg text-xs font-medium flex items-center justify-center gap-1.5 cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" strokeWidth={1.5} />
            <span>Return to public site</span>
          </button>
        </div>
      </aside>

      {/* Right Edit Panel */}
      <main className="flex-1 min-h-screen overflow-x-hidden flex flex-col surface-page">
        <header className="sticky top-0 z-20 surface-card border-b border-hairline px-4 sm:px-6 lg:px-8 py-3 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-accent-subtle border flex items-center justify-center text-accent shrink-0">
              <Edit3 className="w-4 h-4" strokeWidth={1.5} />
            </div>
            <div>
              <div className="flex items-center gap-2 text-xs">
                <span className="text-muted">Site administration</span>
                <span className="text-muted">/</span>
                <span className="text-sm font-medium text-primary">{currentPage.label}</span>
              </div>
              <p className="text-xs text-muted hidden sm:block">
                Edit and manage content and live drafts for this section
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-medium border bg-[var(--positive-bg)] text-[var(--positive)] border-[var(--positive-border)]">
              <span className="w-1.5 h-1.5 rounded-full bg-[var(--positive)]" />
              <span>Live editor</span>
            </div>

            <button
              type="button"
              onClick={() => navigateTo('/')}
              className="btn-secondary inline-flex items-center gap-1.5 text-xs font-medium px-3 h-8 rounded-lg cursor-pointer"
              title="View public hub"
            >
              <ExternalLink className="w-3.5 h-3.5" strokeWidth={1.5} />
              <span className="hidden sm:inline">Preview live hub</span>
            </button>
          </div>
        </header>

        <div className="p-4 sm:p-6 lg:p-8 flex-1">
          {selectedPage !== 'change-log' && selectedPage !== 'user-activity' && (
            <div className="mb-6 p-4 rounded-xl border border-hairline surface-card shadow-card flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-accent-subtle border flex items-center justify-center text-accent shrink-0">
                  <CheckCircle2 className="w-4 h-4" strokeWidth={1.5} />
                </div>
                <div>
                  <h2 className="text-sm font-medium text-primary">
                    Editing: {currentPage.label}
                  </h2>
                  <p className="text-xs text-secondary">
                    Changes sync across the hub once saved.
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2.5">
                {hasUnsavedHomeChanges && (
                  <span className="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-medium bg-[var(--warning-bg)] text-[var(--warning)] border border-[var(--warning-border)]">
                    <span className="w-1.5 h-1.5 rounded-full bg-[var(--warning)]" />
                    Unsaved edits
                  </span>
                )}
                <button
                  type="button"
                  onClick={handleSave}
                  className={`inline-flex items-center gap-1.5 px-4 h-9 rounded-lg text-xs sm:text-sm font-medium cursor-pointer transition-colors ${
                    justSaved
                      ? 'bg-[var(--positive)] text-white'
                      : 'btn-primary'
                  }`}
                  title={`Save changes to ${currentPage.label}`}
                >
                  {justSaved ? (
                    <>
                      <Check className="w-4 h-4" strokeWidth={1.5} />
                      <span>Saved</span>
                    </>
                  ) : (
                    <>
                      <Save className="w-4 h-4" strokeWidth={1.5} />
                      <span>Save changes</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          )}

          <div className="rounded-2xl border border-hairline surface-card shadow-card overflow-hidden">
            {selectedPage === 'home' && <HomeView isEditMode={true} />}
            {selectedPage === 'learn' && <LearnView isEditMode={true} />}
            {selectedPage === 'whats-new' && <WhatsNewView isEditMode={true} />}
            {selectedPage === 'tools-plugins' && <ToolsView isAdmin={true} isEditMode={true} />}
            {selectedPage === 'try-this' && <TryThisView isAdmin={true} isEditMode={true} />}
            {selectedPage === 'wins' && <WinsView isAdmin={true} isEditMode={true} />}
            {selectedPage === 'gaps' && <GapQueueView isAdmin={true} isEditMode={true} />}
            {selectedPage === 'change-log' && <ChangeLogView />}
            {selectedPage === 'user-activity' && currentUser?.isSuperAdmin && <UserActivityView />}
          </div>
        </div>
      </main>
    </div>
  );
};
