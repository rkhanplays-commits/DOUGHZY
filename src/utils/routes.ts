import { BLOG_ARTICLES, type BlogArticle } from '../data/blogArticles.ts';
import { COOKIE_COLLECTION, type CookieItem } from '../data/cookies.ts';

export const SECTION_BY_PATH: Record<string, string> = {
  '/': 'home',
  '/our-cookies': 'our-cookies',
  '/bestsellers': 'bestsellers',
  '/journal': 'journal',
  '/about-us': 'about-us',
  '/find-us': 'find-us',
};

export interface RedirectRule {
  status: 301 | 302;
  destination: string;
  reason: string;
}

/**
 * 301 Permanent Redirects: legacy section paths and permanently moved/renamed URLs.
 * Every destination must resolve directly to a canonical 200 route (no redirect chains).
 */
export const PERMANENT_PATH_ALIASES: Record<string, string> = {
  '/home': '/',
  '/index': '/',
  '/index.html': '/',
  '/menu': '/our-cookies',
  '/cookies': '/our-cookies',
  '/shop': '/our-cookies',
  '/flavours': '/our-cookies',
  '/flavors': '/our-cookies',
  '/best-sellers': '/bestsellers',
  '/favorites': '/bestsellers',
  '/favourites': '/bestsellers',
  '/blog': '/journal',
  '/stories': '/journal',
  '/about': '/about-us',
  '/story': '/about-us',
  '/location': '/find-us',
  '/locations': '/find-us',
  '/hours': '/find-us',
  '/visit': '/find-us',
  '/inquire': '/contact',
  '/inquiry': '/contact',
  '/hello': '/contact',
};

/**
 * Outdated or shortened cookie product slugs mapped directly to their replacement canonical slug.
 * Truly discontinued products with no relevant replacement are intentionally omitted so they return HTTP 404.
 */
export const OUTDATED_COOKIE_SLUG_MAP: Record<string, string> = {
  'chocolate-chip': 'brown-butter-chocolate-chip',
  'classic-chocolate-chip': 'brown-butter-chocolate-chip',
  'brown-butter': 'brown-butter-chocolate-chip',
  'double-chocolate': 'double-chocolate-fudgy',
  'double-chocolate-chip': 'double-chocolate-fudgy',
  'fudgy-double-chocolate-chip': 'double-chocolate-fudgy',
  'red-velvet': 'red-velvet-cookie',
  nutella: 'nutella-stuffed-cookie',
  'nutella-stuffed': 'nutella-stuffed-cookie',
  tiramisu: 'tiramisu-cookie',
  'single-serve': 'single-serve-cookie',
  biscoff: 'biscoff-cookie',
  'lotus-biscoff': 'biscoff-cookie',
  'triple-chocolate': 'triple-chocolate-cookie',
  'double-fudge-chocolate-chip': 'triple-chocolate-cookie',
  'cookies-n-cream': 'cookies-and-cream',
  oreo: 'cookies-and-cream',
  'salted-caramel': 'salted-caramel-cookie',
  'strawberry-cheesecake': 'strawberry-cheesecake-cookie',
};

/**
 * 302 Temporary Redirects: used strictly for temporarily unavailable or seasonal/pop-up routes.
 */
export const TEMPORARY_REDIRECTS: Record<string, RedirectRule> = {
  '/seasonal-box': {
    status: 302,
    destination: '/our-cookies',
    reason: 'Seasonal cookie box is temporarily resting between holiday menus',
  },
  '/weekend-pop-up': {
    status: 302,
    destination: '/find-us',
    reason: 'Pop-up counter temporarily points to Buttercup Lane bakehouse hours',
  },
  '/bakehouse-updates': {
    status: 302,
    destination: '/journal',
    reason: 'Temporary bakehouse announcement bulletin redirects to the DOUGHZY Journal',
  },
};

export type RouteMatch =
  | { kind: 'section'; path: string; sectionId: string }
  | { kind: 'contact'; path: '/contact' }
  | { kind: 'cookie'; path: string; cookie: CookieItem }
  | { kind: 'article'; path: string; article: BlogArticle }
  | { kind: 'not-found'; path: string };

