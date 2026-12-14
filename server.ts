import express, { Request, Response } from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import fs from 'fs';
import { GoogleGenAI, Type } from '@google/genai';

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  httpOptions: {
    headers: {
      'User-Agent': 'aistudio-build',
    }
  }
});

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT ? parseInt(process.env.PORT, 10) : 3000;

app.use(express.json());

// In-memory backend database for demo accounts and wins
interface BackendUser {
  id: string;
  name: string;
  email: string;
  passwordHash: string; // demo plain or hashed
  agency: string;
  role: string;
  avatarUrl?: string;
  createdAt: string;
}

const usersDatabase: BackendUser[] = [
  {
    id: 'user-demo-1',
    name: 'Kevin Clarke',
    email: 'kevin.clarke@munvo.ca',
    passwordHash: 'password123',
    agency: 'Munvo',
    role: 'Lead Marketing Technologist & AI Strategy',
    avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&h=200&q=80',
    createdAt: '2026-10-01'
  },
  {
    id: 'user-demo-2',
    name: 'Maya R.',
    email: 'maya.r@cossette.com',
    passwordHash: 'cossette2026',
    agency: 'Cossette',
    role: 'Senior Strategist',
    avatarUrl: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=200&h=200&q=80',
    createdAt: '2026-10-05'
  }
];

// Simple session token map for demo backend
const activeSessions = new Map<string, BackendUser>();

// -------------------------------------------------------------
// Authentication Endpoints
// -------------------------------------------------------------

// POST /api/auth/register
app.post('/api/auth/register', (req: Request, res: Response) => {
  const { name, email, password, agency, role } = req.body;

  if (!name || !email || !password || !agency) {
    return res.status(400).json({ error: 'Name, email, password, and agency are required.' });
  }

  const existing = usersDatabase.find((u) => u.email.toLowerCase() === email.toLowerCase());
  if (existing) {
    return res.status(409).json({ error: 'An account with this email already exists.' });
  }

  const newUser: BackendUser = {
    id: `user-${Date.now()}`,
    name,
    email,
    passwordHash: password,
    agency,
    role: role || 'Agency Specialist',
    avatarUrl: `https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&h=200&q=80`,
    createdAt: new Date().toISOString()
  };

  usersDatabase.push(newUser);

  // Generate session token
  const token = `token-${newUser.id}-${Date.now()}`;
  activeSessions.set(token, newUser);

  return res.status(201).json({
    token,
    user: {
      name: newUser.name,
      email: newUser.email,
      agency: newUser.agency,
      role: newUser.role,
      avatarUrl: newUser.avatarUrl
    }
  });
});

// POST /api/auth/login
app.post('/api/auth/login', (req: Request, res: Response) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ error: 'Email and password are required.' });
  }

  const user = usersDatabase.find(
    (u) => u.email.toLowerCase() === email.toLowerCase() && u.passwordHash === password
  );

  if (!user) {
    return res.status(401).json({ error: 'Invalid email or password. Please use the Demo Credentials.' });
  }

  const token = `token-${user.id}-${Date.now()}`;
  activeSessions.set(token, user);

  return res.json({
    token,
    user: {
      name: user.name,
      email: user.email,
      agency: user.agency,
      role: user.role,
      avatarUrl: user.avatarUrl
    }
  });
});

// GET /api/auth/me
app.get('/api/auth/me', (req: Request, res: Response) => {
  const authHeader = req.headers.authorization;
  if (!authHeader) {
    return res.status(401).json({ error: 'No session provided.' });
  }

  const token = authHeader.replace('Bearer ', '');
  const user = activeSessions.get(token);

  if (!user) {
    return res.status(401).json({ error: 'Session expired or invalid.' });
  }

  return res.json({
    user: {
      name: user.name,
      email: user.email,
      agency: user.agency,
      role: user.role,
      avatarUrl: user.avatarUrl
    }
  });
});

// POST /api/auth/logout
app.post('/api/auth/logout', (req: Request, res: Response) => {
  const authHeader = req.headers.authorization;
  if (authHeader) {
    const token = authHeader.replace('Bearer ', '');
    activeSessions.delete(token);
  }
  return res.json({ success: true });
});

