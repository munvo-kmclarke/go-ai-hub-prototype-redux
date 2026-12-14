import React, { useState } from 'react';
import { LessonItem } from '../types';
import { Play, Edit3, Trash2 } from 'lucide-react';
import { useApp } from '../context/AppContext';

export interface VideoCardProps {
  lesson: LessonItem;
  isEditMode?: boolean;
  onOpen?: (lesson: LessonItem) => void;
  onUpdate?: (lessonId: string, updates: Partial<LessonItem>) => void;
  onDelete?: (lessonId: string) => void;
}

export const VideoCard: React.FC<VideoCardProps> = ({
  lesson,
  isEditMode = false,
  onOpen,
  onUpdate,
  onDelete
}) => {
  const { t, setSelectedVideo, setIsVideoModalOpen } = useApp();
  const [imgError, setImgError] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(false);

  const resolvedThumbnail = !imgError && lesson.thumbnailUrl
    ? lesson.thumbnailUrl
    : lesson.youtubeId
    ? `https://img.youtube.com/vi/${lesson.youtubeId}/hqdefault.jpg`
    : '';

  const handleClick = () => {
    if (onOpen) {
      onOpen(lesson);
      return;
    }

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
        if (onUpdate) {
          onUpdate(lesson.id, updates);
        }
      },
      onDelete: onDelete ? () => onDelete(lesson.id) : undefined
    });
    setIsVideoModalOpen(true);
  };

  return (
    <div
      onClick={handleClick}
      className={`group surface-card rounded-2xl border overflow-hidden shadow-card transition-colors duration-150 ease-unslop cursor-pointer flex flex-col justify-between ${
        isEditMode
          ? 'border-[var(--accent-subtle-border)] hover:border-[var(--accent)]'
          : 'border-hairline hover:border-hairline-strong'
      }`}
    >
      <div>
        {/* Thumbnail */}
        <div className="relative h-44 bg-[#141415] p-3.5 flex flex-col justify-between overflow-hidden">
          {resolvedThumbnail && (
            <img
              src={resolvedThumbnail}
              alt={lesson.title}
              key={resolvedThumbnail}
              className="absolute inset-0 w-full h-full object-cover opacity-80 group-hover:opacity-95 transition-opacity duration-150 ease-unslop"
              onError={() => {
                if (!imgError && lesson.youtubeId) {
                  setImgError(true);
                }
              }}
            />
          )}

          <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-black/25 pointer-events-none" />

          {isEditMode && (
            <div className="absolute top-2.5 left-2.5 z-20 flex items-center gap-1.5 bg-black/80 text-white text-[11px] font-medium px-2.5 py-1 rounded-md border border-white/15 group-hover:bg-[var(--accent)] transition-colors whitespace-nowrap">
              <Edit3 className="w-3 h-3" strokeWidth={1.5} />
              <span>Click to edit</span>
            </div>
          )}

          {isEditMode && onDelete && (
            <div
              className="absolute top-2.5 right-2.5 z-30"
              onClick={(e) => e.stopPropagation()}
            >
              {confirmDelete ? (
                <div className="flex items-center gap-1.5 surface-card border border-[var(--negative-border)] px-2 py-1 rounded-lg shadow-float animate-unslop-enter">
                  <span className="text-[11px] font-medium text-[var(--negative)]">
                    Delete?
                  </span>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      onDelete(lesson.id);
                    }}
                    className="px-2 py-0.5 rounded-md text-[11px] font-medium bg-[var(--negative)] text-white cursor-pointer"
                  >
                    Yes
                  </button>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      setConfirmDelete(false);
                    }}
                    className="btn-secondary px-2 py-0.5 rounded-md text-[11px] font-medium cursor-pointer"
                  >
                    No
                  </button>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setConfirmDelete(true);
                  }}
                  className="p-1.5 rounded-lg bg-black/80 hover:bg-[var(--negative)] text-white border border-white/15 transition-colors cursor-pointer flex items-center gap-1 text-[11px] font-medium"
                  title="Delete module"
                  aria-label="Delete module"
                >
                  <Trash2 className="w-3.5 h-3.5" strokeWidth={1.5} />
                </button>
              )}
            </div>
          )}

          {/* Category & Duration Row */}
          <div className={`relative z-10 flex items-center justify-between ${isEditMode ? 'mt-7' : ''}`}>
            <span className="text-[11px] font-medium text-white bg-black/65 px-2 py-0.5 rounded-md">
              {lesson.category}
            </span>
            <span className="text-[11px] font-mono tabular-nums text-white bg-black/65 px-2 py-0.5 rounded-md">
              {lesson.duration}
            </span>
          </div>

          {/* Center Play Button */}
          <div className="relative z-10 self-center">
            <div className="w-11 h-11 rounded-xl bg-black/70 border border-white/25 group-hover:bg-[var(--accent)] group-hover:border-transparent text-white flex items-center justify-center transition-colors duration-150 ease-unslop">
              <Play className="w-4 h-4 fill-current ml-0.5" strokeWidth={1.5} />
            </div>
          </div>

          {/* Level */}
          <div className="relative z-10 flex items-center justify-between text-[11px] text-white/90">
            <span className="bg-black/65 px-2 py-0.5 rounded-md font-medium">
              {lesson.level}
            </span>
            {lesson.views && (
              <span className="bg-black/65 px-2 py-0.5 rounded-md font-mono tabular-nums">
                {lesson.views}
              </span>
            )}
          </div>
        </div>

        {/* Body */}
        <div className="p-5">
          <h3 className="text-base font-medium text-primary group-hover:text-accent transition-colors leading-snug mb-1.5 line-clamp-2">
            {lesson.title}
          </h3>
          <p className="text-xs text-secondary leading-relaxed line-clamp-3">
            {lesson.description}
          </p>

          {lesson.tools && lesson.tools.length > 0 && (
            <div className="mt-3.5 flex flex-wrap gap-1.5">
              {lesson.tools.map((item) => (
                <span
                  key={item}
                  className="text-[11px] font-medium text-secondary surface-raised border border-hairline px-2 py-0.5 rounded-md"
                >
                  {item}
                </span>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Footer */}
      <div className="px-5 py-3.5 border-t border-hairline flex items-center justify-between">
        <span className="text-xs font-medium text-accent group-hover:underline">
          {t.startLessonBtn || 'Watch module'}
        </span>
        {isEditMode && onDelete ? (
          <span className="text-[11px] font-medium text-[var(--negative)] flex items-center gap-1">
            <Trash2 className="w-3 h-3" strokeWidth={1.5} />
            <span>Deletable</span>
          </span>
        ) : (
          <span className="text-[11px] font-mono text-muted tabular-nums">
            {lesson.level}
          </span>
        )}
      </div>
    </div>
  );
};
