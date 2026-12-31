import { MAIN_PHONE_DISPLAY } from '../data/contact';

export type LeadFormId = 'demo' | 'audit' | 'traffic_calc' | 'traffic_reserve' | 'contact';

export const LEAD_SUBMIT_ERROR = `Something went wrong, please try again or call ${MAIN_PHONE_DISPLAY}`;

const TURNSTILE_SCRIPT = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';

export async function submitLead(
  form: LeadFormId,
  payload: Record<string, unknown>,
  honeypot = '',
): Promise<Response> {
  const turnstileToken = await getTurnstileToken();
  const response = await fetch('/api/lead', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      ...payload,
      form,
      hp_company_url: honeypot,
      ...(turnstileToken ? { turnstileToken } : {}),
    }),
  });

  if (!response.ok) {
    throw new Error(`Lead submit failed with status ${response.status}`);
  }

  return response;
}

async function getTurnstileToken(): Promise<string | undefined> {
  const siteKey = (import.meta as ImportMeta & { env?: { VITE_TURNSTILE_SITE_KEY?: string } }).env?.VITE_TURNSTILE_SITE_KEY;
  if (!siteKey || typeof window === 'undefined') return undefined;

  await loadTurnstileScript();
  const turnstile = window.turnstile;
  if (!turnstile) return undefined;

  return new Promise((resolve) => {
    const host = document.createElement('div');
    host.style.position = 'absolute';
    host.style.left = '-10000px';
    host.setAttribute('aria-hidden', 'true');
    document.body.appendChild(host);

    const timeout = window.setTimeout(() => {
      cleanup();
      resolve(undefined);
    }, 8000);

    const widgetId = turnstile.render(host, {
      sitekey: siteKey,
      size: 'invisible',
      callback: (token: string) => {
        window.clearTimeout(timeout);
        cleanup();
        resolve(token);
      },
      'error-callback': () => {
        window.clearTimeout(timeout);
        cleanup();
        resolve(undefined);
      },
    });

    function cleanup() {
      try {
        turnstile.remove(widgetId);
      } catch {
        // Widget may already be gone.
      }
      host.remove();
    }
  });
}

async function loadTurnstileScript(): Promise<void> {
  if (window.turnstile) return;
  const existing = document.querySelector(`script[src="${TURNSTILE_SCRIPT}"]`);
  if (existing) {
    await new Promise<void>((resolve) => {
      existing.addEventListener('load', () => resolve(), { once: true });
      if (window.turnstile) resolve();
    });
    return;
  }

  try {
    await new Promise<void>((resolve, reject) => {
      const script = document.createElement('script');
      script.src = TURNSTILE_SCRIPT;
      script.async = true;
      script.onload = () => resolve();
      script.onerror = () => reject(new Error('Turnstile failed to load'));
      document.head.appendChild(script);
    });
  } catch {
    return;
  }
}

declare global {
  interface Window {
    turnstile?: {
      render: (el: HTMLElement, options: Record<string, unknown>) => string;
      remove: (id: string) => void;
    };
  }
}
