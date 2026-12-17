import { BLOG_ARTICLES } from '../data/blogArticles.ts';
import { COOKIE_COLLECTION } from '../data/cookies.ts';
import {
  normalizePath,
  resolveRedirect,
  resolveRoute,
  SECTION_BY_PATH,
} from './routes.ts';

export interface SitemapEntry {
  path: string;
  loc: string;
  lastmod: string;
  changefreq: 'daily' | 'weekly' | 'monthly' | 'yearly';
  priority: string;
}

export interface LastmodDates {
  site?: string;
  menu?: string;
  journal?: string;
}

function escapeXml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function formatIsoDate(input?: string): string {
  if (input && /^\d{4}-\d{2}-\d{2}$/.test(input)) {
    return input;
  }
  return '2026-12-17';
}

export function normalizeHttpsOrigin(rawOrigin?: string): string {
  const fallback = 'https://doughzy.cookies';
  if (!rawOrigin || rawOrigin.includes('MY_APP_URL')) {
    return fallback;
  }
  try {
    const withProtocol = /^https?:\/\//i.test(rawOrigin)
      ? rawOrigin
      : `https://${rawOrigin}`;
    const parsed = new URL(withProtocol);
    const cleanHost = parsed.host.toLowerCase().replace(/^www\./, '');
    if (!cleanHost || cleanHost.startsWith('localhost') || cleanHost.startsWith('127.0.0.1')) {
      return fallback;
    }
    return `https://${cleanHost}`;
  } catch {
    return fallback;
  }
}

export function getIndexableSitemapEntries(
  rawOrigin: string,
  lastmodDates: LastmodDates = {}
): SitemapEntry[] {
  const origin = normalizeHttpsOrigin(rawOrigin);
  const siteDate = formatIsoDate(lastmodDates.site);
  const menuDate = formatIsoDate(lastmodDates.menu || siteDate);
  const journalDate = formatIsoDate(lastmodDates.journal || siteDate);

  const candidateList: Array<{
    path: string;
    lastmod: string;
    changefreq: SitemapEntry['changefreq'];
    priority: string;
  }> = [
    { path: '/', lastmod: siteDate, changefreq: 'weekly', priority: '1.0' },
    { path: '/our-cookies', lastmod: menuDate, changefreq: 'weekly', priority: '0.9' },
    { path: '/bestsellers', lastmod: menuDate, changefreq: 'weekly', priority: '0.8' },
    { path: '/journal', lastmod: journalDate, changefreq: 'weekly', priority: '0.8' },
    { path: '/about-us', lastmod: siteDate, changefreq: 'monthly', priority: '0.7' },
    { path: '/find-us', lastmod: siteDate, changefreq: 'monthly', priority: '0.7' },
    { path: '/contact', lastmod: siteDate, changefreq: 'monthly', priority: '0.6' },
  ];

  // Dynamically include every canonical cookie product page from COOKIE_COLLECTION
  for (const cookie of COOKIE_COLLECTION) {
    candidateList.push({
      path: `/our-cookies/${cookie.id}`,
      lastmod: menuDate,
      changefreq: 'weekly',
      priority: '0.8',
    });
  }

  // Dynamically include every canonical article page from BLOG_ARTICLES
  for (const article of BLOG_ARTICLES) {
    candidateList.push({
      path: `/journal/${article.slug}`,
      lastmod: journalDate,
      changefreq: 'monthly',
      priority: '0.7',
    });
  }

  // Ensure any future section added to SECTION_BY_PATH is also automatically discovered
  for (const sectionPath of Object.keys(SECTION_BY_PATH)) {
    if (!candidateList.some((item) => item.path === sectionPath)) {
      candidateList.push({
        path: sectionPath,
        lastmod: siteDate,
        changefreq: 'monthly',
        priority: '0.7',
      });
    }
  }

  const seenPaths = new Set<string>();
  const validEntries: SitemapEntry[] = [];

  for (const item of candidateList) {
    const cleanPath = normalizePath(item.path).toLowerCase();

    // Exclude duplicates, redirects, and non-indexable/404 paths
    if (seenPaths.has(cleanPath)) continue;
    if (resolveRedirect(cleanPath) !== null) continue;
    if (resolveRoute(cleanPath).kind === 'not-found') continue;

    seenPaths.add(cleanPath);
    validEntries.push({
      path: cleanPath,
      loc: `${origin}${cleanPath}`,
      lastmod: item.lastmod,
      changefreq: item.changefreq,
      priority: item.priority,
    });
  }

  return validEntries;
}

