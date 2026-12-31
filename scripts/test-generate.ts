import { GoogleGenAI, Type } from '@google/genai';
import { initializeApp } from 'firebase/app';
import { getFirestore, collection, addDoc, serverTimestamp } from 'firebase/firestore';
import fs from 'fs';
import path from 'path';

const firebaseConfigPath = path.resolve(process.cwd(), 'firebase-applet-config.json');
let firebaseConfig = null;
let db = null;

if (fs.existsSync(firebaseConfigPath)) {
  firebaseConfig = JSON.parse(fs.readFileSync(firebaseConfigPath, 'utf-8'));
  const firebaseApp = initializeApp(firebaseConfig, 'test-app');
  db = getFirestore(firebaseApp, firebaseConfig.firestoreDatabaseId);
} else {
  console.log('No config');
}

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
const SERVER_SECRET = process.env.SERVER_SECRET || '';

async function generateDailyArticles(count = 2) {
  console.log('Starting generation of ' + count + ' articles...');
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

    const response = await ai.models.generateContent({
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

    const articles = JSON.parse(response.text || '[]');
    console.log('Generated articles:', articles.length);
    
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
        serverSecret: SERVER_SECRET
      });
      console.log('Successfully published article: ' + article.title);
    }
    
    console.log('Daily article generation complete.');
  } catch (error) {
    console.error('Error generating daily articles:', error);
  }
}

async function run() {
  await generateDailyArticles(2);
}
run();
