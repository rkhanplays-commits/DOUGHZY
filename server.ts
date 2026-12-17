import express from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import zlib from 'zlib';
import { resolveRedirect, resolveRoute } from './src/utils/routes.ts';
import {
  generateRobotsTxt,
  generateSitemapXml,
  type LastmodDates,
} from './src/utils/seoFiles.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const STATIC_ASSET_EXTENSIONS = new Set([
  '.jpg',
  '.jpeg',
  '.png',
  '.webp',
  '.avif',
  '.gif',
  '.svg',
  '.ico',
  '.css',
  '.js',
  '.mjs',
  '.map',
  '.json',
  '.woff',
  '.woff2',
  '.ttf',
  '.txt',
  '.xml',
]);

function isMissingStaticAssetRequest(reqPath: string): boolean {
  if (
    reqPath.startsWith('/assets/') ||
    reqPath.startsWith('/src/') ||
    reqPath.startsWith('/@')
  ) {
    return true;
  }
  const ext = path.extname(reqPath).toLowerCase();
  return STATIC_ASSET_EXTENSIONS.has(ext);
}

function getCanonicalOrigin(req: express.Request): string {
  const configuredOrigin = process.env.CANONICAL_ORIGIN;
  if (configuredOrigin) {
    try {
      const parsed = new URL(configuredOrigin);
      return `https://${parsed.host.toLowerCase().replace(/^www\./, '')}`;
    } catch {
      // Ignore malformed env URL
    }
  }
  const rawHost = (req.get('x-forwarded-host') || req.get('host') || '')
    .split(',')[0]
    .trim()
    .toLowerCase()
    .replace(/^www\./, '');
  if (rawHost && !rawHost.startsWith('localhost') && !rawHost.startsWith('127.0.0.1')) {
    return `https://${rawHost}`;
  }
  const appUrl = process.env.APP_URL;
  if (appUrl && !appUrl.includes('MY_APP_URL')) {
    try {
      const parsed = new URL(appUrl);
      if (parsed.hostname !== 'localhost' && parsed.hostname !== '127.0.0.1') {
        return `https://${parsed.host.toLowerCase().replace(/^www\./, '')}`;
      }
    } catch {
      // Ignore malformed APP_URL
    }
  }
  return 'https://doughzy.cookies';
}

