import {
  AgencyName,
  UserProfile,
  QueryResult,
  WinItem,
  ContentGap,
  LessonItem,
  ToolItem
} from '../types';

export const AGENCIES: AgencyName[] = [
  'Cossette',
  'K72',
  'Septième',
  'Magic Circle Workshop',
  'Cossette Media',
  'Jungle Media',
  'Munvo',
  'Impact Recherche',
  'Plus Partners',
  'AIM',
  'Visionnaire'
];

export const INITIAL_TRACKS: string[] = [
  'Setup',
  'Workspace',
  'Creative',
  'Research',
  'Workflow'
];

export const INITIAL_USER: UserProfile = {
  name: 'Kevin Clarke',
  email: 'kevin.clarke@munvo.ca',
  agency: 'Munvo',
  role: 'Lead Marketing Technologist & AI Strategy',
  avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&h=200&q=80',
  isSuperAdmin: true
};

export const INITIAL_HOME_CONTENT = {
  "heroKicker": "11-agency AI hub",
  "heroTitle1": "AI training and prompt library",
  "heroTitle2": "for agency teams",
  "heroSubtitle": "Approved AI tools, tested prompts, and practical training for all 11 network agencies",
  "heroAskAiBtn": "Ask AI",
  "heroExploreBtn": "Explore learning",
  "thisWeekTitle": "This week",
  "thisWeekSubtitle": "Tested prompts, platform updates, and featured agency tools",
  "promptOfWeekBadge": "Prompt of the week",
  "promptOfWeekTitle": "Meeting assistant & transcript synthesis",
  "newThisWeekBadge": "New this week",
  "newThisWeekTitle": "Workspace Studio 2.4",
  "newThisWeekDesc": "Enterprise grounding and live presentation co-authoring",
  "toolsSpotlightBadge": "Tools spotlight",
  "toolsSpotlightTitle": "Verified agency tools",
  "toolsSpotlightDesc": "Browse the approved tools configured for client and agency work",
  "learnKicker": "Curriculum",
  "learnTitle": "Learn · Video modules",
  "learnSubtitle": "Short, practical training for daily agency workflows",
  "seeAllInLearn": "See all in Learn",
  "whatsNewKicker": "Release notes",
  "whatsNewTitle": "What's New in Go AI Hub",
  "whatsNewSubtitle": "Weekly release notes, model updates, and policy announcements across the network",
  "toolsKicker": "Directory",
  "toolsTitle": "Approved AI tools",
  "toolsSubtitle": "Vetted tools and plugins configured specifically for agency operations",
  "browseAllTools": "Browse all tools",
  "tryThisKicker": "Prompt lab",
  "tryThisTitle": "Experiment with tested prompts",
  "tryThisSubtitle": "Prompts and workflows tested by agency teams. Copy a template or preview a sample output.",
  "thePromptLabel": "Prompt template",
  "tryThisExploreBtn": "Explore more prompts",
  "winsKicker": "Peer use cases",
  "winsTitle": "Wins Wall",
  "winsSubtitle": "Agency teams sharing time-saving workflows, pitch prep, and verified prompts",
  "seeAllWins": "Browse all wins",
  "ctaKicker": "Get started",
  "ctaTitle1": "Build practical skills",
  "ctaTitle2": "with Gemini",
  "ctaSubtitle": "Get practical training, approved tools, and tested prompts across all 11 network agencies",
  "ctaCreateAccount": "Create account",
  "ctaWatchTour": "Watch platform tour",
  "toolsApprovedKicker": "Approved stack",
  "tryThisLabKicker": "Prompt lab",
  "tryThisLabTitle": "Experiment with tested prompts",
  "tryThisLabSubtitle": "Prompts and workflows tested by agency teams. Copy a template or preview a sample output.",
  "winsGalleryKicker": "Peer gallery",
  "gapQueueKicker": "Curriculum queue",
  "gapQueueTitle": "Content Gap Queue",
  "gapQueueSubtitle": "Questions that returned low confidence in Ask AI, routed to L&D for module creation",
  "certTrackerTitle": "Curriculum overview",
  "certLevel": "Agency AI foundations",
  "certDesc": "Video modules and tool guardrails across all agency training tracks",
  "certCompletedCount": "",
  "certTotalXp": "",
  "completedLabel": "Published modules",
  "totalXpLabel": "Training tracks"
};

export const INITIAL_WHATS_NEW = [];
export const INITIAL_TRY_THIS = [];
export const INITIAL_CHANGELOG = [];
export const INITIAL_ACTIVITY = [];

