import { type BlogArticle } from '../data/blogArticles';
import { type CookieItem } from '../data/cookies';
import { normalizePath } from './routes';

export interface SeoMetadata {
  title: string;
  description: string;
  path?: string;
  robots?: string;
}

export const FALLBACK_CANONICAL_ORIGIN = 'https://doughzy.cookies';

export function getCanonicalOrigin(): string {
  if (typeof window === 'undefined') return FALLBACK_CANONICAL_ORIGIN;
  const host = window.location.host.toLowerCase().replace(/^www\./, '');
  if (host && !host.startsWith('localhost') && !host.startsWith('127.0.0.1')) {
    return `https://${host}`;
  }
  return FALLBACK_CANONICAL_ORIGIN;
}

export function buildCanonicalUrl(rawPath?: string, originOverride?: string): string {
  const origin = (originOverride || getCanonicalOrigin()).replace(/\/+$/, '');
  const cleanPath = normalizePath(rawPath || '/').toLowerCase();
  return `${origin}${cleanPath}`;
}

export const DEFAULT_SEO: SeoMetadata = {
  title: 'DOUGHZY Cookie Boutique: Warm, Gooey Handmade Cookie Menu',
  description:
    'Explore DOUGHZY cookie boutique: 12 small-batch cookies from brown butter chocolate chip to molten Nutella & fudgy brookies. Peek inside the menu & journal!',
  path: '/',
};

export const NOT_FOUND_SEO: SeoMetadata = {
  title: 'Oops! This Cookie Crumbled (404) — DOUGHZY Boutique',
  description:
    'This DOUGHZY page crumbled or could not be found. Return to our cookie boutique homepage to explore 12 warm small-batch flavours and bakery stories!',
  robots: 'noindex, follow',
};

export const PATH_SEO: Record<string, SeoMetadata> = {
  '/': DEFAULT_SEO,
  '/our-cookies': {
    title: 'DOUGHZY Cookie Menu: 12 Gooey Flavours Baked Fresh Daily',
    description:
      'Browse all 12 DOUGHZY flavours—from Red Velvet and Tiramisu cookies to Biscoff, Brookies, and Salted Caramel. Click any cookie to explore tasting notes today!',
    path: '/our-cookies',
  },
  '/bestsellers': {
    title: 'DOUGHZY Bestsellers: Brown Butter, Nutella & Fudge Cookies',
    description:
      'Meet the three DOUGHZY cookies everyone craves: Brown Butter Chocolate Chip, molten Nutella Stuffed, and Double Chocolate Fudgy. Peek inside each bake now!',
    path: '/bestsellers',
  },
  '/journal': {
    title: 'DOUGHZY Cookie Journal: Chocolate Chip & Bakery Stories',
    description:
      'Read 3 deep-dive cookie stories from our bakehouse kitchen covering brown butter chocolate chip, molten Nutella, and Red Velvet. Pick an article to read now!',
    path: '/journal',
  },
  '/about-us': {
    title: 'About DOUGHZY Boutique: Homemade Cookies & Bakehouse Info',
    description:
      'Discover the kitchen story behind DOUGHZY cookie boutique, our small-batch butter craft, and bakehouse hours on Buttercup Lane. Visit us or see our menu now!',
    path: '/about-us',
  },
  '/find-us': {
    title: 'Find DOUGHZY Cookie Corner: Bakehouse Hours & Location',
    description:
      'Visit DOUGHZY cookie boutique on Buttercup Lane for warm small-batch chocolate chip, brookie, and stuffed cookies baked daily. Check hours and say hello!',
    path: '/find-us',
  },
};

