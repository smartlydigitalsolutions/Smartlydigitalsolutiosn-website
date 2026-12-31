import { spawn } from 'node:child_process';
import http from 'node:http';
import { once } from 'node:events';

const APP_PORT = 3456;
const MOCK_PORT = 3457;
const BASE = `http://127.0.0.1:${APP_PORT}`;

const received = [];

function startMock() {
  const server = http.createServer((req, res) => {
    const chunks = [];
    req.on('data', (chunk) => chunks.push(chunk));
    req.on('end', () => {
      const raw = Buffer.concat(chunks).toString('utf8');
      let body = raw;
      try {
        body = JSON.parse(raw);
      } catch {
        // Keep the raw body if it is not JSON.
      }
      received.push({ url: req.url, body });
      if (req.url === '/fail') {
        res.writeHead(500, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ ok: false }));
        return;
      }
      if (req.url === '/hang') {
        return;
      }
      res.writeHead(200, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ ok: true }));
    });
  });
  return new Promise((resolve) => {
    server.listen(MOCK_PORT, '127.0.0.1', () => resolve(server));
  });
}

function startApp(env) {
  const child = spawn(new URL('../node_modules/.bin/tsx', import.meta.url).pathname, ['server.ts'], {
    cwd: new URL('..', import.meta.url).pathname,
    env: { ...process.env, ...env, PORT: String(APP_PORT), NODE_ENV: 'production' },
    stdio: ['ignore', 'pipe', 'pipe'],
    detached: true,
  });
  child.stdout.on('data', (chunk) => process.stdout.write(chunk));
  child.stderr.on('data', (chunk) => process.stderr.write(chunk));
  return child;
}

async function waitForHealth(child) {
  const started = Date.now();
  while (Date.now() - started < 20000) {
    if (child.exitCode != null) {
      throw new Error(`App exited early with code ${child.exitCode}`);
    }
    try {
      const response = await fetch(`${BASE}/api/health`);
      if (response.ok) return;
    } catch {
      // Server is still starting.
    }
    await new Promise((resolve) => setTimeout(resolve, 200));
  }
  throw new Error('Timed out waiting for local server');
}

async function postLead(body) {
  const response = await fetch(`${BASE}/api/lead`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: typeof body === 'string' ? body : JSON.stringify(body),
  });
  const text = await response.text();
  let json = null;
  try {
    json = JSON.parse(text);
  } catch {
    json = { raw: text };
  }
  return { status: response.status, json };
}

function assert(condition, message) {
  if (!condition) throw new Error(message);
}

async function waitForPortFree() {
  const started = Date.now();
  while (Date.now() - started < 10000) {
    try {
      await fetch(`${BASE}/api/health`);
    } catch {
      return;
    }
    await new Promise((resolve) => setTimeout(resolve, 150));
  }
  throw new Error('Previous server is still listening');
}

async function stop(child) {
  if (!child || child.exitCode != null) {
    await waitForPortFree();
    return;
  }
  try {
    process.kill(-child.pid, 'SIGTERM');
  } catch {
    child.kill('SIGTERM');
  }
  await Promise.race([once(child, 'exit'), new Promise((resolve) => setTimeout(resolve, 3000))]);
  if (child.exitCode == null) {
    try {
      process.kill(-child.pid, 'SIGKILL');
    } catch {
      child.kill('SIGKILL');
    }
  }
  await waitForPortFree();
}

const validDemo = {
  form: 'demo',
  name: 'Jane Doe',
  fullName: 'Jane Doe',
  email: 'jane@example.com',
  phone: '(555) 123-4567',
  demoType: 'Voice Call',
  inputType: 'demo_request',
  inputValue: 'Voice Call',
  source: 'Home Page - Live Demo Widget',
  formName: 'Or Test SMS & Web Chat',
};

const webhookEnv = {
  GHL_WEBHOOK_DEMO: `http://127.0.0.1:${MOCK_PORT}/demo`,
  GHL_WEBHOOK_AUDIT: `http://127.0.0.1:${MOCK_PORT}/audit`,
  GHL_WEBHOOK_TRAFFIC_CALC: `http://127.0.0.1:${MOCK_PORT}/calc`,
  GHL_WEBHOOK_TRAFFIC_RESERVE: `http://127.0.0.1:${MOCK_PORT}/reserve`,
  GHL_WEBHOOK_CONTACT: `http://127.0.0.1:${MOCK_PORT}/contact`,
};