export const INITIAL_WINS: WinItem[] = [
  {
    id: 'win-1',
    authorName: 'Maya R.',
    authorRole: 'Senior Strategist',
    agency: 'Cossette',
    location: 'Montreal',
    avatarUrl: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=200&h=200&q=80',
    title: '60 user interviews synthesized in one afternoon',
    summary: 'Synthesized 60 user interviews into a themed insights deck in one afternoon with Gemini',
    backstory: 'We were staring at 45 hours of raw zoom recordings and unstructured interview transcripts for a major telecommunications rebrand pitch. Instead of manual tagging that typically takes our strategy team 4 business days, we uploaded transcripts into NotebookLM and cross-referenced with Gemini Enterprise prompt chains. We extracted 8 recurring tension points and 14 validated customer quotes with verifiable timecodes.',
    promptCode: `You are a Principal Consumer Strategist at an advertising agency. 
Review the following user interview transcripts and identify:
1. Top 5 emotional friction points mentioned across at least 3 participants.
2. Direct quotes illustrating each friction point (cite participant ID).
3. The unspoken belief system driving customer hesitations.
4. Strategic implications for a brand campaign positioning.

Format the output into an executive slide deck outline with headline, 3 data proof points, and strategic takeaway for each theme.

Transcripts:
[ paste transcript batch here ]`,
    toolUsed: 'Gemini Enterprise & NotebookLM',
    kudos: 24,
    userHasUpvoted: false,
    createdAt: '2026-10-10',
    tags: ['Strategy', 'Customer Insights', 'Deck Prep']
  },
  {
    id: 'win-2',
    authorName: 'Daniel K.',
    authorRole: 'Account Director',
    agency: 'Cossette',
    location: 'Toronto',
    avatarUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&h=200&q=80',
    title: 'Recap turnaround reduced from 2 hours to 10 minutes',
    summary: 'Cut recap turnaround from two hours to ten minutes with the transcript prompt',
    backstory: 'Client status meetings with 12 stakeholders would generate messy disorganized notes. By adopting the standard Go AI Hub meeting transcript prompt, our account managers drop the raw Google Meet transcript in and generate a formatted client-ready email with clear deliverable owners and milestone dates right after the call.',
    promptCode: `You are my meeting assistant. Here is a raw call transcript.

Produce, in this order:
1) A 3-sentence summary a client could read
2) Key decisions made
3) Action items - owner + due date each
4) Open questions to follow up

Keep it tight and jargon-free.

Transcript:
[ paste transcript here ]`,
    toolUsed: 'Gemini for Workspace',
    kudos: 31,
    userHasUpvoted: false,
    createdAt: '2026-10-11',
    tags: ['Account', 'Client Comms', 'Meeting Productivity']
  },
  {
    id: 'win-3',
    authorName: 'Priya S.',
    authorRole: 'Art Director',
    agency: 'K72',
    location: 'Vancouver',
    avatarUrl: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=200&h=200&q=80',
    title: '40 poster directions explored with Firefly before review',
    summary: 'Explored 40 poster directions with Firefly before the first internal review',
    backstory: 'Ahead of an initial creative sprint for an eco-mobility client, I needed to visualize multiple art directions ranging from brutalist typography over textured concrete to organic watercolor textures. Using Adobe Firefly with enterprise IP indemnity, I generated 40 distinct visual directions in 90 minutes. We brought 6 rendered boards to the internal review instead of rough scamps.',
    promptCode: `Commercial lifestyle poster key visual, minimalist Scandinavian aesthetic, organic natural textures, architectural concrete wall with soft shadows, subtle dandelion spore dispersal, clean cinematic lighting, 35mm lens, 8k resolution, muted pastel tones with deep slate contrast --style commercial-editorial`,
    toolUsed: 'Adobe Firefly',
    kudos: 18,
    userHasUpvoted: false,
    createdAt: '2026-10-09',
    tags: ['Design', 'Creative Direction', 'Concepting']
  },
  {
    id: 'win-4',
    authorName: 'Marc-Antoine B.',
    authorRole: 'Creative Technologist',
    agency: 'Septième',
    location: 'Montreal',
    avatarUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&h=200&q=80',
    title: 'Interactive WebGL prototype built in half a day',
    summary: 'Built an interactive WebGL particle visualizer for a pitch using Claude and Gemini code assist',
    backstory: 'Our pitch team wanted a live interactive digital experience to demonstrate brand motion. Working with Gemini code reasoning, I scaffolded the Three.js shader pipeline and audio reactive curves in under 4 hours. The client approved the concept in the room.',
    promptCode: `Write a modular Three.js fragment and vertex shader simulation that maps audio frequency bins to Perlin noise displacement on an icosahedron geometry. Maintain 60fps on mobile Safari.`,
    toolUsed: 'Gemini Code Assist',
    kudos: 42,
    userHasUpvoted: false,
    createdAt: '2026-10-08',
    tags: ['Technology', 'Creative Tech', 'Three.js']
  },
  {
    id: 'win-5',
    authorName: 'Sarah L.',
    authorRole: 'Media Planner',
    agency: 'Jungle Media',
    location: 'Toronto',
    avatarUrl: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=200&h=200&q=80',
    title: 'Cross-channel spend allocation modeling in Sheets',
    summary: 'Calculated flighting and reach-frequency curves across 5 media channels in Sheets using Gemini formulas',
    backstory: 'Comparing GRPs, CPMs, and marginal conversion lift across connected TV, Meta, programmatic audio, and DOOH used to require complex manual spreadsheets. Gemini formula generation helped automate scenario modeling and generated executive variance notes quickly.',
    promptCode: `=GEMINI("Analyze the following channel CPM and incremental reach table. Recommend an optimal budget reallocation of $250k from linear TV into digital audio and programmatic display that maximizes unique reach.")`,
    toolUsed: 'Gemini for Workspace (Sheets)',
    kudos: 29,
    userHasUpvoted: false,
    createdAt: '2026-10-07',
    tags: ['Media Planning', 'Sheets', 'Analytics']
  },
  {
    id: 'win-6',
    authorName: 'Alexandre T.',
    authorRole: 'Lead Data Scientist',
    agency: 'Munvo',
    location: 'Montreal',
    avatarUrl: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=200&h=200&q=80',
    title: 'Customer journey segmentation with BigQuery ML',
    summary: 'Generated SQL feature transformations and segment clusters for an airline loyalty client in 20 minutes',
    backstory: 'We used Gemini Enterprise to generate validated BigQuery SQL queries on 14 million loyalty redemption rows, cutting feature engineering time by 80% while preserving strict GDPR and PII masking parameters.',
    promptCode: `Write a BigQuery SQL query to calculate rolling 90-day recency, frequency, and monetary value (RFM) metrics by user_id, normalizing values between 0 and 1 using percentile rankings. Ensure all PII fields remain salted and hashed.`,
    toolUsed: 'Gemini Enterprise',
    kudos: 37,
    userHasUpvoted: false,
    createdAt: '2026-10-05',
    tags: ['Data Science', 'SQL', 'BigQuery']
  }
];

