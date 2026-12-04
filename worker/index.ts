/**
 * Cloudflare Worker in front of the static site (dist/).
 * - Redirects http:// and www.darenlarson.com → https://darenlarson.com (301)
 * - Adds security headers and cache rules to every response
 */

interface Env {
  ASSETS: { fetch(request: Request): Promise<Response> };
}

const APEX = 'darenlarson.com';

const CSP = [
  "default-src 'self'",
  "script-src 'self' https://static.cloudflareinsights.com",
  "style-src 'self'",
  "img-src 'self' data:",
  "font-src 'self'",
  "connect-src 'self' https://cloudflareinsights.com",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
  'upgrade-insecure-requests',
].join('; ');

const SECURITY_HEADERS: Record<string, string> = {
  'Content-Security-Policy': CSP,
  'Strict-Transport-Security': 'max-age=31536000; includeSubDomains',
  'X-Content-Type-Options': 'nosniff',
  'X-Frame-Options': 'DENY',
  'Referrer-Policy': 'strict-origin-when-cross-origin',
  'Permissions-Policy': 'camera=(), microphone=(), geolocation=()',
  'Cross-Origin-Opener-Policy': 'same-origin',
};

function cacheControl(pathname: string): string {
  // Astro fingerprints everything in /_astro/, so it can be cached forever.
  if (pathname.startsWith('/_astro/')) return 'public, max-age=31536000, immutable';
  if (/\.(png|ico|webmanifest|pdf|txt|xml)$/.test(pathname)) return 'public, max-age=86400';
  if (/\.js$/.test(pathname)) return 'public, max-age=3600';
  return 'public, max-age=0, must-revalidate';
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);

    if (url.hostname === `www.${APEX}` || (url.hostname === APEX && url.protocol === 'http:')) {
      url.hostname = APEX;
      url.protocol = 'https:';
      return Response.redirect(url.toString(), 301);
    }

    const response = await env.ASSETS.fetch(request);
    const headers = new Headers(response.headers);
    for (const [k, v] of Object.entries(SECURITY_HEADERS)) headers.set(k, v);
    if (response.ok) headers.set('Cache-Control', cacheControl(url.pathname));

    return new Response(response.body, { status: response.status, statusText: response.statusText, headers });
  },
};