async function main() {
  const mock = await startMock();
  let app = startApp({
    GHL_FORWARD_LEADS: 'false',
    ...webhookEnv,
  });

  try {
    await waitForHealth(app);

    const method = await fetch(`${BASE}/api/lead`);
    console.log('method', method.status);
    assert(method.status === 405, 'GET /api/lead should be 405');

    const invalid = await postLead({ form: 'demo', name: 'Jane Doe', email: 'not-an-email', phone: '5551234567' });
    console.log('invalid', invalid.status, invalid.json);
    assert(invalid.status === 400, 'invalid submission should be 400');

    const honeypot = await postLead({ ...validDemo, hp_company_url: 'https://spam.example' });
    console.log('honeypot', honeypot.status, honeypot.json);
    assert(honeypot.status === 200 && honeypot.json.success === true, 'honeypot should be dropped silently');
    assert(received.length === 0, 'honeypot must not forward');

    const held = await postLead(validDemo);
    console.log('valid-forward-off', held.status, held.json);
    assert(held.status === 503 && held.json.success === false && held.json.forwarded === false, 'valid lead should return 503 when forwarding is off');
    assert(received.length === 0, 'forwarding disabled must not call the mock webhook');

    const oversized = await postLead({ ...validDemo, message: 'x'.repeat(20000) });
    console.log('oversized', oversized.status, oversized.json);
    assert(oversized.status === 413, 'oversized payload should be 413');

    for (let i = 0; i < 5; i += 1) {
      const extra = await postLead({ ...validDemo, email: `jane${i}@example.com` });
      assert(extra.status === 503, `pre-limit request ${i} should return 503 while forwarding is off`);
    }
    const limited = await postLead({ ...validDemo, email: 'limited@example.com' });
    console.log('rate-limited', limited.status, limited.json);
    assert(limited.status === 429, 'rate-limited request should be 429');
    assert(received.length === 0, 'rate-limited traffic must not forward');

    await stop(app);

    app = startApp({
      GHL_FORWARD_LEADS: 'TRUE',
      ...webhookEnv,
    });
    await waitForHealth(app);

    const forwarded = await postLead(validDemo);
    console.log('valid-forward-on', forwarded.status, forwarded.json);
    assert(forwarded.status === 200 && forwarded.json.forwarded === true, 'valid lead should forward when enabled');
    assert(received.length === 1 && received[0].url === '/demo', 'demo lead should hit the demo mock webhook');
    assert(received[0].body.email === 'jane@example.com' && received[0].body.formName === 'Or Test SMS & Web Chat', 'demo payload fields should be preserved');
    assert(received[0].body.form == null && received[0].body.hp_company_url == null && received[0].body.website == null, 'internal fields must not be forwarded');

    const contact = await postLead({
      form: 'contact',
      firstName: 'Jane',
      lastName: 'Doe',
      name: 'Jane Doe',
      email: 'jane@example.com',
      phone: '',
      message: 'Hello there',
      inputValue: 'Hello there',
      inputType: 'contact_form',
      source: 'Contact Page',
      formName: 'Send us a message',
    });
    console.log('contact-forward', contact.status, contact.json);
    assert(contact.status === 200, 'contact form should forward');
    assert(received.some((item) => item.url === '/contact' && item.body.message === 'Hello there'), 'contact payload should reach the contact mock');

    const audit = await postLead({
      form: 'audit',
      name: 'Jane Doe',
      fullName: 'Jane Doe',
      email: 'jane@example.com',
      phone: '5551234567',
      businessName: 'Apex',
      companyName: 'Apex',
      city: 'Austin',
      state: 'TX',
      niche: 'Roofing',
      formName: 'Is Your Business Invisible to AI?',
      source: 'Growth AI Page',
    });
    const calc = await postLead({
      form: 'traffic_calc',
      fullName: 'Jane Doe',
      name: 'Jane Doe',
      email: 'jane@example.com',
      niche: 'Roofing',
      location: 'Austin, TX',
      inputType: 'spend',
      inputValue: '2000',
      formName: 'Smart Traffic Savings Calculator',
      source: 'Smart Traffic Page',
    });
    const reserve = await postLead({
      form: 'traffic_reserve',
      name: 'Jane Doe',
      fullName: 'Jane Doe',
      email: 'jane@example.com',
      phone: '5551234567',
      companyName: 'Apex',
      businessName: 'Apex',
      city: 'Austin',
      state: 'TX',
      niche: 'Roofing',
      budget: '$1,000 - $2,000',
      startSaving: 'ASAP',
      formName: 'Dominate Your City Today',
      source: 'Smart Traffic Page - Dominate Your City Form',
    });
    console.log('audit-forward', audit.status, audit.json);
    console.log('calc-forward', calc.status, calc.json);
    console.log('reserve-forward', reserve.status, reserve.json);
    assert(audit.status === 200 && received.some((item) => item.url === '/audit' && item.body.niche === 'Roofing'), 'audit form should forward');
    assert(calc.status === 200 && received.some((item) => item.url === '/calc' && item.body.location === 'Austin, TX'), 'calculator form should forward');
    assert(reserve.status === 200 && received.some((item) => item.url === '/reserve' && item.body.budget === '$1,000 - $2,000'), 'reserve form should forward');

    await stop(app);

    app = startApp({
      GHL_FORWARD_LEADS: '1',
      GHL_WEBHOOK_DEMO: `http://127.0.0.1:${MOCK_PORT}/fail`,
    });
    await waitForHealth(app);
    const failedForward = await postLead(validDemo);
    console.log('forward-failed', failedForward.status, failedForward.json);
    assert(failedForward.status === 502, 'failed webhook should return 502');

    await stop(app);

    app = startApp({
      GHL_FORWARD_LEADS: 'true',
      GHL_WEBHOOK_DEMO: `http://127.0.0.1:${MOCK_PORT}/hang`,
    });
    await waitForHealth(app);
    const timedOut = await postLead(validDemo);
    console.log('forward-timeout', timedOut.status, timedOut.json);
    assert(timedOut.status === 502, 'timed out webhook should return 502');

    await stop(app);

    app = startApp({
      GHL_FORWARD_LEADS: 'true',
      TURNSTILE_SECRET_KEY: 'test-secret',
      GHL_WEBHOOK_DEMO: `http://127.0.0.1:${MOCK_PORT}/demo`,
    });
    await waitForHealth(app);
    const beforeTurnstile = received.length;
    const missingToken = await postLead(validDemo);
    console.log('turnstile-missing', missingToken.status, missingToken.json);
    assert(missingToken.status === 403, 'missing Turnstile token should be rejected when the secret is set');
    assert(received.length === beforeTurnstile, 'Turnstile failure must not forward');

    console.log('All lead endpoint checks passed.');
  } finally {
    await stop(app);
    mock.close();
  }
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