// POST /api/auth/google-work-profile
// Obtains email from Google Work Profile and authenticates the user
app.post('/api/auth/google-work-profile', (req: Request, res: Response) => {
  const { email, name, avatarUrl } = req.body;

  if (!email || typeof email !== 'string' || !email.includes('@')) {
    return res.status(400).json({ error: 'Valid work Gmail address from Google work profile is required.' });
  }

  const cleanEmail = email.trim().toLowerCase();
  const domain = cleanEmail.split('@')[1] || '';

  // Determine agency from domain or default
  let agency = 'Munvo';
  if (domain.includes('munvo')) agency = 'Munvo';
  else if (domain.includes('cossette') && domain.includes('media')) agency = 'Cossette Media';
  else if (domain.includes('cossette')) agency = 'Cossette';
  else if (domain.includes('k72')) agency = 'K72';
  else if (domain.includes('sept')) agency = 'Septième';
  else if (domain.includes('magic')) agency = 'Magic Circle Workshop';
  else if (domain.includes('jungle')) agency = 'Jungle Media';
  else if (domain.includes('impact')) agency = 'Impact Recherche';
  else if (domain.includes('plus')) agency = 'Plus Partners';
  else if (domain.includes('aim')) agency = 'AIM';
  else if (domain.includes('visionnaire')) agency = 'Visionnaire';

  let user = usersDatabase.find((u) => u.email.toLowerCase() === cleanEmail);
  if (!user) {
    const defaultName = cleanEmail.split('@')[0]
      .split(/[._-]/)
      .map((w: string) => w.charAt(0).toUpperCase() + w.slice(1))
      .join(' ');

    user = {
      id: `user-gwork-${Date.now()}`,
      name: name || defaultName || 'Agency Colleague',
      email: cleanEmail,
      passwordHash: 'google_work_profile_sso',
      agency,
      role: cleanEmail === 'kevin.clarke@munvo.ca' ? 'Lead Marketing Technologist & AI Strategy' : 'Agency Specialist',
      avatarUrl: avatarUrl || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&h=200&q=80',
      createdAt: new Date().toISOString()
    };
    usersDatabase.push(user);
  }

  const token = `token-${user.id}-${Date.now()}`;
  activeSessions.set(token, user);

  return res.json({
    token,
    user: {
      name: user.name,
      email: user.email,
      agency: user.agency,
      role: user.role,
      avatarUrl: user.avatarUrl,
      authMethod: 'google_work_profile',
      isSuperAdmin: user.email === 'kevin.clarke@munvo.ca' || user.name === 'Kevin Clarke'
    }
  });
});

// POST /api/auth/contingency-login
// Fallback when user is not visiting from within their Google work profile
app.post('/api/auth/contingency-login', (req: Request, res: Response) => {
  const { email, name, agency, role } = req.body;

  if (!email || typeof email !== 'string' || !email.includes('@')) {
    return res.status(400).json({ error: 'Company work email address is required for contingency login.' });
  }

  const cleanEmail = email.trim().toLowerCase();
  const domain = cleanEmail.split('@')[1] || '';

  // Determine agency from domain or provided agency
  let userAgency = agency;
  if (!userAgency) {
    if (domain.includes('munvo')) userAgency = 'Munvo';
    else if (domain.includes('cossette') && domain.includes('media')) userAgency = 'Cossette Media';
    else if (domain.includes('cossette')) userAgency = 'Cossette';
    else if (domain.includes('k72')) userAgency = 'K72';
    else if (domain.includes('sept')) userAgency = 'Septième';
    else if (domain.includes('magic')) userAgency = 'Magic Circle Workshop';
    else if (domain.includes('jungle')) userAgency = 'Jungle Media';
    else if (domain.includes('impact')) userAgency = 'Impact Recherche';
    else if (domain.includes('plus')) userAgency = 'Plus Partners';
    else if (domain.includes('aim')) userAgency = 'AIM';
    else if (domain.includes('visionnaire')) userAgency = 'Visionnaire';
    else userAgency = 'Munvo';
  }

  let user = usersDatabase.find((u) => u.email.toLowerCase() === cleanEmail);
  if (!user) {
    const defaultName = cleanEmail.split('@')[0]
      .split(/[._-]/)
      .map((w: string) => w.charAt(0).toUpperCase() + w.slice(1))
      .join(' ');

    user = {
      id: `user-contingency-${Date.now()}`,
      name: name || defaultName || 'Agency Colleague',
      email: cleanEmail,
      passwordHash: 'contingency_sso',
      agency: userAgency,
      role: role || (cleanEmail === 'kevin.clarke@munvo.ca' ? 'Lead Marketing Technologist & AI Strategy' : 'Agency Strategist'),
      avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&h=200&q=80',
      createdAt: new Date().toISOString()
    };
    usersDatabase.push(user);
  }

  const token = `token-${user.id}-${Date.now()}`;
  activeSessions.set(token, user);

  return res.json({
    token,
    user: {
      name: user.name,
      email: user.email,
      agency: user.agency,
      role: user.role,
      avatarUrl: user.avatarUrl,
      authMethod: 'contingency_email',
      isSuperAdmin: user.email === 'kevin.clarke@munvo.ca' || user.name === 'Kevin Clarke'
    }
  });
});

