export type AgencyName =
  | 'Cossette'
  | 'K72'
  | 'Septième'
  | 'Magic Circle Workshop'
  | 'Cossette Media'
  | 'Jungle Media'
  | 'Munvo'
  | 'Impact Recherche'
  | 'Plus Partners'
  | 'AIM'
  | 'Visionnaire';

export interface UserProfile {
  name: string;
  email: string;
  agency: AgencyName;
  role: string;
  avatarUrl?: string;
  isSuperAdmin?: boolean;
  authMethod?: 'google_work_profile' | 'contingency_email' | 'demo_credentials' | 'manual_registration';
  workProfileDomain?: string;
}

export type SourceLabel = 'Internal Library' | 'Gemini Enterprise' | 'Video Suggestion';

export type StepStatus = 'MATCH_FOUND' | 'NO_MATCH' | 'LOW_CONFIDENCE' | 'VIDEO_FOUND' | 'CHECKING';

export interface RoutingTraceStep {
  step: number;
  source: string;
  status: StepStatus;
  confidence: number;
  latencyMs: number;
}

export interface VideoCardData {
  id?: string;
  title: string;
  description?: string;
  duration: string;
  category: string;
  youtubeId: string;
  thumbnailUrl?: string;
  channel?: string;
  views?: string;
  keyOutcomes?: string[];
  isEditMode?: boolean;
  onSave?: (updates: Partial<LessonItem>) => void;
  isNew?: boolean;
  onAddLesson?: (newLesson: LessonItem) => void;
  onDelete?: (lessonId?: string) => void;
}

export interface QueryResult {
  input: string;
  sourceLabel: SourceLabel;
  routingTrace: RoutingTraceStep[];
  answer: string;
  sourceUrl: string | null;
  guardrailRequired: boolean;
  videoCard?: VideoCardData;
  relatedLessons?: { title: string; duration: string; url: string }[];
  thumbsUpCount: number;
  thumbsDownCount: number;
  userVote?: 'up' | 'down';
  flaggedAsGap?: boolean;
}

export interface WinItem {
  id: string;
  authorName: string;
  authorRole: string;
  agency: AgencyName;
  location: string;
  avatarUrl?: string;
  title: string;
  summary: string;
  backstory: string;
  promptCode: string;
  toolUsed: string;
  kudos: number;
  userHasUpvoted?: boolean;
  createdAt: string;
  tags: string[];
}

export interface ContentGap {
  id: string;
  queryText: string;
  routingTrace: RoutingTraceStep[];
  userEmail: string;
  userAgency: AgencyName;
  userRole: string;
  timestamp: string;
  notes?: string;
  status: 'Under Review' | 'Curriculum Planned' | 'In Production' | 'Published';
  priority: 'High' | 'Medium' | 'Low';
  upvotes: number;
}

export interface LessonItem {
  id: string;
  title: string;
  description: string;
  duration: string;
  category: 'Workspace' | 'Creative' | 'Research' | 'Setup' | 'Workflow' | string;
  level: 'Beginner' | 'Intermediate' | 'Advanced';
  views: string;
  youtubeId: string;
  thumbnailUrl?: string;
  keyTakeaways: string[];
  tools: string[];
  isFeatured?: boolean;
  isEdited?: boolean;
  isCustom?: boolean;
}

export interface WhatsNewItem {
  id: string;
  date: string;
  badge: string;
  type: 'Platform' | 'Models' | 'Security';
  title: string;
  summary: string;
  details: string[];
  action: {
    label: string;
    tab: string;
    url?: string;
  };
  isCustom?: boolean;
}

export interface ChangeLogEntry {
  id: string;
  timestamp: string;
  admin: string;
  page: string;
  details: string;
}

export interface UserActivityEntry {
  id: string;
  timestamp: string;
  username: string; // email
  action: string;
}

export interface ToolItem {
  id: string;
  name: string;
  tagline: string;
  description: string;
  category: 'Text & Reasoning' | 'Spreadsheets & Docs' | 'Visual & Creative' | 'Research & Notes';
  agencyApproval: 'Approved Enterprise' | 'Pilot Team' | 'Coming Soon';
  iconType: 'workspace' | 'enterprise' | 'gemini' | 'notebooklm' | 'firefly' | 'claude' | 'generic';
  guideUrl: string;
  features: string[];
  recommendedFor: string[];
}

export type ActiveNavTab = 'home' | 'learn' | 'whats-new' | 'tools-plugins' | 'try-this' | 'wins' | 'gaps' | 'change-log' | 'user-activity';

export type AppTheme = 'default' | 'green';
export type ColorMode = 'light' | 'dark';

export interface HomeContent {
  // Hero section
  heroKicker: string;
  heroTitle1: string;
  heroTitle2: string;
  heroSubtitle: string;
  heroAskAiBtn: string;
  heroExploreBtn: string;

  // This Week section
  thisWeekTitle: string;
  thisWeekSubtitle: string;
  promptOfWeekBadge: string;
  promptOfWeekTitle: string;
  newThisWeekBadge: string;
  newThisWeekTitle: string;
  newThisWeekDesc: string;
  toolsSpotlightBadge: string;
  toolsSpotlightTitle: string;
  toolsSpotlightDesc: string;

  // Learn section
  learnKicker: string;
  learnTitle: string;
  learnSubtitle: string;
  seeAllInLearn: string;

  // What's New section
  whatsNewKicker?: string;
  whatsNewTitle?: string;
  whatsNewSubtitle?: string;

  // Tools section & page
  toolsKicker: string;
  toolsTitle: string;
  toolsSubtitle: string;
  browseAllTools: string;
  toolsApprovedKicker?: string;

  // Try This section & page
  tryThisKicker: string;
  tryThisTitle: string;
  tryThisSubtitle: string;
  thePromptLabel: string;
  tryThisExploreBtn: string;
  tryThisLabKicker?: string;
  tryThisLabTitle?: string;
  tryThisLabSubtitle?: string;

  // Wins section & page
  winsKicker: string;
  winsTitle: string;
  winsSubtitle: string;
  seeAllWins: string;
  winsGalleryKicker?: string;

  // Gap Queue page
  gapQueueKicker?: string;
  gapQueueTitle?: string;
  gapQueueSubtitle?: string;

  // Learn certification tracker
  certTrackerTitle?: string;
  certLevel?: string;
  certDesc?: string;
  certCompletedCount?: string;
  certTotalXp?: string;
  completedLabel?: string;
  totalXpLabel?: string;

  // CTA section
  ctaKicker: string;
  ctaTitle1: string;
  ctaTitle2: string;
  ctaSubtitle: string;
  ctaCreateAccount: string;
  ctaWatchTour: string;

  // Dynamic key access for any page text/heading/label
  [key: string]: any;
}