function getRouteMeta(route: ReturnType<typeof resolveRoute>): {
  title: string;
  description: string;
} {
  if (route.kind === 'cookie') {
    const baseTitle = `${route.cookie.name} Tasting Notes — DOUGHZY Cookie Menu`;
    const title =
      baseTitle.length <= 60
        ? baseTitle
        : `${route.cookie.name} — DOUGHZY Handmade Cookie Boutique`.slice(0, 60);
    const rawDesc = `Explore ${route.cookie.name} at DOUGHZY cookie boutique: ${route.cookie.tastingNote} ${route.cookie.warmTip} Click to discover more small-batch cookie favourites!`;
    const description =
      rawDesc.length <= 160
        ? rawDesc
        : `Explore ${route.cookie.name} at DOUGHZY cookie boutique: ${route.cookie.description} Peek inside our tasting notes & full 12-cookie menu today!`.slice(
            0,
            160
          );
    return { title, description };
  }

  if (route.kind === 'article') {
    const articleDescriptions: Record<string, { title: string; description: string }> = {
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
    return (
      articleDescriptions[route.article.id] || {
        title: `${route.article.title} — DOUGHZY Cookie Journal`.slice(0, 60),
        description: route.article.excerpt.slice(0, 160),
      }
    );
  }

  if (route.kind === 'contact') {
    return {
      title: "Let's Talk Cookies — Visit & Contact DOUGHZY Boutique",
      description:
        'Get bakehouse hours, Buttercup Lane directions, and contact details for DOUGHZY cookie boutique. Visit our cookie corner for warm small-batch bakes today!',
    };
  }

  if (route.kind === 'section') {
    const sectionMeta: Record<string, { title: string; description: string }> = {
      '/': {
        title: 'DOUGHZY Cookie Boutique: Warm, Gooey Handmade Cookie Menu',
        description:
          'Explore DOUGHZY cookie boutique: 12 small-batch cookies from brown butter chocolate chip to molten Nutella & fudgy brookies. Peek inside the menu & journal!',
      },
      '/our-cookies': {
        title: 'DOUGHZY Cookie Menu: 12 Gooey Flavours Baked Fresh Daily',
        description:
          'Browse all 12 DOUGHZY flavours—from Red Velvet and Tiramisu cookies to Biscoff, Brookies, and Salted Caramel. Click any cookie to explore tasting notes today!',
      },
      '/bestsellers': {
        title: 'DOUGHZY Bestsellers: Brown Butter, Nutella & Fudge Cookies',
        description:
          'Meet the three DOUGHZY cookies everyone craves: Brown Butter Chocolate Chip, molten Nutella Stuffed, and Double Chocolate Fudgy. Peek inside each bake now!',
      },
      '/journal': {
        title: 'DOUGHZY Cookie Journal: Chocolate Chip & Bakery Stories',
        description:
          'Read 3 deep-dive cookie stories from our bakehouse kitchen covering brown butter chocolate chip, molten Nutella, and Red Velvet. Pick an article to read now!',
      },
      '/about-us': {
        title: 'About DOUGHZY Boutique: Homemade Cookies & Bakehouse Info',
        description:
          'Discover the kitchen story behind DOUGHZY cookie boutique, our small-batch butter craft, and bakehouse hours on Buttercup Lane. Visit us or see our menu now!',
      },
      '/find-us': {
        title: 'Find DOUGHZY Cookie Corner: Bakehouse Hours & Location',
        description:
          'Visit DOUGHZY cookie boutique on Buttercup Lane for warm small-batch chocolate chip, brookie, and stuffed cookies baked daily. Check hours and say hello!',
      },
    };
    return sectionMeta[route.path] || sectionMeta['/'];
  }

  return {
    title: 'Oops! This Cookie Crumbled (404) — DOUGHZY Boutique',
    description:
      'This DOUGHZY page crumbled or could not be found. Return to our cookie boutique homepage to explore 12 warm small-batch flavours and bakery stories!',
  };
}

function escapeAttr(val: string): string {
  return val
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function applyHtmlSeo(
  html: string,
  route: ReturnType<typeof resolveRoute>,
  canonicalOrigin: string
): string {
  const is404 = route.kind === 'not-found';
  const { title, description } = getRouteMeta(route);
  const canonicalUrl = `${canonicalOrigin}${route.path}`;

  let updated = html
    // Remove any pre-existing canonical or robots tags to prevent duplicates/conflicts
    .replace(/<link[^>]*rel=["']canonical["'][^>]*>\s*/gi, '')
    .replace(/<meta[^>]*name=["']robots["'][^>]*>\s*/gi, '');

  updated = updated
    .replace(/<title>[\s\S]*?<\/title>/i, `<title>${escapeAttr(title)}</title>`)
    .replace(
      /<meta\s+name="description"\s+content="[^"]*"\s*\/?>/i,
      `<meta name="description" content="${escapeAttr(description)}" />`
    )
    .replace(
      /<meta\s+property="og:title"\s+content="[^"]*"\s*\/?>/i,
      `<meta property="og:title" content="${escapeAttr(title)}" />`
    )
    .replace(
      /<meta\s+property="og:description"\s+content="[^"]*"\s*\/?>/i,
      `<meta property="og:description" content="${escapeAttr(description)}" />`
    )
    .replace(
      /<meta\s+property="og:url"\s+content="[^"]*"\s*\/?>/i,
      `<meta property="og:url" content="${escapeAttr(canonicalUrl)}" />`
    )
    .replace(
      /<meta\s+name="twitter:title"\s+content="[^"]*"\s*\/?>/i,
      `<meta name="twitter:title" content="${escapeAttr(title)}" />`
    )
    .replace(
      /<meta\s+name="twitter:description"\s+content="[^"]*"\s*\/?>/i,
      `<meta name="twitter:description" content="${escapeAttr(description)}" />`
    );

  const headTags = is404
    ? '    <meta name="robots" content="noindex, follow" />'
    : `    <link rel="canonical" href="${escapeAttr(canonicalUrl)}" />\n    <meta name="robots" content="index, follow" />`;

  return updated.replace('</head>', `${headTags}\n  </head>`);
}

function sendCompressedHtml(
  req: express.Request,
  res: express.Response,
  status: number,
  html: string,
  isProd: boolean
): void {
  const headers: Record<string, string> = {
    'Content-Type': 'text/html; charset=utf-8',
    Vary: 'Accept-Encoding',
    'Cache-Control': isProd ? 'public, max-age=300, must-revalidate' : 'no-cache',
    ...(status === 404 ? { 'X-Robots-Tag': 'noindex, follow' } : {}),
  };

  const acceptEncoding = req.get('accept-encoding') || '';
  if (isProd && acceptEncoding.includes('br')) {
    const compressed = zlib.brotliCompressSync(Buffer.from(html, 'utf-8'), {
      params: { [zlib.constants.BROTLI_PARAM_QUALITY]: 5 },
    });
    res.status(status).set({ ...headers, 'Content-Encoding': 'br' }).end(compressed);
    return;
  }

  if (isProd && acceptEncoding.includes('gzip')) {
    const compressed = zlib.gzipSync(Buffer.from(html, 'utf-8'));
    res.status(status).set({ ...headers, 'Content-Encoding': 'gzip' }).end(compressed);
    return;
  }

  res.status(status).set(headers).end(html);
}

