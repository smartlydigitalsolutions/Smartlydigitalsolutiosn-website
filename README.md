<div align="center">
<img width="1200" height="475" alt="GHBanner" src="https://ai.google.dev/static/site-assets/images/share-ais-513315318.png" />
</div>

# Run and deploy your AI Studio app

This contains everything you need to run your app locally.

## NAP

- Name: Smartly Digital Solutions
- Address: 5343 Dundas St W Ste 601 #103, Etobicoke, ON M9B 6H8, Canada
- Phone: (888) 295-4523
- Telephone: +1-888-295-4523
- Email: support@smartlydigitalsolutions.com
- Website: https://smartlydigitalsolutions.com

The main phone number is the bilingual English/French AI assistant line for callbacks and bookings.

View your app in AI Studio: https://ai.studio/apps/178c76c8-aa25-423d-b8fc-6b6769e453f3

## Run Locally

**Prerequisites:**  Node.js


1. Install dependencies:
   `npm install`
2. Set the `GEMINI_API_KEY` in [.env.local](.env.local) to your Gemini API key
3. Run the app:
   `npm run dev`

## Lead form configuration

Lead forms no longer post to GoHighLevel from the browser. They submit to the same-origin endpoint `/api/lead`. On Vercel this is a serverless function (`api/lead.ts`) because this project deploys as a Vite SPA (`vercel.json` rewrites pages to `index.html`, and `server.ts` is not the production host). Locally, `npm run dev` serves the same endpoint from Express.

The endpoint checks required name, email, and phone where the form collects them, rejects oversized payloads, silently drops honeypot submissions, rate-limits by IP, and verifies Cloudflare Turnstile only when `TURNSTILE_SECRET_KEY` is set. If you enable Turnstile, set both `TURNSTILE_SECRET_KEY` and `VITE_TURNSTILE_SITE_KEY`, then rebuild the site. The site key is embedded at build time. If the secret is set but the site key was missing during the build, submissions arrive without a token and the server rejects them.

Valid leads are forwarded to GoHighLevel only when `GHL_FORWARD_LEADS` is `true`, `TRUE`, or `1`. While forwarding is off, `/api/lead` returns 503 and the form shows an error instead of a thank-you message. Webhook URLs stay in server environment variables:

| Form | Env var |
| --- | --- |
| Homepage demo (`Or Test SMS & Web Chat`) | `GHL_WEBHOOK_DEMO` |
| Audit widget, homepage audit, free marketing plan | `GHL_WEBHOOK_AUDIT` |
| Smart Traffic calculator | `GHL_WEBHOOK_TRAFFIC_CALC` |
| Smart Traffic reserve (`Dominate Your City Today`) | `GHL_WEBHOOK_TRAFFIC_RESERVE` |
| Contact page | `GHL_WEBHOOK_CONTACT` |

Forwarded JSON keeps the field names those workflows already map (`name`, `fullName`, `email`, `phone`, `formName`, `source`, and the other fields each form already sent).

### Cut over on Vercel

1. In the Vercel project, add `GHL_WEBHOOK_DEMO`, `GHL_WEBHOOK_AUDIT`, `GHL_WEBHOOK_TRAFFIC_CALC`, `GHL_WEBHOOK_TRAFFIC_RESERVE`, and `GHL_WEBHOOK_CONTACT` with the inbound webhook URLs for those workflows. If you enable Turnstile, set both `TURNSTILE_SECRET_KEY` and `VITE_TURNSTILE_SITE_KEY`, then rebuild.
2. Leave `GHL_FORWARD_LEADS` unset or `false` on the first deploy of this change so the new endpoint can be checked without writing to the CRM. In that state a valid submission returns 503 and the form shows an error.
3. After the webhook env vars are in place, set `GHL_FORWARD_LEADS=true` and redeploy.
4. Confirm a test lead lands in the matching workflow, then rotate or replace the old inbound webhook URLs that were previously exposed in the browser bundle.