export const INITIAL_LESSONS: LessonItem[] = [
  {
    "id": "lesson-1792664723333",
    "title": "Gemini Enterprise Agent Platform",
    "description": "Walkthrough by Google Cloud covering workspace agent setup, client confidentiality rules, and repeatable prompt templates.",
    "duration": "10 min",
    "category": "Setup",
    "level": "Beginner",
    "views": "412 views",
    "youtubeId": "t6Akeci5J8U",
    "thumbnailUrl": "https://i.ytimg.com/vi/t6Akeci5J8U/hqdefault.jpg",
    "keyTakeaways": [
      "Configure Gemini Enterprise workspace agents",
      "Apply client confidentiality guardrails"
    ],
    "tools": [
      "Gemini Enterprise"
    ],
    "isEdited": true,
    "isCustom": true
  },
  {
    "id": "lesson-1792664684847",
    "title": "Smart Persona",
    "description": "Internal Munvo session on building structured audience personas with enterprise grounding and prompt constraints.",
    "duration": "12 min",
    "category": "Setup",
    "level": "Beginner",
    "views": "286 views",
    "youtubeId": "VHMgDCWA7qk",
    "thumbnailUrl": "https://i.ytimg.com/vi/VHMgDCWA7qk/hqdefault.jpg",
    "keyTakeaways": [
      "Structure reusable persona system prompts",
      "Validate persona assumptions against research docs"
    ],
    "tools": [
      "Gemini Enterprise"
    ],
    "isEdited": true,
    "isCustom": true
  },
  {
    "id": "lesson-1792664495360",
    "title": "Using Gemini across Workspace, NotebookLM, and Enterprise",
    "description": "Google Workspace overview comparing when to use inline Docs/Sheets tools, NotebookLM sources, and Gemini Enterprise.",
    "duration": "12 min",
    "category": "Setup",
    "level": "Beginner",
    "views": "534 views",
    "youtubeId": "n9j_Tbj7NHQ",
    "thumbnailUrl": "https://i.ytimg.com/vi/n9j_Tbj7NHQ/hqdefault.jpg",
    "keyTakeaways": [
      "Route briefs to the right Google AI surface",
      "Keep source citations intact across tools"
    ],
    "tools": [
      "Gemini Enterprise"
    ],
    "isEdited": true,
    "isCustom": true
  },
  {
    "id": "lesson-1792663802338",
    "title": "Train Gemini to match an editorial style guide",
    "description": "Step-by-step guide to supplying few-shot brand voice examples, tone rules, and banned phrase lists.",
    "duration": "9 min",
    "category": "Workspace",
    "level": "Beginner",
    "views": "319 views",
    "youtubeId": "3ZEtuzLrZaQ",
    "thumbnailUrl": "https://img.youtube.com/vi/3ZEtuzLrZaQ/hqdefault.jpg",
    "keyTakeaways": [
      "Provide three clean writing samples in context",
      "Enforce length limits and tone guardrails"
    ],
    "tools": [
      "Gemini Enterprise"
    ],
    "isEdited": true,
    "isCustom": true
  },
  {
    "id": "lesson-1792663612476",
    "title": "Structured workflows with Gemini Deep Research",
    "description": "Techniques for scoping competitive landscape scans, checking source citations, and exporting structured briefs.",
    "duration": "7 min",
    "category": "Research",
    "level": "Beginner",
    "views": "448 views",
    "youtubeId": "qEe5Zd-pRPo",
    "thumbnailUrl": "https://img.youtube.com/vi/qEe5Zd-pRPo/hqdefault.jpg",
    "keyTakeaways": [
      "Scope multi-step research questions clearly",
      "Verify primary sources before quoting"
    ],
    "tools": [
      "Gemini Enterprise"
    ],
    "isEdited": true,
    "isCustom": true
  },
  {
    "id": "lesson-1792662978485",
    "title": "How to use Google NotebookLM for client briefs",
    "description": "Practical walkthrough on organizing client PDFs, meeting transcripts, and research decks into cited notebooks.",
    "duration": "11 min",
    "category": "Research",
    "level": "Beginner",
    "views": "612 views",
    "youtubeId": "uSVBfyHBiDU",
    "thumbnailUrl": "https://i.ytimg.com/vi/uSVBfyHBiDU/hqdefault.jpg",
    "keyTakeaways": [
      "Isolate client documents per notebook",
      "Export cited briefing summaries"
    ],
    "tools": [
      "NotebookLM"
    ],
    "isEdited": true,
    "isCustom": true
  },
  {
    "id": "lesson-1792662845361",
    "title": "Commercial graphic concepting with Firefly and Midjourney",
    "description": "Comparing licensed Adobe Firefly outputs against internal Midjourney moodboards for art direction reviews.",
    "duration": "7 min",
    "category": "Creative",
    "level": "Intermediate",
    "views": "375 views",
    "youtubeId": "IxiKiRHy2v4",
    "thumbnailUrl": "https://i.ytimg.com/vi/IxiKiRHy2v4/hqdefault.jpg",
    "keyTakeaways": [
      "Separate licensed client assets from moodboards",
      "Use style references for consistent series"
    ],
    "tools": [
      "Adobe Firefly"
    ],
    "isEdited": true,
    "isCustom": true
  },
  {
    "id": "lesson-1792662780137",
    "title": "Five Google Sheets data cleaning patterns",
    "description": "Using =GEMINI() in Sheets to standardize messy survey responses, extract entities, and classify sentiment.",
    "duration": "6 min",
    "category": "Workflow",
    "level": "Beginner",
    "views": "490 views",
    "youtubeId": "pIblnnAtjmk",
    "thumbnailUrl": "https://i.ytimg.com/vi/pIblnnAtjmk/hqdefault.jpg",
    "keyTakeaways": [
      "Use =GEMINI() for batch text classification",
      "Normalize inconsistent columns before pivoting"
    ],
    "tools": [
      "Gemini for Workspace"
    ],
    "isEdited": true,
    "isCustom": true
  }
];

