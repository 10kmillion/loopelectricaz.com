/**
 * Contact form: field parsing + validation, shared by the page and the /api/contact endpoint.
 * Delivery (where the email goes) lives in src/pages/api/contact.ts.
 */
import { SERVICES, SERVICE_AREAS } from '@/config/site';

export const CONTACT_METHODS = [
  { value: 'call', label: 'Call me' },
  { value: 'text', label: 'Text me' },
  { value: 'email', label: 'Email me' },
] as const;

export interface ContactRequest {
  name: string;
  phone: string;
  email: string;
  area: string;
  service: string;
  method: string;
  message: string;
}

export type ContactErrors = Partial<Record<keyof ContactRequest, string>>;

const clean = (v: FormDataEntryValue | null, max: number) =>
  String(v ?? '').replace(/\s+/g, ' ').trim().slice(0, max);

export function parseContact(form: FormData): ContactRequest {
  return {
    name: clean(form.get('name'), 120),
    phone: clean(form.get('phone'), 40),
    email: clean(form.get('email'), 200),
    area: clean(form.get('area'), 80),
    service: clean(form.get('service'), 80),
    method: clean(form.get('method'), 20),
    // keep line breaks in the message
    message: String(form.get('message') ?? '').trim().slice(0, 4000),
  };
}

export function validateContact(r: ContactRequest): ContactErrors {
  const e: ContactErrors = {};
  if (!r.name) e.name = 'Please enter your name.';
  const digits = r.phone.replace(/\D/g, '');
  if (!(digits.length === 10 || (digits.length === 11 && digits.startsWith('1'))))
    e.phone = 'Please enter a 10-digit phone number.';
  if (r.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(r.email)) e.email = 'That email address doesn’t look right.';
  if (r.method === 'email' && !r.email) e.email = 'Add an email address, or choose call or text.';
  if (!r.message) e.message = 'Tell us a little about the job.';
  return e;
}

/** True if the honeypot field was filled (bots), so we silently drop it. */
export const isSpam = (form: FormData) => String(form.get('company_website') ?? '').length > 0;

export const serviceOptions = [...SERVICES.map((s) => s.title), 'Something else'];
export const areaOptions = [...SERVICE_AREAS, 'Other / not sure'];
