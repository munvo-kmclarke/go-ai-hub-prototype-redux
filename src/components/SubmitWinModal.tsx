import React, { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { X, PlusCircle } from 'lucide-react';
import { AGENCIES } from '../data/mockData';
import { AgencyName } from '../types';

export const SubmitWinModal: React.FC = () => {
  const { isSubmitWinOpen, setIsSubmitWinOpen, currentUser, addNewWin, t } = useApp();

  const [authorName, setAuthorName] = useState(currentUser.name);
  const [authorRole, setAuthorRole] = useState(currentUser.role);
  const [agency, setAgency] = useState<AgencyName>(currentUser.agency);
  const [location, setLocation] = useState('Montreal');
  const [title, setTitle] = useState('');
  const [summary, setSummary] = useState('');
  const [backstory, setBackstory] = useState('');
  const [toolUsed, setToolUsed] = useState('Gemini for Workspace');
  const [promptCode, setPromptCode] = useState('');
  const [tagsString, setTagsString] = useState('Productivity, Gemini');

  useEffect(() => {
    if (currentUser) {
      setAuthorName(currentUser.name);
      setAuthorRole(currentUser.role);
      setAgency(currentUser.agency);
    }
  }, [currentUser, isSubmitWinOpen]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isSubmitWinOpen) {
        setIsSubmitWinOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isSubmitWinOpen, setIsSubmitWinOpen]);

  if (!isSubmitWinOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !summary.trim() || !promptCode.trim()) {
      return;
    }

    const tags = tagsString
      .split(',')
      .map((item) => item.trim())
      .filter(Boolean);

    addNewWin({
      authorName: authorName.trim() || currentUser.name,
      authorRole: authorRole.trim() || 'Strategist',
      agency,
      location: location.trim() || 'Montreal',
      avatarUrl:
        currentUser.avatarUrl ||
        'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=120&h=120&q=80',
      title: title.trim(),
      summary: summary.trim(),
      backstory: backstory.trim() || summary.trim(),
      toolUsed: toolUsed.trim(),
      promptCode: promptCode.trim(),
      tags: tags.length ? tags : ['Productivity', 'AI']
    });

    setIsSubmitWinOpen(false);
  };

  const inputClass =
    'w-full px-3.5 py-2.5 rounded-lg surface-page border border-hairline-strong text-[13px] text-primary focus:outline-none focus:border-[var(--accent)] transition-colors';

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="submit-win-modal-title"
      onClick={() => setIsSubmitWinOpen(false)}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/55 animate-unslop-enter"
    >
      <div
        className="surface-card rounded-[18px] max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-float border border-hairline-strong p-6 sm:p-8 relative text-primary"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={() => setIsSubmitWinOpen(false)}
          className="absolute top-5 right-5 w-8 h-8 rounded-lg flex items-center justify-center text-muted hover:text-primary hover:bg-[var(--bg-raised)] transition-colors cursor-pointer"
          aria-label="Close"
        >
          <X className="w-4 h-4" strokeWidth={1.5} />
        </button>

        {/* Modal Header */}
        <div className="pb-5 border-b border-hairline pr-8">
          <div className="font-mono text-xs text-accent mb-1">
            {t.submitWinCategoryKicker}
          </div>
          <h2 id="submit-win-modal-title" className="text-2xl font-medium tracking-[-0.02em] text-primary">
            {t.submitWinModalTitle}
          </h2>
          <p className="text-[13px] text-secondary mt-1">
            {t.submitWinModalSubtitle}
          </p>
        </div>

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-secondary mb-1.5">{t.fullNameLabel}</label>
              <input
                type="text"
                required
                value={authorName}
                onChange={(e) => setAuthorName(e.target.value)}
                className={inputClass}
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-secondary mb-1.5">{t.roleLabel}</label>
              <input
                type="text"
                required
                value={authorRole}
                onChange={(e) => setAuthorRole(e.target.value)}
                className={inputClass}
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-secondary mb-1.5">{t.agencyLabel}</label>
              <select
                value={agency}
                onChange={(e) => setAgency(e.target.value as AgencyName)}
                className={inputClass}
              >
                {AGENCIES.map((ag) => (
                  <option key={ag} value={ag}>
                    {ag}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-medium text-secondary mb-1.5">Office location</label>
              <input
                type="text"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                placeholder="Montreal, Toronto, Vancouver"
                className={inputClass}
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-secondary mb-1.5">
              {t.winTitleLabel}
            </label>
            <input
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="40 poster directions explored with Firefly before review"
              className={inputClass}
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-secondary mb-1.5">
              {t.winSummaryLabel}
            </label>
            <input
              type="text"
              required
              value={summary}
              onChange={(e) => setSummary(e.target.value)}
              placeholder="Cut recap turnaround from two hours to ten minutes with the meeting transcript prompt"
              className={inputClass}
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-secondary mb-1.5">
              {t.winBackstoryLabel}
            </label>
            <textarea
              rows={3}
              value={backstory}
              onChange={(e) => setBackstory(e.target.value)}
              placeholder="Describe the previous manual workflow and what changed."
              className={`${inputClass} resize-none`}
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-secondary mb-1.5">{t.winToolLabel}</label>
              <select
                value={toolUsed}
                onChange={(e) => setToolUsed(e.target.value)}
                className={inputClass}
              >
                <option value="Gemini for Workspace">Gemini for Workspace</option>
                <option value="Gemini Enterprise">Gemini Enterprise</option>
                <option value="NotebookLM">NotebookLM</option>
                <option value="Adobe Firefly">Adobe Firefly</option>
                <option value="Midjourney">Midjourney</option>
                <option value="Claude 3.5 Sonnet">Claude 3.5 Sonnet</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-medium text-secondary mb-1.5">{t.winTagsLabel}</label>
              <input
                type="text"
                value={tagsString}
                onChange={(e) => setTagsString(e.target.value)}
                placeholder="Strategy, Pitch, Client Comms"
                className={inputClass}
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-secondary mb-1.5">
              {t.winPromptLabel}
            </label>
            <textarea
              rows={4}
              required
              value={promptCode}
              onChange={(e) => setPromptCode(e.target.value)}
              placeholder="Paste the exact prompt template, parameters, or instructions."
              className="w-full px-3.5 py-2.5 rounded-lg surface-raised border border-hairline-strong font-mono text-xs text-primary focus:outline-none focus:border-[var(--accent)] resize-none transition-colors"
            />
          </div>

          <div className="pt-4 border-t border-hairline flex items-center justify-end gap-2">
            <button
              type="button"
              onClick={() => setIsSubmitWinOpen(false)}
              className="btn-secondary h-9 px-4 rounded-lg text-xs font-medium cursor-pointer"
            >
              {t.cancelBtn}
            </button>
            <button
              type="submit"
              className="btn-primary h-9 px-4 rounded-lg text-xs font-medium inline-flex items-center gap-2 cursor-pointer"
            >
              <PlusCircle className="w-4 h-4" strokeWidth={1.5} />
              <span>{t.publishWinBtn}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
