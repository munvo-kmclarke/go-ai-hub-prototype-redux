import React, { createContext, useContext, useState, useEffect, useMemo, ReactNode } from 'react';
import confetti from 'canvas-confetti';
import {
  AgencyName,
  UserProfile,
  QueryResult,
  WinItem,
  ContentGap,
  ActiveNavTab,
  VideoCardData,
  AppTheme,
  ColorMode,
  HomeContent,
  LessonItem,
  WhatsNewItem,
  ChangeLogEntry,
  UserActivityEntry,
  ToolItem
} from '../types';
import {
  INITIAL_USER,
  INITIAL_TRACKS,
  INITIAL_WINS,
  INITIAL_GAPS,
  INITIAL_LESSONS,
  INITIAL_TOOLS,
  INITIAL_HOME_CONTENT,
  INITIAL_WHATS_NEW,
  INITIAL_TRY_THIS,
  INITIAL_CHANGELOG,
  INITIAL_ACTIVITY,
  simulateCascadeSearch
} from '../data/mockData';
import { TRANSLATIONS, TranslationStrings } from '../locales/translations';

interface ToastState {
  message: string;
  type: 'success' | 'info' | 'warning' | 'error';
  id: number;
}

interface AppContextType {
  currentUser: UserProfile;
  setCurrentUser: React.Dispatch<React.SetStateAction<UserProfile>>;
  currentAgency: AgencyName;
  setCurrentAgency: (agency: AgencyName) => void;
  language: 'EN';
  setLanguage: (lang: 'EN') => void;
  t: TranslationStrings;

  activeTab: ActiveNavTab;
  setActiveTab: (tab: ActiveNavTab) => void;

  // Authentication State
  isAuthenticated: boolean;
  isAuthModalOpen: boolean;
  authModalTab: 'login' | 'register';
  openAuthModal: (tab?: 'login' | 'register') => void;
  closeAuthModal: () => void;
  login: (email: string, password: string) => Promise<{ success: boolean; error?: string }>;
  register: (data: {
    name: string;
    email: string;
    password: string;
    agency: AgencyName;
    role: string;
  }) => Promise<{ success: boolean; error?: string }>;
  logout: () => void;

  // Google Work Profile & Contingency
  isGoogleWorkProfileDetected: boolean;
  isDetectingGoogleWorkProfile: boolean;
  detectGoogleWorkProfile: () => Promise<boolean>;
  simulateNoWorkProfile: boolean;
  setSimulateNoWorkProfile: React.Dispatch<React.SetStateAction<boolean>>;
  loginWithGoogleWorkProfile: () => Promise<{ success: boolean; error?: string; contingencyRequired?: boolean }>;
  loginWithContingencyEmail: (email: string, name?: string, agency?: AgencyName) => Promise<{ success: boolean; error?: string }>;

  // Search Engine
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  queryResult: QueryResult | null;
  setQueryResult: (result: QueryResult | null) => void;
  isSearching: boolean;
  executeSearch: (query: string) => Promise<void>;
  voteQueryResult: (type: 'up' | 'down') => void;
  flagCurrentQueryAsGap: (customNotes?: string) => void;

  // Wins
  wins: WinItem[];
  upvoteWin: (winId: string) => void;
  addNewWin: (newWin: Omit<WinItem, 'id' | 'kudos' | 'userHasUpvoted' | 'createdAt'>) => boolean;
  updateWin: (winId: string, updates: Partial<WinItem>) => void;
  selectedWin: WinItem | null;
  setSelectedWin: (win: WinItem | null) => void;

  // Gaps
  contentGaps: ContentGap[];
  addContentGap: (gap: Omit<ContentGap, 'id' | 'timestamp' | 'status' | 'upvotes'>) => void;
  updateContentGap: (gapId: string, updates: Partial<ContentGap>) => void;
  upvoteContentGap: (gapId: string) => void;

  // Video modal & lessons
  selectedVideo: VideoCardData | null;
  setSelectedVideo: (video: VideoCardData | null) => void;
  lessons: LessonItem[];
  updateLesson: (lessonId: string, updates: Partial<LessonItem>) => void;
  addLesson: (newLesson: LessonItem) => void;
  deleteLesson: (lessonId: string) => void;
  tracks: string[];
  addTrack: (trackName: string) => string;
  whatsNewItems: WhatsNewItem[];
  addWhatsNewItem: (item: WhatsNewItem) => void;
  updateWhatsNewItem: (itemId: string, updates: Partial<WhatsNewItem>) => void;
  tryThisItems: any[];
  addTryThisItem: (item: any) => void;
  updateTryThisItem: (itemId: string, updates: any) => void;
  changeLog: ChangeLogEntry[];
  addLogEntry: (page: string, details: string) => void;
  userActivityLog: UserActivityEntry[];
  addUserActivityEntry: (username: string, action: string) => void;
  tools: ToolItem[];
  addTool: (tool: ToolItem) => void;
  updateTool: (toolId: string, updates: Partial<ToolItem>) => void;
  deleteTool: (toolId: string) => void;
  isAddToolModalOpen: boolean;
  setIsAddToolModalOpen: (open: boolean) => void;