export const INITIAL_TOOLS: ToolItem[] = [
  {
    id: 'tool-1',
    name: 'Gemini for Workspace',
    tagline: 'Drafts, summaries, and data cleanup inside Docs, Sheets, and Gmail',
    description: 'Embedded natively in Docs, Sheets, Slides, Drive, and Gmail. Enables contextual draft generation, automated spreadsheet formulas, presentation slide outlines, and email thread summaries with enterprise security.',
    category: 'Spreadsheets & Docs',
    agencyApproval: 'Approved Enterprise',
    iconType: 'workspace',
    guideUrl: '/tools/gemini-workspace',
    features: ['=GEMINI() in Sheets', 'Help me write in Docs', 'Slide concepting', 'Email recap in Gmail'],
    recommendedFor: ['Account Managers', 'Media Planners', 'Operations', 'Copywriters']
  },
  {
    id: 'tool-2',
    name: 'Gemini Enterprise',
    tagline: 'Chat and research over company data with zero-retention guardrails',
    description: 'The enterprise AI interface backed by Google Vertex AI with zero data retention for training, SOC2 compliance, and direct grounding in company knowledge repositories.',
    category: 'Text & Reasoning',
    agencyApproval: 'Approved Enterprise',
    iconType: 'enterprise',
    guideUrl: '/tools/gemini-enterprise',
    features: ['Zero training on company data', 'Multi-document grounding', 'Deep research modes', 'Code interpreter'],
    recommendedFor: ['Strategists', 'Creative Directors', 'Data Scientists', 'Client Leads']
  },
  {
    id: 'tool-3',
    name: 'Gemini App',
    tagline: 'Standalone chat for quick asks across web and mobile',
    description: 'Fast multimodal chat for quick drafting, brainstorm iterations, image inspections, and everyday workflow tasks across web and mobile devices.',
    category: 'Text & Reasoning',
    agencyApproval: 'Approved Enterprise',
    iconType: 'gemini',
    guideUrl: '/tools/gemini-app',
    features: ['Fast response latency', 'Mobile app sync', 'Voice input support', 'Web search grounding'],
    recommendedFor: ['All Agency Staff', 'New Learners', 'Quick Brainstorms']
  },
  {
    id: 'tool-4',
    name: 'NotebookLM',
    tagline: 'Ground answers in your own briefs and decks with source citations',
    description: 'An AI research workspace grounded strictly in the source documents you upload (PDFs, Docs, web links, audio transcripts), with verifiable inline citations.',
    category: 'Research & Notes',
    agencyApproval: 'Approved Enterprise',
    iconType: 'notebooklm',
    guideUrl: '/tools/notebooklm',
    features: ['Document citations', 'Audio Overview briefings', 'Briefing synthesis', 'Source isolation'],
    recommendedFor: ['Strategists', 'Researchers', 'Account Leads', 'Planners']
  },
  {
    id: 'tool-5',
    name: 'Adobe Firefly',
    tagline: 'Commercial-safe image generation trained on licensed stock',
    description: 'Enterprise image and vector generator trained on Adobe Stock and public domain content, backed by Adobe intellectual property indemnification.',
    category: 'Visual & Creative',
    agencyApproval: 'Approved Enterprise',
    iconType: 'firefly',
    guideUrl: '/tools/adobe-firefly',
    features: ['IP indemnification', 'Generative Fill in Photoshop', 'Text to Vector in Illustrator', 'Style matching'],
    recommendedFor: ['Art Directors', 'Designers', 'Production Artists', 'Retouchers']
  },
  {
    id: 'tool-6',
    name: 'Claude 3.5 Sonnet',
    tagline: 'Code generation, interactive prototypes, and long-form editorial tone',
    description: 'Model for front-end interactive prototypes, software logic, SVG layout coding, and nuanced editorial edits with a 200k token context window.',
    category: 'Text & Reasoning',
    agencyApproval: 'Pilot Team',
    iconType: 'claude',
    guideUrl: '/tools/claude',
    features: ['Artifacts rendering', 'Code accuracy', '200k context window', 'Editorial prose'],
    recommendedFor: ['Creative Technologists', 'Developers', 'Senior Copywriters']
  }
];

