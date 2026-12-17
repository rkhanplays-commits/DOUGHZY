import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import {defineConfig} from 'vite';
import {
  generateRobotsTxt,
  generateSitemapXml,
  normalizeHttpsOrigin,
  validateSeoArtifacts,
} from './src/utils/seoFiles.ts';

const rootDir = path.dirname(fileURLToPath(import.meta.url));

export default defineConfig(() => {
  return {
    plugins: [
      react(),
      tailwindcss(),
      // Copies src/assets into dist/ so root-relative URLs like
      // "/src/assets/images/..." (e.g. generate_image output) still resolve
      // in production builds. Do not remove.
      {
        name: 'copy-unbundled-src-assets',
        apply: 'build',
        closeBundle(error?: Error): void {
          if (error) {
            return;
          }
          const distDir = path.resolve(rootDir, 'dist');
          const srcAssets = path.resolve(rootDir, 'src/assets');
          const distAssets = path.resolve(distDir, 'src/assets');
          if (fs.existsSync(distDir) && fs.existsSync(srcAssets)) {
            fs.cpSync(srcAssets, distAssets, {recursive: true, force: true});
          }
          const distIndex = path.resolve(distDir, 'index.html');
          if (fs.existsSync(distIndex)) {
            const builtHtml = fs.readFileSync(distIndex, 'utf-8');
            const indexWithCanonical = builtHtml.includes('rel="canonical"')
              ? builtHtml
              : builtHtml.replace(
                  '</head>',
                  '    <link rel="canonical" href="https://doughzy.cookies/" />\n    <meta name="robots" content="index, follow" />\n  </head>'
                );
            fs.writeFileSync(distIndex, indexWithCanonical, 'utf-8');

            const notFoundHtml = builtHtml
              .replace(/<link[^>]*rel=["']canonical["'][^>]*>\s*/gi, '')
              .replace(/<meta[^>]*name=["']robots["'][^>]*>\s*/gi, '')
              .replace(
                /<title>[\s\S]*?<\/title>/i,
                '<title>Oops! This Cookie Crumbled (404) — DOUGHZY Boutique</title>'
              )
              .replace(
                /<meta\s+name="description"\s+content="[^"]*"\s*\/?>/i,
                '<meta name="description" content="This DOUGHZY page crumbled or could not be found. Return to our cookie boutique homepage to explore 12 warm small-batch flavours and bakery stories!" />'
              )
              .replace(
                '</head>',
                '    <meta name="robots" content="noindex, follow" />\n  </head>'
              );
            fs.writeFileSync(path.resolve(distDir, '404.html'), notFoundHtml, 'utf-8');
          }

          const rawOrigin =
            process.env.CANONICAL_ORIGIN ||
            process.env.VERCEL_PROJECT_PRODUCTION_URL ||
            process.env.VERCEL_URL ||
            process.env.APP_URL ||
            'https://doughzy.cookies';
          const canonicalOrigin = normalizeHttpsOrigin(rawOrigin);

          const mtimeIso = (relPath: string): string => {
            try {
              return fs.statSync(path.resolve(rootDir, relPath)).mtime.toISOString().slice(0, 10);
            } catch {
              return '2026-12-17';
            }
          };

          const lastmodDates = {
            site: mtimeIso('index.html'),
            menu: mtimeIso('src/data/cookies.ts'),
            journal: mtimeIso('src/data/blogArticles.ts'),
          };

          const robotsTxt = generateRobotsTxt(canonicalOrigin);
          const sitemapXml = generateSitemapXml(canonicalOrigin, lastmodDates);
          const validation = validateSeoArtifacts(robotsTxt, sitemapXml, canonicalOrigin);

          if (!validation.valid) {
            throw new Error(`SEO artifact validation failed:\n${validation.errors.join('\n')}`);
          }

          fs.writeFileSync(path.resolve(distDir, 'robots.txt'), robotsTxt, 'utf-8');
          fs.writeFileSync(path.resolve(distDir, 'sitemap.xml'), sitemapXml, 'utf-8');

          const publicDir = path.resolve(rootDir, 'public');
          if (fs.existsSync(publicDir)) {
            fs.writeFileSync(path.resolve(publicDir, 'robots.txt'), robotsTxt, 'utf-8');
            fs.writeFileSync(path.resolve(publicDir, 'sitemap.xml'), sitemapXml, 'utf-8');
          }
        },
      },
    ],
    build: {
      cssMinify: true,
      rolldownOptions: {
        output: {
          codeSplitting: {
            groups: [
              {
                name: 'react-vendor',
                test: /node_modules[\\/](react|react-dom|scheduler)[\\/]/,
              },
            ],
          },
        },
      },
    },
    // Pre-bundle pre-installed React hook libraries at boot so lazy discovery
    // with HMR disabled cannot split React across mismatched .vite/deps hashes.
    optimizeDeps: {
      include: ['react', 'react-dom', 'react-dom/client', 'lucide-react'],
    },
    resolve: {
      dedupe: ['react', 'react-dom'],
      alias: {
        '@': rootDir,
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify—file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
