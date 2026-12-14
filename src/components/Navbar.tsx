import React, { useState, useRef, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { Search, ChevronDown, Check, Building2, Menu, X } from 'lucide-react';
import { AGENCIES } from '../data/mockData';
import { ActiveNavTab } from '../types';
import { BrandMark } from './BrandMark';

export const Navbar: React.FC = () => {
  const {
    activeTab,
    setActiveTab,
    currentAgency,
    setCurrentAgency,
    setIsSettingsModalOpen,
    executeSearch,
    contentGaps,
    isAuthenticated,
    currentUser,
    openAuthModal,
    logout,
    navigateTo,
    t
  } = useApp();

  const [agencyDropdownOpen, setAgencyDropdownOpen] = useState(false);
  const [userDropdownOpen, setUserDropdownOpen] = useState(false);
  const [quickSearchOpen, setQuickSearchOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [quickInput, setQuickInput] = useState('');
  const userMenuRef = useRef<HTMLDivElement>(null);
  const agencyMenuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (userMenuRef.current && !userMenuRef.current.contains(event.target as Node)) {
        setUserDropdownOpen(false);
      }
      if (agencyMenuRef.current && !agencyMenuRef.current.contains(event.target as Node)) {
        setAgencyDropdownOpen(false);
      }
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setUserDropdownOpen(false);
        setAgencyDropdownOpen(false);
        setMobileMenuOpen(false);
        setQuickSearchOpen(false);
      }
    };
    if (userDropdownOpen || agencyDropdownOpen || mobileMenuOpen || quickSearchOpen) {
      document.addEventListener('mousedown', handleClickOutside);
      document.addEventListener('keydown', handleKeyDown);
    }
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [userDropdownOpen, agencyDropdownOpen, mobileMenuOpen, quickSearchOpen]);

  const openGapCount = contentGaps.filter((g) => g.status === 'Under Review').length;

  const navLinks: { id: ActiveNavTab; label: string; badge?: number }[] = [
    { id: 'home', label: t.navHome },
    { id: 'learn', label: t.navLearn },
    { id: 'whats-new', label: t.navWhatsNew },
    { id: 'tools-plugins', label: t.navTools },
    { id: 'try-this', label: t.navTryThis },
    { id: 'wins', label: t.navWins },
    { id: 'gaps', label: t.navGapQueue, badge: openGapCount > 0 ? openGapCount : undefined }
  ];

  const handleQuickSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (quickInput.trim()) {
      executeSearch(quickInput.trim());
      setActiveTab('home');
      setQuickSearchOpen(false);
      setQuickInput('');
      window.scrollTo({ top: 320, behavior: 'smooth' });
    }
  };

  return (
    <header className="sticky top-0 z-40 surface-card border-b border-hairline">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Utility Row */}
        <div className="flex items-center justify-between py-3 gap-3 sm:gap-4">
          <button
            type="button"
            className="cursor-pointer shrink-0 text-left"
            onClick={() => {
              setActiveTab('home');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            aria-label="Go to Go AI Hub home"
          >
            <BrandMark />
          </button>

          <div className="flex items-center gap-2 sm:gap-2.5 ml-auto">
            {/* Quick Search */}
            <div className="relative">
              {quickSearchOpen ? (
                <form onSubmit={handleQuickSearchSubmit} className="flex items-center gap-1">
                  <input
                    type="text"
                    value={quickInput}
                    onChange={(e) => setQuickInput(e.target.value)}
                    placeholder={t.quickSearchPlaceholder}
                    autoFocus
                    className="w-40 sm:w-56 h-8 px-3 text-xs rounded-lg border border-hairline-strong surface-page text-primary focus:outline-none focus:border-[var(--accent)]"
                  />
                  <button
                    type="button"
                    onClick={() => setQuickSearchOpen(false)}
                    aria-label="Close search"
                    className="w-8 h-8 rounded-lg flex items-center justify-center text-muted hover:text-primary hover:bg-[var(--bg-raised)] transition-colors cursor-pointer"
                  >
                    <X className="w-4 h-4" strokeWidth={1.5} />
                  </button>
                </form>
              ) : (
                <button
                  type="button"
                  onClick={() => setQuickSearchOpen(true)}
                  aria-label="Search"
                  className="w-8 h-8 rounded-lg flex items-center justify-center text-secondary hover:text-primary hover:bg-[var(--bg-raised)] transition-colors cursor-pointer"
                  title="Search and Ask AI"
                >
                  <Search className="w-4 h-4" strokeWidth={1.5} />
                </button>
              )}
            </div>

            {/* Agency Switcher */}
            <div className="relative" ref={agencyMenuRef}>
              <button
                type="button"
                onClick={() => setAgencyDropdownOpen(!agencyDropdownOpen)}
                className="flex items-center gap-1.5 h-8 px-2.5 text-xs font-medium text-primary surface-raised hover:border-hairline-strong rounded-lg border border-hairline transition-colors duration-150 ease-unslop cursor-pointer"
                title="Select agency context"
              >
                <Building2 className="w-3.5 h-3.5 text-accent shrink-0" strokeWidth={1.5} />
                <span className="max-w-[110px] truncate">{currentAgency}</span>
                <ChevronDown className="w-3.5 h-3.5 text-muted shrink-0" strokeWidth={1.5} />
              </button>

              {agencyDropdownOpen && (
                <div className="absolute right-0 mt-1.5 w-60 surface-card rounded-xl shadow-float border border-hairline py-1.5 z-50 animate-unslop-enter">
                  <div className="px-3 py-1.5 border-b border-hairline">
                    <p className="text-[11px] font-medium text-muted">
                      {t.switchAgency}
                    </p>
                  </div>
                  <div className="max-h-64 overflow-y-auto py-1 px-1">
                    {AGENCIES.map((agency) => {
                      const active = agency === currentAgency;
                      return (
                        <button
                          key={agency}
                          type="button"
                          onClick={() => {
                            setCurrentAgency(agency);
                            setAgencyDropdownOpen(false);
                          }}
                          className={`w-full text-left px-2.5 py-1.5 text-xs rounded-md flex items-center justify-between transition-colors cursor-pointer ${
                            active
                              ? 'font-medium text-accent bg-accent-subtle'
                              : 'text-secondary hover:text-primary hover:bg-[var(--bg-raised)]'
                          }`}
                        >
                          <span>{agency}</span>
                          {active && <Check className="w-3.5 h-3.5 text-accent" strokeWidth={1.5} />}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>

            {/* Auth Control */}
            {!isAuthenticated ? (
              <button
                type="button"
                onClick={() => openAuthModal('login')}
                className="btn-secondary inline-flex items-center gap-1.5 h-8 px-3 rounded-lg text-xs font-medium cursor-pointer whitespace-nowrap"
                title="Sign in with Google Work Profile"
              >
                <span>{t.tabLogin}</span>
              </button>
            ) : (
              <div className="relative" ref={userMenuRef}>
                <button
                  type="button"
                  onClick={() => setUserDropdownOpen(!userDropdownOpen)}
                  className="flex items-center gap-2 h-8 px-2.5 rounded-lg text-xs border border-hairline surface-raised hover:border-hairline-strong text-primary transition-colors cursor-pointer"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-[var(--positive)] shrink-0" />
                  <span className="font-medium truncate max-w-[120px]">
                    {currentUser.name}
                  </span>
                  <ChevronDown className="w-3.5 h-3.5 text-muted shrink-0" strokeWidth={1.5} />
                </button>

                {userDropdownOpen && (
                  <div className="absolute right-0 w-56 mt-1.5 surface-card rounded-xl shadow-float border border-hairline py-1.5 z-50 animate-unslop-enter overflow-hidden">
                    <div className="px-3 py-2 border-b border-hairline">
                      <p className="text-xs font-medium truncate text-primary">{currentUser.name}</p>
                      <p className="text-[11px] font-mono text-muted truncate mt-0.5">
                        {currentUser.email || 'No email associated'}
                      </p>
                      <span className="inline-block mt-1.5 text-[11px] font-medium px-1.5 py-0.5 bg-accent-subtle text-accent rounded-md border">
                        {currentUser.authMethod === 'google_work_profile' ? 'Google Work Profile' : t.admin}
                      </span>
                    </div>

                    <div className="p-1">
                      <button
                        type="button"
                        onClick={() => {
                          setIsSettingsModalOpen(true);
                          setUserDropdownOpen(false);
                        }}
                        className="w-full text-left px-2.5 py-1.5 text-xs font-medium rounded-md text-secondary hover:text-primary hover:bg-[var(--bg-raised)] transition-colors cursor-pointer block"
                      >
                        {t.settingsTitle || 'Settings'}
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          logout();
                          setUserDropdownOpen(false);
                        }}
                        className="w-full text-left px-2.5 py-1.5 text-xs font-medium rounded-md text-[var(--negative)] hover:bg-[var(--negative-bg)] transition-colors cursor-pointer block"
                      >
                        {t.logOut}
                      </button>
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* Mobile Menu Toggle */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle main menu"
              className="w-8 h-8 rounded-lg border border-hairline flex items-center justify-center text-secondary hover:text-primary hover:bg-[var(--bg-raised)] transition-colors cursor-pointer lg:hidden"
            >
              {mobileMenuOpen ? <X className="w-4 h-4" strokeWidth={1.5} /> : <Menu className="w-4 h-4" strokeWidth={1.5} />}
            </button>
          </div>
        </div>

        {/* Desktop Secondary Navigation */}
        <div className="hidden lg:block border-t border-hairline py-2">
          <nav className="flex items-center gap-1 overflow-x-auto no-scrollbar" aria-label="Primary">
            {isAuthenticated && (
              <a
                href="/site-administration"
                onClick={(e) => {
                  e.preventDefault();
                  navigateTo('/site-administration');
                }}
                className="inline-flex items-center h-[34px] px-3 text-[13px] font-medium rounded-lg whitespace-nowrap cursor-pointer shrink-0 text-secondary hover:text-primary hover:bg-[var(--bg-raised)] transition-colors duration-150 ease-unslop"
              >
                {t.siteAdministration}
              </a>
            )}
            {navLinks.map((link) => {
              const isActive = activeTab === link.id;
              return (
                <button
                  key={link.id}
                  type="button"
                  onClick={() => {
                    setActiveTab(link.id);
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className={`inline-flex items-center h-[34px] px-3.5 text-[13px] font-medium rounded-lg whitespace-nowrap cursor-pointer shrink-0 transition-colors duration-150 ease-unslop ${
                    isActive
                      ? 'bg-accent text-[var(--accent-fg)]'
                      : 'text-secondary hover:text-primary hover:bg-[var(--bg-raised)]'
                  }`}
                >
                  <span>{link.label}</span>
                  {link.badge !== undefined && link.badge > 0 && (
                    <span
                      className={`ml-1.5 px-1.5 py-0.5 rounded-md text-[11px] font-mono tabular-nums leading-none ${
                        isActive
                          ? 'bg-white/20 text-white'
                          : 'bg-[var(--warning-bg)] text-[var(--warning)] border border-[var(--warning-border)]'
                      }`}
                    >
                      {link.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
        </div>

        {/* Mobile Menu Dropdown */}
        {mobileMenuOpen && (
          <div className="lg:hidden border-t border-hairline py-2.5 space-y-1 animate-unslop-enter">
            {isAuthenticated && (
              <a
                href="/site-administration"
                onClick={(e) => {
                  e.preventDefault();
                  navigateTo('/site-administration');
                  setMobileMenuOpen(false);
                }}
                className="flex items-center justify-between px-3 h-10 rounded-lg text-sm font-medium text-secondary hover:text-primary hover:bg-[var(--bg-raised)] transition-colors cursor-pointer"
              >
                <span>{t.siteAdministration}</span>
              </a>
            )}
            {navLinks.map((link) => {
              const isActive = activeTab === link.id;
              return (
                <button
                  key={link.id}
                  type="button"
                  onClick={() => {
                    setActiveTab(link.id);
                    setMobileMenuOpen(false);
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className={`w-full flex items-center justify-between px-3 h-10 rounded-lg text-sm font-medium transition-colors cursor-pointer text-left ${
                    isActive
                      ? 'bg-accent text-[var(--accent-fg)]'
                      : 'text-secondary hover:text-primary hover:bg-[var(--bg-raised)]'
                  }`}
                >
                  <span>{link.label}</span>
                  {link.badge !== undefined && link.badge > 0 && (
                    <span
                      className={`ml-2 px-1.5 py-0.5 rounded-md text-[11px] font-mono tabular-nums leading-none ${
                        isActive
                          ? 'bg-white/20 text-white'
                          : 'bg-[var(--warning-bg)] text-[var(--warning)] border border-[var(--warning-border)]'
                      }`}
                    >
                      {link.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        )}
      </div>
    </header>
  );
};