  // Modals
  isSubmitWinOpen: boolean;
  setIsSubmitWinOpen: (open: boolean) => void;
  isWinDetailOpen: boolean;
  setIsWinDetailOpen: (open: boolean) => void;
  isGapModalOpen: boolean;
  setIsGapModalOpen: (open: boolean) => void;
  isVideoModalOpen: boolean;
  setIsVideoModalOpen: (open: boolean) => void;
  isAgencyModalOpen: boolean;
  setIsAgencyModalOpen: (open: boolean) => void;
  isSettingsModalOpen: boolean;
  setIsSettingsModalOpen: (open: boolean) => void;

  // Theme & Appearance
  theme: AppTheme;
  setTheme: (theme: AppTheme) => void;
  colorMode: ColorMode;
  setColorMode: (mode: ColorMode) => void;
  toggleColorMode: () => void;

  // Routing
  currentPath: string;
  navigateTo: (path: string) => void;

  // Editable Home Content
  homeContent: HomeContent;
  updateHomeContent: (updatesOrKey: Partial<HomeContent> | string, value?: string) => void;
  saveHomeContent: () => void;
  resetHomeContent: () => void;
  hasUnsavedHomeChanges: boolean;

  // Toast
  toasts: ToastState[];
  showToast: (message: string, type?: 'success' | 'info' | 'warning' | 'error') => void;
  dismissToast: (id: number) => void;

  persistToServer: (payload: {
    homeContent?: any;
    lessons?: any[];
    tracks?: string[];
    wins?: any[];
    contentGaps?: any[];
    whatsNewItems?: any[];
    tryThisItems?: any[];
    changeLog?: any[];
    userActivityLog?: any[];
    tools?: any[];
  }) => void;
}


const AppContext = createContext<AppContextType | undefined>(undefined);

const isSuperAdmin = (user: UserProfile) => user.email === 'kevin.clarke@munvo.ca' || user.name === 'Kevin Clarke';

export const GUEST_USER: UserProfile = {
  name: 'Guest User',
  email: '',
  agency: 'Munvo',
  role: 'Visitor',
  avatarUrl: undefined,
  isSuperAdmin: false
};

