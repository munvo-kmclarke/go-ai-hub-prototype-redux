import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import {
  Search,
  ArrowRight,
  ShieldAlert,
  Flag,
  ThumbsUp,
  ThumbsDown,
  Copy,
  Check,
  Play,
  BookOpen,
  Video,
  Cpu,
  Layers,
  ChevronRight,
  Loader2,
  X
} from 'lucide-react';

export const AskAISearch: React.FC = () => {
  const {
    searchQuery,
    queryResult,
    setQueryResult,
    isSearching,
    executeSearch,
    voteQueryResult,
    setIsGapModalOpen,
    setSelectedVideo,
    setIsVideoModalOpen,
    showToast,
    setActiveTab,
    t
  } = useApp();

  const [copied, setCopied] = useState(false);
  const [localInput, setLocalInput] = useState(searchQuery || '');

  const suggestionPrompts = [
    'Gemini in Workspace',
    'Prompting basics',
    'Make a client deck',
    'AI image tools'
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (localInput.trim()) {
      executeSearch(localInput.trim());
    }
  };

  const handlePromptClick = (prompt: string) => {
    setLocalInput(prompt);
    executeSearch(prompt);
  };

  const handleCopyAnswer = () => {
    if (!queryResult) return;
    navigator.clipboard.writeText(queryResult.answer);
    setCopied(true);
    showToast('Answer copied to clipboard', 'info');
    setTimeout(() => setCopied(false), 2000);
  };

  const handleOpenVideo = () => {
    if (queryResult?.videoCard) {
      setSelectedVideo(queryResult.videoCard);
      setIsVideoModalOpen(true);
    }
  };

  return (
    <div className="w-full" id="ask-ai-engine">
      {/* Primary Input Bar */}
      <div className="surface-card rounded-xl shadow-card border border-hairline-strong focus-within:border-[var(--accent)] p-1.5 transition-colors duration-150 ease-unslop">
        <form onSubmit={handleSubmit} className="flex items-center gap-2">
          <div className="pl-2.5 text-muted">
            <Search className="w-4 h-4" strokeWidth={1.5} />
          </div>
          <input
            type="text"
            value={localInput}
            onChange={(e) => setLocalInput(e.target.value)}
            placeholder={t.heroSearchPlaceholder}
            className="flex-1 min-w-0 px-1.5 py-2.5 text-sm sm:text-[15px] text-primary bg-transparent focus:outline-none"
          />
          <button
            type="submit"
            disabled={isSearching}
            className="btn-primary inline-flex items-center justify-center gap-1.5 h-10 px-4 rounded-lg font-medium text-sm cursor-pointer shrink-0 disabled:opacity-60"
          >
            {isSearching && <Loader2 className="w-4 h-4 animate-spin" strokeWidth={1.5} />}
            <span>{isSearching ? t.heroThinking : t.heroAskBtn}</span>
            {!isSearching && <ArrowRight className="w-4 h-4" strokeWidth={1.5} />}
          </button>
        </form>
      </div>

      {/* Quiet Muted Mono Prompt Links */}
      <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs">
        <span className="font-mono text-muted">
          {t.heroTryLabel}
        </span>
        {suggestionPrompts.map((prompt) => (
          <button
            key={prompt}
            type="button"
            onClick={() => handlePromptClick(prompt)}
            className="font-mono text-secondary hover:text-accent underline-offset-4 hover:underline transition-colors cursor-pointer"
          >
            {prompt}
          </button>
        ))}
      </div>

      {/* Searching State */}
      {isSearching && (
        <div className="mt-6 p-5 surface-card rounded-2xl border border-hairline shadow-card animate-unslop-enter">
          <div className="flex items-center gap-2.5 text-accent text-xs font-mono">
            <Loader2 className="w-4 h-4 animate-spin shrink-0" strokeWidth={1.5} />
            <span>Running 3-tier cascade (Internal Library → Gemini Enterprise → Video Search)</span>
          </div>
          <div className="mt-4 space-y-2.5">
            <div className="h-3 surface-raised rounded w-3/4" />
            <div className="h-3 surface-raised rounded w-5/6" />
            <div className="h-3 surface-raised rounded w-1/2" />
          </div>
        </div>
      )}

      {/* Query Result Sheet */}
      {queryResult && !isSearching && (
        <div className="mt-6 surface-card rounded-2xl border border-hairline shadow-float p-5 sm:p-7 animate-unslop-enter">
          {/* Header Row */}
          <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-hairline">
            <div className="flex items-center gap-2.5">
              <span className="text-xs font-mono text-muted">
                {t.resolvedBy}
              </span>

              {queryResult.sourceLabel === 'Internal Library' && (
                <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-md text-xs font-medium border bg-accent-subtle">
                  <BookOpen className="w-3.5 h-3.5" strokeWidth={1.5} />
                  <span>{t.internalLibraryBadge}</span>
                </span>
              )}

              {queryResult.sourceLabel === 'Gemini Enterprise' && (
                <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-md text-xs font-medium border bg-accent-subtle">
                  <Cpu className="w-3.5 h-3.5" strokeWidth={1.5} />
                  <span>{t.geminiEnterpriseBadge}</span>
                </span>
              )}

              {queryResult.sourceLabel === 'Video Suggestion' && (
                <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-md text-xs font-medium border surface-raised border-hairline text-primary">
                  <Video className="w-3.5 h-3.5 text-accent" strokeWidth={1.5} />
                  <span>{t.videoSuggestionBadge}</span>
                </span>
              )}
            </div>

            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={handleCopyAnswer}
                className="btn-secondary inline-flex items-center gap-1.5 h-7 px-2.5 text-xs font-medium rounded-md cursor-pointer"
                title="Copy response"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-[var(--positive)]" strokeWidth={1.5} /> : <Copy className="w-3.5 h-3.5" strokeWidth={1.5} />}
                <span>{copied ? t.copiedBtn : t.copyBtn}</span>
              </button>

              <button
                type="button"
                onClick={() => setQueryResult(null)}
                className="w-7 h-7 rounded-md flex items-center justify-center text-muted hover:text-primary hover:bg-[var(--bg-raised)] transition-colors cursor-pointer"
                title="Close answer panel"
                aria-label="Close answer panel"
              >
                <X className="w-4 h-4" strokeWidth={1.5} />
              </button>
            </div>
          </div>

          {/* Monospace Routing Trace */}
          <div className="mt-4 p-3.5 rounded-xl surface-raised border border-hairline">
            <div className="flex items-center gap-2 mb-2.5">
              <Layers className="w-3.5 h-3.5 text-muted" strokeWidth={1.5} />
              <span className="text-[11px] font-mono text-muted">
                Routing trace
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-1.5 text-xs">
              {queryResult.routingTrace.map((step, idx) => {
                const isHit = step.status === 'MATCH_FOUND' || step.status === 'VIDEO_FOUND';
                const isMiss = step.status === 'NO_MATCH';
                return (
                  <React.Fragment key={step.step}>
                    <div
                      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md border font-mono text-[11px] tabular-nums ${
                        isHit
                          ? 'bg-[var(--positive-bg)] text-[var(--positive)] border-[var(--positive-border)] font-medium'
                          : isMiss
                          ? 'bg-[var(--warning-bg)] text-[var(--warning)] border-[var(--warning-border)]'
                          : 'bg-accent-subtle font-medium'
                      }`}
                    >
                      <span className="opacity-75">0{step.step}</span>
                      <span>{step.source}</span>
                      <span className="opacity-75">{step.latencyMs}ms</span>
                      <span className="opacity-40">·</span>
                      <span>
                        {step.status === 'MATCH_FOUND'
                          ? `Match (${step.confidence})`
                          : step.status === 'NO_MATCH'
                          ? 'No match'
                          : step.status === 'VIDEO_FOUND'
                          ? 'Video match'
                          : 'Low confidence'}
                      </span>
                    </div>
                    {idx < queryResult.routingTrace.length - 1 && (
                      <ChevronRight className="w-3.5 h-3.5 text-muted shrink-0" strokeWidth={1.5} />
                    )}
                  </React.Fragment>
                );
              })}
            </div>
          </div>

          {/* Security Guardrail Banner */}
          {queryResult.guardrailRequired && (
            <div className="mt-4 p-3.5 rounded-xl border border-[var(--warning-border)] bg-[var(--warning-bg)] text-[var(--warning)] flex items-start gap-3">
              <ShieldAlert className="w-4 h-4 shrink-0 mt-0.5" strokeWidth={1.5} />
              <div className="text-xs sm:text-sm leading-relaxed">
                <span className="font-medium">Security reminder: </span>
                <span>
                  Do not input client data, confidential information, or personally identifiable information (PII) into unapproved prompts. Answers from Tier 2 are enterprise-grounded but must adhere to agency privacy charters.
                </span>
              </div>
            </div>
          )}

          {/* Answer Body */}
          <div className="mt-5 text-primary text-sm sm:text-[15px] leading-relaxed whitespace-pre-line">
            {queryResult.answer}
          </div>

          {/* Tier 3 Video Card */}
          {queryResult.videoCard && (
            <div className="mt-5 p-4 surface-raised border border-hairline rounded-xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div className="flex items-center gap-3 min-w-0">
                <button
                  type="button"
                  onClick={handleOpenVideo}
                  aria-label={`Play ${queryResult.videoCard.title}`}
                  className="btn-primary w-10 h-10 rounded-lg flex items-center justify-center shrink-0 cursor-pointer"
                >
                  <Play className="w-4 h-4 fill-current ml-0.5" strokeWidth={1.5} />
                </button>
                <div className="min-w-0">
                  <div className="flex items-center gap-2 text-[11px] font-mono text-muted tabular-nums">
                    <span>{queryResult.videoCard.category}</span>
                    <span>·</span>
                    <span>{queryResult.videoCard.duration}</span>
                    {queryResult.videoCard.views && (
                      <>
                        <span>·</span>
                        <span>{queryResult.videoCard.views}</span>
                      </>
                    )}
                  </div>
                  <h4
                    className="text-sm font-medium text-primary hover:text-accent cursor-pointer truncate mt-0.5"
                    onClick={handleOpenVideo}
                  >
                    {queryResult.videoCard.title}
                  </h4>
                  <p className="text-xs text-secondary truncate">{queryResult.videoCard.channel}</p>
                </div>
              </div>
              <button
                type="button"
                onClick={handleOpenVideo}
                className="btn-secondary w-full sm:w-auto px-3.5 h-8 text-xs font-medium rounded-lg cursor-pointer shrink-0"
              >
                Watch video
              </button>
            </div>
          )}

          {/* Related Agency Modules */}
          {queryResult.relatedLessons && queryResult.relatedLessons.length > 0 && (
            <div className="mt-6 pt-5 border-t border-hairline">
              <p className="text-xs font-mono text-muted mb-2.5">
                Related agency modules
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {queryResult.relatedLessons.map((lesson, idx) => (
                  <button
                    key={`related-lesson-${idx}-${lesson.title}`}
                    type="button"
                    onClick={() => {
                      setActiveTab('learn');
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className="flex items-center justify-between p-2.5 rounded-lg border border-hairline surface-raised hover:border-hairline-strong cursor-pointer text-xs transition-colors text-left"
                  >
                    <span className="font-medium text-primary truncate mr-2">{lesson.title}</span>
                    <span className="text-muted shrink-0 font-mono tabular-nums">{lesson.duration}</span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Footer: Feedback & Content Gap Flagging */}
          <div className="mt-6 pt-4 border-t border-hairline flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <span className="text-xs text-muted">Was this helpful?</span>
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => voteQueryResult('up')}
                  className={`inline-flex items-center gap-1 px-2.5 h-7 rounded-md text-xs font-medium tabular-nums transition-colors cursor-pointer ${
                    queryResult.userVote === 'up'
                      ? 'btn-primary'
                      : 'btn-secondary'
                  }`}
                  title="Helpful"
                >
                  <ThumbsUp className="w-3.5 h-3.5" strokeWidth={1.5} />
                  <span>{queryResult.thumbsUpCount}</span>
                </button>
                <button
                  type="button"
                  onClick={() => voteQueryResult('down')}
                  className={`inline-flex items-center gap-1 px-2.5 h-7 rounded-md text-xs font-medium tabular-nums transition-colors cursor-pointer ${
                    queryResult.userVote === 'down'
                      ? 'bg-[var(--negative-bg)] text-[var(--negative)] border border-[var(--negative-border)]'
                      : 'btn-secondary'
                  }`}
                  title="Needs improvement"
                >
                  <ThumbsDown className="w-3.5 h-3.5" strokeWidth={1.5} />
                  <span>{queryResult.thumbsDownCount}</span>
                </button>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setIsGapModalOpen(true)}
                className={`inline-flex items-center gap-1.5 px-3 h-7 rounded-md text-xs font-medium border transition-colors cursor-pointer ${
                  queryResult.flaggedAsGap
                    ? 'bg-[var(--warning-bg)] text-[var(--warning)] border-[var(--warning-border)]'
                    : 'btn-secondary'
                }`}
                title="Flag this question as a curriculum gap for L&D creation"
              >
                <Flag className="w-3.5 h-3.5 text-[var(--warning)]" strokeWidth={1.5} />
                <span>{queryResult.flaggedAsGap ? 'Flagged to queue' : 'Flag content gap'}</span>
              </button>

              <button
                type="button"
                onClick={() => setActiveTab('gaps')}
                className="text-xs font-medium text-accent hover:underline cursor-pointer inline-flex items-center gap-1"
              >
                <span>View queue</span>
                <ArrowRight className="w-3 h-3" strokeWidth={1.5} />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
