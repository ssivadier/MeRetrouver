// =============================================================================
// Configuration Eleventy — Me Retrouver
// Ce fichier ne contient QUE de la "plomberie" (filtres, collections, SEO).
// Le contenu se modifie dans src/_data/*.json, src/pages/*.njk et src/blog/*.md.
// =============================================================================
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { imageSize } from 'image-size';
import { buildJsonLd } from './lib/schema.js';

const SRC = 'src';
const dateFr = (d, opts) => new Intl.DateTimeFormat('fr-FR', { timeZone: 'UTC', ...opts }).format(new Date(d));

export default function (eleventyConfig) {
  // ── Fichiers copiés tels quels dans dist/ ──────────────────────────────────
  eleventyConfig.addPassthroughCopy({ 'src/assets': 'assets' });
  eleventyConfig.addPassthroughCopy({ 'src/.htaccess': '.htaccess' });
  eleventyConfig.addPassthroughCopy({ 'src/favicon.ico': 'favicon.ico' });
  eleventyConfig.addPassthroughCopy({ 'src/apple-touch-icon.png': 'apple-touch-icon.png' });
  eleventyConfig.addWatchTarget('src/assets/');

  // ── Filtres ────────────────────────────────────────────────────────────────
  // Ajoute ?v=<hash> aux fichiers CSS/JS : cache longue durée + mise à jour immédiate.
  eleventyConfig.addFilter('asset', (file) => {
    try {
      const hash = crypto
        .createHash('md5')
        .update(fs.readFileSync(path.join(SRC, file)))
        .digest('hex')
        .slice(0, 8);
      return `${file}?v=${hash}`;
    } catch {
      return file;
    }
  });
  eleventyConfig.addFilter('dateFr', (d) => dateFr(d, { day: 'numeric', month: 'long', year: 'numeric' }));
  eleventyConfig.addFilter('dateIso', (d) => new Date(d).toISOString().slice(0, 10));
  eleventyConfig.addFilter('readingTime', (content = '') => {
    const words = String(content).replace(/<[^>]+>/g, ' ').trim().split(/\s+/).length;
    return `${Math.max(1, Math.ceil(words / 200))} min de lecture`;
  });
  eleventyConfig.addFilter('absoluteUrl', (url, base) => new URL(url, base).href);
  eleventyConfig.addFilter('euro', (n) => `${n} €`);
  eleventyConfig.addFilter('json', (v) => JSON.stringify(v));
  // Autres articles (pour « À lire aussi ») : exclut l'article courant, garde les `n` plus récents
  eleventyConfig.addFilter('others', (posts, url, n = 2) => posts.filter((p) => p.url !== url).slice(0, n));
  eleventyConfig.addFilter('sortByUrl', (items) => [...items].sort((a, b) => a.url.localeCompare(b.url)));
  eleventyConfig.addFilter('telHref', (phone) => `tel:${String(phone).replace(/[^+\d]/g, '')}`);

  // ── Collections ────────────────────────────────────────────────────────────
  // Articles de blog : du plus récent au plus ancien (les brouillons `draft: true` sont ignorés au build).
  eleventyConfig.addCollection('posts', (api) =>
    api.getFilteredByGlob(`${SRC}/blog/*.md`).sort((a, b) => b.date - a.date)
  );

  // ── Shortcodes ─────────────────────────────────────────────────────────────
  // JSON-LD (Schema.org) : généré à partir des données de la page (voir lib/schema.js)
  eleventyConfig.addShortcode('jsonld', function () {
    return buildJsonLd(this.ctx, this.page);
  });
  // Vidéo YouTube respectueuse de la vie privée : {% youtube "ID", "Titre" %}
  eleventyConfig.addShortcode(
    'youtube',
    (id, title = 'Vidéo YouTube') =>
      `<div class="video"><iframe src="https://www.youtube-nocookie.com/embed/${id}" title="${title}" loading="lazy" allowfullscreen></iframe></div>`
  );

  // ── Markdown : images avec dimensions + chargement différé (évite les sauts de mise en page) ──
  eleventyConfig.amendLibrary('md', (md) => {
    md.renderer.rules.image = (tokens, idx) => {
      const t = tokens[idx];
      const src = t.attrGet('src');
      const alt = md.utils.escapeHtml(t.content);
      let size = '';
      try {
        const { width, height } = imageSize(fs.readFileSync(path.join(SRC, src)));
        size = ` width="${width}" height="${height}"`;
      } catch {
        /* image externe ou introuvable : pas de dimensions */
      }
      return `<img src="${src}" alt="${alt}"${size} loading="lazy" decoding="async">`;
    };
  });

  return {
    dir: { input: SRC, output: 'dist', includes: '_includes', data: '_data' },
    markdownTemplateEngine: 'njk',
    htmlTemplateEngine: 'njk',
    templateFormats: ['njk', 'md', '11ty.js'],
  };
}