// GET /api/demo-credentials
app.get('/api/demo-credentials', (_req: Request, res: Response) => {
  res.json({
    demoAccounts: [
      {
        name: 'Kevin Clarke',
        email: 'kevin.clarke@munvo.ca',
        password: 'password123',
        agency: 'Munvo',
        role: 'Lead Marketing Technologist & AI Strategy'
      },
      {
        name: 'Maya R.',
        email: 'maya.r@cossette.com',
        password: 'cossette2026',
        agency: 'Cossette',
        role: 'Senior Strategist'
      }
    ]
  });
});

// -------------------------------------------------------------
// Hub Data Persistence (survives browser cache clearing & container reloads)
// -------------------------------------------------------------
const DATA_FILE = path.resolve(__dirname, 'server-data.json');

interface HubData {
  homeContent?: any;
  lessons?: any[];
  tracks?: string[];
  wins?: any[];
  contentGaps?: any[];
  whatsNewItems?: any[];
  tryThisItems?: any[];
  tools?: any[];
  changeLog?: any[];
  userActivityLog?: any[];
}

function readJsonFile(filePath: string): any | null {
  try {
    if (fs.existsSync(filePath)) {
      const raw = fs.readFileSync(filePath, 'utf-8');
      return JSON.parse(raw);
    }
  } catch (err) {
    console.error(`Error reading ${filePath}:`, err);
  }
  return null;
}

function getMockDataPath(): string | null {
  const candidates = [
    path.resolve(__dirname, 'src/data/mockData.ts'),
    path.resolve(process.cwd(), 'src/data/mockData.ts'),
    '/app/applet/src/data/mockData.ts'
  ];
  return candidates.find(p => fs.existsSync(p)) || null;
}

let persistentHubData: HubData = readJsonFile(DATA_FILE) || {};

function savePersistentData(data: HubData) {
  try {
    fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2), 'utf-8');
    console.log('Successfully saved to server-data.json');
  } catch (err) {
    console.error('Failed to write server-data.json:', err);
  }
}

// Helper to safely synchronize changes to src/data/mockData.ts if file exists
function syncMockDataFile(incoming: HubData) {
  try {
    const mockDataPath = getMockDataPath();
    if (!mockDataPath) return;

    let content = fs.readFileSync(mockDataPath, 'utf-8');

    if (incoming.homeContent) {
      const formatted = JSON.stringify(incoming.homeContent, null, 2);
      const regex = /export const INITIAL_HOME_CONTENT[\s\S]*?=\s*\{[\s\S]*?\};/;
      const replacement = `export const INITIAL_HOME_CONTENT = ${formatted};`;
      if (regex.test(content)) {
        content = content.replace(regex, () => replacement);
      }
    }

    if (incoming.whatsNewItems && Array.isArray(incoming.whatsNewItems) && incoming.whatsNewItems.length > 0) {
      const formatted = JSON.stringify(incoming.whatsNewItems, null, 2);
      const regex = /export const INITIAL_WHATS_NEW[\s\S]*?=\s*\[[\s\S]*?\];/;
      const replacement = `export const INITIAL_WHATS_NEW = ${formatted};`;
      if (regex.test(content)) {
        content = content.replace(regex, () => replacement);
      }
    }

    if (incoming.tryThisItems && Array.isArray(incoming.tryThisItems) && incoming.tryThisItems.length > 0) {
      const formatted = JSON.stringify(incoming.tryThisItems, null, 2);
      const regex = /export const INITIAL_TRY_THIS[\s\S]*?=\s*\[[\s\S]*?\];/;
      const replacement = `export const INITIAL_TRY_THIS = ${formatted};`;
      if (regex.test(content)) {
        content = content.replace(regex, () => replacement);
      }
    }

    fs.writeFileSync(mockDataPath, content, 'utf-8');
  } catch (err) {
    console.error('Optional sync to mockData.ts error:', err);
  }
}

