import { BlogArticle } from '../data/blogArticles';
import { CookieItem } from '../data/cookies';

export interface SeoMetadata {
  title: string;
  description: string;
}

export const DEFAULT_SEO: SeoMetadata = {
  title: 'DOUGHZY Cookie Boutique: Warm, Gooey Handmade Cookie Menu',
  description:
    'Explore DOUGHZY cookie boutique: 12 small-batch cookies from brown butter chocolate chip to molten Nutella & fudgy brookies. Peek inside the menu & journal!',
};

export const SECTION_SEO: Record<string, SeoMetadata> = {
  '#home': DEFAULT_SEO,
  '#our-cookies': {
    title: 'DOUGHZY Cookie Menu: 12 Gooey Flavours Baked Fresh Daily',
    description:
      'Browse all 12 DOUGHZY flavours—from Red Velvet and Tiramisu cookies to Biscoff, Brookies, and Salted Caramel. Click any cookie to explore tasting notes today!',
  },
  '#bestsellers': {
    title: 'DOUGHZY Bestsellers: Brown Butter, Nutella & Fudge Cookies',
    description:
      'Meet the three DOUGHZY cookies everyone craves: Brown Butter Chocolate Chip, molten Nutella Stuffed, and Double Chocolate Fudgy. Peek inside each bake now!',
  },
  '#journal': {
    title: 'DOUGHZY Cookie Journal: Chocolate Chip & Bakery Stories',
    description:
      'Read 3 deep-dive cookie stories from our bakehouse kitchen covering brown butter chocolate chip, molten Nutella, and Red Velvet. Pick an article to read now!',
  },
  '#about-us': {
    title: 'About DOUGHZY Boutique: Homemade Cookies & Bakehouse Info',
    description:
      'Discover the kitchen story behind DOUGHZY cookie boutique, our small-batch butter craft, and bakehouse hours on Buttercup Lane. Visit us or see our menu now!',
  },
  '#find-us': {
    title: 'Find DOUGHZY Cookie Corner: Bakehouse Hours & Location',
    description:
      'Visit DOUGHZY cookie boutique on Buttercup Lane for warm small-batch chocolate chip, brookie, and stuffed cookies baked daily. Check hours and say hello!',
  },
};

export const ARTICLE_SEO: Record<string, SeoMetadata> = {
  'brown-butter-chocolate-chip-craft': {
    title: 'Brown Butter Chocolate Chip Secrets | DOUGHZY Journal',
    description:
      'Discover how toasted milk solids, 24-hour dough resting, and dark chocolate pools elevate our Brown Butter Chocolate Chip and Single Serve cookies. Read more!',
  },
  'molten-nutella-double-fudge-brookies': {
    title: 'Molten Nutella, Fudgy Cookies & Brookies | DOUGHZY Blog',
    description:
      'Go inside our Double Chocolate Fudgy, molten Nutella Stuffed, Triple Chocolate, and Brookie bakes to see how rich cocoa balances sweetness. Read the story now!',
  },
  'inside-a-cookie-boutique-dessert-flavours': {
    title: 'Red Velvet, Tiramisu & Dessert Cookies | DOUGHZY Journal',
    description:
      'See how DOUGHZY turns classic desserts into Red Velvet, Tiramisu, Biscoff, Cookies & Cream, and Strawberry Cheesecake cookies. Step inside our boutique story!',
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

  return { title, description };
}

export function getArticleSeo(article: BlogArticle): SeoMetadata {
  return ARTICLE_SEO[article.id] || DEFAULT_SEO;
}

export function applySeoMetadata({ title, description }: SeoMetadata): void {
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
}