async function startServer() {
  const app = express();
  app.disable('x-powered-by');
  const isProd = process.env.NODE_ENV === 'production';
  const port = Number(process.env.PORT) || 3000;

  const getSourceLastmod = (): LastmodDates => {
    const readIsoDate = (relPath: string): string => {
      try {
        const stat = fs.statSync(path.resolve(__dirname, relPath));
        return stat.mtime.toISOString().slice(0, 10);
      } catch {
        return '2026-12-17';
      }
    };
    return {
      site: readIsoDate('index.html'),
      menu: readIsoDate('src/data/cookies.ts'),
      journal: readIsoDate('src/data/blogArticles.ts'),
    };
  };

  app.get('/robots.txt', (req, res) => {
    const origin = getCanonicalOrigin(req);
    const body = generateRobotsTxt(origin);
    res
      .status(200)
      .set({
        'Content-Type': 'text/plain; charset=utf-8',
        'Cache-Control': isProd ? 'public, max-age=3600' : 'no-cache',
      })
      .send(body);
  });

  app.get('/sitemap.xml', (req, res) => {
    const origin = getCanonicalOrigin(req);
    const xml = generateSitemapXml(origin, getSourceLastmod());
    res
      .status(200)
      .set({
        'Content-Type': 'application/xml; charset=utf-8',
        'Cache-Control': isProd ? 'public, max-age=3600' : 'no-cache',
      })
      .send(xml);
  });

  let vite: {
    middlewares: express.RequestHandler;
    transformIndexHtml: (url: string, html: string) => Promise<string>;
    ssrFixStacktrace: (e: Error) => void;
  } | null = null;

  if (!isProd) {
    const { createServer: createViteServer } = await import('vite');
    vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'custom',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(
      express.static(distDir, {
        index: false,
        etag: true,
        lastModified: true,
        setHeaders(res, filePath) {
          const normalized = filePath.replace(/\\/g, '/');
          if (
            normalized.includes('/assets/optimized/') ||
            /\/assets\/[^/]+-[a-zA-Z0-9_-]{6,}\.(js|css|woff2?|avif|webp|jpg|png|svg)$/.test(
              normalized
            )
          ) {
            res.setHeader('Cache-Control', 'public, max-age=31536000, immutable');
          } else if (/\.(jpg|jpeg|png|webp|avif|svg|ico|woff2?)$/i.test(normalized)) {
            res.setHeader('Cache-Control', 'public, max-age=604800');
          }
        },
      })
    );
  }

  app.use(async (req, res, next) => {
    if (req.method !== 'GET' && req.method !== 'HEAD') {
      return next();
    }

    const reqPath = req.path || '/';

    if (isMissingStaticAssetRequest(reqPath)) {
      return res.status(404).type('text/plain').send('Not Found');
    }

    // 1. Single-hop 301 / 302 redirect handling (zero redirect chains or loops)
    const rawHost = (req.get('x-forwarded-host') || req.get('host') || '')
      .split(',')[0]
      .trim()
      .toLowerCase();
    const hasWww = rawHost.startsWith('www.');
    const redirectRule = resolveRedirect(reqPath);

    if (hasWww) {
      const canonicalHost = rawHost.slice(4);
      const targetPath = redirectRule ? redirectRule.destination : reqPath;
      const status = redirectRule ? redirectRule.status : 301;
      return res.redirect(status, `https://${canonicalHost}${targetPath}`);
    }

    if (redirectRule) {
      return res.redirect(redirectRule.status, redirectRule.destination);
    }

    // 2. Render matched 200 route or custom HTTP 404 page
    try {
      const route = resolveRoute(reqPath);
      const status = route.kind === 'not-found' ? 404 : 200;
      const canonicalOrigin = getCanonicalOrigin(req);

      let html: string;
      if (!isProd && vite) {
        const rawTemplate = fs.readFileSync(
          path.resolve(__dirname, 'index.html'),
          'utf-8'
        );
        html = await vite.transformIndexHtml(req.originalUrl, rawTemplate);
      } else {
        const distIndex = path.resolve(__dirname, 'dist', 'index.html');
        html = fs.readFileSync(distIndex, 'utf-8');
      }

      html = applyHtmlSeo(html, route, canonicalOrigin);
      return sendCompressedHtml(req, res, status, html, isProd);
    } catch (err) {
      if (!isProd && vite && err instanceof Error) {
        vite.ssrFixStacktrace(err);
      }
      return next(err);
    }
  });

  app.listen(port, '0.0.0.0', () => {
    console.log(`DOUGHZY server listening on http://0.0.0.0:${port}`);
  });
}

startServer();
