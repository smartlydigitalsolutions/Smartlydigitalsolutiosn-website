const MAX_BODY_BYTES = 16 * 1024;
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;
const RATE_LIMIT_MAX = 8;
const TURNSTILE_VERIFY_URL = 'https://challenges.cloudflare.com/turnstile/v0/siteverify';

export const LEAD_FORMS = ['demo', 'audit', 'traffic_calc', 'traffic_reserve', 'contact'] as const;
export type LeadFormId = (typeof LEAD_FORMS)[number];

const FORM_WEBHOOK_ENV: Record<LeadFormId, string> = {
  demo: 'GHL_WEBHOOK_DEMO',
  audit: 'GHL_WEBHOOK_AUDIT',
  traffic_calc: 'GHL_WEBHOOK_TRAFFIC_CALC',
  traffic_reserve: 'GHL_WEBHOOK_TRAFFIC_RESERVE',
  contact: 'GHL_WEBHOOK_CONTACT',
};

const FORWARD_FIELDS: Record<LeadFormId, string[]> = {
  demo: ['name', 'fullName', 'email', 'phone', 'demoType', 'inputType', 'inputValue', 'source', 'formName'],
  audit: [
    'name',
    'fullName',
    'email',
    'phone',
    'companyName',
    'businessName',
    'city',
    'state',
    'stateProvince',
    'niche',
    'inputType',
    'inputValue',
    'source',
    'formName',
  ],
  traffic_calc: ['fullName', 'name', 'email', 'niche', 'location', 'inputType', 'inputValue', 'formName', 'source'],
  traffic_reserve: [
    'name',
    'fullName',
    'email',
    'phone',
    'companyName',
    'businessName',
    'city',
    'state',
    'niche',
    'budget',
    'startSaving',
    'inputType',
    'inputValue',
    'source',
    'formName',
  ],
  contact: ['firstName', 'lastName', 'name', 'email', 'phone', 'message', 'inputValue', 'inputType', 'source', 'formName'],
};

const FIELD_MAX: Record<string, number> = {
  name: 120,
  fullName: 120,
  firstName: 80,
  lastName: 80,
  email: 254,
  phone: 40,
  demoType: 40,
  inputType: 80,
  inputValue: 4000,
  source: 200,
  formName: 200,
  companyName: 200,
  businessName: 200,
  city: 100,
  state: 100,
  stateProvince: 100,
  niche: 120,
  location: 160,
  budget: 80,
  startSaving: 80,
  message: 4000,
};

const rateLimitHits = new Map<string, number[]>();

export type LeadHandlerResult = {
  status: number;
  body: Record<string, unknown>;
};

export function resetLeadRateLimitForTests() {
  rateLimitHits.clear();
}

export function getClientIp(headers: Record<string, string | string[] | undefined>, fallback = 'unknown'): string {
  const vercelForwarded = headerValue(headers['x-vercel-forwarded-for']);
  if (vercelForwarded) {
    return lastHop(vercelForwarded) || fallback;
  }
  const forwarded = headerValue(headers['x-forwarded-for']);
  if (forwarded) {
    return lastHop(forwarded) || fallback;
  }
  const realIp = headerValue(headers['x-real-ip']);
  if (realIp) return realIp.trim();
  return fallback;
}

export async function handleLeadSubmission(input: {
  ip: string;
  body: unknown;
  rawSize: number;
}): Promise<LeadHandlerResult> {
  if (input.rawSize > MAX_BODY_BYTES) {
    return { status: 413, body: { error: 'Payload too large' } };
  }

  if (!isPlainObject(input.body)) {
    return { status: 400, body: { error: 'Invalid submission' } };
  }

  if (!allowRequest(input.ip || 'unknown')) {
    return { status: 429, body: { error: 'Too many requests' } };
  }

  const honeypot = readString(input.body.hp_company_url);
  if (honeypot) {
    return { status: 200, body: { success: true } };
  }

  const form = readString(input.body.form);
  if (!isLeadForm(form)) {
    return { status: 400, body: { error: 'Invalid submission' } };
  }

  const validationError = validateForm(form, input.body);
  if (validationError) {
    return { status: 400, body: { error: 'Invalid submission' } };
  }

  const turnstileSecret = process.env.TURNSTILE_SECRET_KEY;
  if (turnstileSecret) {
    const token = readString(input.body.turnstileToken) || readString(input.body['cf-turnstile-response']);
    if (!token) {
      console.warn('Turnstile secret is set but no token was sent. VITE_TURNSTILE_SITE_KEY probably was not set at build time.');
      return { status: 403, body: { error: 'Verification failed' } };
    }
    const verified = await verifyTurnstile(turnstileSecret, token, input.ip);
    if (!verified) {
      return { status: 403, body: { error: 'Verification failed' } };
    }
  }

  const payload = buildForwardPayload(form, input.body);
  const shouldForward = isForwardingEnabled(process.env.GHL_FORWARD_LEADS);

  if (!shouldForward) {
    console.warn(`Lead dropped because forwarding is off. form=${form}`);
    return { status: 503, body: { success: false, forwarded: false } };
  }

  const webhookUrl = process.env[FORM_WEBHOOK_ENV[form]];
  if (!webhookUrl || !isAllowedWebhookUrl(webhookUrl)) {
    console.error(`Lead forward is enabled but ${FORM_WEBHOOK_ENV[form]} is missing or invalid`);
    return { status: 500, body: { error: 'Lead delivery is not configured' } };
  }

  try {
    const response = await fetch(webhookUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
      signal: AbortSignal.timeout(8000),
    });
    if (!response.ok) {
      console.error(`Lead webhook responded with status ${response.status}`);
      return { status: 502, body: { error: 'Failed to forward lead' } };
    }
  } catch (error) {
    const timedOut = error instanceof Error && (error.name === 'TimeoutError' || error.name === 'AbortError');
    console.error(timedOut ? 'Lead webhook request timed out' : 'Lead webhook request failed', error);
    return { status: 502, body: { error: 'Failed to forward lead' } };
  }

  return { status: 200, body: { success: true, forwarded: true } };
}