export function normalizePath(pathname: string): string {
  if (!pathname) return '/';
  const withoutHashOrQuery = pathname.split(/[?#]/)[0] || '/';
  const collapsed = withoutHashOrQuery.replace(/\/{2,}/g, '/');
  if (collapsed === '/') return '/';
  return collapsed.replace(/\/+$/, '') || '/';
}

function resolveCookieSlug(slug: string): string | null {
  const cleanSlug = slug.toLowerCase();
  if (COOKIE_COLLECTION.some((c) => c.id === cleanSlug)) {
    return cleanSlug;
  }
  const replacement = OUTDATED_COOKIE_SLUG_MAP[cleanSlug];
  if (replacement && COOKIE_COLLECTION.some((c) => c.id === replacement)) {
    return replacement;
  }
  return null;
}

function resolveArticleSlug(slugOrId: string): string | null {
  const clean = slugOrId.toLowerCase();
  const bySlug = BLOG_ARTICLES.find((a) => a.slug === clean);
  if (bySlug) return bySlug.slug;
  const byId = BLOG_ARTICLES.find((a) => a.id === clean);
  if (byId) return byId.slug;
  return null;
}

/**
 * Resolves a single-hop 301 or 302 redirect if the raw request path should redirect.
 * Guarantees no chains, no loops, and never redirects to a 404 page.
 */
export function resolveRedirect(rawPathname: string): RedirectRule | null {
  const rawWithoutQuery = (rawPathname || '/').split(/[?#]/)[0] || '/';
  const normalizedCase = normalizePath(rawWithoutQuery).toLowerCase();

  if (normalizedCase in TEMPORARY_REDIRECTS) {
    const temp = TEMPORARY_REDIRECTS[normalizedCase];
    if (temp.destination !== rawWithoutQuery) {
      return temp;
    }
    return null;
  }

  let target: string | null = null;
  let reason = 'Permanent canonical redirect';

  if (normalizedCase in PERMANENT_PATH_ALIASES) {
    target = PERMANENT_PATH_ALIASES[normalizedCase];
    reason = 'Outdated or alias page permanently moved to canonical URL';
  } else if (
    normalizedCase.startsWith('/cookies/') ||
    normalizedCase.startsWith('/our-cookies/')
  ) {
    const rawSlug = normalizedCase.startsWith('/cookies/')
      ? normalizedCase.slice('/cookies/'.length)
      : normalizedCase.slice('/our-cookies/'.length);

    if (rawSlug && !rawSlug.includes('/')) {
      const canonicalSlug = resolveCookieSlug(rawSlug);
      if (canonicalSlug) {
        const canonicalPath = `/our-cookies/${canonicalSlug}`;
        if (canonicalPath !== rawWithoutQuery) {
          target = canonicalPath;
          reason = 'Outdated cookie URL permanently moved to canonical cookie page';
        }
      }
    }
  } else if (
    normalizedCase.startsWith('/blog/') ||
    normalizedCase.startsWith('/journal/')
  ) {
    const rawSlug = normalizedCase.startsWith('/blog/')
      ? normalizedCase.slice('/blog/'.length)
      : normalizedCase.slice('/journal/'.length);

    if (rawSlug && !rawSlug.includes('/')) {
      const canonicalSlug = resolveArticleSlug(rawSlug);
      if (canonicalSlug) {
        const canonicalPath = `/journal/${canonicalSlug}`;
        if (canonicalPath !== rawWithoutQuery) {
          target = canonicalPath;
          reason = 'Legacy journal URL permanently moved to canonical article URL';
        }
      }
    }
  } else if (
    rawWithoutQuery !== '/' &&
    normalizedCase !== rawWithoutQuery &&
    resolveRoute(normalizedCase).kind !== 'not-found'
  ) {
    // Normalize trailing slash, duplicate slashes, or uppercase characters on valid routes
    target = normalizedCase;
    reason = 'Canonical URL formatting normalization (trailing slash / casing)';
  }

  if (target && target !== rawWithoutQuery && resolveRoute(target).kind !== 'not-found') {
    return { status: 301, destination: target, reason };
  }

  return null;
}

export function resolveRoute(rawPath: string): RouteMatch {
  const path = normalizePath(rawPath);

  if (path in SECTION_BY_PATH) {
    return {
      kind: 'section',
      path,
      sectionId: SECTION_BY_PATH[path],
    };
  }

  if (path === '/contact') {
    return {
      kind: 'contact',
      path: '/contact',
    };
  }

  if (path.startsWith('/our-cookies/')) {
    const slug = path.slice('/our-cookies/'.length);
    if (slug && !slug.includes('/')) {
      const cookie = COOKIE_COLLECTION.find((c) => c.id === slug);
      if (cookie) {
        return { kind: 'cookie', path, cookie };
      }
    }
    return { kind: 'not-found', path };
  }

  if (path.startsWith('/journal/')) {
    const slug = path.slice('/journal/'.length);
    if (slug && !slug.includes('/')) {
      const article = BLOG_ARTICLES.find((a) => a.slug === slug);
      if (article) {
        return { kind: 'article', path, article };
      }
    }
    return { kind: 'not-found', path };
  }

  return { kind: 'not-found', path };
}

export function isValidRoute(rawPath: string): boolean {
  return resolveRoute(rawPath).kind !== 'not-found';
}
