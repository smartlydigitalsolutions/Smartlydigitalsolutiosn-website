import express from 'express';
import { createServer as createViteServer } from 'vite';
import cron from 'node-cron';
import { GoogleGenAI, Type } from '@google/genai';
import OpenAI from 'openai';
import { initializeApp } from 'firebase/app';
import { getFirestore, collection, addDoc, serverTimestamp, getDocs, query, orderBy } from 'firebase/firestore';
import fs from 'fs';
import path from 'path';
import { getClientIp, handleLeadSubmission } from './lib/leadProtection';

// Load Firebase Config
const firebaseConfigPath = path.resolve(process.cwd(), 'firebase-applet-config.json');
let firebaseConfig = null;
let db: any = null;

try {
  if (fs.existsSync(firebaseConfigPath)) {
    firebaseConfig = JSON.parse(fs.readFileSync(firebaseConfigPath, 'utf-8'));
    // Initialize Firebase Client SDK for Server
    const firebaseApp = initializeApp(firebaseConfig, 'server-app');
    db = getFirestore(firebaseApp, firebaseConfig.firestoreDatabaseId);
  } else {
    console.warn('firebase-applet-config.json not found. Firebase features will be disabled.');
  }
} catch (error) {
  console.error('Error loading Firebase config:', error);
}

// Initialize Gemini
let aiClient: GoogleGenAI | null = null;
function getAI(): GoogleGenAI {
  const key = process.env.GEMINI_API_KEY;
  if (!key) {
    throw new Error('GEMINI_API_KEY environment variable is required');
  }
  if (!aiClient) {
    aiClient = new GoogleGenAI({ apiKey: key });
  }
  return aiClient;
}

// Initialize OpenAI
let openaiClient: OpenAI | null = null;
function getOpenAI(): OpenAI | null {
  if (!openaiClient && process.env.OPENAI_API_KEY) {
    openaiClient = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
  }
  return openaiClient;
}

// Secret for server writes (to bypass client-only rules)
const SERVER_SECRET = process.env.SERVER_SECRET || '';

async function generateDailyArticles(count: number = 2) {
  console.log(`Starting generation of ${count} articles...`);
  try {
    const prompt = `
      You are an AI Business Advisor and Content Marketer for Smartly Digital Solutions.
      Write ${count} new, highly engaging, and educational blog articles for our website.
      
      Our core offers:
      1. Smartly Sales OS™ (AI-powered sales and marketing operating system, 24/7 AI voice assistant, instant follow-ups)
      2. Local Growth AI Engine™ (Local SEO, City Exclusivity, AI review management)
      3. Smart Traffic™ (Performance-based traffic, pay-per-visitor, AI predicted intent)
      
      Target Audience: Local service businesses, contractors, insurance advisors, mortgage brokers, professional services (5-50 employees).
      
      SEO Optimization: Optimize the articles for keywords relevant to our website, such as: "AI automation for local business", "local SEO strategies", "AI voice assistant for contractors", "lead generation for professional services", "pay-per-visitor traffic", "business growth automation", and "AI review management".
      
      Tone: Friendly, confident, consultative, educational. Avoid hard selling.
      
      Return a JSON array of ${count} article objects. Each object must have:
      - title: The article title (SEO optimized)
      - slug: A URL-friendly slug
      - excerpt: A short 1-2 sentence summary (SEO optimized)
      - content: The full article content in Markdown format (at least 500 words per article, using headings, bullet points, and bold text)
      - category: One of our core offers (e.g., "Smartly Sales OS", "Local Growth AI Engine", "Smart Traffic")
      - imageUrl: A relevant Unsplash image URL (e.g., https://images.unsplash.com/photo-1552581234-26160f608093?auto=format&fit=crop&q=80&w=1000)
    `;

    let articlesText = '';
    try {
      const response = await getAI().models.generateContent({
        model: 'gemini-3.1-pro-preview',
        contents: prompt,
        config: {
          responseMimeType: 'application/json',
          responseSchema: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                title: { type: Type.STRING },
                slug: { type: Type.STRING },
                excerpt: { type: Type.STRING },
                content: { type: Type.STRING },
                category: { type: Type.STRING },
                imageUrl: { type: Type.STRING }
              },
              required: ['title', 'slug', 'excerpt', 'content', 'category', 'imageUrl']
            }
          }
        }
      });
      articlesText = response.text || '[]';
    } catch (geminiError) {
      console.warn('Gemini API failed, attempting fallback to OpenAI...', geminiError);
      const openai = getOpenAI();
      if (!openai) {
        throw new Error('Gemini API failed and OPENAI_API_KEY is not configured.');
      }
      
      const completion = await openai.chat.completions.create({
        model: 'gpt-4o',
        messages: [
          { role: 'system', content: 'You are a helpful assistant that outputs ONLY valid JSON arrays without markdown formatting. Do not wrap the JSON in ```json blocks.' },
          { role: 'user', content: prompt }
        ],
      });
      
      articlesText = completion.choices[0]?.message?.content || '[]';
      articlesText = articlesText.replace(/^```json\n/, '').replace(/\n```$/, '').trim();
    }

    const articles = JSON.parse(articlesText);
    
    if (!db) {
      console.warn('Database is not initialized. Skipping article publish.');
      return;
    }

    for (const article of articles) {
      await addDoc(collection(db, 'blog_posts'), {
        ...article,
        author: 'Smartly Digital AI',
        date: new Date().toISOString().split('T')[0],
        createdAt: serverTimestamp(),
        serverSecret: SERVER_SECRET // Used by Firestore rules to allow write
      });
      console.log(`Successfully published article: ${article.title}`);
    }
    
    console.log('Daily article generation complete.');
  } catch (error) {
    console.error('Error generating daily articles:', error);
    throw error;
  }
}

