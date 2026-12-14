import React from 'react';
import { useApp } from '../context/AppContext';
import { ActiveNavTab } from '../types';
import { BrandMark } from './BrandMark';

export const Footer: React.FC = () => {
  const { setActiveTab, t, isAuthenticated, navigateTo } = useApp();

  const footerLinks: { id: ActiveNavTab; label: string }[] = [
    { id: 'learn', label: t.navLearn },
    { id: 'whats-new', label: t.navWhatsNew },
    { id: 'tools-plugins', label: t.navTools },
    { id: 'try-this', label: t.navTryThis },
    { id: 'wins', label: t.navWins },
    { id: 'gaps', label: t.navGapQueue }
  ];

  return (
    <footer className="surface-card border-t border-hairline pt-10 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between pb-7 border-b border-hairline gap-6">
          <button
            type="button"
            className="cursor-pointer text-left"
            onClick={() => {
              setActiveTab('home');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            aria-label="Go to Go AI Hub home"
          >
            <BrandMark />
          </button>

          <nav className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs sm:text-sm text-secondary" aria-label="Footer">
            {isAuthenticated && (
              <a
                href="/site-administration"
                onClick={(e) => {
                  e.preventDefault();
                  navigateTo('/site-administration');
                }}
                className="hover:text-primary transition-colors cursor-pointer"
              >
                {t.siteAdministration}
              </a>
            )}
            {footerLinks.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  setActiveTab(item.id);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="hover:text-primary transition-colors cursor-pointer"
              >
                {item.label}
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-4 text-muted">
            <a
              href="https://youtube.com"
              target="_blank"
              rel="noreferrer"
              className="hover:text-primary transition-colors"
              aria-label="YouTube"
            >
              <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
              </svg>
            </a>
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noreferrer"
              className="hover:text-primary transition-colors"
              aria-label="LinkedIn"
            >
              <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
              </svg>
            </a>
            <a
              href="https://x.com"
              target="_blank"
              rel="noreferrer"
              className="hover:text-primary transition-colors"
              aria-label="X"
            >
              <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
              </svg>
            </a>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between text-xs text-muted gap-3 tabular-nums">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <span>{t.footerRights}</span>
            <span>·</span>
            <span className="hover:text-secondary cursor-pointer transition-colors">{t.footerPrivacy}</span>
            <span>·</span>
            <span className="hover:text-secondary cursor-pointer transition-colors">{t.footerTerms}</span>
            <span>·</span>
            <span className="hover:text-secondary cursor-pointer transition-colors">{t.footerContact}</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
