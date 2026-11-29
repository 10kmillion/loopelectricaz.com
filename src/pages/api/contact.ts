/**
 * POST /api/contact — receives the contact form.
 * Works without JavaScript: redirects to /contact/thanks/ on success,
 * or back to /contact/?error=… on failure.
 *
 * Delivery: Resend email API (https://resend.com). Needs these Worker secrets/vars:
 *   RESEND_API_KEY  — Resend API key (secret)
 *   CONTACT_TO      — private inbox that receives quote requests
 *   CONTACT_FROM    — verified sender, e.g. "Loop Electric website <forms@loopelectricaz.com>"
 * Until they're set, deliver() throws and the visitor is asked to call or text instead,
 * so no request is ever silently lost.
 */
import type { APIRoute } from 'astro';
import { parseContact, validateContact, isSpam, type ContactRequest } from '@/lib/contact';

export const prerender = false;

type Env = Partial<Record<'RESEND_API_KEY' | 'CONTACT_TO' | 'CONTACT_FROM', string>>;

/** Worker env in production; process.env under `astro dev` (Node). */
async function getEnv(): Promise<Env> {
  try {
    const mod = 'cloudflare:workers';
    const { env } = await import(/* @vite-ignore */ mod);
    return env as Env;
  } catch {
    return (globalThis as { process?: { env: Env } }).process?.env ?? {};
  }
}

function formatEmail(r: ContactRequest): string {
  return [
    `Name: ${r.name}`,
    `Phone: ${r.phone}`,
    `Email: ${r.email || '—'}`,
    `Area: ${r.area || '—'}`,
    `Service: ${r.service || '—'}`,
    `Best way to reach: ${r.method || '—'}`,
    '',
    r.message,
  ].join('\n');
}

async function deliver(r: ContactRequest): Promise<void> {
  const env = await getEnv();
  if (!env.RESEND_API_KEY || !env.CONTACT_TO || !env.CONTACT_FROM) {
    throw new Error('Contact delivery not configured (RESEND_API_KEY / CONTACT_TO / CONTACT_FROM).');
  }
  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { Authorization: `Bearer ${env.RESEND_API_KEY}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      from: env.CONTACT_FROM,
      to: [env.CONTACT_TO],
      ...(r.email ? { reply_to: r.email } : {}),
      subject: `Quote request: ${r.service || 'General'} — ${r.name}`,
      text: formatEmail(r),
    }),
  });
  if (!res.ok) throw new Error(`Resend ${res.status}: ${await res.text()}`);
}

export const POST: APIRoute = async ({ request, redirect }) => {
  let form: FormData;
  try {
    form = await request.formData();
  } catch {
    return redirect('/contact/?error=invalid#form', 303);
  }

  if (isSpam(form)) return redirect('/contact/thanks/', 303);

  const data = parseContact(form);
  const errors = validateContact(data);
  if (Object.keys(errors).length) {
    // Client-side validation catches these first; this is the no-JS / tampered fallback.
    return redirect('/contact/?error=invalid#form', 303);
  }

  try {
    await deliver(data);
  } catch (err) {
    console.error('[contact] delivery failed', err);
    return redirect('/contact/?error=send#form', 303);
  }
  return redirect('/contact/thanks/', 303);
};