export const INITIAL_GAPS: ContentGap[] = [
  {
    id: 'gap-1',
    queryText: 'How to automate client weekly status reports using Gemini in Google Slides?',
    routingTrace: [
      { step: 1, source: 'Internal Library', status: 'NO_MATCH', confidence: 0.38, latencyMs: 220 },
      { step: 2, source: 'Gemini Enterprise', status: 'MATCH_FOUND', confidence: 0.74, latencyMs: 1100 }
    ],
    userEmail: 'kevin.clarke@munvo.ca',
    userAgency: 'Munvo',
    userRole: 'Director of AI Strategy',
    timestamp: '2026-10-11T14:32:00Z',
    notes: 'Account managers are asking for a repeatable template to export Sheet metrics directly into client Slides.',
    status: 'Curriculum Planned',
    priority: 'High',
    upvotes: 14
  },
  {
    id: 'gap-2',
    queryText: 'How to conduct legal compliance checks on generative AI images for financial clients?',
    routingTrace: [
      { step: 1, source: 'Internal Library', status: 'NO_MATCH', confidence: 0.25, latencyMs: 195 },
      { step: 2, source: 'Gemini Enterprise', status: 'LOW_CONFIDENCE', confidence: 0.49, latencyMs: 1250 },
      { step: 3, source: 'YouTube Data API', status: 'VIDEO_FOUND', confidence: 0.65, latencyMs: 340 }
    ],
    userEmail: 'maya.r@cossette.com',
    userAgency: 'Cossette',
    userRole: 'Senior Strategist',
    timestamp: '2026-10-10T11:15:00Z',
    notes: 'Need an agency-wide compliance flowchart before delivering Firefly and Midjourney assets to banking clients.',
    status: 'In Production',
    priority: 'High',
    upvotes: 22
  },
  {
    id: 'gap-3',
    queryText: 'Midjourney parameter cheat sheet for automotive reflections and lighting',
    routingTrace: [
      { step: 1, source: 'Internal Library', status: 'NO_MATCH', confidence: 0.41, latencyMs: 210 },
      { step: 2, source: 'Gemini Enterprise', status: 'MATCH_FOUND', confidence: 0.81, latencyMs: 980 }
    ],
    userEmail: 'priya.s@k72.ca',
    userAgency: 'K72',
    userRole: 'Art Director',
    timestamp: '2026-10-09T09:44:00Z',
    notes: 'Car commercials need specific studio lighting parameters (--s 250 --v 6.1).',
    status: 'Under Review',
    priority: 'Medium',
    upvotes: 9
  }
];

