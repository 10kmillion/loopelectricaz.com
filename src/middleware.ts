/**
 * Keep the CMS admin and API routes out of search results.
 * These routes are rendered on demand by the Worker, so the header is set at request time.
 * Public pages are untouched: no X-Robots-Tag is ever sent for them.
 */
import { defineMiddleware } from 'astro:middleware';

const PRIVATE = /^\/(keystatic|api)(\/|$)/;

export const onRequest = defineMiddleware(async (context, next) => {
  const response = await next();
  if (!PRIVATE.test(context.url.pathname)) return response;
  const out = new Response(response.body, response);
  out.headers.set('X-Robots-Tag', 'noindex, nofollow');
  return out;
});
