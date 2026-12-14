import React, { useEffect, useRef } from 'react';
import { X, Settings, Sun, Moon, ChevronDown } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { AppTheme } from '../types';

export const SettingsModal: React.FC = () => {
  const {
    isSettingsModalOpen,
    setIsSettingsModalOpen,
    theme,
    setTheme,
    colorMode,
    setColorMode,
    t
  } = useApp();
  const selectRef = useRef<HTMLSelectElement>(null);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isSettingsModalOpen) {
        setIsSettingsModalOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isSettingsModalOpen, setIsSettingsModalOpen]);

  if (!isSettingsModalOpen) return null;

  const isDark = colorMode === 'dark';

  const handleThemeChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const newTheme = e.target.value as AppTheme;
    setTheme(newTheme);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="settings-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/55 animate-unslop-enter"
      onClick={() => setIsSettingsModalOpen(false)}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="surface-card border border-hairline-strong text-primary relative w-full max-w-lg rounded-[18px] shadow-float overflow-hidden"
      >
        <div className="flex items-center justify-between px-6 py-5 border-b border-hairline">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-accent-subtle border flex items-center justify-center shrink-0">
              <Settings className="w-4.5 h-4.5 text-accent" strokeWidth={1.5} />
            </div>
            <div>
              <h2
                id="settings-modal-title"
                className="text-xl font-medium tracking-[-0.02em] text-primary"
              >
                {t.settingsTitle}
              </h2>
              <p className="text-xs text-secondary mt-0.5">
                {t.settingsSubtitle}
              </p>
            </div>
          </div>

          <button
            onClick={() => setIsSettingsModalOpen(false)}
            type="button"
            className="w-8 h-8 rounded-lg flex items-center justify-center text-muted hover:text-primary hover:bg-[var(--bg-raised)] transition-colors cursor-pointer"
            aria-label="Close"
          >
            <X className="w-4 h-4" strokeWidth={1.5} />
          </button>
        </div>

        <div className="p-6 space-y-5 max-h-[calc(85vh-120px)] overflow-y-auto">
          {/* Theme Setting */}
          <div className="rounded-xl p-4 sm:p-5 surface-raised border border-hairline">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div className="space-y-1">
                <label
                  htmlFor="theme-setting-dropdown"
                  className="block text-sm font-medium text-primary cursor-pointer"
                >
                  {t.themeSettingLabel}
                </label>
                <p className="text-xs leading-relaxed text-secondary max-w-xs">
                  {t.themeSettingDesc}
                </p>
              </div>

              <div className="relative shrink-0 sm:min-w-[200px]">
                <select
                  id="theme-setting-dropdown"
                  ref={selectRef}
                  value={theme}
                  onChange={handleThemeChange}
                  className="w-full appearance-none pl-3.5 pr-9 h-9 surface-card border border-hairline-strong text-xs sm:text-[13px] font-medium text-primary rounded-lg cursor-pointer focus:outline-none focus:border-[var(--accent)] transition-colors"
                >
                  <option value="default">{t.themeDefaultOption}</option>
                  <option value="green">{t.themeGreenOption}</option>
                </select>
                <ChevronDown
                  className="w-4 h-4 text-muted pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2"
                  strokeWidth={1.5}
                />
              </div>
            </div>

            {/* Theme Swatch Card */}
            <div className="mt-4 pt-4 border-t border-hairline">
              {theme === 'green' ? (
                <div className="rounded-xl p-3.5 surface-card border border-hairline text-xs space-y-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-[#0D634C]" />
                      <span className="font-medium text-primary">Green theme active</span>
                    </div>
                    <span className="text-[11px] font-mono text-muted px-2 py-0.5 rounded-md surface-raised border border-hairline">
                      Pine accent
                    </span>
                  </div>

                  <p className="text-xs leading-relaxed text-secondary">
                    Deep pine forest greens paired with warm paper light and graphite dark surfaces.
                  </p>

                  <div className="grid grid-cols-4 gap-1.5 pt-0.5">
                    <div className="h-6 rounded-md bg-[#044B39] flex items-center justify-center text-[10px] font-mono tabular-nums text-white">
                      #044B39
                    </div>
                    <div className="h-6 rounded-md bg-[#0D634C] flex items-center justify-center text-[10px] font-mono tabular-nums text-white">
                      #0D634C
                    </div>
                    <div className="h-6 rounded-md bg-[#F7F4EE] border border-black/15 flex items-center justify-center text-[10px] font-mono tabular-nums text-[#1F1B16]">
                      #F7F4EE
                    </div>
                    <div className="h-6 rounded-md bg-[#141415] flex items-center justify-center text-[10px] font-mono tabular-nums text-[#EDEDED]">
                      #141415
                    </div>
                  </div>
                </div>
              ) : (
                <div className="rounded-xl p-3.5 surface-card border border-hairline text-xs space-y-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-[#1D4ED8]" />
                      <span className="font-medium text-primary">Default theme active</span>
                    </div>
                    <span className="text-[11px] font-mono text-muted px-2 py-0.5 rounded-md surface-raised border border-hairline">
                      Cobalt accent
                    </span>
                  </div>

                  <p className="text-xs leading-relaxed text-secondary">
                    Corporate cobalt blue paired with warm paper light and graphite dark surfaces.
                  </p>

                  <div className="grid grid-cols-4 gap-1.5 pt-0.5">
                    <div className="h-6 rounded-md bg-[#1D4ED8] flex items-center justify-center text-[10px] font-mono tabular-nums text-white">
                      #1D4ED8
                    </div>
                    <div className="h-6 rounded-md bg-[#2563EB] flex items-center justify-center text-[10px] font-mono tabular-nums text-white">
                      #2563EB
                    </div>
                    <div className="h-6 rounded-md bg-[#F7F4EE] border border-black/15 flex items-center justify-center text-[10px] font-mono tabular-nums text-[#1F1B16]">
                      #F7F4EE
                    </div>
                    <div className="h-6 rounded-md bg-[#141415] flex items-center justify-center text-[10px] font-mono tabular-nums text-[#EDEDED]">
                      #141415
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Color Mode */}
          <div className="rounded-xl p-4 sm:p-5 surface-raised border border-hairline">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div className="space-y-1">
                <span className="block text-sm font-medium text-primary">
                  {t.colorModeLabel}
                </span>
                <p className="text-xs leading-relaxed text-secondary max-w-xs">
                  {t.colorModeDesc}
                </p>
              </div>

              <div
                role="group"
                aria-label="Dark / Light mode selector"
                className="inline-flex items-center p-1 rounded-lg surface-card border border-hairline shrink-0"
              >
                <button
                  type="button"
                  onClick={() => setColorMode('light')}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium transition-colors cursor-pointer ${
                    !isDark
                      ? 'surface-raised text-primary border border-hairline shadow-card'
                      : 'text-secondary hover:text-primary border border-transparent'
                  }`}
                  aria-pressed={!isDark}
                >
                  <Sun className="w-3.5 h-3.5" strokeWidth={1.5} />
                  <span>{t.colorModeLight}</span>
                </button>

                <button
                  type="button"
                  onClick={() => setColorMode('dark')}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium transition-colors cursor-pointer ${
                    isDark
                      ? 'surface-raised text-primary border border-hairline shadow-card'
                      : 'text-secondary hover:text-primary border border-transparent'
                  }`}
                  aria-pressed={isDark}
                >
                  <Moon className="w-3.5 h-3.5" strokeWidth={1.5} />
                  <span>{t.colorModeDark}</span>
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="px-6 py-4 border-t border-hairline surface-raised flex items-center justify-end">
          <button
            onClick={() => setIsSettingsModalOpen(false)}
            type="button"
            className="btn-primary h-9 px-5 rounded-lg text-xs font-medium cursor-pointer"
          >
            {t.settingsCloseBtn}
          </button>
        </div>
      </div>
    </div>
  );
};