export const PRESET_QUERIES: Record<string, QueryResult> = {
  'How do I use Gemini in Sheets?': {
    input: 'How do I use Gemini in Sheets?',
    sourceLabel: 'Internal Library',
    routingTrace: [
      { step: 1, source: 'Internal Library', status: 'MATCH_FOUND', confidence: 0.92, latencyMs: 210 }
    ],
    answer: 'You can use Gemini in Google Sheets by opening the Gemini sidepanel or using the =GEMINI() function to categorize text, summarize feedback, and generate formulas. For example, enter `=GEMINI("Categorize this feedback into Positive, Neutral or Negative", A2)` to classify survey rows.',
    sourceUrl: '/learn/gemini-in-sheets-guide',
    guardrailRequired: false,
    thumbsUpCount: 42,
    thumbsDownCount: 1,
    relatedLessons: [
      { title: 'Five Google Sheets data cleaning patterns', duration: '6 min', url: '#lesson-6' },
      { title: 'Gemini Enterprise Agent Platform', duration: '10 min', url: '#lesson-1' }
    ]
  },
  'How do I create a workflow in Studio Flows?': {
    input: 'How do I create a workflow in Studio Flows?',
    sourceLabel: 'Gemini Enterprise',
    routingTrace: [
      { step: 1, source: 'Internal Library', status: 'NO_MATCH', confidence: 0.42, latencyMs: 180 },
      { step: 2, source: 'Gemini Enterprise', status: 'MATCH_FOUND', confidence: 0.85, latencyMs: 1150 }
    ],
    answer: 'Studio Flows lets you chain multi-step prompt nodes. Open Google AI Studio, click "New Flow", choose a trigger (such as a Workspace Doc edit or webhook), and connect Gemini nodes to process inputs and route formatted outputs to Sheets or email.',
    sourceUrl: null,
    guardrailRequired: true,
    thumbsUpCount: 19,
    thumbsDownCount: 2,
    relatedLessons: [
      { title: 'Structured workflows with Gemini Deep Research', duration: '7 min', url: '#lesson-3' }
    ]
  },
  'Show me a video tutorial for Midjourney concepting': {
    input: 'Show me a video tutorial for Midjourney concepting',
    sourceLabel: 'Video Suggestion',
    routingTrace: [
      { step: 1, source: 'Internal Library', status: 'NO_MATCH', confidence: 0.31, latencyMs: 190 },
      { step: 2, source: 'Gemini Enterprise', status: 'LOW_CONFIDENCE', confidence: 0.50, latencyMs: 880 },
      { step: 3, source: 'YouTube Data API', status: 'VIDEO_FOUND', confidence: 0.95, latencyMs: 320 }
    ],
    answer: 'Here is an approved agency walkthrough on image generation for concepting and moodboards, covering style consistency, camera angles, and licensing boundaries:',
    sourceUrl: null,
    guardrailRequired: false,
    videoCard: {
      title: 'Commercial graphic concepting with Firefly and Midjourney',
      duration: '7 min',
      category: 'Creative',
      youtubeId: 'IxiKiRHy2v4',
      channel: 'Go AI Hub Creative Lab',
      views: '375 views'
    },
    thumbsUpCount: 56,
    thumbsDownCount: 0
  },
  'Gemini in Workspace': {
    input: 'Gemini in Workspace',
    sourceLabel: 'Internal Library',
    routingTrace: [
      { step: 1, source: 'Internal Library', status: 'MATCH_FOUND', confidence: 0.96, latencyMs: 185 }
    ],
    answer: 'Gemini in Google Workspace provides inline assistance across Docs (Help me write), Gmail (thread summarization and drafts), Sheets (=GEMINI() formulas), and Slides (outline drafting). It is provisioned across all 11 network agencies with enterprise data privacy.',
    sourceUrl: '/tools/gemini-workspace',
    guardrailRequired: false,
    thumbsUpCount: 68,
    thumbsDownCount: 1,
    relatedLessons: [
      { title: 'Five Google Sheets data cleaning patterns', duration: '6 min', url: '#lesson-6' },
      { title: 'Train Gemini to match an editorial style guide', duration: '9 min', url: '#lesson-2' }
    ]
  },
  'Prompting basics': {
    input: 'Prompting basics',
    sourceLabel: 'Internal Library',
    routingTrace: [
      { step: 1, source: 'Internal Library', status: 'MATCH_FOUND', confidence: 0.89, latencyMs: 205 }
    ],
    answer: 'The 4-step agency prompt structure:\n1. Role: Define the perspective ("You are a senior brand strategist").\n2. Context: Include industry, tone constraints, and audience.\n3. Task & Format: Specify exact output structure (e.g. 3-bullet summary, table columns).\n4. Guardrails: List banned words, tone rules, and length limits.',
    sourceUrl: '/learn/prompting-fundamentals',
    guardrailRequired: false,
    thumbsUpCount: 84,
    thumbsDownCount: 2,
    relatedLessons: [
      { title: 'Train Gemini to match an editorial style guide', duration: '9 min', url: '#lesson-2' },
      { title: 'Gemini Enterprise Agent Platform', duration: '10 min', url: '#lesson-1' }
    ]
  },
  'Make a client deck': {
    input: 'Make a client deck',
    sourceLabel: 'Internal Library',
    routingTrace: [
      { step: 1, source: 'Internal Library', status: 'MATCH_FOUND', confidence: 0.87, latencyMs: 225 }
    ],
    answer: 'To turn research or briefs into an executive slide outline:\n1. Upload your brief or raw transcripts into NotebookLM to extract cited themes.\n2. Prompt Gemini: "Format these themes into a 7-slide narrative arc: Context, Friction, Opportunity, Strategic Pillar, Creative Expression, Rollout, Measurement".\n3. Export the outline into Google Slides using the agency master template.',
    sourceUrl: '/learn/client-deck-generation',
    guardrailRequired: false,
    thumbsUpCount: 51,
    thumbsDownCount: 3,
    relatedLessons: [
      { title: 'Structured workflows with Gemini Deep Research', duration: '7 min', url: '#lesson-3' }
    ]
  },
  'AI image tools': {
    input: 'AI image tools',
    sourceLabel: 'Internal Library',
    routingTrace: [
      { step: 1, source: 'Internal Library', status: 'MATCH_FOUND', confidence: 0.91, latencyMs: 195 }
    ],
    answer: 'Approved image tool guidance across the network:\n• Adobe Firefly: Commercial-safe with IP indemnity. Use for client deliverables, key visuals, and retouched photography.\n• Midjourney v6.1: Use for internal moodboarding, stylistic exploration, and early concept scamps.\n• Runway Gen-3: Approved for motion moodboards and pitch animatics.',
    sourceUrl: '/tools/image-generation-policy',
    guardrailRequired: false,
    thumbsUpCount: 63,
    thumbsDownCount: 0,
    relatedLessons: [
      { title: 'Commercial graphic concepting with Firefly and Midjourney', duration: '7 min', url: '#lesson-5' }
    ]
  }
};

