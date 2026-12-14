import React, { useState, useEffect, useRef, useMemo } from 'react';
import { useApp } from '../context/AppContext';
import { VideoCardData, LessonItem } from '../types';
import {
  X,
  Play,
  CheckCircle2,
  Save,
  Check,
  Edit3,
  Youtube,
  Plus,
  PlusCircle,
  RefreshCw,
  Trash2,
  ChevronDown,
  Tag
} from 'lucide-react';
import { EditableElement } from './EditableElement';

interface PresetVideo {
  label: string;
  id: string;
  title: string;
  duration: string;
  category: string;
}

const PRESET_VIDEOS: PresetVideo[] = [
  {
    label: 'Gemini in Workspace (Official)',
    id: 'b4bK_iKq2dY',
    title: 'Gemini for Google Workspace: Complete Deep Dive for Teams',
    duration: '12 min',
    category: 'Workspace'
  },
  {
    label: 'Enterprise Prompting 101',
    id: 'kCc8FmEb1nY',
    title: '5 Steps to Enterprise Prompting & Grounded Workflows',
    duration: '8 min',
    category: 'Creative'
  },
  {
    label: 'NotebookLM Research Lab',
    id: 'G0IBwt2828I',
    title: 'Automating Client Research & Brief Synthesis with NotebookLM',
    duration: '10 min',
    category: 'Research'
  },
  {
    label: 'Enterprise Setup & Privacy',
    id: 'b4bK_iKq2dY',
    title: '5 Steps to Set Up Your Gemini Enterprise for Success',
    duration: '6 min',
    category: 'Setup'
  }
];

export function extractYouTubeId(url: string): string {
  if (!url) return '';
  const trimmed = url.trim();
  if (/^[a-zA-Z0-9_-]{11}$/.test(trimmed)) return trimmed;
  const vMatch = trimmed.match(/[?&]v=([a-zA-Z0-9_-]{11})/);
  if (vMatch) return vMatch[1];
  const shortMatch = trimmed.match(/youtu\.be\/([a-zA-Z0-9_-]{11})/);
  if (shortMatch) return shortMatch[1];
  const embedMatch = trimmed.match(/youtube\.com\/embed\/([a-zA-Z0-9_-]{11})/);
  if (embedMatch) return embedMatch[1];
  const shortsMatch = trimmed.match(/youtube\.com\/shorts\/([a-zA-Z0-9_-]{11})/);
  if (shortsMatch) return shortsMatch[1];
  return '';
}

export interface VideoPlayerModalProps {
  video?: VideoCardData | null;
  isOpen?: boolean;
  onClose?: () => void;
  onSave?: (updates: Partial<LessonItem>) => void;
  isEditMode?: boolean;
}