app.get('/api/hub-data', (_req: Request, res: Response) => {
  const fileData = readJsonFile(DATA_FILE);
  if (fileData) {
    persistentHubData = {
      ...persistentHubData,
      ...fileData,
      homeContent: {
        ...(persistentHubData.homeContent || {}),
        ...(fileData.homeContent || {})
      }
    };
  }
  res.json(persistentHubData);
});

app.post('/api/hub-data', (req: Request, res: Response) => {
  try {
    const incoming = req.body;
    const currentOnDisk = readJsonFile(DATA_FILE) || persistentHubData;

    const merged: HubData = {
      ...currentOnDisk,
      ...persistentHubData,
      ...incoming,
      homeContent: {
        ...(currentOnDisk.homeContent || {}),
        ...(persistentHubData.homeContent || {}),
        ...(incoming.homeContent || {})
      }
    };

    if (incoming.lessons) merged.lessons = incoming.lessons;
    if (incoming.tracks) merged.tracks = incoming.tracks;
    if (incoming.wins) merged.wins = incoming.wins;
    if (incoming.tools) merged.tools = incoming.tools;
    if (incoming.contentGaps) merged.contentGaps = incoming.contentGaps;
    if (incoming.whatsNewItems) merged.whatsNewItems = incoming.whatsNewItems;
    if (incoming.tryThisItems) merged.tryThisItems = incoming.tryThisItems;
    if (incoming.changeLog) merged.changeLog = incoming.changeLog;
    if (incoming.userActivityLog) merged.userActivityLog = incoming.userActivityLog;

    persistentHubData = merged;
    savePersistentData(merged);
    syncMockDataFile(merged);

    res.json({ success: true, data: persistentHubData });
  } catch (err) {
    console.error('Failed to save hub data:', err);
    res.status(500).json({ error: 'Failed to persist hub data' });
  }
});

// POST /api/derive-video-outcomes - Derive 4 simple expected outcomes (each <= 35 chars) for new videos
app.post('/api/derive-video-outcomes', async (req: Request, res: Response) => {
  try {
    const { title, description, youtubeId } = req.body;
    
    const prompt = `Analyze this tutorial video and derive 4 simple expected learning outcomes from the tutorial.
Video Title: ${title || 'Tutorial'}
Description: ${description || 'Tutorial video'}
YouTube ID: ${youtubeId || ''}

Requirements:
- Exactly 4 outcomes.
- Each outcome must be very concise, simple, and action-oriented.
- STRICT CONSTRAINT: Each outcome MUST BE strictly NO LONGER THAN 35 characters in length (<= 35 chars).
- Return JSON array of 4 strings.`;

    const response = await ai.models.generateContent({
      model: "gemini-3.8-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.STRING
          }
        }
      }
    });

    let outcomes: string[] = [];
    try {
      const text = response.text || "[]";
      outcomes = JSON.parse(text);
    } catch (e) {
      outcomes = [];
    }

    const cleanedOutcomes = (Array.isArray(outcomes) ? outcomes : [])
      .map(o => String(o).trim())
      .filter(Boolean)
      .slice(0, 4);

    const defaults = [
      "Set up workflow steps",
      "Apply data guardrails",
      "Use tested prompts",
      "Track cert progress"
    ];

    while (cleanedOutcomes.length < 4) {
      cleanedOutcomes.push(defaults[cleanedOutcomes.length] || "Learn AI best practices");
    }

    const finalOutcomes = cleanedOutcomes.map(o => o.length > 35 ? o.substring(0, 32) + "..." : o);

    res.json({ outcomes: finalOutcomes });
  } catch (err) {
    console.error('Error deriving video outcomes:', err);
    res.json({
      outcomes: [
        "Set up workflow steps",
        "Apply data guardrails",
        "Use tested prompts",
        "Track cert progress"
      ]
    });
  }
});

// -------------------------------------------------------------
// Vite Middlewares Integration & Static Serving
// -------------------------------------------------------------
async function startServer() {
  const isProduction = process.env.NODE_ENV === 'production';

  if (!isProduction) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true, hmr: process.env.DISABLE_HMR !== 'true' },
      appType: 'spa'
    });

    app.use(vite.middlewares);
  } else {
    // Serve pre-built static assets in production
    app.use(express.static(path.resolve(__dirname, 'dist')));
    app.get('*', (_req: Request, res: Response) => {
      res.sendFile(path.resolve(__dirname, 'dist', 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Go AI Hub full-stack server running on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