/**
 * Dynamic cascade simulation function for custom search queries
 */
export function simulateCascadeSearch(query: string): QueryResult {
  const trimmed = query.trim();
  const lower = trimmed.toLowerCase();

  // Check for Sheets
  if (lower.includes('sheets')) {
    return {
      input: query,
      sourceLabel: 'Internal Library',
      routingTrace: [
        { step: 1, source: 'Internal Library', status: 'MATCH_FOUND', confidence: 0.92, latencyMs: 210 }
      ],
      answer: 'You can use Gemini in Google Sheets by opening the Gemini sidepanel or using the =GEMINI() function to categorize text, summarize feedback, and generate formulas. For example, enter `=GEMINI("Categorize this feedback into Positive, Neutral or Negative", A2)` to classify survey rows.',
      sourceUrl: '/learn/gemini-in-sheets-guide',
      guardrailRequired: false,
      thumbsUpCount: 42,
      thumbsDownCount: 1,
      relatedLessons: [
        { title: 'Five Google Sheets data cleaning patterns', duration: '6 min', url: '#lesson-6' },
        { title: 'Gemini Enterprise Agent Platform', duration: '10 min', url: '#lesson-1' }
      ]
    };
  }

  // Check Studio Flows
  if (lower.includes('studio') || lower.includes('flow')) {
    return {
      input: query,
      sourceLabel: 'Gemini Enterprise',
      routingTrace: [
        { step: 1, source: 'Internal Library', status: 'NO_MATCH', confidence: 0.42, latencyMs: 180 },
        { step: 2, source: 'Gemini Enterprise', status: 'MATCH_FOUND', confidence: 0.85, latencyMs: 1150 }
      ],
      answer: 'Studio Flows lets you chain multi-step prompt nodes. Open Google AI Studio, click "New Flow", choose a trigger (such as a Workspace Doc edit or webhook), and connect Gemini nodes to process inputs and route formatted outputs to Sheets or email.',
      sourceUrl: null,
      guardrailRequired: true,
      thumbsUpCount: 19,
      thumbsDownCount: 2,
      relatedLessons: [
        { title: 'Structured workflows with Gemini Deep Research', duration: '7 min', url: '#lesson-3' }
      ]
    };
  }

  // Explicit video query -> Route to Tier 3 (YouTube Data API)
  if (lower.includes('video') || lower.includes('tutorial') || lower.includes('watch') || lower.includes('youtube')) {
    return {
      input: query,
      sourceLabel: 'Video Suggestion',
      routingTrace: [
        { step: 1, source: 'Internal Library', status: 'NO_MATCH', confidence: 0.35, latencyMs: 190 },
        { step: 2, source: 'Gemini Enterprise', status: 'LOW_CONFIDENCE', confidence: 0.52, latencyMs: 820 },
        { step: 3, source: 'YouTube Data API', status: 'VIDEO_FOUND', confidence: 0.94, latencyMs: 310 }
      ],
      answer: `Matching video walkthrough for "${query}". Review the step-by-step demonstration below:`,
      sourceUrl: null,
      guardrailRequired: false,
      videoCard: {
        title: `Workshop: ${query.length > 40 ? query.slice(0, 40) + '...' : query}`,
        duration: '11 min',
        category: 'Tutorial',
        youtubeId: 'b4bK_iKq2dY',
        channel: 'Go AI Hub Creative Lab',
        views: '310 views'
      },
      thumbsUpCount: 12,
      thumbsDownCount: 0
    };
  }

  // Internal library keywords -> Route to Tier 1
  if (lower.includes('workspace') || lower.includes('prompt') || lower.includes('library') || lower.includes('guidelines') || lower.includes('deck') || lower.includes('policy')) {
    return {
      input: query,
      sourceLabel: 'Internal Library',
      routingTrace: [
        { step: 1, source: 'Internal Library', status: 'MATCH_FOUND', confidence: 0.88, latencyMs: 205 }
      ],
      answer: `From our internal library: For "${query}", use standard Google Workspace workflows and verified prompt templates within your enterprise-authenticated account so interactions stay isolated.`,
      sourceUrl: '/learn/enterprise-guides',
      guardrailRequired: false,
      thumbsUpCount: 15,
      thumbsDownCount: 1,
      relatedLessons: [
        { title: 'Gemini Enterprise Agent Platform', duration: '10 min', url: '#lesson-1' },
        { title: 'Train Gemini to match an editorial style guide', duration: '9 min', url: '#lesson-2' }
      ]
    };
  }

  // Fallback to Tier 2: Gemini Enterprise with mandatory Security Guardrail
  return {
    input: query,
    sourceLabel: 'Gemini Enterprise',
    routingTrace: [
      { step: 1, source: 'Internal Library', status: 'NO_MATCH', confidence: 0.44, latencyMs: 185 },
      { step: 2, source: 'Gemini Enterprise', status: 'MATCH_FOUND', confidence: 0.83, latencyMs: 1120 }
    ],
    answer: `Gemini Enterprise response for "${query}": Structure the request with explicit input constraints, target output format, and brief context. Refine steps iteratively using the Workspace sidepanel or multi-turn follow-ups.`,
    sourceUrl: null,
    guardrailRequired: true,
    thumbsUpCount: 8,
    thumbsDownCount: 0,
    relatedLessons: [
      { title: 'Structured workflows with Gemini Deep Research', duration: '7 min', url: '#lesson-3' }
    ]
  };
}
