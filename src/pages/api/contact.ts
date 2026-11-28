/**
 * POST /api/contact — receives the contact form.
 * Works without JavaScript: redirects to /contact/thanks/ on success,
 * or back to /contact/?error=… on failure.
 *
 * TODO(launch): delivery is not wired up yet. `deliver()` only logs.
 * Decide where requests go (private inbox) and how (see notes in deliver()).
 */
import type { APIRoute } from 'astro';
import { parseContact, validateContact, isSpam, type ContactRequest } from '@/lib/contact';

export const prerender = false;

async function deliver(req: ContactRequest): Promise<void> {
  // Placeholder: replace with Cloudflare Email Routing (send_email binding)
  // or an email API, sending to the owner's private inbox.
  console.log('[contact] new request', JSON.stringify(req));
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
