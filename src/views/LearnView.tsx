import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { LessonItem } from '../types';
import { Search } from 'lucide-react';
import { VideoCard } from '../components/VideoCard';
import { EditableElement } from '../components/EditableElement';
import { AdminAddButton } from '../components/AdminAddButton';

interface LearnViewProps {
  isEditMode?: boolean;
}

export const LearnView: React.FC<LearnViewProps> = ({ isEditMode = false }) => {
  const {
    setSelectedVideo,
    setIsVideoModalOpen,
    t,
    lessons: contextLessons,
    updateLesson,
    addLesson,
    deleteLesson,
    currentPath,
    isAuthenticated,
    updateHomeContent,
    homeContent,
    showToast,
    tracks
  } = useApp();

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [selectedLevel, setSelectedLevel] = useState<string>('All');

  const parentLessons = contextLessons;
  const inEditMode = Boolean((isEditMode || currentPath === '/site-administration') && isAuthenticated);

  const categories = [
    { key: 'All', label: 'All tracks' },
    ...tracks.map((trk) => ({ key: trk, label: trk }))
  ];

  const levels = [
    { key: 'All', label: 'All levels' },
    { key: 'Beginner', label: 'Beginner' },
    { key: 'Intermediate', label: 'Intermediate' },
    { key: 'Advanced', label: 'Advanced' }
  ];

  const handleUpdateLesson = (lessonId: string, updates: Partial<LessonItem>) => {
    updateLesson(lessonId, updates);
  };

  const handleAddNewLesson = (newLesson: LessonItem) => {
    addLesson(newLesson);

    if (typeof window !== 'undefined') {
      window.dispatchEvent(
        new CustomEvent('go_ai_hub_lessons_updated', {
          detail: { id: newLesson.id, updates: newLesson }
        })
      );
    }
  };

  const handleDeleteLesson = (lessonId: string) => {
    if (!inEditMode) return;
    deleteLesson(lessonId);

    if (typeof window !== 'undefined') {
      window.dispatchEvent(
        new CustomEvent('go_ai_hub_lessons_updated', {
          detail: { deletedId: lessonId }
        })
      );
    }

    showToast('Video card deleted', 'info');
  };

  const handleAddNewVideo = () => {
    const newId = `lesson-${Date.now()}`;
    const defaultCat = selectedCategory !== 'All' ? (selectedCategory as LessonItem['category']) : 'Setup';

    setSelectedVideo({
      id: newId,
      title: '',
      description: '',
      duration: '8 min',
      category: defaultCat,
      youtubeId: '',
      thumbnailUrl: '',
      channel: 'Go AI Hub Masterclasses',
      views: 'New',
      keyOutcomes: [],
      isEditMode: true,
      isNew: true,
      onAddLesson: (newLesson: LessonItem) => {
        handleAddNewLesson(newLesson);
      }
    });
    setIsVideoModalOpen(true);
  };

  const filteredLessons = parentLessons.filter((lesson) => {
    const matchesSearch =
      lesson.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      lesson.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      lesson.tools.some((tool) => tool.toLowerCase().includes(searchQuery.toLowerCase()));

    const matchesCategory =
      selectedCategory === 'All' ||
      lesson.category.toLowerCase() === selectedCategory.toLowerCase();

    const matchesLevel =
      selectedLevel === 'All' || lesson.level.toLowerCase() === selectedLevel.toLowerCase();

    return matchesSearch && matchesCategory && matchesLevel;
  });

  const handleOpenLesson = (lesson: LessonItem) => {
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
      isEditMode: inEditMode,
      onSave: (updates) => {
        handleUpdateLesson(lesson.id, updates);
      },
      onDelete: inEditMode ? () => handleDeleteLesson(lesson.id) : undefined
    });
    setIsVideoModalOpen(true);
  };

  return (
    <div className="min-h-screen py-12 surface-page">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {inEditMode && (
          <div className="mb-6 surface-raised border border-hairline rounded-xl px-4 sm:px-6 py-3 flex items-center justify-between gap-3 text-xs">
            <div className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent)] shrink-0" />
              <span className="font-medium text-primary">Interactive edit mode:</span>
              <span className="text-secondary hidden sm:inline">
                Click any eyebrow, title, or description to edit page copy. Click a video card to edit details or &ldquo;Add video&rdquo; to create a new module.
              </span>
            </div>
            <span className="text-[11px] font-medium px-2 py-0.5 rounded-md border bg-accent-subtle shrink-0">
              Live preview
            </span>
          </div>
        )}

        {/* Header */}
        <div className="pb-8 border-b border-hairline space-y-2">
          <div className="font-mono text-xs text-muted flex items-center gap-1.5">
            <span className="tabular-nums">01</span>
            <span>·</span>
            <EditableElement
              isEditMode={inEditMode}
              value={homeContent.learnKicker || t.learnKicker}
              onSave={(val) => updateHomeContent({ learnKicker: val })}
              label="section eyebrow"
              as="span"
              className="inline-block"
            />
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4">
            <EditableElement
              isEditMode={inEditMode}
              value={homeContent.learnTitle || t.learnTitle}
              onSave={(val) => updateHomeContent({ learnTitle: val })}
              label="main title"
              as="h1"
              className="text-3xl sm:text-4xl font-medium tracking-[-0.025em] text-primary block leading-tight"
            />
            {inEditMode && (
              <AdminAddButton
                onClick={handleAddNewVideo}
                label="Add video"
                title="Add new video module"
              />
            )}
          </div>

          <div>
            <EditableElement
              isEditMode={inEditMode}
              multiline
              value={homeContent.learnSubtitle || t.learnSubtitle}
              onSave={(val) => updateHomeContent({ learnSubtitle: val })}
              label="description text"
              as="p"
              className="text-sm sm:text-base text-secondary mt-1 max-w-2xl block leading-relaxed"
            />
          </div>
        </div>

        {/* Curriculum Summary Card */}
        <div className="mt-8 surface-card rounded-2xl border border-hairline p-6 sm:p-7 shadow-card flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-1.5 flex-1">
            <div className="font-mono text-xs text-accent">
              <EditableElement
                isEditMode={inEditMode}
                value={homeContent.certTrackerTitle || t.certTrackerTitle}
                onSave={(val) => updateHomeContent({ certTrackerTitle: val })}
                label="curriculum title"
                as="span"
                className="inline-block"
              />
            </div>
            <EditableElement
              isEditMode={inEditMode}
              value={homeContent.certLevel || t.certLevel}
              onSave={(val) => updateHomeContent({ certLevel: val })}
              label="curriculum level"
              as="h3"
              className="text-xl sm:text-2xl font-medium tracking-[-0.02em] text-primary block"
            />
            <EditableElement
              isEditMode={inEditMode}
              multiline
              value={homeContent.certDesc || t.certDesc}
              onSave={(val) => updateHomeContent({ certDesc: val })}
              label="curriculum description"
              as="p"
              className="text-xs sm:text-sm text-secondary max-w-md block leading-relaxed"
            />
          </div>

          <div className="surface-raised px-5 py-4 rounded-xl border border-hairline flex items-center gap-6 shrink-0 tabular-nums">
            <div>
              <EditableElement
                isEditMode={inEditMode}
                value={homeContent.certCompletedCount || String(parentLessons.length)}
                onSave={(val) => updateHomeContent({ certCompletedCount: val })}
                label="module count"
                as="p"
                className="text-2xl font-medium text-primary block"
              />
              <EditableElement
                isEditMode={inEditMode}
                value={homeContent.completedLabel || t.completedLabel}
                onSave={(val) => updateHomeContent({ completedLabel: val })}
                label="modules label"
                as="p"
                className="text-xs text-muted block"
              />
            </div>
            <div className="h-8 w-px bg-[var(--border-hairline)]" />
            <div>
              <EditableElement
                isEditMode={inEditMode}
                value={homeContent.certTotalXp || String(tracks.length)}
                onSave={(val) => updateHomeContent({ certTotalXp: val })}
                label="track count"
                as="p"
                className="text-2xl font-medium text-accent block"
              />
              <EditableElement
                isEditMode={inEditMode}
                value={homeContent.totalXpLabel || t.totalXpLabel}
                onSave={(val) => updateHomeContent({ totalXpLabel: val })}
                label="tracks label"
                as="p"
                className="text-xs text-muted block"
              />
            </div>
          </div>
        </div>

        {/* Filter & Search Bar */}
        <div className="mt-6 surface-card rounded-2xl border border-hairline p-4 sm:p-5 shadow-card space-y-4">
          <div className="flex flex-col sm:flex-row items-center gap-3">
            <div className="relative flex-1 w-full">
              <Search className="w-4 h-4 text-muted absolute left-3 top-1/2 -translate-y-1/2" strokeWidth={1.5} />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={t.searchModulesPlaceholder}
                className="w-full h-10 pl-9 pr-4 rounded-lg border border-hairline-strong surface-page text-xs sm:text-sm text-primary focus:outline-none focus:border-[var(--accent)]"
              />
            </div>

            <div className="flex items-center gap-2 w-full sm:w-auto">
              <span className="text-xs font-medium text-muted shrink-0">{t.levelLabel}</span>
              <select
                value={selectedLevel}
                onChange={(e) => setSelectedLevel(e.target.value)}
                className="h-10 px-3 rounded-lg border border-hairline-strong surface-page text-xs font-medium text-primary focus:outline-none focus:border-[var(--accent)] cursor-pointer"
              >
                {levels.map((lvl) => (
                  <option key={lvl.key} value={lvl.key}>
                    {lvl.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="pt-3 border-t border-hairline flex items-center gap-2 overflow-x-auto no-scrollbar">
            <span className="text-xs font-medium text-muted shrink-0 mr-1">{t.trackLabel}</span>
            {categories.map((cat) => {
              const active = selectedCategory === cat.key;
              return (
                <button
                  key={cat.key}
                  type="button"
                  onClick={() => setSelectedCategory(cat.key)}
                  className={`h-8 px-3 rounded-lg text-xs font-medium transition-colors shrink-0 cursor-pointer ${
                    active ? 'bg-accent text-[var(--accent-fg)]' : 'btn-secondary'
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Modules Grid */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredLessons.map((lesson) => (
            <VideoCard
              key={lesson.id}
              lesson={lesson}
              isEditMode={inEditMode}
              onOpen={() => handleOpenLesson(lesson)}
              onUpdate={handleUpdateLesson}
              onDelete={inEditMode ? handleDeleteLesson : undefined}
            />
          ))}
        </div>
      </div>
    </div>
  );
};