export const ARTICLE_SEO: Record<string, SeoMetadata> = {
  'brown-butter-chocolate-chip-craft': {
    title: 'Brown Butter Chocolate Chip Secrets | DOUGHZY Journal',
    description:
      'Discover how toasted milk solids, 24-hour dough resting, and dark chocolate pools elevate our Brown Butter Chocolate Chip and Single Serve cookies. Read more!',
    path: '/journal/the-art-of-brown-butter-chocolate-chip-cookies',
  },
  'molten-nutella-double-fudge-brookies': {
    title: 'Molten Nutella, Fudgy Cookies & Brookies | DOUGHZY Blog',
    description:
      'Go inside our Double Chocolate Fudgy, molten Nutella Stuffed, Triple Chocolate, and Brookie bakes to see how rich cocoa balances sweetness. Read the story now!',
    path: '/journal/from-molten-nutella-to-double-chocolate-fudgy-cocoa-cravings',
  },
  'inside-a-cookie-boutique-dessert-flavours': {
    title: 'Red Velvet, Tiramisu & Dessert Cookies | DOUGHZY Journal',
    description:
      'See how DOUGHZY turns classic desserts into Red Velvet, Tiramisu, Biscoff, Cookies & Cream, and Strawberry Cheesecake cookies. Step inside our boutique story!',
    path: '/journal/inside-a-small-batch-cookie-boutique-red-velvet-tiramisu-and-beyond',
  },
};

export function getCookieSeo(cookie: CookieItem): SeoMetadata {
  const baseTitle = `${cookie.name} Tasting Notes — DOUGHZY Cookie Menu`;
  const title =
    baseTitle.length <= 60
      ? baseTitle
      : `${cookie.name} — DOUGHZY Handmade Cookie Boutique`.slice(0, 60);

  const rawDesc = `Explore ${cookie.name} at DOUGHZY cookie boutique: ${cookie.tastingNote} ${cookie.warmTip} Click to discover more small-batch cookie favourites!`;
  const description =
    rawDesc.length <= 160
      ? rawDesc
      : `Explore ${cookie.name} at DOUGHZY cookie boutique: ${cookie.description} Peek inside our tasting notes & full 12-cookie menu today!`.slice(
          0,
          160
        );

  return { title, description, path: `/our-cookies/${cookie.id}` };
}

export function getArticleSeo(article: BlogArticle): SeoMetadata {
  return ARTICLE_SEO[article.id] || DEFAULT_SEO;
}

export function applySeoMetadata({ title, description, path, robots }: SeoMetadata): void {
  document.title = title;

  const setMeta = (selector: string, content: string) => {
    const el = document.querySelector<HTMLMetaElement>(selector);
    if (el) el.setAttribute('content', content);
  };

  setMeta('meta[name="description"]', description);
  setMeta('meta[property="og:title"]', title);
  setMeta('meta[property="og:description"]', description);
  setMeta('meta[name="twitter:title"]', title);
  setMeta('meta[name="twitter:description"]', description);

  let robotsMeta = document.querySelector<HTMLMetaElement>('meta[name="robots"]');
  if (!robotsMeta) {
    robotsMeta = document.createElement('meta');
    robotsMeta.setAttribute('name', 'robots');
    document.head.appendChild(robotsMeta);
  }
  robotsMeta.setAttribute('content', robots || 'index, follow');

  if (typeof window !== 'undefined') {
    const canonicalNodes = Array.from(
      document.querySelectorAll<HTMLLinkElement>('link[rel="canonical"]')
    );

    if (robots?.includes('noindex')) {
      canonicalNodes.forEach((node) => node.remove());
      setMeta('meta[property="og:url"]', buildCanonicalUrl(path || window.location.pathname));
      return;
    }

    const canonicalUrl = buildCanonicalUrl(path || window.location.pathname || '/');
    setMeta('meta[property="og:url"]', canonicalUrl);

    // Ensure strictly one self-referencing canonical tag exists
    canonicalNodes.slice(1).forEach((extra) => extra.remove());
    let canonicalLink = canonicalNodes[0];
    if (!canonicalLink) {
      canonicalLink = document.createElement('link');
      canonicalLink.setAttribute('rel', 'canonical');
      document.head.appendChild(canonicalLink);
    }
    canonicalLink.setAttribute('href', canonicalUrl);
  }
}