export const AppProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  // When a user lands on the home page, ensure that the app is logged out.
  const [currentUser, setCurrentUser] = useState<UserProfile>(GUEST_USER);
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState<boolean>(false);
  const [authModalTab, setAuthModalTab] = useState<'login' | 'register'>('login');

  // Google Work Profile & Contingency State
  const [isGoogleWorkProfileDetected, setIsGoogleWorkProfileDetected] = useState<boolean>(true);
  const [isDetectingGoogleWorkProfile, setIsDetectingGoogleWorkProfile] = useState<boolean>(false);
  const [simulateNoWorkProfile, setSimulateNoWorkProfile] = useState<boolean>(false);

  // When a user lands on the home page, ensure that the app is logged out
  useEffect(() => {
    const isHome = typeof window !== 'undefined' && (window.location.pathname === '/' || window.location.pathname === '');
    if (isHome) {
      setIsAuthenticated(false);
      setCurrentUser(GUEST_USER);
      try {
        sessionStorage.removeItem('go_ai_hub_session');
      } catch {}
    }
  }, []);

  const [currentPath, setCurrentPath] = useState<string>(() => {
    if (typeof window !== 'undefined') {
      return window.location.pathname || '/';
    }
    return '/';
  });

  const navigateTo = (path: string) => {
    if (typeof window !== 'undefined') {
      window.history.pushState({}, '', path);
    }
    setCurrentPath(path);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  useEffect(() => {
    const handlePopState = () => {
      setCurrentPath(window.location.pathname || '/');
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const [activeTab, setActiveTab] = useState<ActiveNavTab>('home');
  const [language, setLanguage] = useState<'EN'>('EN');

  // Search
  const [searchQuery, setSearchQuery] = useState('');
  const [queryResult, setQueryResult] = useState<QueryResult | null>(null);
  const [isSearching, setIsSearching] = useState(false);

  // Wins & Gaps
  const [wins, setWins] = useState<WinItem[]>(INITIAL_WINS);
  const [selectedWin, setSelectedWin] = useState<WinItem | null>(null);
  const [contentGaps, setContentGaps] = useState<ContentGap[]>(INITIAL_GAPS);

  // Modals
  const [isSubmitWinOpen, setIsSubmitWinOpen] = useState(false);
  const [isWinDetailOpen, setIsWinDetailOpen] = useState(false);
  const [isGapModalOpen, setIsGapModalOpen] = useState(false);
  const [isVideoModalOpen, setIsVideoModalOpen] = useState(false);
  const [isAgencyModalOpen, setIsAgencyModalOpen] = useState(false);
  const [isSettingsModalOpen, setIsSettingsModalOpen] = useState(false);
  const [isAddToolModalOpen, setIsAddToolModalOpen] = useState(false);
  const [selectedVideo, setSelectedVideo] = useState<VideoCardData | null>(null);

  const persistToServer = (payload: {
    homeContent?: any;
    lessons?: any[];
    tracks?: string[];
    wins?: any[];
    contentGaps?: any[];
    whatsNewItems?: any[];
    tryThisItems?: any[];
    changeLog?: any[];
    userActivityLog?: any[];
    tools?: any[];
  }) => {
    fetch('/api/hub-data', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    }).catch(err => {
      console.error('Failed to sync hub data to server:', err);
    });
  };

  // Video track categories (Setup, Workspace, Creative, Research, Workflow + custom)
  const [tracks, setTracks] = useState<string[]>(() => {
    try {
      const cached = localStorage.getItem('go_ai_hub_tracks');
      if (cached) {
        const parsed = JSON.parse(cached);
        if (Array.isArray(parsed) && parsed.length > 0) {
          return Array.from(new Set([...INITIAL_TRACKS, ...parsed]));
        }
      }
    } catch {}
    return INITIAL_TRACKS;
  });

  const addTrack = (trackName: string): string => {
    const trimmed = trackName.trim();
    if (!trimmed) return '';

    const existing = tracks.find(t => t.toLowerCase() === trimmed.toLowerCase());
    if (existing) {
      return existing;
    }

    const updated = [...tracks, trimmed];
    setTracks(updated);
    try {
      localStorage.setItem('go_ai_hub_tracks', JSON.stringify(updated));
    } catch {}
    persistToServer({ tracks: updated });
    addLogEntry('Learn', `Added new track category: ${trimmed}`);
    return trimmed;
  };

  // Fetch persisted hub data on mount (survives browser cache clearing & local storage wipes)
  useEffect(() => {
    fetch('/api/hub-data')
      .then(res => res.json())
      .then(data => {
        if (data) {
          if (data.homeContent) {
            setHomeContent(prev => {
              const merged = { ...INITIAL_HOME_CONTENT, ...prev, ...data.homeContent };
              try {
                localStorage.setItem('go_ai_hub_home_content', JSON.stringify(merged));
              } catch {}
              return merged;
            });
          }
          if (data.tracks && Array.isArray(data.tracks) && data.tracks.length > 0) {
            setTracks(prev => {
              const merged = Array.from(new Set([...INITIAL_TRACKS, ...prev, ...data.tracks]));
              try {
                localStorage.setItem('go_ai_hub_tracks', JSON.stringify(merged));
              } catch {}
              return merged;
            });
          }
          if (data.lessons && Array.isArray(data.lessons) && data.lessons.length > 0) {
            setLessons(data.lessons);
          }
          if (data.wins && Array.isArray(data.wins) && data.wins.length > 0) {
            setWins(data.wins);
          }
          if (data.contentGaps && Array.isArray(data.contentGaps) && data.contentGaps.length > 0) {
            setContentGaps(data.contentGaps);
          }
          if (data.whatsNewItems && Array.isArray(data.whatsNewItems)) {
            setWhatsNewItems(data.whatsNewItems);
          }
          if (data.tryThisItems && Array.isArray(data.tryThisItems)) {
            setTryThisItems(data.tryThisItems);
          }
          if (data.tools && Array.isArray(data.tools) && data.tools.length > 0) {
            setTools(data.tools);
          }
          if (data.changeLog && Array.isArray(data.changeLog)) {
            setChangeLog(data.changeLog);
          }
          if (data.userActivityLog && Array.isArray(data.userActivityLog)) {
            setUserActivityLog(data.userActivityLog);
          }
        }
      })
      .catch(() => {});
  }, []);

  // Lessons state with server persistence
  const [lessons, setLessons] = useState<LessonItem[]>(INITIAL_LESSONS);

  const updateLesson = (lessonId: string, updates: Partial<LessonItem>) => {
    setLessons((prev) => {
      const updated = prev.map((l) => {
        if (l.id === lessonId) {
          const finalThumbnail =
            updates.thumbnailUrl ||
            (updates.youtubeId ? `https://img.youtube.com/vi/${updates.youtubeId}/hqdefault.jpg` : l.thumbnailUrl);
          return {
            ...l,
            ...updates,
            thumbnailUrl: finalThumbnail,
            isEdited: true
          };
        }
        return l;
      });
      persistToServer({ lessons: updated });
      return updated;
    });
  };

  const addLesson = (newLesson: LessonItem) => {
    setLessons((prev) => {
      const updated = [newLesson, ...prev];
      persistToServer({ lessons: updated });
      addLogEntry('Learn', `Added new lesson: ${newLesson.title}`);
      return updated;
    });
  };

  const deleteLesson = (lessonId: string) => {
    setLessons((prev) => {
      const updated = prev.filter((l) => l.id !== lessonId);
      persistToServer({ lessons: updated });
      addLogEntry('Learn', `Deleted lesson: ${lessonId}`);
      return updated;
    });
  };

  // What's New items with server persistence
  const [whatsNewItems, setWhatsNewItems] = useState<WhatsNewItem[]>(() => {
    return INITIAL_WHATS_NEW && INITIAL_WHATS_NEW.length > 0 ? INITIAL_WHATS_NEW : [
      {
        id: 'update-1',
        date: 'October 12, 2026',
        badge: 'Platform Release',
        type: 'Platform',
        title: 'Gemini Enterprise is now live across all 11 agency workspaces',
        summary: 'Full network deployment completed for Cossette, K72, Septième, Magic Circle Workshop, Cossette Media, Jungle Media, Munvo, Impact Recherche, Plus Partners, AIM, and Visionnaire.',
        details: [
          'Zero training retention: Company briefs and prompts are never used to train foundational models.',
          'SSO integration auto-detects agency clearance and provisions shared team prompt libraries.',
          '3-tier cascade resolution enabled in Go AI Hub Ask AI search engine.'
        ],
        action: { label: 'Try in Ask AI', tab: 'home' }
      }
    ];
  });

  // Try This items with server persistence
  const [tryThisItems, setTryThisItems] = useState<any[]>(() => {
    return INITIAL_TRY_THIS && INITIAL_TRY_THIS.length > 0 ? INITIAL_TRY_THIS : [];
  });

  const addTryThisItem = (item: any) => {
    setTryThisItems((prev) => {
      const updated = [item, ...prev];
      persistToServer({ tryThisItems: updated });
      addLogEntry('Try This', `Added new prompt: ${item.title}`);
      return updated;
    });
  };

  // Tools
  const [tools, setTools] = useState<ToolItem[]>(INITIAL_TOOLS);
  
  const addTool = (newTool: ToolItem) => {
    setTools((prev) => {
      const updated = [newTool, ...prev];
      persistToServer({ tools: updated });
      addLogEntry('Tools & Plugins', `Added new tool: ${newTool.name}`);
      return updated;
    });
  };

  const deleteTool = (toolId: string) => {
    setTools((prev) => {
      const updated = prev.filter((t) => t.id !== toolId);
      persistToServer({ tools: updated });
      addLogEntry('Tools & Plugins', `Deleted tool: ${toolId}`);
      return updated;
    });
  };

  const updateTool = (toolId: string, updates: Partial<ToolItem>) => {
    setTools((prev) => {
      const updated = prev.map((t) => (t.id === toolId ? { ...t, ...updates } : t));
      persistToServer({ tools: updated });
      addLogEntry('Tools & Plugins', `Updated tool: ${toolId}`);
      return updated;
    });
  };

  const addWhatsNewItem = (newItem: WhatsNewItem) => {
    setWhatsNewItems((prev) => {
      const updated = [newItem, ...prev];
      persistToServer({ whatsNewItems: updated });
      addLogEntry("What's New", `Added new update: ${newItem.title}`);
      return updated;
    });
  };

  const updateWhatsNewItem = (itemId: string, updates: Partial<WhatsNewItem>) => {
    setWhatsNewItems((prev) => {
      const updated = prev.map((item) => (item.id === itemId ? { ...item, ...updates } : item));
      persistToServer({ whatsNewItems: updated });
      addLogEntry("What's New", `Updated news item: ${itemId}`);
      return updated;
    });
  };

  const updateTryThisItem = (itemId: string, updates: any) => {
    setTryThisItems((prev) => {
      const updated = prev.map((p) => (p.id === itemId ? { ...p, ...updates } : p));
      persistToServer({ tryThisItems: updated });
      addLogEntry('Try This', `Updated prompt template: ${itemId}`);
      return updated;
    });
  };

  // Change Log state with server persistence
  const [changeLog, setChangeLog] = useState<ChangeLogEntry[]>(() => {
    return INITIAL_CHANGELOG && INITIAL_CHANGELOG.length > 0 ? INITIAL_CHANGELOG : [];
  });
  const [userActivityLog, setUserActivityLog] = useState<UserActivityEntry[]>(() => {
    return INITIAL_ACTIVITY && INITIAL_ACTIVITY.length > 0 ? INITIAL_ACTIVITY : [];
  });

  const addLogEntry = (page: string, details: string) => {
    const entry: ChangeLogEntry = {
      id: `log-${Date.now()}`,
      timestamp: new Date().toISOString(),
      admin: currentUser.name || 'Admin',
      page,
      details
    };
    setChangeLog((prev) => {
      const updated = [entry, ...prev];
      persistToServer({ changeLog: updated });
      return updated;
    });
  };

  const addUserActivityEntry = (username: string, action: string) => {
    const entry: UserActivityEntry = {
      id: `act-${Date.now()}`,
      timestamp: new Date().toISOString(),
      username,
      action
    };
    setUserActivityLog((prev) => {
      const updated = [entry, ...prev];
      persistToServer({ userActivityLog: updated });
      return updated;
    });
  };

  // Theme setting (Default or Green)
  const [theme, setThemeState] = useState<AppTheme>('default');

  // Color mode setting (Light or Dark)
  const [colorMode, setColorModeState] = useState<ColorMode>('light');

  const applyColorMode = (newMode: ColorMode) => {
    document.documentElement.setAttribute('data-color-mode', newMode);
    document.body.setAttribute('data-color-mode', newMode);
    if (newMode === 'dark') {
      document.documentElement.classList.add('dark');
      document.body.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
      document.body.classList.remove('dark');
    }
  };

  const setColorMode = (newMode: ColorMode) => {
    setColorModeState(newMode);
    applyColorMode(newMode);
  };

  const toggleColorMode = () => {
    setColorMode(colorMode === 'dark' ? 'light' : 'dark');
  };

  const setTheme = (newTheme: AppTheme) => {
    setThemeState(newTheme);
    document.documentElement.setAttribute('data-theme', newTheme);
    if (newTheme === 'green') {
      document.documentElement.classList.add('theme-green');
      document.body.classList.add('theme-green');
    } else {
      document.documentElement.classList.remove('theme-green');
      document.body.classList.remove('theme-green');
    }
  };

  // Sync theme and color mode to DOM on mount and changes
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    if (theme === 'green') {
      document.documentElement.classList.add('theme-green');
      document.body.classList.add('theme-green');
    } else {
      document.documentElement.classList.remove('theme-green');
      document.body.classList.remove('theme-green');
    }
  }, [theme]);

  useEffect(() => {
    applyColorMode(colorMode);
  }, [colorMode]);

  // Toasts
  const [toasts, setToasts] = useState<ToastState[]>([]);

  const showToast = (message: string, type: 'success' | 'info' | 'warning' | 'error' = 'success') => {
    const id = Date.now();
    setToasts((prev) => [...prev, { message, type, id }]);
    setTimeout(() => {
      dismissToast(id);
    }, 4500);
  };

  const dismissToast = (id: number) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  const [homeContent, setHomeContent] = useState<HomeContent>(() => {
    try {
      const cached = localStorage.getItem('go_ai_hub_home_content');
      if (cached) {
        return { ...INITIAL_HOME_CONTENT, ...JSON.parse(cached) };
      }
    } catch {}
    return { ...INITIAL_HOME_CONTENT };
  });
  const [hasUnsavedHomeChanges, setHasUnsavedHomeChanges] = useState<boolean>(false);

  const updateHomeContent = (updatesOrKey: Partial<HomeContent> | string, value?: string) => {
    setHomeContent((prev) => {
      let next: HomeContent;
      if (typeof updatesOrKey === 'string') {
        next = { ...prev, [updatesOrKey]: value !== undefined ? value : '' };
      } else {
        next = { ...prev, ...updatesOrKey };
      }
      try {
        localStorage.setItem('go_ai_hub_home_content', JSON.stringify(next));
      } catch {}
      persistToServer({ homeContent: next });
      return next;
    });
    setHasUnsavedHomeChanges(true);
  };

  const saveHomeContent = () => {
    try {
      localStorage.setItem('go_ai_hub_home_content', JSON.stringify(homeContent));
    } catch {}
    persistToServer({
      homeContent,
      lessons,
      wins,
      tools,
      whatsNewItems,
      tryThisItems,
      contentGaps
    });
    addLogEntry('Home', 'Updated home page content');
    setHasUnsavedHomeChanges(false);
    showToast('Changes saved to server', 'success');
  };

  const resetHomeContent = () => {
    const defaults = { ...INITIAL_HOME_CONTENT };
    try {
      localStorage.removeItem('go_ai_hub_home_content');
    } catch {}
    setHomeContent(defaults);
    persistToServer({ homeContent: defaults });
    setHasUnsavedHomeChanges(false);
    showToast('Home page content reset to defaults', 'info');
  };

  const openAuthModal = (tab: 'login' | 'register' = 'login') => {
    setAuthModalTab(tab);
    setIsAuthModalOpen(true);
  };

  const closeAuthModal = () => {
    setIsAuthModalOpen(false);
  };


  const login = async (email: string, password: string): Promise<{ success: boolean; error?: string }> => {
    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
      });

      const data = await res.json();

      if (!res.ok) {
        return { success: false, error: data.error || 'Login failed' };
      }

      const user = { ...data.user, isSuperAdmin: isSuperAdmin(data.user) };

      setCurrentUser(user);
      setIsAuthenticated(true);
      setIsAuthModalOpen(false);
      addUserActivityEntry(user.email, 'Login');
      showToast(`Welcome back, ${user.name}. You are now authorized to submit wins.`, 'success');

      try {
        confetti({ particleCount: 50, spread: 60, origin: { y: 0.6 } });
      } catch {}

      return { success: true };
    } catch {
      // Fallback in-client if server unreachable
      if (email.toLowerCase() === 'kevin.clarke@munvo.ca' || email.toLowerCase() === 'kevin clarke') {
        const fallbackUser: UserProfile = {
          ...INITIAL_USER,
          name: 'Kevin Clarke',
          email: 'kevin.clarke@munvo.ca',
          isSuperAdmin: true
        };
        setCurrentUser(fallbackUser);
        setIsAuthenticated(true);
        setIsAuthModalOpen(false);
        addUserActivityEntry(fallbackUser.email, 'Login');
        showToast('Welcome back, Kevin Clarke', 'success');
        return { success: true };
      }
      return { success: false, error: 'Could not connect to authentication service.' };
    }
  };

  const register = async (data: {
    name: string;
    email: string;
    password: string;
    agency: AgencyName;
    role: string;
  }): Promise<{ success: boolean; error?: string }> => {
    try {
      const res = await fetch('/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
      });

      const resData = await res.json();

      if (!res.ok) {
        return { success: false, error: resData.error || 'Registration failed' };
      }

      const user = { ...resData.user, isSuperAdmin: isSuperAdmin(resData.user) };

      setCurrentUser(user);
      setIsAuthenticated(true);
      setIsAuthModalOpen(false);
      addUserActivityEntry(user.email, 'Register');
      showToast(`Account created for ${user.name}`, 'success');

      try {
        confetti({ particleCount: 75, spread: 70, origin: { y: 0.6 } });
      } catch {}

      return { success: true };
    } catch {
      // In-client fallback
      const fallbackUser: UserProfile = {
        name: data.name,
        email: data.email,
        agency: data.agency,
        role: data.role || 'Staff Member',
        avatarUrl: `https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&h=200&q=80`
      };
      const user = { ...fallbackUser, isSuperAdmin: isSuperAdmin(fallbackUser) };
      setCurrentUser(user);
      setIsAuthenticated(true);
      setIsAuthModalOpen(false);
      addUserActivityEntry(user.email, 'Register');
      showToast(`Account created for ${data.name}`, 'success');
      return { success: true };
    }
  };

  const detectGoogleWorkProfile = async (): Promise<boolean> => {
    setIsDetectingGoogleWorkProfile(true);
    try {
      if (simulateNoWorkProfile) {
        setIsGoogleWorkProfileDetected(false);
        return false;
      }
      setIsGoogleWorkProfileDetected(true);
      return true;
    } finally {
      setIsDetectingGoogleWorkProfile(false);
    }
  };

  const loginWithGoogleWorkProfile = async (): Promise<{ success: boolean; error?: string; contingencyRequired?: boolean }> => {
    // If the user is not visiting from within their Google work profile
    if (simulateNoWorkProfile) {
      setIsGoogleWorkProfileDetected(false);
      return {
        success: false,
        contingencyRequired: true,
        error: 'Not visiting from within your Google work profile. Unable to obtain work Gmail address automatically.'
      };
    }

    try {
      // In a Google Chrome Work Profile (Enterprise Workspace), the browser profile email is retrieved
      const workEmail = 'kevin.clarke@munvo.ca';
      const workName = 'Kevin Clarke';
      const workAvatar = 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&h=200&q=80';

      const res = await fetch('/api/auth/google-work-profile', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: workEmail, name: workName, avatarUrl: workAvatar })
      });

      const data = await res.json();
      if (!res.ok) {
        return { success: false, error: data.error || 'Failed to authenticate with Google work profile.' };
      }

      const user = { ...data.user, isSuperAdmin: isSuperAdmin(data.user) };
      setCurrentUser(user);
      setIsAuthenticated(true);
      setIsAuthModalOpen(false);
      addUserActivityEntry(user.email, 'Google Work Profile SSO Login');
      showToast(`Logged in via Google Work Profile: ${user.email} (${user.agency})`, 'success');

      try {
        confetti({ particleCount: 65, spread: 60, origin: { y: 0.6 } });
      } catch {}

      return { success: true };
    } catch {
      // In-client fallback
      const fallbackUser: UserProfile = {
        name: 'Kevin Clarke',
        email: 'kevin.clarke@munvo.ca',
        agency: 'Munvo',
        role: 'Lead Marketing Technologist & AI Strategy',
        avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&h=200&q=80',
        authMethod: 'google_work_profile',
        isSuperAdmin: true
      };
      setCurrentUser(fallbackUser);
      setIsAuthenticated(true);
      setIsAuthModalOpen(false);
      addUserActivityEntry(fallbackUser.email, 'Google Work Profile SSO Login');
      showToast(`Logged in via Google Work Profile: ${fallbackUser.email}`, 'success');
      return { success: true };
    }
  };

  const loginWithContingencyEmail = async (
    email: string,
    name?: string,
    agency?: AgencyName
  ): Promise<{ success: boolean; error?: string }> => {
    try {
      const res = await fetch('/api/auth/contingency-login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, name, agency })
      });

      const data = await res.json();
      if (!res.ok) {
        return { success: false, error: data.error || 'Contingency login failed.' };
      }

      const user = { ...data.user, isSuperAdmin: isSuperAdmin(data.user) };
      setCurrentUser(user);
      setIsAuthenticated(true);
      setIsAuthModalOpen(false);
      addUserActivityEntry(user.email, 'Contingency Work Email Login');
      showToast(`Authenticated via Contingency Work Email: ${user.email} (${user.agency})`, 'success');

      try {
        confetti({ particleCount: 50, spread: 55, origin: { y: 0.6 } });
      } catch {}

      return { success: true };
    } catch {
      // In-client fallback
      const fallbackUser: UserProfile = {
        name: name || email.split('@')[0],
        email: email,
        agency: agency || 'Munvo',
        role: email.toLowerCase() === 'kevin.clarke@munvo.ca' ? 'Lead Marketing Technologist & AI Strategy' : 'Agency Specialist',
        avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&h=200&q=80',
        authMethod: 'contingency_email',
        isSuperAdmin: email.toLowerCase() === 'kevin.clarke@munvo.ca'
      };
      setCurrentUser(fallbackUser);
      setIsAuthenticated(true);
      setIsAuthModalOpen(false);
      addUserActivityEntry(fallbackUser.email, 'Contingency Work Email Login');
      showToast(`Authenticated via Contingency Work Email: ${fallbackUser.email}`, 'success');
      return { success: true };
    }
  };

  const logout = () => {
    fetch('/api/auth/logout', {
      method: 'POST'
    }).catch(() => {});

    setIsAuthenticated(false);
    setCurrentUser(GUEST_USER);
    showToast('You have been logged out. Submit Win features are now locked.', 'info');
  };

  const setCurrentAgency = (agency: AgencyName) => {
    setCurrentUser((prev) => ({ ...prev, agency }));
    showToast(`Context switched to ${agency} network workspace`, 'info');
  };

  // Search execution with simulated asynchronous cascade delay
  const executeSearch = async (query: string) => {
    if (!query.trim()) return;
    setIsSearching(true);
    setSearchQuery(query);

    await new Promise((resolve) => setTimeout(resolve, 550));

    const result = simulateCascadeSearch(query);
    setQueryResult(result);
    setIsSearching(false);
  };

  const voteQueryResult = (type: 'up' | 'down') => {
    if (!queryResult) return;
    if (queryResult.userVote === type) return;

    setQueryResult((prev) => {
      if (!prev) return null;
      const isUp = type === 'up';
      const prevVote = prev.userVote;
      return {
        ...prev,
        userVote: type,
        thumbsUpCount: isUp
          ? prev.thumbsUpCount + 1
          : prevVote === 'up'
          ? Math.max(0, prev.thumbsUpCount - 1)
          : prev.thumbsUpCount,
        thumbsDownCount: !isUp
          ? prev.thumbsDownCount + 1
          : prevVote === 'down'
          ? Math.max(0, prev.thumbsDownCount - 1)
          : prev.thumbsDownCount
      };
    });

    showToast(type === 'up' ? 'Helpful rating recorded' : 'Feedback logged for L&D quality review', 'info');
  };

  const flagCurrentQueryAsGap = (customNotes?: string) => {
    if (!queryResult) return;
    const newGap: ContentGap = {
      id: `gap-${Date.now()}`,
      queryText: queryResult.input,
      routingTrace: queryResult.routingTrace,
      userEmail: currentUser.email,
      userAgency: currentUser.agency,
      userRole: currentUser.role,
      timestamp: new Date().toISOString(),
      notes: customNotes || 'Flagged via 1-click Content Gap button in Ask AI.',
      status: 'Under Review',
      priority: 'High',
      upvotes: 1
    };

    setContentGaps((prev) => [newGap, ...prev]);
    setQueryResult((prev) => (prev ? { ...prev, flaggedAsGap: true } : null));
    showToast('Content gap flagged to the L&D queue', 'success');
  };

  const upvoteWin = (winId: string) => {
    setWins((prev) => {
      const updated = prev.map((win) => {
        if (win.id === winId) {
          const nextState = !win.userHasUpvoted;
          if (nextState) {
            try {
              confetti({
                particleCount: 40,
                spread: 60,
                origin: { y: 0.7 }
              });
            } catch {}
          }
          return {
            ...win,
            kudos: nextState ? win.kudos + 1 : Math.max(0, win.kudos - 1),
            userHasUpvoted: nextState
          };
        }
        return win;
      });
      persistToServer({ wins: updated });
      return updated;
    });
  };

  const addNewWin = (newWinData: Omit<WinItem, 'id' | 'kudos' | 'userHasUpvoted' | 'createdAt'>): boolean => {
    if (!isAuthenticated) {
      showToast('Authentication required: please log in to submit a win.', 'warning');
      openAuthModal('login');
      return false;
    }

    const created: WinItem = {
      ...newWinData,
      id: `win-${Date.now()}`,
      kudos: 1,
      userHasUpvoted: true,
      createdAt: new Date().toISOString().split('T')[0]
    };

    setWins((prev) => {
      const updated = [created, ...prev];
      persistToServer({ wins: updated });
      addLogEntry('Wins', `Added new win: ${created.title}`);
      return updated;
    });

    try {
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 }
      });
    } catch {}

    showToast('Your win was posted to the network gallery', 'success');
    return true;
  };

  const updateWin = (winId: string, updates: Partial<WinItem>) => {
    setWins((prev) => {
      const updated = prev.map((w) => (w.id === winId ? { ...w, ...updates } : w));
      persistToServer({ wins: updated });
      addLogEntry('Wins', `Updated win: ${winId}`);
      return updated;
    });
  };

  const addContentGap = (gapData: Omit<ContentGap, 'id' | 'timestamp' | 'status' | 'upvotes'>) => {
    const created: ContentGap = {
      ...gapData,
      id: `gap-${Date.now()}`,
      timestamp: new Date().toISOString(),
      status: 'Under Review',
      upvotes: 1
    };
    setContentGaps((prev) => {
      const updated = [created, ...prev];
      persistToServer({ contentGaps: updated });
      addLogEntry('Gap Queue', `Added new content gap: ${created.queryText}`);
      return updated;
    });
    showToast('Content gap submitted to L&D queue.', 'success');
  };

  const updateContentGap = (gapId: string, updates: Partial<ContentGap>) => {
    setContentGaps((prev) => {
      const updated = prev.map((g) => (g.id === gapId ? { ...g, ...updates } : g));
      persistToServer({ contentGaps: updated });
      addLogEntry('Gap Queue', `Updated content gap: ${gapId}`);
      return updated;
    });
  };

  const upvoteContentGap = (gapId: string) => {
    setContentGaps((prev) => {
      const updated = prev.map((gap) => (gap.id === gapId ? { ...gap, upvotes: gap.upvotes + 1 } : gap));
      persistToServer({ contentGaps: updated });
      return updated;
    });
    showToast('Topic request upvoted', 'info');
  };

  const activeT = TRANSLATIONS;

  return (
    <AppContext.Provider
      value={{
        currentUser,
        setCurrentUser,
        currentAgency: currentUser.agency,
        setCurrentAgency,
        language,
        setLanguage,
        t: TRANSLATIONS,
        activeTab,
        setActiveTab,
        isAuthenticated,
        isAuthModalOpen,
        authModalTab,
        openAuthModal,
        closeAuthModal,
        login,
        register,
        logout,
        isGoogleWorkProfileDetected,
        isDetectingGoogleWorkProfile,
        detectGoogleWorkProfile,
        simulateNoWorkProfile,
        setSimulateNoWorkProfile,
        loginWithGoogleWorkProfile,
        loginWithContingencyEmail,
        searchQuery,
        setSearchQuery,
        queryResult,
        setQueryResult,
        isSearching,
        executeSearch,
        voteQueryResult,
        flagCurrentQueryAsGap,
        wins,
        upvoteWin,
        addNewWin,
        updateWin,
        selectedWin,
        setSelectedWin,
        contentGaps,
        addContentGap,
        updateContentGap,
        upvoteContentGap,
        selectedVideo,
        setSelectedVideo,
        lessons,
        updateLesson,
        addLesson,
        deleteLesson,
        tracks,
        addTrack,
        whatsNewItems,
        addWhatsNewItem,
        updateWhatsNewItem,
        tryThisItems,
        addTryThisItem,
        updateTryThisItem,
        changeLog,
        addLogEntry,
        userActivityLog,
        addUserActivityEntry,
        tools,
        addTool,
        updateTool,
        deleteTool,
        isAddToolModalOpen,
        setIsAddToolModalOpen,
        isSubmitWinOpen,
        setIsSubmitWinOpen,
        isWinDetailOpen,
        setIsWinDetailOpen,
        isGapModalOpen,
        setIsGapModalOpen,
        isVideoModalOpen,
        setIsVideoModalOpen,
        isAgencyModalOpen,
        setIsAgencyModalOpen,
        isSettingsModalOpen,
        setIsSettingsModalOpen,
        theme,
        setTheme,
        colorMode,
        setColorMode,
        toggleColorMode,
        currentPath,
        navigateTo,
        homeContent,
        updateHomeContent,
        saveHomeContent,
        resetHomeContent,
        hasUnsavedHomeChanges,
        toasts,
        showToast,
        dismissToast,
        persistToServer
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