export const VideoPlayerModal: React.FC<VideoPlayerModalProps> = ({
  video: propVideo,
  isOpen: propIsOpen,
  onClose: propOnClose,
  onSave: propOnSave,
  isEditMode: propIsEditMode
}) => {
  const {
    isVideoModalOpen: contextIsOpen,
    setIsVideoModalOpen,
    selectedVideo: contextVideo,
    setSelectedVideo,
    t,
    currentPath,
    showToast,
    updateLesson,
    addLesson,
    tracks,
    addTrack
  } = useApp();

  const activeVideo = propVideo !== undefined ? propVideo : contextVideo;
  const isModalOpen = propIsOpen !== undefined ? propIsOpen : contextIsOpen;
  const isEditMode = Boolean(
    propIsEditMode ?? (activeVideo?.isEditMode || currentPath === '/site-administration')
  );

  // Video State
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [duration, setDuration] = useState('8 min');
  const [category, setCategory] = useState('Setup');
  const [youtubeId, setYoutubeId] = useState('');
  const [thumbnailUrl, setThumbnailUrl] = useState('');
  const [streamPrompt, setStreamPrompt] = useState('');
  const [outcomesTitle, setOutcomesTitle] = useState('');
  const [keyOutcomes, setKeyOutcomes] = useState<string[]>([]);

  // Track dropdown & new track state
  const [isAddingNewTrack, setIsAddingNewTrack] = useState(false);
  const [newTrackName, setNewTrackName] = useState('');

  // YouTube Popover State
  const [showYoutubeBox, setShowYoutubeBox] = useState(false);
  const [youtubeUrlInput, setYoutubeUrlInput] = useState('');
  const [isLoadingYoutube, setIsLoadingYoutube] = useState(false);

  // Key Outcomes Inline Editing
  const [editingOutcomeIndex, setEditingOutcomeIndex] = useState<number | null>(null);
  const [tempOutcomeText, setTempOutcomeText] = useState('');

  // Video playing state
  const [isPlaying, setIsPlaying] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(false);

  const initializedVideoKeyRef = useRef<string | null>(null);

  const availableTracks = useMemo(() => {
    const baseTracks = ['Setup', 'Workspace', 'Creative', 'Research', 'Workflow'];
    return Array.from(new Set([...baseTracks, ...(tracks || []), ...(category ? [category] : [])]));
  }, [tracks, category]);

  const closeModal = () => {
    initializedVideoKeyRef.current = null;
    setEditingOutcomeIndex(null);
    setTempOutcomeText('');
    setConfirmDelete(false);
    setIsAddingNewTrack(false);
    setNewTrackName('');
    if (propOnClose) {
      propOnClose();
    } else {
      setIsVideoModalOpen(false);
    }
  };

  useEffect(() => {
    if (!isModalOpen || !activeVideo) {
      initializedVideoKeyRef.current = null;
      setEditingOutcomeIndex(null);
      setTempOutcomeText('');
      setIsPlaying(false);
      return;
    }

    const videoKey = activeVideo.isNew
      ? `new-${activeVideo.id || 'draft'}`
      : `${activeVideo.id || activeVideo.youtubeId || 'video'}`;

    if (initializedVideoKeyRef.current === videoKey) {
      return;
    }

    initializedVideoKeyRef.current = videoKey;

    const isNew = Boolean(activeVideo.isNew);

    if (isNew) {
      setTitle(activeVideo.title || '');
      setDescription(activeVideo.description || '');
      setDuration(activeVideo.duration || '8 min');
      setCategory(activeVideo.category || 'Setup');
      setYoutubeId(activeVideo.youtubeId || '');
      setThumbnailUrl(activeVideo.thumbnailUrl || '');
      setYoutubeUrlInput(
        activeVideo.youtubeId ? `https://www.youtube.com/watch?v=${activeVideo.youtubeId}` : ''
      );
      setStreamPrompt(
        t.videoPlayerStreamPrompt || 'Ready to stream masterclass · Interactive practice included'
      );
      setOutcomesTitle(t.videoPlayerKeyOutcomes || 'Masterclass key outcomes');

      const initialOutcomes =
        activeVideo.keyOutcomes && activeVideo.keyOutcomes.length > 0 ? activeVideo.keyOutcomes : [];
      setKeyOutcomes(initialOutcomes);

      setShowYoutubeBox(true);
      setEditingOutcomeIndex(null);
      setTempOutcomeText('');
      setIsPlaying(false);
      return;
    }

    setTitle(activeVideo.title || '');
    setDescription(
      activeVideo.description ||
        `Produced by ${activeVideo.channel || 'Go AI Hub Creative & Strategy Lab'}. Verified for enterprise agency best practices.`
    );
    setDuration(activeVideo.duration || '8 min');
    setCategory(activeVideo.category || 'Setup');
    setYoutubeId(activeVideo.youtubeId || 'b4bK_iKq2dY');
    setThumbnailUrl(
      activeVideo.thumbnailUrl ||
        (activeVideo.youtubeId ? `https://img.youtube.com/vi/${activeVideo.youtubeId}/hqdefault.jpg` : '')
    );
    setYoutubeUrlInput(
      activeVideo.youtubeId
        ? `https://www.youtube.com/watch?v=${activeVideo.youtubeId}`
        : 'https://www.youtube.com/watch?v=b4bK_iKq2dY'
    );
    setStreamPrompt(
      t.videoPlayerStreamPrompt || 'Ready to stream masterclass · Interactive practice included'
    );
    setOutcomesTitle(t.videoPlayerKeyOutcomes || 'Masterclass key outcomes');

    const defaultOutcomes = [
      'Step-by-step workflow setup',
      'Client data guardrails & safety rules',
      'Tested prompt templates included',
      'Certificate progress tracking'
    ];

    setKeyOutcomes(
      activeVideo.keyOutcomes && activeVideo.keyOutcomes.length > 0
        ? activeVideo.keyOutcomes
        : defaultOutcomes
    );

    setShowYoutubeBox(false);
    setEditingOutcomeIndex(null);
    setTempOutcomeText('');
    setIsPlaying(false);
  }, [isModalOpen, activeVideo, t]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isModalOpen && !isEditMode) {
        closeModal();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isModalOpen, isEditMode]);

  if (!isModalOpen || !activeVideo) return null;

  const persistChanges = (updates: Partial<LessonItem>) => {
    const finalUpdates: Partial<LessonItem> = {
      ...updates,
      isEdited: true
    };

    if (activeVideo?.isNew) {
      if (activeVideo) {
        setSelectedVideo({ ...activeVideo, ...finalUpdates });
      }
      return;
    }

    if (propOnSave) propOnSave(finalUpdates);
    if (activeVideo?.onSave) activeVideo.onSave(finalUpdates);

    if (activeVideo?.id) {
      updateLesson(activeVideo.id, finalUpdates);
    }

    if (activeVideo) {
      setSelectedVideo({ ...activeVideo, ...finalUpdates });
    }

    if (typeof window !== 'undefined') {
      window.dispatchEvent(
        new CustomEvent('go_ai_hub_lessons_updated', {
          detail: { id: activeVideo?.id, updates: finalUpdates }
        })
      );
    }
  };

  const handleSaveYoutubeUrl = async () => {
    const cleanUrl = youtubeUrlInput.trim();
    if (!cleanUrl) {
      showToast('Enter a YouTube video URL', 'warning');
      return;
    }

    const extractedId = extractYouTubeId(cleanUrl);
    if (!extractedId) {
      showToast('Could not extract a valid YouTube video ID from URL', 'error');
      return;
    }

    setIsLoadingYoutube(true);
    let resolvedTitle = '';
    let resolvedAuthor = '';
    let resolvedThumbnail = `https://img.youtube.com/vi/${extractedId}/hqdefault.jpg`;

    const matchedPreset = PRESET_VIDEOS.find((p) => p.id === extractedId);

    try {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 2800);
      const ytRes = await fetch(
        `https://www.youtube.com/oembed?url=${encodeURIComponent(
          `https://www.youtube.com/watch?v=${extractedId}`
        )}&format=json`,
        { signal: controller.signal }
      );
      clearTimeout(timeoutId);
      if (ytRes.ok) {
        const data = await ytRes.json();
        if (data.title) resolvedTitle = data.title;
        if (data.author_name) resolvedAuthor = data.author_name;
        if (data.thumbnail_url) resolvedThumbnail = data.thumbnail_url;
      }
    } catch {
      try {
        const controller2 = new AbortController();
        const timeoutId2 = setTimeout(() => controller2.abort(), 2000);
        const res2 = await fetch(
          `https://noembed.com/embed?url=${encodeURIComponent(
            `https://www.youtube.com/watch?v=${extractedId}`
          )}`,
          { signal: controller2.signal }
        );
        clearTimeout(timeoutId2);
        if (res2.ok) {
          const data2 = await res2.json();
          if (data2.title) resolvedTitle = data2.title;
          if (data2.author_name) resolvedAuthor = data2.author_name;
          if (data2.thumbnail_url) resolvedThumbnail = data2.thumbnail_url;
        }
      } catch {
        // Fallback below
      }
    }

    if (!resolvedTitle) {
      if (matchedPreset) {
        resolvedTitle = matchedPreset.title;
      } else if (cleanUrl.toLowerCase().includes('gemini')) {
        resolvedTitle = 'Gemini Enterprise & Google Workspace Advanced Masterclass';
      } else if (cleanUrl.toLowerCase().includes('prompt')) {
        resolvedTitle = 'Mastering Enterprise Prompt Engineering for Agency Work';
      } else {
        resolvedTitle = `Masterclass: YouTube Video (${extractedId})`;
      }
    }

    const resolvedDescription = `Official training video on "${resolvedTitle}". Presented by ${
      resolvedAuthor || 'Go AI Hub Enterprise Lab'
    }. Covers workflow setup, client confidentiality rules, and tested prompt templates.`;

    const calcDurationMinutes = matchedPreset
      ? matchedPreset.duration
      : `${(extractedId.charCodeAt(0) % 8) + 6} min`;
    const resolvedCat = matchedPreset ? matchedPreset.category : category;

    setTitle(resolvedTitle);
    setDescription(resolvedDescription);
    setDuration(calcDurationMinutes);
    setYoutubeId(extractedId);
    setThumbnailUrl(resolvedThumbnail);
    if (matchedPreset) {
      setCategory(resolvedCat);
    }

    persistChanges({
      title: resolvedTitle,
      description: resolvedDescription,
      duration: calcDurationMinutes,
      category: resolvedCat as any,
      youtubeId: extractedId,
      thumbnailUrl: resolvedThumbnail,
      keyTakeaways: keyOutcomes
    });

    setIsLoadingYoutube(false);
    setShowYoutubeBox(false);

    showToast('YouTube video saved and synced to card', 'success');
  };

  const handleSaveOutcome = (idx: number) => {
    const trimmed = tempOutcomeText.trim();
    if (trimmed) {
      const updated = [...keyOutcomes];
      updated[idx] = trimmed;
      setKeyOutcomes(updated);
      persistChanges({ keyTakeaways: updated });
    } else {
      const updated = keyOutcomes.filter((_, i) => i !== idx);
      setKeyOutcomes(updated);
      persistChanges({ keyTakeaways: updated });
    }
    setEditingOutcomeIndex(null);
    setTempOutcomeText('');
  };

  const handleCancelOutcome = (idx: number) => {
    if (!keyOutcomes[idx] || !keyOutcomes[idx].trim()) {
      const updated = keyOutcomes.filter((_, i) => i !== idx);
      setKeyOutcomes(updated);
    }
    setEditingOutcomeIndex(null);
    setTempOutcomeText('');
  };

  const handleDeleteOutcome = (idx: number, e: React.MouseEvent) => {
    e.stopPropagation();
    const updated = keyOutcomes.filter((_, i) => i !== idx);
    setKeyOutcomes(updated);
    if (editingOutcomeIndex === idx) {
      setEditingOutcomeIndex(null);
      setTempOutcomeText('');
    } else if (editingOutcomeIndex !== null && editingOutcomeIndex > idx) {
      setEditingOutcomeIndex(editingOutcomeIndex - 1);
    }
    persistChanges({ keyTakeaways: updated });
  };

  const handleAddNewOutcome = () => {
    const newIdx = keyOutcomes.length;
    setKeyOutcomes((prev) => [...prev, '']);
    setTempOutcomeText('');
    setEditingOutcomeIndex(newIdx);
  };

  const handleSaveNewTrack = () => {
    const trimmed = newTrackName.trim();
    if (!trimmed) {
      showToast('Enter a track name', 'warning');
      return;
    }

    const savedTrack = addTrack(trimmed);
    const finalTrack = savedTrack || trimmed;

    setCategory(finalTrack);
    persistChanges({ category: finalTrack });

    setIsAddingNewTrack(false);
    setNewTrackName('');
    showToast(`Track "${finalTrack}" added and saved`, 'success');
  };

  const handleTrackChange = (selectedVal: string) => {
    if (selectedVal === '__NEW_TRACK__') {
      setIsAddingNewTrack(true);
      setNewTrackName('');
    } else {
      setCategory(selectedVal);
      persistChanges({ category: selectedVal });
      showToast(`Track set to "${selectedVal}"`, 'info');
    }
  };

  const handleSaveAndClose = () => {
    let finalYoutubeId = youtubeId;
    let finalThumbnail =
      thumbnailUrl || (youtubeId ? `https://img.youtube.com/vi/${youtubeId}/hqdefault.jpg` : '');

    if (showYoutubeBox && youtubeUrlInput.trim()) {
      const ext = extractYouTubeId(youtubeUrlInput.trim());
      if (ext) {
        finalYoutubeId = ext;
        finalThumbnail = `https://img.youtube.com/vi/${ext}/hqdefault.jpg`;
      }
    }

    let finalKeyOutcomes = [...keyOutcomes];
    if (editingOutcomeIndex !== null && tempOutcomeText.trim()) {
      finalKeyOutcomes[editingOutcomeIndex] = tempOutcomeText.trim();
    }
    finalKeyOutcomes = finalKeyOutcomes.map((k) => k.trim()).filter(Boolean);

    if (activeVideo?.isNew) {
      const finalTitle =
        title.trim() || (finalYoutubeId ? `Masterclass Video (${finalYoutubeId})` : 'New Video Masterclass');
      const finalDescription =
        description.trim() ||
        'Masterclass overview, practical agency application, and tested workflow guardrails.';
      const finalCategory = (category as any) || 'Setup';

      const newLesson: LessonItem = {
        id: activeVideo.id || `lesson-${Date.now()}`,
        title: finalTitle,
        description: finalDescription,
        duration: duration || '8 min',
        category: finalCategory,
        level: 'Beginner',
        views: 'New',
        youtubeId: finalYoutubeId,
        thumbnailUrl: finalThumbnail,
        keyTakeaways: finalKeyOutcomes.length > 0 ? finalKeyOutcomes : ['Step-by-step workflow setup'],
        tools: ['Gemini Enterprise'],
        isEdited: true,
        isCustom: true
      };

      if (activeVideo.onAddLesson) {
        activeVideo.onAddLesson(newLesson);
      } else {
        addLesson(newLesson);
      }

      closeModal();
      showToast('Video masterclass added to Learn page', 'success');
      return;
    }

    persistChanges({
      title,
      description,
      duration,
      category: category as any,
      youtubeId: finalYoutubeId,
      thumbnailUrl: finalThumbnail,
      keyTakeaways: finalKeyOutcomes
    });

    closeModal();
    showToast('Video masterclass changes saved', 'success');
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-black/75 animate-unslop-enter"
      onClick={() => {
        if (!isEditMode) closeModal();
      }}
    >
      <div
        className="bg-[#19191B] text-[#EDEDED] rounded-[18px] max-w-3xl w-full max-h-[92vh] overflow-y-auto shadow-float border border-white/12 p-5 sm:p-7 pt-14 sm:pt-16 relative"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Left Tags */}
        <div className="absolute top-4 left-5 z-40 flex items-center gap-2">
          <span className="text-[11px] font-medium text-white bg-accent px-2.5 py-1 rounded-md">
            {t.videoBadge || 'Video'}
          </span>
          {activeVideo?.isNew && (
            <span className="text-[11px] font-medium text-[#4CC38A] bg-[#4CC38A]/12 border border-[#4CC38A]/25 px-2.5 py-1 rounded-md">
              New masterclass
            </span>
          )}
          {isEditMode ? (
            isAddingNewTrack ? (
              <div
                onClick={(e) => e.stopPropagation()}
                className="flex items-center gap-1.5 bg-[#232325] border border-white/20 rounded-lg px-2 py-1"
              >
                <span className="text-xs font-medium text-[#A1A1A6] shrink-0">New track</span>
                <input
                  type="text"
                  autoFocus
                  value={newTrackName}
                  onChange={(e) => setNewTrackName(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                      e.preventDefault();
                      handleSaveNewTrack();
                    } else if (e.key === 'Escape') {
                      e.preventDefault();
                      setIsAddingNewTrack(false);
                      setNewTrackName('');
                    }
                  }}
                  placeholder="Workflow"
                  className="bg-[#0F0F10] border border-white/15 focus:border-[var(--accent)] rounded-md px-2 py-0.5 text-xs text-white placeholder-[#85858B] focus:outline-none w-28 sm:w-32"
                />
                <button
                  type="button"
                  onClick={handleSaveNewTrack}
                  className="btn-primary px-2 py-0.5 rounded-md text-xs font-medium cursor-pointer"
                  title="Save track"
                >
                  Save
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setIsAddingNewTrack(false);
                    setNewTrackName('');
                  }}
                  className="p-1 rounded-md text-[#85858B] hover:text-white transition-colors cursor-pointer"
                  title="Cancel"
                >
                  <X className="w-3.5 h-3.5" strokeWidth={1.5} />
                </button>
              </div>
            ) : (
              <div
                onClick={(e) => e.stopPropagation()}
                className="flex items-center gap-1.5 bg-[#232325] border border-white/15 rounded-lg px-2.5 py-1"
              >
                <span className="text-xs text-[#A1A1A6] shrink-0">Track</span>
                <div className="relative flex items-center">
                  <select
                    aria-label="Select Track"
                    value={category}
                    onChange={(e) => handleTrackChange(e.target.value)}
                    className="appearance-none bg-transparent text-xs font-medium text-white pr-5 focus:outline-none cursor-pointer"
                  >
                    {availableTracks.map((trk) => (
                      <option key={trk} value={trk} className="bg-[#19191B] text-white">
                        {trk}
                      </option>
                    ))}
                    <option disabled className="bg-[#19191B] text-[#85858B]">
                      ──────────
                    </option>
                    <option value="__NEW_TRACK__" className="bg-[#19191B] text-[#4CC38A]">
                      + New track
                    </option>
                  </select>
                  <ChevronDown
                    className="w-3.5 h-3.5 text-[#A1A1A6] pointer-events-none absolute right-0 top-1/2 -translate-y-1/2"
                    strokeWidth={1.5}
                  />
                </div>
              </div>
            )
          ) : (
            <span className="text-xs text-[#A1A1A6] bg-[#232325] px-2.5 py-1 rounded-md inline-flex items-center gap-1.5 border border-white/10">
              <span>Track:</span>
              <span className="text-white font-medium">{category}</span>
            </span>
          )}
        </div>

        {/* Top Right Action Buttons */}
        {isEditMode ? (
          <div className="absolute top-3.5 right-4 sm:top-4 sm:right-6 z-40 flex items-center gap-2">
            {activeVideo?.onDelete &&
              (confirmDelete ? (
                <div className="flex items-center gap-1.5 bg-[#232325] border border-[#E5484D]/40 px-2.5 py-1 rounded-lg">
                  <span className="text-xs font-medium text-[#F87171]">Delete video?</span>
                  <button
                    type="button"
                    onClick={() => {
                      if (activeVideo.onDelete) {
                        activeVideo.onDelete(activeVideo.id);
                      }
                      closeModal();
                    }}
                    className="px-2.5 py-1 rounded-md text-xs font-medium bg-[#B91C1C] hover:bg-[#991B1B] text-white transition-colors cursor-pointer"
                    title="Confirm"
                  >
                    Yes
                  </button>
                  <button
                    type="button"
                    onClick={() => setConfirmDelete(false)}
                    className="px-2 py-1 rounded-md text-xs font-medium bg-white/10 hover:bg-white/15 text-[#EDEDED] transition-colors cursor-pointer"
                    title="Cancel"
                  >
                    No
                  </button>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => setConfirmDelete(true)}
                  className="inline-flex items-center gap-1.5 h-8 px-3 rounded-lg text-xs font-medium bg-[#E5484D]/15 hover:bg-[#B91C1C] text-[#F87171] hover:text-white border border-[#E5484D]/30 transition-colors cursor-pointer"
                  title="Delete this video card"
                >
                  <Trash2 className="w-3.5 h-3.5" strokeWidth={1.5} />
                  <span className="hidden sm:inline">Delete</span>
                </button>
              ))}
            <button
              type="button"
              onClick={handleSaveAndClose}
              className="btn-primary inline-flex items-center gap-1.5 h-8 px-3.5 rounded-lg text-xs font-medium cursor-pointer"
              title="Save changes and close modal"
            >
              <Save className="w-3.5 h-3.5" strokeWidth={1.5} />
              <span>Save & close</span>
            </button>
            <button
              type="button"
              onClick={closeModal}
              className="w-8 h-8 rounded-lg flex items-center justify-center text-[#A1A1A6] hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
              aria-label="Close"
              title="Close"
            >
              <X className="w-4 h-4" strokeWidth={1.5} />
            </button>
          </div>
        ) : (
          <button
            type="button"
            onClick={closeModal}
            className="absolute top-4 right-4 sm:top-4 sm:right-5 z-30 w-8 h-8 rounded-lg flex items-center justify-center text-[#A1A1A6] hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
            aria-label="Close"
            title="Close"
          >
            <X className="w-4 h-4" strokeWidth={1.5} />
          </button>
        )}

        {/* Video Player Container */}
        <div
          onClick={() => {
            if (isEditMode) {
              setShowYoutubeBox(true);
            } else if (youtubeId) {
              setIsPlaying(true);
            }
          }}
          className={`relative aspect-video rounded-xl bg-[#0F0F10] border overflow-hidden flex items-center justify-center mb-5 ${
            isEditMode
              ? 'cursor-pointer border-[var(--accent)] group/video'
              : 'border-white/12 group/video'
          }`}
        >
          {isPlaying && !isEditMode && youtubeId ? (
            <iframe
              src={`https://www.youtube-nocookie.com/embed/${youtubeId}?autoplay=1&rel=0`}
              title={title}
              className="w-full h-full border-0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          ) : (
            <>
              {(thumbnailUrl || youtubeId) && (
                <img
                  src={thumbnailUrl || `https://img.youtube.com/vi/${youtubeId}/hqdefault.jpg`}
                  alt={title}
                  key={thumbnailUrl || youtubeId}
                  className="absolute inset-0 w-full h-full object-cover opacity-40 group-hover/video:opacity-50 transition-opacity"
                  onError={(e) => {
                    const img = e.target as HTMLImageElement;
                    if (youtubeId && !img.src.includes('hqdefault.jpg')) {
                      img.src = `https://img.youtube.com/vi/${youtubeId}/hqdefault.jpg`;
                    }
                  }}
                />
              )}

              {isEditMode && !showYoutubeBox && (
                <div className="absolute top-3 left-3 z-20 flex items-center gap-1.5 bg-[#19191B] border border-white/15 text-white text-xs font-medium px-3 py-1.5 rounded-lg">
                  <Youtube className="w-4 h-4 text-[#F87171]" strokeWidth={1.5} />
                  <span>
                    {thumbnailUrl || youtubeId
                      ? 'Click video area to update YouTube URL'
                      : 'Click to add YouTube video URL'}
                  </span>
                  <Edit3 className="w-3.5 h-3.5 text-[#A1A1A6] ml-1" strokeWidth={1.5} />
                </div>
              )}

              {!thumbnailUrl && !youtubeId ? (
                <div className="relative z-10 flex flex-col items-center text-center p-6 space-y-2">
                  <div className="w-14 h-14 rounded-xl bg-[#232325] border border-white/15 text-[#F87171] flex items-center justify-center">
                    <Youtube className="w-7 h-7" strokeWidth={1.5} />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-white">Add YouTube video URL</p>
                    <p className="text-xs text-[#A1A1A6] mt-0.5">
                      Paste a link to populate the thumbnail, title, and description.
                    </p>
                  </div>
                </div>
              ) : (
                <div className="relative z-10 flex flex-col items-center text-center p-6 space-y-3">
                  <div className="w-14 h-14 rounded-full bg-accent text-white flex items-center justify-center cursor-pointer transition-colors">
                    <Play className="w-6 h-6 fill-white ml-0.5" strokeWidth={1.5} />
                  </div>
                  <div>
                    <EditableElement
                      isEditMode={isEditMode}
                      value={streamPrompt}
                      onSave={setStreamPrompt}
                      label="stream prompt"
                      as="p"
                      className="text-sm font-medium text-white block"
                    />
                    <div className="flex items-center justify-center gap-1.5 text-xs text-[#A1A1A6] font-mono tabular-nums mt-1">
                      <span>{t.videoPlayerDuration || 'Duration'}</span>
                      <EditableElement
                        isEditMode={isEditMode}
                        value={duration}
                        onSave={(val) => {
                          setDuration(val);
                          persistChanges({ duration: val });
                        }}
                        label="duration value"
                        as="span"
                        className="text-white font-medium inline-block"
                      />
                    </div>
                  </div>
                </div>
              )}
            </>
          )}

          {/* YouTube Popover Box */}
          {showYoutubeBox && (
            <div
              onClick={(e) => e.stopPropagation()}
              className="absolute inset-0 z-40 bg-[#19191B] rounded-xl p-5 sm:p-6 flex flex-col justify-between border border-white/15 overflow-y-auto"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between border-b border-white/10 pb-3">
                  <div className="flex items-center gap-2.5">
                    <div className="w-8 h-8 rounded-lg bg-[#232325] border border-white/12 flex items-center justify-center text-[#F87171]">
                      <Youtube className="w-4 h-4" strokeWidth={1.5} />
                    </div>
                    <div>
                      <h4 className="text-sm font-medium text-white">
                        {activeVideo?.isNew ? 'Add YouTube video' : 'Update YouTube video'}
                      </h4>
                      <p className="text-xs text-[#A1A1A6]">
                        Automatically populates thumbnail, heading, description, and duration.
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => setShowYoutubeBox(false)}
                    className="w-7 h-7 rounded-lg text-[#A1A1A6] hover:text-white hover:bg-white/10 flex items-center justify-center transition-colors cursor-pointer"
                  >
                    <X className="w-4 h-4" strokeWidth={1.5} />
                  </button>
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-medium text-[#A1A1A6] block">
                    YouTube URL or Video ID
                  </label>
                  <div className="relative">
                    <input
                      type="url"
                      autoFocus
                      value={youtubeUrlInput}
                      onChange={(e) => setYoutubeUrlInput(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter') {
                          e.preventDefault();
                          handleSaveYoutubeUrl();
                        }
                        if (e.key === 'Escape') {
                          setShowYoutubeBox(false);
                        }
                      }}
                      placeholder="https://www.youtube.com/watch?v=b4bK_iKq2dY"
                      className="w-full pl-3.5 pr-9 py-2 rounded-lg border border-white/15 bg-[#0F0F10] text-xs text-white focus:outline-none focus:border-[var(--accent)] font-mono"
                    />
                    {youtubeUrlInput && (
                      <button
                        type="button"
                        onClick={() => setYoutubeUrlInput('')}
                        className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#85858B] hover:text-white cursor-pointer"
                      >
                        <X className="w-3.5 h-3.5" strokeWidth={1.5} />
                      </button>
                    )}
                  </div>

                  {extractYouTubeId(youtubeUrlInput) && (
                    <div className="flex items-center gap-3 p-2 bg-[#232325] rounded-lg border border-white/10">
                      <img
                        src={`https://img.youtube.com/vi/${extractYouTubeId(youtubeUrlInput)}/hqdefault.jpg`}
                        alt="Retrieved YouTube thumbnail"
                        className="w-20 h-12 object-cover rounded-md border border-white/10 shrink-0"
                      />
                      <div className="text-xs overflow-hidden">
                        <span className="text-[#4CC38A] font-medium inline-flex items-center gap-1">
                          <Check className="w-3.5 h-3.5" strokeWidth={1.5} /> Thumbnail detected
                        </span>
                        <span className="font-mono text-[#A1A1A6] truncate block">
                          ID: {extractYouTubeId(youtubeUrlInput)}
                        </span>
                      </div>
                    </div>
                  )}
                </div>

                <div>
                  <p className="text-xs font-medium text-[#A1A1A6] mb-1.5">
                    Preset masterclasses
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                    {PRESET_VIDEOS.map((preset) => (
                      <button
                        key={`${preset.id}-${preset.category}`}
                        type="button"
                        onClick={() => {
                          setYoutubeUrlInput(`https://www.youtube.com/watch?v=${preset.id}`);
                        }}
                        className="text-left text-xs bg-[#232325] hover:bg-white/10 text-[#EDEDED] p-2 rounded-lg border border-white/10 transition-colors cursor-pointer flex items-center justify-between gap-2"
                      >
                        <span className="truncate font-medium">{preset.label}</span>
                        <span className="text-[11px] font-mono tabular-nums text-[#A1A1A6] shrink-0">
                          {preset.duration}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-end gap-2 pt-3 border-t border-white/10 mt-3">
                <button
                  type="button"
                  onClick={() => setShowYoutubeBox(false)}
                  className="h-8 px-3 rounded-lg bg-[#232325] hover:bg-white/10 text-xs font-medium text-[#EDEDED] border border-white/10 transition-colors cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  disabled={isLoadingYoutube}
                  onClick={handleSaveYoutubeUrl}
                  className="btn-primary h-8 px-3.5 rounded-lg text-xs font-medium inline-flex items-center gap-1.5 cursor-pointer disabled:opacity-50"
                >
                  {isLoadingYoutube ? (
                    <>
                      <RefreshCw className="w-3.5 h-3.5 animate-spin" strokeWidth={1.5} />
                      <span>Loading video...</span>
                    </>
                  ) : (
                    <>
                      <Check className="w-3.5 h-3.5" strokeWidth={1.5} />
                      <span>Save & populate</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Edit Mode Metadata Bar */}
        {isEditMode && (
          <div className="mb-4 p-3 rounded-xl bg-[#232325] border border-white/10 flex flex-wrap items-center justify-between gap-3 text-xs">
            <div className="flex items-center gap-2">
              <span className="text-[#A1A1A6] font-medium inline-flex items-center gap-1.5 shrink-0">
                <Tag className="w-3.5 h-3.5" strokeWidth={1.5} />
                <span>Track</span>
              </span>
              {isAddingNewTrack ? (
                <div className="flex items-center gap-1.5 bg-[#19191B] border border-white/15 rounded-lg px-2 py-1">
                  <input
                    type="text"
                    autoFocus
                    value={newTrackName}
                    onChange={(e) => setNewTrackName(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') {
                        e.preventDefault();
                        handleSaveNewTrack();
                      } else if (e.key === 'Escape') {
                        setIsAddingNewTrack(false);
                        setNewTrackName('');
                      }
                    }}
                    placeholder="Workflow"
                    className="bg-[#0F0F10] border border-white/15 focus:border-[var(--accent)] rounded-md px-2 py-0.5 text-xs text-white placeholder-[#85858B] focus:outline-none w-32"
                  />
                  <button
                    type="button"
                    onClick={handleSaveNewTrack}
                    className="btn-primary px-2.5 py-0.5 rounded-md text-xs font-medium cursor-pointer"
                  >
                    Add
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setIsAddingNewTrack(false);
                      setNewTrackName('');
                    }}
                    className="p-1 text-[#A1A1A6] hover:text-white transition-colors cursor-pointer"
                    title="Cancel"
                  >
                    <X className="w-3.5 h-3.5" strokeWidth={1.5} />
                  </button>
                </div>
              ) : (
                <div className="flex items-center gap-2">
                  <div className="relative flex items-center">
                    <select
                      aria-label="Track dropdown selection"
                      value={category}
                      onChange={(e) => handleTrackChange(e.target.value)}
                      className="appearance-none bg-[#19191B] border border-white/15 text-white text-xs font-medium pl-3 pr-7 py-1.5 rounded-lg focus:outline-none focus:border-[var(--accent)] cursor-pointer transition-colors"
                    >
                      {availableTracks.map((trk) => (
                        <option key={trk} value={trk} className="bg-[#19191B] text-white">
                          {trk}
                        </option>
                      ))}
                      <option disabled className="bg-[#19191B] text-[#85858B]">
                        ──────────
                      </option>
                      <option value="__NEW_TRACK__" className="bg-[#19191B] text-[#4CC38A]">
                        + New track
                      </option>
                    </select>
                    <ChevronDown
                      className="w-3.5 h-3.5 text-[#A1A1A6] pointer-events-none absolute right-2 top-1/2 -translate-y-1/2"
                      strokeWidth={1.5}
                    />
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setIsAddingNewTrack(true);
                      setNewTrackName('');
                    }}
                    className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-[#19191B] hover:bg-white/10 text-[#EDEDED] border border-white/15 text-xs font-medium transition-colors cursor-pointer"
                    title="Add and save a new track category"
                  >
                    <Plus className="w-3.5 h-3.5" strokeWidth={1.5} />
                    <span>New track</span>
                  </button>
                </div>
              )}
            </div>

            <div className="flex items-center gap-2 text-xs text-[#A1A1A6] font-mono tabular-nums">
              <span>{t.videoPlayerDuration || 'Duration'}</span>
              <EditableElement
                isEditMode={isEditMode}
                value={duration}
                onSave={(val) => {
                  setDuration(val);
                  persistChanges({ duration: val });
                }}
                label="duration value"
                as="span"
                className="text-white font-medium inline-block"
              />
            </div>
          </div>
        )}

        {/* Heading & Description */}
        <div className="space-y-2.5">
          <div>
            <EditableElement
              isEditMode={isEditMode}
              value={title}
              onSave={(val) => {
                setTitle(val);
                persistChanges({ title: val });
              }}
              label="main heading"
              as="h3"
              className="text-xl sm:text-2xl font-medium tracking-[-0.02em] text-white leading-snug block"
            />
          </div>

          <div>
            <EditableElement
              isEditMode={isEditMode}
              multiline
              value={description}
              onSave={(val) => {
                setDescription(val);
                persistChanges({ description: val });
              }}
              label="description text"
              as="p"
              className="text-xs sm:text-sm text-[#A1A1A6] leading-relaxed block"
            />
          </div>
        </div>

        {/* Learning Points Checklist */}
        <div className="mt-5 p-4 rounded-xl bg-[#232325] border border-white/10 text-xs space-y-3">
          <div className="flex items-center justify-between">
            <EditableElement
              isEditMode={isEditMode}
              value={outcomesTitle}
              onSave={setOutcomesTitle}
              label="outcomes heading"
              as="div"
              className="font-medium text-[#EDEDED] text-xs inline-block"
            />
            {isEditMode && (
              <span className="text-[11px] text-[#A1A1A6]">Click any bullet to edit</span>
            )}
          </div>

          {keyOutcomes.length === 0 && editingOutcomeIndex === null && (
            <p className="text-[#A1A1A6] text-xs py-1">
              No outcome bullets added yet.
            </p>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[#EDEDED]">
            {keyOutcomes.map((point, idx) => {
              const isEditingThis = editingOutcomeIndex === idx;

              if (isEditingThis) {
                return (
                  <div
                    key={`outcome-edit-${idx}-${point}`}
                    className="flex items-center gap-1.5 p-1.5 bg-[#0F0F10] rounded-lg border border-[var(--accent)] col-span-1 sm:col-span-2"
                  >
                    <CheckCircle2 className="w-4 h-4 text-[#4CC38A] shrink-0 ml-1" strokeWidth={1.5} />
                    <input
                      type="text"
                      autoFocus
                      value={tempOutcomeText}
                      onChange={(e) => setTempOutcomeText(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter') {
                          e.preventDefault();
                          handleSaveOutcome(idx);
                        }
                        if (e.key === 'Escape') {
                          e.preventDefault();
                          handleCancelOutcome(idx);
                        }
                      }}
                      className="bg-transparent text-xs sm:text-sm text-white outline-none flex-1 px-2 py-0.5"
                      placeholder="Enter masterclass outcome bullet"
                    />
                    <button
                      type="button"
                      onClick={() => handleSaveOutcome(idx)}
                      className="btn-primary w-6 h-6 rounded-md flex items-center justify-center cursor-pointer shrink-0"
                      title="Save outcome"
                    >
                      <Check className="w-3.5 h-3.5" strokeWidth={1.5} />
                    </button>
                    <button
                      type="button"
                      onClick={() => handleCancelOutcome(idx)}
                      className="w-6 h-6 rounded-md bg-white/10 hover:bg-white/15 text-[#EDEDED] flex items-center justify-center cursor-pointer shrink-0"
                      title="Cancel"
                    >
                      <X className="w-3.5 h-3.5" strokeWidth={1.5} />
                    </button>
                  </div>
                );
              }

              return (
                <div
                  key={`outcome-${idx}-${point}`}
                  onClick={() => {
                    if (isEditMode) {
                      setTempOutcomeText(point);
                      setEditingOutcomeIndex(idx);
                    }
                  }}
                  className={`group/outcome relative flex items-center justify-between gap-2 p-2 rounded-lg transition-colors ${
                    isEditMode
                      ? 'cursor-pointer border border-transparent hover:border-white/15 hover:bg-white/5'
                      : ''
                  }`}
                  title={isEditMode ? 'Click to edit outcome' : undefined}
                >
                  <div className="flex items-center gap-2 overflow-hidden flex-1">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#4CC38A] shrink-0" strokeWidth={1.5} />
                    <span className="truncate text-[#EDEDED] text-xs sm:text-[13px]">{point}</span>
                  </div>
                  {isEditMode && (
                    <div className="flex items-center gap-1.5 shrink-0">
                      <span className="text-[11px] text-[#A1A1A6] opacity-0 group-hover/outcome:opacity-100 flex items-center gap-0.5 transition-opacity">
                        <Edit3 className="w-3 h-3" strokeWidth={1.5} /> Edit
                      </span>
                      <button
                        type="button"
                        onClick={(e) => handleDeleteOutcome(idx, e)}
                        className="text-[#85858B] hover:text-[#F87171] opacity-0 group-hover/outcome:opacity-100 p-0.5 transition-opacity cursor-pointer"
                        title="Delete outcome"
                      >
                        <Trash2 className="w-3.5 h-3.5" strokeWidth={1.5} />
                      </button>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {isEditMode && (
            <div className="pt-2.5 border-t border-white/10 flex items-center justify-between">
              <button
                type="button"
                onClick={handleAddNewOutcome}
                className="inline-flex items-center gap-1.5 text-xs text-white hover:underline font-medium cursor-pointer"
              >
                <PlusCircle className="w-3.5 h-3.5" strokeWidth={1.5} />
                <span>Add outcome bullet</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
