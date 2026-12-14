import React, { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { AGENCIES } from '../data/mockData';
import { AgencyName } from '../types';
import { BrandMark } from './BrandMark';
import {
  X,
  Key,
  Mail,
  Building2,
  User,
  ArrowRight,
  ShieldCheck,
  AlertTriangle,
  ExternalLink,
  Copy,
  CheckCircle2,
  Check,
  Info
} from 'lucide-react';

export const AuthModal: React.FC = () => {
  const {
    isAuthModalOpen,
    closeAuthModal,
    authModalTab,
    login,
    register,
    loginWithGoogleWorkProfile,
    loginWithContingencyEmail,
    simulateNoWorkProfile,
    setSimulateNoWorkProfile,
    detectGoogleWorkProfile,
    showToast,
    t
  } = useApp();

  const [activeTab, setActiveTab] = useState<'google' | 'contingency' | 'login' | 'register'>('google');

  // Contingency form state
  const [contingencyEmail, setContingencyEmail] = useState('');
  const [contingencyName, setContingencyName] = useState('');
  const [contingencyAgency, setContingencyAgency] = useState<AgencyName>('Munvo');
  const [isLoggingInContingency, setIsLoggingInContingency] = useState(false);
  const [contingencyError, setContingencyError] = useState('');
  const [copiedLink, setCopiedLink] = useState(false);

  // Google work profile sign-in state
  const [isLoggingInGoogle, setIsLoggingInGoogle] = useState(false);
  const [googleError, setGoogleError] = useState('');

  // Password login form state
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [loginError, setLoginError] = useState('');
  const [isLoggingIn, setIsLoggingIn] = useState(false);

  // Register form state
  const [regName, setRegName] = useState('');
  const [regEmail, setRegEmail] = useState('');
  const [regPassword, setRegPassword] = useState('');
  const [regAgency, setRegAgency] = useState<AgencyName>('Munvo');
  const [regRole, setRegRole] = useState('Senior Strategist');
  const [regError, setRegError] = useState('');
  const [isRegistering, setIsRegistering] = useState(false);

  // Sync tab if modal opens with specific tab
  useEffect(() => {
    if (authModalTab === 'register') {
      setActiveTab('register');
    } else if (authModalTab === 'login') {
      setActiveTab(simulateNoWorkProfile ? 'contingency' : 'google');
    }
  }, [authModalTab, simulateNoWorkProfile]);

  // Derive agency from contingency email
  useEffect(() => {
    if (contingencyEmail.includes('@')) {
      const domain = contingencyEmail.split('@')[1].toLowerCase();
      if (domain.includes('munvo')) setContingencyAgency('Munvo');
      else if (domain.includes('cossette') && domain.includes('media')) setContingencyAgency('Cossette Media');
      else if (domain.includes('cossette')) setContingencyAgency('Cossette');
      else if (domain.includes('k72')) setContingencyAgency('K72');
      else if (domain.includes('sept')) setContingencyAgency('Septième');
      else if (domain.includes('magic')) setContingencyAgency('Magic Circle Workshop');
      else if (domain.includes('jungle')) setContingencyAgency('Jungle Media');
      else if (domain.includes('impact')) setContingencyAgency('Impact Recherche');
      else if (domain.includes('plus')) setContingencyAgency('Plus Partners');
      else if (domain.includes('aim')) setContingencyAgency('AIM');
      else if (domain.includes('visionnaire')) setContingencyAgency('Visionnaire');
    }
  }, [contingencyEmail]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isAuthModalOpen) {
        closeAuthModal();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isAuthModalOpen, closeAuthModal]);

  if (!isAuthModalOpen) return null;

  // Primary: Handle Google Work Profile Sign-In
  const handleGoogleWorkProfileSignIn = async () => {
    setIsLoggingInGoogle(true);
    setGoogleError('');

    const res = await loginWithGoogleWorkProfile();
    setIsLoggingInGoogle(false);

    if (!res.success) {
      if (res.contingencyRequired) {
        setGoogleError(res.error || 'Google Work Profile not found');
        setActiveTab('contingency');
      } else {
        setGoogleError(res.error || 'Could not obtain email from Google Work Profile');
      }
    }
  };

  // Contingency: Handle Work Email Sign-In
  const handleContingencySubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!contingencyEmail.trim()) return;

    setIsLoggingInContingency(true);
    setContingencyError('');

    const res = await loginWithContingencyEmail(
      contingencyEmail.trim(),
      contingencyName.trim() || undefined,
      contingencyAgency
    );

    setIsLoggingInContingency(false);

    if (!res.success) {
      setContingencyError(res.error || 'Contingency authentication failed');
    }
  };

  // Contingency: Quick preset accounts
  const handleQuickContingencyPreset = async (email: string, name: string, agency: AgencyName) => {
    setContingencyEmail(email);
    setContingencyName(name);
    setContingencyAgency(agency);
    setIsLoggingInContingency(true);
    setContingencyError('');

    const res = await loginWithContingencyEmail(email, name, agency);
    setIsLoggingInContingency(false);

    if (!res.success) {
      setContingencyError(res.error || 'Contingency authentication failed');
    }
  };

  const handleCopyAppLink = () => {
    if (typeof navigator !== 'undefined' && navigator.clipboard) {
      navigator.clipboard.writeText(window.location.origin);
      setCopiedLink(true);
      showToast('Go AI Hub link copied. Paste into your Google Work profile browser window', 'info');
      setTimeout(() => setCopiedLink(false), 3000);
    }
  };

  const handleLoginSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!loginEmail || !loginPassword) return;

    setIsLoggingIn(true);
    setLoginError('');

    const res = await login(loginEmail.trim(), loginPassword);
    setIsLoggingIn(false);

    if (!res.success) {
      setLoginError(res.error || 'Invalid credentials');
    }
  };

  const handleRegisterSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!regName || !regEmail || !regPassword) return;

    setIsRegistering(true);
    setRegError('');

    const res = await register({
      name: regName.trim(),
      email: regEmail.trim(),
      password: regPassword,
      agency: regAgency,
      role: regRole.trim() || 'Agency Specialist'
    });

    setIsRegistering(false);

    if (!res.success) {
      setRegError(res.error || 'Could not register account');
    }
  };

  const inputClass =
    'w-full px-3.5 py-2.5 rounded-lg surface-page border border-hairline-strong text-[13px] text-primary focus:outline-none focus:border-[var(--accent)] transition-colors';
  const inputWithIconClass =
    'w-full pl-9 pr-3.5 py-2.5 rounded-lg surface-page border border-hairline-strong text-[13px] text-primary focus:outline-none focus:border-[var(--accent)] transition-colors';

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="auth-modal-title"
      onClick={closeAuthModal}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/55 animate-unslop-enter"
    >
      <div
        className="surface-card rounded-[18px] max-w-lg w-full shadow-float border border-hairline-strong p-6 sm:p-8 relative max-h-[92vh] overflow-y-auto text-primary"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={closeAuthModal}
          className="absolute top-5 right-5 w-8 h-8 rounded-lg flex items-center justify-center text-muted hover:text-primary hover:bg-[var(--bg-raised)] transition-colors cursor-pointer"
          aria-label="Close"
        >
          <X className="w-4 h-4" strokeWidth={1.5} />
        </button>

        {/* Modal Header */}
        <div className="text-center pb-5 border-b border-hairline">
          <BrandMark size="md" className="mx-auto mb-3.5" />
          <h2 id="auth-modal-title" className="text-2xl font-medium tracking-[-0.02em] text-primary">
            {activeTab === 'register' ? t.authModalRegisterTitle : t.authModalLoginTitle}
          </h2>
          <p className="text-[13px] text-secondary mt-1 max-w-sm mx-auto">
            {t.authModalSubtitle}
          </p>
        </div>

        {/* Browser Session Mode Switcher */}
        <div className="mt-4 p-3 rounded-xl surface-raised border border-hairline flex flex-col sm:flex-row items-center justify-between gap-2 text-xs">
          <div className="flex items-center gap-2 text-secondary">
            <Info className="w-4 h-4 text-accent shrink-0" strokeWidth={1.5} />
            <span className="font-medium text-xs">Browser session mode</span>
          </div>
          <div className="flex items-center gap-1 p-0.5 surface-page border border-hairline rounded-lg text-xs font-medium">
            <button
              type="button"
              onClick={() => {
                setSimulateNoWorkProfile(false);
                detectGoogleWorkProfile();
                setActiveTab('google');
              }}
              className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md transition-colors cursor-pointer ${
                !simulateNoWorkProfile
                  ? 'border border-[var(--positive-border)] bg-[var(--positive-bg)] text-[var(--positive)]'
                  : 'text-secondary hover:text-primary'
              }`}
              title="Simulate visiting from inside Google Work Profile"
            >
              <Check className="w-3.5 h-3.5" strokeWidth={1.5} />
              <span>In work profile</span>
            </button>
            <button
              type="button"
              onClick={() => {
                setSimulateNoWorkProfile(true);
                detectGoogleWorkProfile();
                setActiveTab('contingency');
              }}
              className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md transition-colors cursor-pointer ${
                simulateNoWorkProfile
                  ? 'border border-[var(--warning-border)] bg-[var(--warning-bg)] text-[var(--warning)]'
                  : 'text-secondary hover:text-primary'
              }`}
              title="Simulate visiting outside Google Work Profile"
            >
              <AlertTriangle className="w-3.5 h-3.5" strokeWidth={1.5} />
              <span>Outside profile</span>
            </button>
          </div>
        </div>

        {/* Tab Switcher */}
        <div className="mt-4 flex items-center p-1 surface-raised border border-hairline rounded-lg text-xs font-medium">
          <button
            type="button"
            onClick={() => {
              setActiveTab('google');
              setGoogleError('');
            }}
            className={`flex-1 py-1.5 rounded-md transition-colors cursor-pointer ${
              activeTab === 'google'
                ? 'surface-card text-primary shadow-card border border-hairline'
                : 'text-secondary hover:text-primary border border-transparent'
            }`}
          >
            Google profile
          </button>
          <button
            type="button"
            onClick={() => {
              setActiveTab('contingency');
              setContingencyError('');
            }}
            className={`flex-1 py-1.5 rounded-md transition-colors cursor-pointer ${
              activeTab === 'contingency'
                ? 'surface-card text-primary shadow-card border border-hairline'
                : 'text-secondary hover:text-primary border border-transparent'
            }`}
          >
            Contingency
          </button>
          <button
            type="button"
            onClick={() => {
              setActiveTab('login');
              setLoginError('');
            }}
            className={`flex-1 py-1.5 rounded-md transition-colors cursor-pointer ${
              activeTab === 'login'
                ? 'surface-card text-primary shadow-card border border-hairline'
                : 'text-secondary hover:text-primary border border-transparent'
            }`}
          >
            {t.tabLogin}
          </button>
          <button
            type="button"
            onClick={() => {
              setActiveTab('register');
              setRegError('');
            }}
            className={`flex-1 py-1.5 rounded-md transition-colors cursor-pointer ${
              activeTab === 'register'
                ? 'surface-card text-primary shadow-card border border-hairline'
                : 'text-secondary hover:text-primary border border-transparent'
            }`}
          >
            {t.tabRegister}
          </button>
        </div>

        {/* TAB 1: GOOGLE WORK PROFILE SIGN-IN */}
        {activeTab === 'google' && (
          <div className="mt-5 space-y-4">
            {googleError && (
              <div className="p-3 rounded-xl border border-[var(--negative-border)] bg-[var(--negative-bg)] text-xs text-[var(--negative)] flex items-start gap-2">
                <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" strokeWidth={1.5} />
                <span>{googleError}</span>
              </div>
            )}

            {!simulateNoWorkProfile ? (
              <div className="p-4 rounded-xl surface-raised border border-hairline space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 text-xs font-medium text-primary">
                    <span className="w-2 h-2 rounded-full bg-[var(--positive)]" />
                    <span>{t.googleWorkProfileDetected}</span>
                  </div>
                  <span className="text-[11px] font-medium px-2 py-0.5 rounded-md border border-[var(--positive-border)] bg-[var(--positive-bg)] text-[var(--positive)]">
                    Active session
                  </span>
                </div>

                <div className="surface-card p-3.5 rounded-lg border border-hairline space-y-2 text-xs">
                  <div className="flex items-center justify-between gap-3">
                    <span className="text-muted">{t.workEmailLabel}</span>
                    <span className="font-mono text-primary">kevin.clarke@munvo.ca</span>
                  </div>
                  <div className="flex items-center justify-between gap-3">
                    <span className="text-muted">Workspace profile</span>
                    <span className="font-medium text-primary">Kevin Clarke · Munvo Lead Admin</span>
                  </div>
                  <div className="flex items-center justify-between gap-3 pt-2 border-t border-hairline text-muted">
                    <span>Google Workspace SSO</span>
                    <span className="font-medium text-[var(--positive)] inline-flex items-center gap-1">
                      <CheckCircle2 className="w-3.5 h-3.5" strokeWidth={1.5} /> Auto-obtain enabled
                    </span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleGoogleWorkProfileSignIn}
                  disabled={isLoggingInGoogle}
                  className="w-full h-10 px-4 surface-card hover:bg-[var(--bg-page)] border border-hairline-strong text-primary rounded-lg text-[13px] font-medium shadow-card transition-colors cursor-pointer flex items-center justify-between"
                >
                  <span className="flex items-center gap-2.5">
                    <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24" aria-hidden="true">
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
                    <span>
                      {isLoggingInGoogle ? 'Obtaining work profile...' : 'Sign in with Google Work Profile'}
                    </span>
                  </span>
                  <ArrowRight className="w-4 h-4 text-accent" strokeWidth={1.5} />
                </button>

                <p className="text-xs text-muted text-center">
                  Direct single sign-on obtains your verified work email without password entry.
                </p>
              </div>
            ) : (
              <div className="p-4 rounded-xl border border-[var(--warning-border)] bg-[var(--warning-bg)] space-y-3">
                <div className="flex items-center gap-2 text-xs font-medium text-[var(--warning)]">
                  <AlertTriangle className="w-4 h-4 shrink-0" strokeWidth={1.5} />
                  <span>{t.googleWorkProfileNotDetected}</span>
                </div>
                <p className="text-xs text-secondary leading-relaxed">
                  You are not visiting from within an active Google Workspace browser profile. Automatic work email lookup is unavailable.
                </p>
                <button
                  type="button"
                  onClick={() => setActiveTab('contingency')}
                  className="btn-primary w-full h-9 px-4 rounded-lg text-xs font-medium cursor-pointer flex items-center justify-center gap-2"
                >
                  <span>Open contingency options</span>
                  <ArrowRight className="w-4 h-4" strokeWidth={1.5} />
                </button>
              </div>
            )}

            <div className="pt-1 text-center">
              <button
                type="button"
                onClick={() => setActiveTab('contingency')}
                className="text-xs text-secondary hover:text-accent underline cursor-pointer"
              >
                Visiting outside your Google work profile? View contingency options
              </button>
            </div>
          </div>
        )}

        {/* TAB 2: CONTINGENCY PLAN */}
        {activeTab === 'contingency' && (
          <div className="mt-5 space-y-4">
            <div className="p-3.5 rounded-xl border border-[var(--warning-border)] bg-[var(--warning-bg)] text-xs space-y-1">
              <div className="flex items-center gap-2 font-medium text-[var(--warning)]">
                <AlertTriangle className="w-4 h-4 shrink-0" strokeWidth={1.5} />
                <span>{t.contingencyTitle}</span>
              </div>
              <p className="text-xs text-secondary leading-relaxed">
                {t.contingencySubtitle}
              </p>
            </div>

            {contingencyError && (
              <div className="p-3 rounded-xl border border-[var(--negative-border)] bg-[var(--negative-bg)] text-xs text-[var(--negative)]">
                {contingencyError}
              </div>
            )}

            {/* Option 1: Work Email */}
            <div className="p-4 rounded-xl surface-raised border border-hairline space-y-3">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-medium text-primary inline-flex items-center gap-2">
                  <Mail className="w-4 h-4 text-accent" strokeWidth={1.5} />
                  <span>{t.contingencyOptionEmail}</span>
                </span>
                <span className="text-[11px] font-medium px-2 py-0.5 rounded-md bg-accent-subtle border">
                  Primary
                </span>
              </div>

              <form onSubmit={handleContingencySubmit} className="space-y-3">
                <div>
                  <label className="block text-xs font-medium text-secondary mb-1">
                    Agency work email
                  </label>
                  <input
                    type="email"
                    required
                    value={contingencyEmail}
                    onChange={(e) => setContingencyEmail(e.target.value)}
                    placeholder="name@munvo.ca"
                    className={inputClass}
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-medium text-secondary mb-1">
                      Full name (optional)
                    </label>
                    <input
                      type="text"
                      value={contingencyName}
                      onChange={(e) => setContingencyName(e.target.value)}
                      placeholder="Kevin Clarke"
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-secondary mb-1">
                      Detected agency
                    </label>
                    <select
                      value={contingencyAgency}
                      onChange={(e) => setContingencyAgency(e.target.value as AgencyName)}
                      className={inputClass}
                    >
                      {AGENCIES.map((ag) => (
                        <option key={ag} value={ag}>
                          {ag}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={isLoggingInContingency}
                  className="btn-primary w-full h-9 px-4 rounded-lg text-xs font-medium cursor-pointer flex items-center justify-center gap-2 disabled:opacity-50"
                >
                  <span>{isLoggingInContingency ? 'Authenticating...' : 'Authorize work email'}</span>
                  <ArrowRight className="w-4 h-4" strokeWidth={1.5} />
                </button>
              </form>
            </div>

            {/* Option 2: Presets */}
            <div className="p-4 rounded-xl surface-raised border border-hairline space-y-2.5">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-medium text-primary inline-flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-accent" strokeWidth={1.5} />
                  <span>{t.contingencyOptionPresets}</span>
                </span>
                <span className="text-[11px] font-medium px-2 py-0.5 rounded-md surface-card border border-hairline text-secondary">
                  Quick access
                </span>
              </div>
              <p className="text-xs text-muted">
                Test with verified agency profiles when visiting outside your Google profile.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => handleQuickContingencyPreset('kevin.clarke@munvo.ca', 'Kevin Clarke', 'Munvo')}
                  disabled={isLoggingInContingency}
                  className="p-3 rounded-lg surface-card hover:border-[var(--accent)] border border-hairline text-left transition-colors cursor-pointer"
                >
                  <div className="font-medium text-xs text-primary">Kevin Clarke</div>
                  <div className="text-[11px] text-muted font-mono">kevin.clarke@munvo.ca</div>
                  <div className="text-[11px] text-accent font-medium mt-1">Munvo · Super Admin</div>
                </button>

                <button
                  type="button"
                  onClick={() => handleQuickContingencyPreset('maya.r@cossette.com', 'Maya R.', 'Cossette')}
                  disabled={isLoggingInContingency}
                  className="p-3 rounded-lg surface-card hover:border-[var(--accent)] border border-hairline text-left transition-colors cursor-pointer"
                >
                  <div className="font-medium text-xs text-primary">Maya R.</div>
                  <div className="text-[11px] text-muted font-mono">maya.r@cossette.com</div>
                  <div className="text-[11px] text-accent font-medium mt-1">Cossette · Senior Strategist</div>
                </button>
              </div>
            </div>

            {/* Option 3: Switch Profile Instructions */}
            <div className="p-4 rounded-xl surface-raised border border-hairline space-y-2.5">
              <span className="text-xs font-medium text-primary inline-flex items-center gap-2">
                <ExternalLink className="w-4 h-4 text-secondary" strokeWidth={1.5} />
                <span>{t.contingencyOptionSwitch}</span>
              </span>
              <ol className="text-xs text-secondary space-y-1 pl-4 list-decimal leading-relaxed">
                <li>Select your avatar in the top-right corner of Chrome</li>
                <li>Choose your company Google Workspace profile</li>
                <li>Copy the link below and open it in that window for single sign-on</li>
              </ol>

              <button
                type="button"
                onClick={handleCopyAppLink}
                className="btn-secondary mt-1 w-full h-9 px-3 rounded-lg text-xs font-medium flex items-center justify-center gap-2 cursor-pointer"
              >
                {copiedLink ? (
                  <CheckCircle2 className="w-4 h-4 text-[var(--positive)]" strokeWidth={1.5} />
                ) : (
                  <Copy className="w-4 h-4 text-muted" strokeWidth={1.5} />
                )}
                <span>{copiedLink ? t.appLinkCopied : t.copyAppLinkBtn}</span>
              </button>
            </div>
          </div>
        )}

        {/* TAB 3: PASSWORD LOGIN */}
        {activeTab === 'login' && (
          <form onSubmit={handleLoginSubmit} className="mt-5 space-y-4">
            {loginError && (
              <div className="p-3 rounded-xl border border-[var(--negative-border)] bg-[var(--negative-bg)] text-xs text-[var(--negative)]">
                {loginError}
              </div>
            )}

            <div>
              <label className="block text-xs font-medium text-secondary mb-1.5">
                {t.workEmailLabel}
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 text-muted absolute left-3 top-1/2 -translate-y-1/2" strokeWidth={1.5} />
                <input
                  type="email"
                  required
                  value={loginEmail}
                  onChange={(e) => setLoginEmail(e.target.value)}
                  placeholder="name@agency.com"
                  className={inputWithIconClass}
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-secondary mb-1.5">
                {t.passwordLabel}
              </label>
              <div className="relative">
                <Key className="w-4 h-4 text-muted absolute left-3 top-1/2 -translate-y-1/2" strokeWidth={1.5} />
                <input
                  type="password"
                  required
                  value={loginPassword}
                  onChange={(e) => setLoginPassword(e.target.value)}
                  placeholder="••••••••"
                  className={inputWithIconClass}
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={isLoggingIn}
              className="btn-primary w-full h-10 px-4 rounded-lg text-[13px] font-medium cursor-pointer flex items-center justify-center gap-2 disabled:opacity-50"
            >
              <span>{isLoggingIn ? 'Signing in...' : t.signInBtn}</span>
              <ArrowRight className="w-4 h-4" strokeWidth={1.5} />
            </button>
          </form>
        )}

        {/* TAB 4: MANUAL REGISTRATION */}
        {activeTab === 'register' && (
          <form onSubmit={handleRegisterSubmit} className="mt-5 space-y-3.5">
            {regError && (
              <div className="p-3 rounded-xl border border-[var(--negative-border)] bg-[var(--negative-bg)] text-xs text-[var(--negative)]">
                {regError}
              </div>
            )}

            <div>
              <label className="block text-xs font-medium text-secondary mb-1.5">
                {t.fullNameLabel}
              </label>
              <div className="relative">
                <User className="w-4 h-4 text-muted absolute left-3 top-1/2 -translate-y-1/2" strokeWidth={1.5} />
                <input
                  type="text"
                  required
                  value={regName}
                  onChange={(e) => setRegName(e.target.value)}
                  placeholder="Alex Morgan"
                  className={inputWithIconClass}
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-secondary mb-1.5">
                {t.workEmailLabel}
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 text-muted absolute left-3 top-1/2 -translate-y-1/2" strokeWidth={1.5} />
                <input
                  type="email"
                  required
                  value={regEmail}
                  onChange={(e) => setRegEmail(e.target.value)}
                  placeholder="name@agency.com"
                  className={inputWithIconClass}
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-medium text-secondary mb-1.5">
                  {t.agencyLabel}
                </label>
                <div className="relative">
                  <Building2 className="w-4 h-4 text-muted absolute left-3 top-1/2 -translate-y-1/2" strokeWidth={1.5} />
                  <select
                    value={regAgency}
                    onChange={(e) => setRegAgency(e.target.value as AgencyName)}
                    className={inputWithIconClass}
                  >
                    {AGENCIES.map((ag) => (
                      <option key={ag} value={ag}>
                        {ag}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-secondary mb-1.5">
                  {t.roleLabel}
                </label>
                <input
                  type="text"
                  required
                  value={regRole}
                  onChange={(e) => setRegRole(e.target.value)}
                  placeholder="Strategist"
                  className={inputClass}
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-secondary mb-1.5">
                {t.passwordLabel}
              </label>
              <div className="relative">
                <Key className="w-4 h-4 text-muted absolute left-3 top-1/2 -translate-y-1/2" strokeWidth={1.5} />
                <input
                  type="password"
                  required
                  value={regPassword}
                  onChange={(e) => setRegPassword(e.target.value)}
                  placeholder="At least 6 characters"
                  className={inputWithIconClass}
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={isRegistering}
              className="btn-primary w-full h-10 px-4 rounded-lg text-[13px] font-medium cursor-pointer flex items-center justify-center gap-2 disabled:opacity-50"
            >
              <span>{isRegistering ? 'Creating account...' : t.registerAccountBtn}</span>
              <ArrowRight className="w-4 h-4" strokeWidth={1.5} />
            </button>
          </form>
        )}
      </div>
    </div>
  );
};