function allowRequest(ip: string): boolean {
  const now = Date.now();
  const windowStart = now - RATE_LIMIT_WINDOW_MS;
  const recent = (rateLimitHits.get(ip) || []).filter((stamp) => stamp > windowStart);
  if (recent.length >= RATE_LIMIT_MAX) {
    rateLimitHits.set(ip, recent);
    return false;
  }
  recent.push(now);
  rateLimitHits.set(ip, recent);
  return true;
}

function validateForm(form: LeadFormId, body: Record<string, unknown>): string | null {
  const email = readString(body.email);
  if (!isValidEmail(email)) return 'email';

  if (form === 'contact') {
    const firstName = readString(body.firstName);
    const lastName = readString(body.lastName);
    const name = readString(body.name) || `${firstName} ${lastName}`.trim();
    const message = readString(body.message) || readString(body.inputValue);
    if (!isValidName(firstName) || !isValidName(lastName) || !isValidName(name)) return 'name';
    if (!message || message.length > FIELD_MAX.message) return 'message';
    const phone = readString(body.phone);
    if (phone && !isValidPhone(phone)) return 'phone';
    return lengthErrors(body, FORWARD_FIELDS.contact);
  }

  const name = readString(body.name) || readString(body.fullName);
  if (!isValidName(name)) return 'name';

  if (form !== 'traffic_calc') {
    const phone = readString(body.phone);
    if (!isValidPhone(phone)) return 'phone';
  }

  if (form === 'traffic_calc') {
    if (!readString(body.niche) || !readString(body.location) || !readString(body.inputValue)) {
      return 'calculator';
    }
  }

  if (form === 'traffic_reserve') {
    if (!readString(body.businessName) && !readString(body.companyName)) return 'business';
    if (!readString(body.city) || !readString(body.state)) return 'location';
  }

  return lengthErrors(body, FORWARD_FIELDS[form]);
}

function lengthErrors(body: Record<string, unknown>, fields: string[]): string | null {
  for (const field of fields) {
    const value = body[field];
    if (value == null || value === '') continue;
    if (typeof value !== 'string' && typeof value !== 'number') return field;
    const text = String(value).trim();
    const max = FIELD_MAX[field] ?? 200;
    if (text.length > max) return field;
  }
  return null;
}

function buildForwardPayload(form: LeadFormId, body: Record<string, unknown>): Record<string, string> {
  const payload: Record<string, string> = {};
  for (const field of FORWARD_FIELDS[form]) {
    const value = body[field];
    if (value == null) continue;
    if (typeof value !== 'string' && typeof value !== 'number') continue;
    payload[field] = String(value).trim();
  }
  return payload;
}

async function verifyTurnstile(secret: string, token: string, ip: string): Promise<boolean> {
  try {
    const params = new URLSearchParams();
    params.set('secret', secret);
    params.set('response', token);
    if (ip && ip !== 'unknown') params.set('remoteip', ip);
    const response = await fetch(TURNSTILE_VERIFY_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: params,
    });
    if (!response.ok) return false;
    const data = (await response.json()) as { success?: boolean };
    return data.success === true;
  } catch (error) {
    console.error('Turnstile verification failed', error);
    return false;
  }
}

function isAllowedWebhookUrl(value: string): boolean {
  try {
    const url = new URL(value);
    if (url.protocol === 'https:') return true;
    return url.protocol === 'http:' && (url.hostname === '127.0.0.1' || url.hostname === 'localhost');
  } catch {
    return false;
  }
}

function isLeadForm(value: string): value is LeadFormId {
  return (LEAD_FORMS as readonly string[]).includes(value);
}

function isValidEmail(value: string): boolean {
  return value.length >= 5 && value.length <= FIELD_MAX.email && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

function isValidName(value: string): boolean {
  return value.length >= 1 && value.length <= FIELD_MAX.name;
}

function isValidPhone(value: string): boolean {
  if (!value || value.length > FIELD_MAX.phone) return false;
  const digits = value.replace(/\D/g, '');
  return digits.length >= 7 && digits.length <= 15;
}

function readString(value: unknown): string {
  if (typeof value === 'number' && Number.isFinite(value)) return String(value);
  if (typeof value !== 'string') return '';
  return value.trim();
}

function isPlainObject(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function headerValue(value: string | string[] | undefined): string {
  if (Array.isArray(value)) return value[0] || '';
  return value || '';
}

function lastHop(value: string): string {
  const parts = value.split(',').map((part) => part.trim()).filter(Boolean);
  return parts[parts.length - 1] || '';
}

function isForwardingEnabled(value: string | undefined): boolean {
  const normalized = (value || '').trim().toLowerCase();
  return normalized === 'true' || normalized === '1';
}