async function startServer() {
  const app = express();
  const PORT = Number(process.env.PORT) || 3000;

  let lastError = null;
  app.get('/api/health', (req, res) => {
    res.json({ 
      status: 'ok', 
      hasKey: !!process.env.GEMINI_API_KEY,
      hasDb: !!db,
      lastError: lastError ? lastError.toString() : null
    });
  });

  app.post('/api/calculate-cpc', express.json(), async (req, res) => {
    try {
      const { niche, location } = req.body;
      if (!niche || !location) {
        return res.status(400).json({ error: 'Niche and location are required' });
      }

      let textResponse = '';
      const prompt = `What is the average Google Ads Cost Per Click (CPC) in USD for the niche "${niche}" in "${location}" for high-intent keywords? Return ONLY a single number representing the average CPC. Do not include any text, currency symbols, or ranges. Just the number (e.g., 15.50). If you are unsure, provide a realistic estimate based on industry averages.`;

      try {
        const response = await getAI().models.generateContent({
          model: 'gemini-3-flash-preview',
          contents: prompt,
        });
        textResponse = response.text || '10';
      } catch (geminiError) {
        console.warn('Gemini API failed for CPC, attempting fallback to OpenAI...', geminiError);
        const openai = getOpenAI();
        if (!openai) {
          throw geminiError;
        }
        const completion = await openai.chat.completions.create({
          model: 'gpt-3.5-turbo',
          messages: [{ role: 'user', content: prompt }]
        });
        textResponse = completion.choices[0]?.message?.content || '10';
      }

      const parsedCpc = parseFloat(textResponse.replace(/[^0-9.]/g, ''));
      const avgGoogleCpc = isNaN(parsedCpc) || parsedCpc <= 0 ? 15.00 : parsedCpc;
      
      res.json({ avgGoogleCpc });
    } catch (error) {
      console.error("Error calculating CPC:", error);
      res.status(500).json({ error: 'Failed to calculate CPC', details: error.toString(), avgGoogleCpc: 15.00 });
    }
  });

  app.post('/api/leads', express.json(), async (req, res) => {
    try {
      const { name, email, phone, companyName, city, state, niche, budget, startSaving, inputType, inputValue } = req.body;
      
      const ghlApiKey = process.env.GHL_API_KEY;
      if (!ghlApiKey) {
        throw new Error('GHL_API_KEY environment variable is required');
      }
      
      const customField: Record<string, any> = {
        "niche": niche || "",
        "budget": budget || "",
        "when_you_want_to_start_saving": startSaving || "",
      };

      if (inputType === 'spend') {
        customField["ad_budget"] = inputValue || "";
      } else if (inputType === 'traffic') {
        customField["monthly_target_visitor"] = inputValue || "";
      }

      const payload = {
        name,
        email,
        phone,
        companyName,
        city,
        state,
        tags: ["smart-traffic-lead", "website-lead"],
        customField
      };

      const response = await fetch('https://rest.gohighlevel.com/v1/contacts/', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${ghlApiKey}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(payload)
      });

      const data = await response.json();
      res.json({ success: true, data });
    } catch (error) {
      console.error('Error sending lead to GHL:', error);
      res.status(500).json({ error: 'Failed to send lead' });
    }
  });

  app.all('/api/lead', (req, res, next) => {
    if (req.method !== 'POST') {
      res.status(405).json({ error: 'Method not allowed' });
      return;
    }
    next();
  });

  app.post('/api/lead', express.json({ limit: '16kb' }), async (req, res) => {
    const rawSize = Buffer.byteLength(JSON.stringify(req.body ?? {}));
    const result = await handleLeadSubmission({
      ip: getClientIp(req.headers as Record<string, string | string[] | undefined>, req.socket.remoteAddress || 'unknown'),
      body: req.body,
      rawSize,
    });
    res.status(result.status).json(result.body);
  });

  app.use((err: { type?: string }, _req: express.Request, res: express.Response, next: express.NextFunction) => {
    if (err?.type === 'entity.too.large') {
      return res.status(413).json({ error: 'Payload too large' });
    }
    next(err);
  });

  const retiredWebhook = (_req: express.Request, res: express.Response) => {
    res.status(410).json({ error: 'This endpoint has been retired. Submit leads to /api/lead.' });
  };
  app.post('/api/audit-webhook', retiredWebhook);
  app.post('/api/savings-calculator-webhook', retiredWebhook);
  app.post('/api/dominate-city-webhook', retiredWebhook);
  app.post('/api/contact-webhook', retiredWebhook);
  app.post('/api/demo-webhook', retiredWebhook);

  app.get('/api/articles', async (req, res) => {
    if (!db) {
      return res.json([]);
    }
    try {
      const q = query(collection(db, 'blog_posts'), orderBy('createdAt', 'desc'));
      const snapshot = await getDocs(q);
      const articles = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      res.json(articles);
    } catch (error) {
      console.error('Error fetching articles:', error);
      res.status(500).json({ error: 'Failed to fetch articles' });
    }
  });

  app.get('/api/articles/:slug', async (req, res) => {
    if (!db) {
      return res.status(404).json({ error: 'Not found' });
    }
    try {
      const { where, limit } = await import('firebase/firestore');
      const q = query(collection(db, 'blog_posts'), where('slug', '==', req.params.slug), limit(1));
      const snapshot = await getDocs(q);
      if (snapshot.empty) {
        return res.status(404).json({ error: 'Not found' });
      }
      const doc = snapshot.docs[0];
      res.json({ id: doc.id, ...doc.data() });
    } catch (error) {
      console.error('Error fetching article:', error);
      res.status(500).json({ error: 'Failed to fetch article' });
    }
  });

  // Manual trigger for testing the autopilot
  app.post('/api/trigger-autopilot', async (req, res) => {
    // In production, secure this endpoint!
    try {
      await generateDailyArticles();
      res.json({ message: 'Autopilot triggered in background.' });
    } catch (e) {
      lastError = e;
      res.status(500).json({ error: e.toString() });
    }
  });

  // Batch generation endpoint
  app.post('/api/generate-batch', async (req, res) => {
    const total = parseInt(req.query.count as string) || 10;
    const batchSize = 2;
    res.json({ message: `Started generating ${total} articles in the background.` });
    
    (async () => {
      for (let i = 0; i < total; i += batchSize) {
        const count = Math.min(batchSize, total - i);
        console.log(`Generating batch ${i/batchSize + 1}, count: ${count}`);
        try {
          await generateDailyArticles(count);
        } catch (e) {
          console.error('Batch error:', e);
          lastError = e;
        }
        // Wait 5 seconds between batches to avoid rate limits
        await new Promise(resolve => setTimeout(resolve, 5000));
      }
      console.log('Batch generation complete.');
    })();
  });

  // Schedule the cron job to run every day at 8:00 AM
  cron.schedule('0 8 * * *', () => {
    console.log('Running scheduled daily article generation...');
    generateDailyArticles();
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('/{*any}', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on http://localhost:${PORT}`);
    console.log('Autopilot cron job scheduled for 8:00 AM daily.');
  });
}

startServer();
