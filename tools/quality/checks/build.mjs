/**
 * Checks on the built site: SEO tags, structured data, Markdown versions,
 * llms.txt files, robots.txt, sitemap and page weight.
 */
import fs from 'node:fs';
import path from 'node:path';

// Attributes of an HTML tag; handles quoted and unquoted (minified) values.
function attributes(tag) {
  const attrs = {};
  for (const [, name, , value = ''] of tag.matchAll(/([a-zA-Z_:][\w:.-]*)(=("[^"]*"|'[^']*'|[^\s"'>]+))?/g)) {
    attrs[name.toLowerCase()] = value.replace(/^["']|["']$/g, '');
  }
  return attrs;
}

function tags(html, name) {
  return [...html.matchAll(new RegExp(`<${name}\\b[^>]*>`, 'gi'))].map((m) => attributes(m[0].slice(name.length + 1)));
}

function decode(text) {
  return text
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#x27;|&#39;/g, "'");
}

function listHtml(dir) {
  return fs
    .readdirSync(dir, { recursive: true, withFileTypes: true })
    .filter((entry) => entry.isFile() && entry.name.endsWith('.html'))
    .map((entry) => path.join(entry.parentPath ?? entry.path, entry.name))
    .filter((file) => !/[\\/](assets|search)[\\/]/.test(path.sep + path.relative(dir, file)));
}

// The site root URL (origin + base URL), read from the home page canonical.
function siteRoot(dir) {
  const home = fs.readFileSync(path.join(dir, 'index.html'), 'utf8');
  const canonical = tags(home, 'link').find((l) => l.rel === 'canonical')?.href;
  if (!canonical) throw new Error('The home page has no canonical URL: cannot find the site URL');
  return canonical.endsWith('/') ? canonical : `${canonical}/`;
}

// File of the build that serves a URL of the site, or null for other sites.
function fileForUrl(dir, root, url) {
  if (!url.startsWith(root)) return null;
  let rel = decodeURI(url.slice(root.length).split(/[?#]/)[0]);
  if (rel === '' || rel.endsWith('/')) rel += 'index.html';
  else if (!path.extname(rel)) rel += '/index.html';
  return path.join(dir, rel);
}

function checkPage({ dir, root, file, config, findings, titles }) {
  const rel = path.relative(dir, file);
  const html = fs.readFileSync(file, 'utf8');
  const head = html.slice(0, html.indexOf('</head>') + 1 || undefined);
  const metas = tags(head, 'meta');
  const links = tags(head, 'link');
  const meta = (key, value) => metas.find((m) => m[key] === value)?.content;
  const isNotFound = rel === '404.html' || rel.endsWith(`${path.sep}404.html`);

  if (html.length > config.heavyHtmlBytes) {
    findings.add('perf.html-heavy', rel, `${Math.round(html.length / 1024)} KB`);
  }
  if (!/<html\b[^>]*\blang=/i.test(html)) findings.add('seo.lang-missing', rel);
  if (isNotFound) return;

  const title = decode(head.match(/<title[^>]*>([\s\S]*?)<\/title>/i)?.[1]?.trim() ?? '');
  if (!title) findings.add('seo.title-missing', rel);
  else if (title.length > config.htmlTitleMax) findings.add('seo.title-long', rel, `${title.length} characters: ${title}`);

  if (!meta('name', 'description')) findings.add('seo.description-missing', rel);
  if (!meta('property', 'og:image')) findings.add('seo.og-image-missing', rel);
  // Previews are built with NOINDEX=1 on purpose
  if (/noindex/i.test(meta('name', 'robots') ?? '') && process.env.NOINDEX !== '1') findings.add('seo.noindex', rel);

  const expected = root + rel.split(path.sep).join('/').replace(/index\.html$/, '');
  const canonical = links.find((l) => l.rel === 'canonical')?.href;
  if (!canonical) findings.add('seo.canonical-missing', rel);
  else if (canonical !== expected) findings.add('seo.canonical-mismatch', rel, canonical);

  const hreflangs = new Set(links.filter((l) => l.rel === 'alternate' && l.hreflang).map((l) => l.hreflang));
  const missing = ['en', 'fr', 'x-default'].filter((lang) => !hreflangs.has(lang));
  if (missing.length) findings.add('seo.hreflang-missing', rel, missing.join(', '));

  const h1 = (html.match(/<h1\b/gi) ?? []).length;
  if (h1 !== 1) findings.add('seo.h1-count', rel, `${h1} H1`);

  // Structured data
  const isDoc = Boolean(meta('name', 'docusaurus_tag')?.startsWith('docs-'));
  const jsonLd = [...head.matchAll(/<script[^>]*application\/ld\+json[^>]*>([\s\S]*?)<\/script>/gi)];
  for (const [, json] of jsonLd) {
    try {
      JSON.parse(json);
    } catch (error) {
      findings.add('geo.jsonld-invalid', rel, error.message);
    }
  }
  if (isDoc && jsonLd.length === 0) findings.add('geo.jsonld-missing', rel);

  // Markdown version of the current doc pages
  const markdown = links.find((l) => l.rel === 'alternate' && l.type === 'text/markdown')?.href;
  if (markdown) {
    const target = fileForUrl(dir, root, markdown);
    if (target && !fs.existsSync(target)) findings.add('geo.markdown-alternate-broken', rel, markdown);
  } else if (isDoc && !/[\\/]docs[\\/]\d{2}\.\d{2}[\\/]/.test(path.sep + rel)) {
    // Older OnPrem versions (/docs/24.10/…) have no Markdown version, by design
    const isCategory = /[\\/]category[\\/]/.test(rel);
    if (!isCategory) findings.add('geo.markdown-alternate-missing', rel);
  }

  // Duplicate titles, current versions only
  if (title && !/[\\/]docs[\\/]\d{2}\.\d{2}[\\/]/.test(path.sep + rel)) {
    const lang = rel.startsWith(`fr${path.sep}`) ? 'fr' : 'en';
    const key = `${lang} ${title}`;
    titles.set(key, [...(titles.get(key) ?? []), rel]);
  }
}

function checkLlmsFile({ dir, root, rel, required, findings }) {
  const file = path.join(dir, rel);
  if (!fs.existsSync(file)) {
    if (required) findings.add('geo.llms-missing', rel);
    return;
  }
  const text = fs.readFileSync(file, 'utf8');
  if (rel.endsWith('llms.txt')) {
    const lines = text.split('\n');
    if (!lines[0].startsWith('# ')) findings.add('geo.llms-format', rel, 'first line must be "# <name>"');
    if (!lines.some((line) => line.startsWith('> '))) findings.add('geo.llms-format', rel, 'no "> summary" line');
  }
  if (rel.endsWith('llms-full.txt')) return; // links are those of the pages
  for (const [, url] of text.matchAll(/\]\((https?:\/\/[^)\s]+)\)/g)) {
    const target = fileForUrl(dir, root, url);
    if (target && !fs.existsSync(target)) findings.add('geo.llms-link-broken', rel, url);
  }
}

function checkRobots({ dir, config, findings }) {
  const file = path.join(dir, 'robots.txt');
  if (!fs.existsSync(file)) {
    findings.add('seo.robots-missing', 'robots.txt');
    return;
  }
  const robots = fs.readFileSync(file, 'utf8');
  if (!/^Sitemap:/im.test(robots)) findings.add('seo.robots-no-sitemap', 'robots.txt');

  // Rules per user agent: a crawler is blocked by "Disallow: /" in its own
  // group, or in the "*" group when it has no group of its own.
  const groups = [];
  let current = null;
  for (const line of robots.split('\n').map((l) => l.replace(/#.*/, '').trim())) {
    const [, key, value] = line.match(/^([\w-]+)\s*:\s*(.*)$/) ?? [];
    if (!key) continue;
    if (key.toLowerCase() === 'user-agent') {
      if (!current || current.rules.length) groups.push((current = { agents: [], rules: [] }));
      current.agents.push(value.toLowerCase());
    } else if (current) {
      current.rules.push([key.toLowerCase(), value]);
    }
  }
  const blocks = (group) => group?.rules.some(([key, value]) => key === 'disallow' && value === '/');
  for (const crawler of config.aiCrawlers) {
    const own = groups.find((g) => g.agents.includes(crawler.toLowerCase()));
    if (blocks(own ?? groups.find((g) => g.agents.includes('*')))) {
      findings.add('geo.ai-crawler-blocked', 'robots.txt', crawler);
    }
  }
}

export function checkBuild({ dir, config, findings, log }) {
  if (!fs.existsSync(path.join(dir, 'index.html'))) {
    throw new Error(`No build found in ${dir} (run with --build, or pass --dir)`);
  }
  const root = siteRoot(dir);
  log(`  site URL: ${root}`);

  const pages = listHtml(dir);
  const titles = new Map();
  for (const file of pages) {
    checkPage({ dir, root, file, config, findings, titles });
  }
  for (const [key, files] of titles) {
    if (files.length > 1) findings.add('seo.title-duplicate', files[0], `${files.length} pages: ${key.slice(3)}`);
  }

  if (!fs.existsSync(path.join(dir, 'sitemap.xml'))) findings.add('seo.sitemap-missing', 'sitemap.xml');
  if (!fs.existsSync(path.join(dir, '404.html'))) findings.add('seo.404-missing', '404.html');
  checkRobots({ dir, config, findings });

  // Links in the llms files are absolute URLs of the site, French ones included
  for (const prefix of ['', 'fr/']) {
    checkLlmsFile({ dir, root, rel: `${prefix}llms.txt`, required: true, findings });
    checkLlmsFile({ dir, root, rel: `${prefix}llms-full.txt`, required: true, findings });
    checkLlmsFile({ dir, root, rel: `${prefix}llms-connectors.txt`, required: false, findings });
  }
  const markdownFiles = fs
    .readdirSync(dir, { recursive: true })
    .filter((name) => String(name).endsWith('.md')).length;
  log(`  ${pages.length} HTML pages, ${markdownFiles} Markdown versions`);
  return pages.length;
}