export function generateSitemapXml(
  rawOrigin: string,
  lastmodDates: LastmodDates = {}
): string {
  const entries = getIndexableSitemapEntries(rawOrigin, lastmodDates);

  const urlNodes = entries
    .map(
      (entry) =>
        `  <url>\n` +
        `    <loc>${escapeXml(entry.loc)}</loc>\n` +
        `    <lastmod>${entry.lastmod}</lastmod>\n` +
        `    <changefreq>${entry.changefreq}</changefreq>\n` +
        `    <priority>${entry.priority}</priority>\n` +
        `  </url>`
    )
    .join('\n');

  return (
    `<?xml version="1.0" encoding="UTF-8"?>\n` +
    `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
    `${urlNodes}\n` +
    `</urlset>\n`
  );
}

export function generateRobotsTxt(rawOrigin: string): string {
  const origin = normalizeHttpsOrigin(rawOrigin);

  return [
    '# DOUGHZY Cookie Boutique — Search Engine Crawler Policy',
    '',
    'User-agent: Googlebot',
    'Allow: /',
    'Allow: /assets/',
    'Allow: /src/assets/',
    'Disallow: /admin/',
    'Disallow: /private/',
    'Disallow: /checkout/',
    'Disallow: /api/',
    'Disallow: /internal/',
    'Disallow: /404',
    'Disallow: /404.html',
    '',
    'User-agent: Bingbot',
    'Allow: /',
    'Allow: /assets/',
    'Allow: /src/assets/',
    'Disallow: /admin/',
    'Disallow: /private/',
    'Disallow: /checkout/',
    'Disallow: /api/',
    'Disallow: /internal/',
    'Disallow: /404',
    'Disallow: /404.html',
    '',
    'User-agent: *',
    'Allow: /',
    'Allow: /assets/',
    'Allow: /src/assets/',
    'Disallow: /admin/',
    'Disallow: /private/',
    'Disallow: /checkout/',
    'Disallow: /api/',
    'Disallow: /internal/',
    'Disallow: /404',
    'Disallow: /404.html',
    '',
    `Sitemap: ${origin}/sitemap.xml`,
    '',
  ].join('\n');
}

export function validateSeoArtifacts(
  robotsTxt: string,
  sitemapXml: string,
  rawOrigin: string
): { valid: boolean; errors: string[]; urlCount: number } {
  const errors: string[] = [];
  const origin = normalizeHttpsOrigin(rawOrigin);

  // Validate robots.txt
  if (!/User-agent:\s*Googlebot/i.test(robotsTxt)) {
    errors.push('robots.txt missing Googlebot user-agent rule');
  }
  if (!/User-agent:\s*Bingbot/i.test(robotsTxt)) {
    errors.push('robots.txt missing Bingbot user-agent rule');
  }
  if (!/User-agent:\s*\*/i.test(robotsTxt)) {
    errors.push('robots.txt missing wildcard (*) user-agent rule');
  }
  if (!/^Allow:\s*\/$/m.test(robotsTxt)) {
    errors.push('robots.txt missing Allow: / rule');
  }
  if (/^Disallow:\s*\/(?:\s|$)/m.test(robotsTxt)) {
    errors.push('robots.txt accidentally blocks the entire site with Disallow: /');
  }
  if (/^Disallow:.*\.(?:css|js|jpg|jpeg|png|webp|avif|svg)/im.test(robotsTxt)) {
    errors.push('robots.txt must not block CSS, JavaScript, or image assets');
  }
  const expectedSitemapLine = `Sitemap: ${origin}/sitemap.xml`;
  if (!robotsTxt.includes(expectedSitemapLine)) {
    errors.push(`robots.txt missing exact sitemap directive: ${expectedSitemapLine}`);
  }

  // Validate sitemap.xml
  if (!sitemapXml.startsWith('<?xml version="1.0" encoding="UTF-8"?>')) {
    errors.push('sitemap.xml missing UTF-8 XML declaration');
  }
  if (!sitemapXml.includes('<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">')) {
    errors.push('sitemap.xml missing standard sitemaps.org 0.9 namespace');
  }

  const locMatches = Array.from(sitemapXml.matchAll(/<loc>([^<]+)<\/loc>/g)).map((m) => m[1]);
  if (locMatches.length === 0) {
    errors.push('sitemap.xml contains zero <loc> entries');
  }

  const uniqueLocs = new Set<string>();
  for (const loc of locMatches) {
    if (!loc.startsWith('https://')) {
      errors.push(`sitemap.xml contains non-HTTPS URL: ${loc}`);
    }
    if (uniqueLocs.has(loc)) {
      errors.push(`sitemap.xml contains duplicate URL: ${loc}`);
    }
    uniqueLocs.add(loc);

    try {
      const parsed = new URL(loc);
      const pathname = parsed.pathname;
      if (resolveRedirect(pathname) !== null) {
        errors.push(`sitemap.xml contains redirected URL: ${loc}`);
      }
      if (resolveRoute(pathname).kind === 'not-found') {
        errors.push(`sitemap.xml contains non-existent 404 URL: ${loc}`);
      }
    } catch {
      errors.push(`sitemap.xml contains invalid URL: ${loc}`);
    }
  }

  const lastmodMatches = Array.from(sitemapXml.matchAll(/<lastmod>([^<]+)<\/lastmod>/g)).map(
    (m) => m[1]
  );
  for (const d of lastmodMatches) {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(d)) {
      errors.push(`sitemap.xml contains invalid lastmod date: ${d}`);
    }
  }

  for (const cookie of COOKIE_COLLECTION) {
    const expected = `${origin}/our-cookies/${cookie.id}`;
    if (!uniqueLocs.has(expected)) {
      errors.push(`sitemap.xml missing cookie product URL: ${expected}`);
    }
  }

  for (const article of BLOG_ARTICLES) {
    const expected = `${origin}/journal/${article.slug}`;
    if (!uniqueLocs.has(expected)) {
      errors.push(`sitemap.xml missing journal article URL: ${expected}`);
    }
  }

  return {
    valid: errors.length === 0,
    errors,
    urlCount: locMatches.length,
  };
}
