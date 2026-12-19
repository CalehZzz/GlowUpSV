#!/usr/bin/env node
/**
 * Genera /p/{slug}/index.html + sitemap.xml desde el catálogo mock local.
 * No lee Firestore de pico. Cuando GlowUpSV tenga su proyecto, se puede
 * apuntar este script al nuevo catálogo.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const catalog = JSON.parse(fs.readFileSync(path.join(ROOT, 'data/mock-catalog.json'), 'utf8'));
const INDEX_PATH = path.join(ROOT, 'index.html');
const OUT_DIR = path.join(ROOT, 'p');
const SITEMAP_PATH = path.join(ROOT, 'sitemap.xml');

function slugifyProductName(name) {
  return String(name || '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 72) || 'producto';
}
function productPublicSlug(p) {
  return slugifyProductName(p.name) + '--' + String(p.id).slice(0, 10);
}
function esc(s) {
  return String(s == null ? '' : s)
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

function isLocalSiteRef(val) {
  if (!val || /^(?:https?:|\/\/|#|data:|mailto:|\.\.\/)/i.test(val)) return false;
  if (val === './' || val === '.') return true;
  if (val.endsWith('/')) return true;
  return /\.(?:css|js|png|jpe?g|svg|ico|webp|webmanifest|json|xml|html)(?:[?#].*)?$/i.test(val)
    || /^(?:css|js|imagenes|p|juego|mis-pedidos|mis-tarjetas|seguimiento|perfil|tarjetas|admin)\//.test(val);
}

function prefixForProductPage(html) {
  // /p/{slug}/ está dos niveles bajo la raíz del sitio.
  return html.replace(/\b(href|src|content)="([^"]*)"/g, (all, attr, val) => {
    if (!isLocalSiteRef(val) || val.startsWith('../../')) return all;
    if (val === './' || val === '.') return `${attr}="../../"`;
    return `${attr}="../../${val}"`;
  }).replace(/"(logo|image|url)": "([^"]*)"/g, (all, key, val) => {
    if (!isLocalSiteRef(val) || val.startsWith('../../')) return all;
    if (val === './' || val === '.') return `"${key}": "../../"`;
    return `"${key}": "../../${val}"`;
  });
}

const indexHtml = fs.readFileSync(INDEX_PATH, 'utf8');
fs.mkdirSync(OUT_DIR, { recursive: true });
const urls = ['/'];
for (const p of catalog) {
  const slug = productPublicSlug(p);
  const dir = path.join(OUT_DIR, slug);
  fs.mkdirSync(dir, { recursive: true });
  const title = `${p.name} · GlowUpSV`;
  const desc = (p.desc || `Compra ${p.name} en GlowUpSV. Envío a domicilio.`).slice(0, 160);
  let html = prefixForProductPage(indexHtml)
    .replace(/<title>[^<]*<\/title>/, `<title>${esc(title)}</title>`)
    .replace(/<meta name="description" content="[^"]*">/, `<meta name="description" content="${esc(desc)}">`);
  html = html.replace('</head>', `<script>window.__GLOWUP_OPEN_PRODUCT__=${JSON.stringify(slug)};</script>\n</head>`);
  fs.writeFileSync(path.join(dir, 'index.html'), html);
  urls.push('/p/' + slug + '/');
}
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
  urls.map(u => `  <url><loc>${u}</loc></url>`).join('\n') +
  '\n</urlset>\n';
fs.writeFileSync(SITEMAP_PATH, sitemap);
console.log('Generated', catalog.length, 'product pages');
