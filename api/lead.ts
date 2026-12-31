import { getClientIp, handleLeadSubmission } from '../lib/leadProtection.js';

type LeadRequest = {
  method?: string;
  body?: unknown;
  headers: Record<string, string | string[] | undefined>;
  socket?: { remoteAddress?: string };
};

type LeadResponse = {
  status: (code: number) => LeadResponse;
  json: (body: unknown) => void;
  setHeader?: (name: string, value: string) => void;
};

export default async function handler(req: LeadRequest, res: LeadResponse) {
  res.setHeader?.('Cache-Control', 'no-store');

  if (req.method !== 'POST') {
    res.status(405).json({ error: 'Method not allowed' });
    return;
  }

  const parsed = parseBody(req.body);
  if (!parsed.ok) {
    res.status(400).json({ error: 'Invalid submission' });
    return;
  }

  const contentLength = Number(headerValue(req.headers['content-length']) || parsed.rawSize);
  const result = await handleLeadSubmission({
    ip: getClientIp(req.headers, req.socket?.remoteAddress || 'unknown'),
    body: parsed.body,
    rawSize: Number.isFinite(contentLength) ? Math.max(contentLength, parsed.rawSize) : parsed.rawSize,
  });

  res.status(result.status).json(result.body);
}

function parseBody(body: unknown): { ok: true; body: unknown; rawSize: number } | { ok: false } {
  if (body == null) {
    return { ok: true, body: {}, rawSize: 0 };
  }
  if (typeof body === 'string') {
    try {
      return { ok: true, body: JSON.parse(body), rawSize: Buffer.byteLength(body) };
    } catch {
      return { ok: false };
    }
  }
  if (Buffer.isBuffer(body)) {
    try {
      const text = body.toString('utf8');
      return { ok: true, body: JSON.parse(text), rawSize: body.length };
    } catch {
      return { ok: false };
    }
  }
  try {
    const text = JSON.stringify(body);
    return { ok: true, body, rawSize: Buffer.byteLength(text) };
  } catch {
    return { ok: false };
  }
}

function headerValue(value: string | string[] | undefined): string {
  if (Array.isArray(value)) return value[0] || '';
  return value || '';
}
