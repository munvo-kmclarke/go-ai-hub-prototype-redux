import React from 'react';
import { useApp } from '../context/AppContext';
import { Play, ArrowRight } from 'lucide-react';
import { EditableElement } from './EditableElement';

interface LearnSectionProps {
  isEditMode?: boolean;
}

export const LearnSection: React.FC<LearnSectionProps> = ({ isEditMode = false }) => {
  const {
    setActiveTab,
    setSelectedVideo,
    setIsVideoModalOpen,
    t,
    updateHomeContent,
    homeContent,
    lessons,
    updateLesson
  } = useApp();

  const handleOpenLesson = (lesson: (typeof lessons)[0]) => {
    setSelectedVideo({
      id: lesson.id,
      title: lesson.title,
      description: lesson.description,
      duration: lesson.duration,
      category: lesson.category,
      youtubeId: lesson.youtubeId,
      thumbnailUrl: lesson.thumbnailUrl || (lesson.youtubeId ? `https://img.youtube.com/vi/${lesson.youtubeId}/hqdefault.jpg` : ''),
      channel: 'Go AI Hub Masterclasses',
      views: lesson.views,
      keyOutcomes: lesson.keyTakeaways || [],
      isEditMode,
      onSave: (updates) => {
        updateLesson(lesson.id, updates);
      }
    });
    setIsVideoModalOpen(true);
  };

  const previewLessons = lessons.slice(0, 3);

  return (
    <section className="py-14 surface-deep border-b border-hairline">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 gap-4">
          <div>
            <div className="font-mono text-xs text-muted mb-2 flex items-center gap-1.5">
              <span className="tabular-nums">02</span>
              <span>·</span>
              <EditableElement
                isEditMode={isEditMode}
                value={homeContent.learnKicker || t.learnKicker}
                onSave={(val) => updateHomeContent({ learnKicker: val })}
                label="section eyebrow"
                as="span"
                className="inline-block"
              />
            </div>
            <EditableElement
              isEditMode={isEditMode}
              value={homeContent.learnTitle || t.learnTitle}
              onSave={(val) => updateHomeContent({ learnTitle: val })}
              label="section heading"
              as="h2"
              className="text-2xl sm:text-3xl font-medium tracking-[-0.02em] text-primary block"
            />
            <EditableElement
              isEditMode={isEditMode}
              multiline
              value={homeContent.learnSubtitle || t.learnSubtitle}
              onSave={(val) => updateHomeContent({ learnSubtitle: val })}
              label="section text"
              as="p"
              className="text-sm text-secondary mt-1.5 block"
            />
          </div>

          <button
            type="button"
            onClick={() => {
              if (isEditMode) return;
              setActiveTab('learn');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="btn-secondary inline-flex items-center gap-2 h-9 px-3.5 rounded-lg text-xs sm:text-sm font-medium cursor-pointer group shrink-0"
          >
            <EditableElement
              isEditMode={isEditMode}
              value={homeContent.seeAllInLearn || t.seeAllInLearn}
              onSave={(val) => updateHomeContent({ seeAllInLearn: val })}
              label="button label"
              as="span"
              className="inline-block"
            />
            <ArrowRight className="w-3.5 h-3.5 text-muted group-hover:translate-x-0.5 transition-transform duration-150 ease-unslop" strokeWidth={1.5} />
          </button>
        </div>

        {/* 3 Video Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {previewLessons.map((lesson) => (
            <div
              key={lesson.id}
              onClick={() => handleOpenLesson(lesson)}
              className="group surface-card rounded-2xl border border-hairline hover:border-hairline-strong overflow-hidden shadow-card transition-colors duration-150 ease-unslop cursor-pointer flex flex-col"
            >
              {/* Video Thumbnail */}
              <div className="relative h-48 bg-[#141415] p-4 flex flex-col justify-between overflow-hidden">
                {(lesson.thumbnailUrl || lesson.youtubeId) && (
                  <img
                    src={lesson.thumbnailUrl || `https://img.youtube.com/vi/${lesson.youtubeId}/hqdefault.jpg`}
                    alt={lesson.title}
                    className="absolute inset-0 w-full h-full object-cover opacity-80 group-hover:opacity-95 transition-opacity duration-150 ease-unslop"
                    onError={(e) => {
                      const img = e.target as HTMLImageElement;
                      if (lesson.youtubeId && !img.src.includes('hqdefault.jpg')) {
                        img.src = `https://img.youtube.com/vi/${lesson.youtubeId}/hqdefault.jpg`;
                      }
                    }}
                  />
                )}

                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-black/25 pointer-events-none" />

                <div className="relative z-10 flex items-center justify-between">
                  <span className="text-[11px] font-medium text-white bg-black/65 px-2 py-0.5 rounded-md">
                    {t.videoBadge}
                  </span>
                  <span className="text-[11px] font-medium text-white bg-black/65 px-2 py-0.5 rounded-md">
                    {lesson.level}
                  </span>
                </div>

                <div className="relative z-10 self-center">
                  <div className="w-11 h-11 rounded-xl bg-black/70 border border-white/25 group-hover:bg-[var(--accent)] group-hover:border-transparent text-white flex items-center justify-center transition-colors duration-150 ease-unslop">
                    <Play className="w-4 h-4 fill-current ml-0.5" strokeWidth={1.5} />
                  </div>
                </div>

                <div className="relative z-10 flex items-center justify-end">
                  <span className="text-[11px] font-mono tabular-nums text-white bg-black/70 px-2 py-0.5 rounded-md">
                    {lesson.duration}
                  </span>
                </div>
              </div>

              {/* Card Body */}
              <div className="p-5 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="text-base font-medium text-primary group-hover:text-accent transition-colors leading-snug mb-1.5">
                    {lesson.title}
                  </h3>
                  <p className="text-xs text-secondary line-clamp-2 leading-relaxed">
                    {lesson.description}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-hairline flex items-center gap-2 text-xs text-muted tabular-nums">
                  <span>Video</span>
                  <span aria-hidden="true">·</span>
                  <span className="font-mono">{lesson.duration}</span>
                  <span aria-hidden="true">·</span>
                  <span className="text-secondary font-medium">{lesson.category}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
