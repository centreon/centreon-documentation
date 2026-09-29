/**
 * Checks on the Markdown sources: metadata, content, images, translation and
 * hygiene. Fast, no build needed.
 */
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { parseFrontMatter, proseLines } from '../lib/markdown.mjs';

function listDocs(dir) {
  if (!fs.existsSync(dir)) return [];
  return fs
    .readdirSync(dir, { recursive: true, withFileTypes: true })
    .filter((entry) => entry.isFile() && /\.mdx?$/.test(entry.name) && !entry.name.startsWith('_'))
    .map((entry) => path.join(entry.parentPath ?? entry.path, entry.name))
    .filter((file) => !file.split(path.sep).includes('assets'));
}

function checkDoc({ file, rel, lang, config, findings, roots }) {
  const raw = fs.readFileSync(file, 'utf8');
  if (raw.startsWith('﻿')) findings.add('hygiene.bom', rel);
  if (raw.includes('\r\n')) findings.add('hygiene.crlf', rel);

  const { data, body, bodyLine } = parseFrontMatter(raw);
  const at = (index) => `${rel}:${bodyLine + index}`;

  // Metadata
  if (!data.title && !/^#\s/m.test(body)) findings.add('meta.title-missing', rel);
  const description = data.description ?? '';
  if (!description) {
    findings.add(lang === 'fr' ? 'i18n.fr-description-missing' : 'meta.description-missing', rel);
  } else if (description.length < config.description.min) {
    findings.add('meta.description-short', rel, `${description.length} characters`);
  } else if (description.length > config.description.max) {
    findings.add('meta.description-long', rel, `${description.length} characters`);
  }
  // doc_type is tracked on the English sources only (same value in French)
  if (lang === 'en' && !data.landing) {
    if (!data.doc_type) findings.add('meta.doc-type-missing', rel);
    else if (!config.docTypes.includes(data.doc_type)) findings.add('meta.doc-type-invalid', rel, data.doc_type);
  }

  // Content
  const prose = proseLines(body);
  let previousLevel = data.title ? 1 : 0;
  prose.forEach((line, index) => {
    const heading = line.match(/^(#{1,6})\s+\S/);
    if (heading) {
      const level = heading[1].length;
      if (level === 1 && data.title) findings.add('content.h1-in-body', at(index));
      if (previousLevel && level > previousLevel + 1) {
        findings.add('content.heading-skip', at(index), `h${previousLevel} → h${level}`);
      }
      previousLevel = level;
    }

    // Words are checked in the text only, not in URLs and file names
    const text = line
      .replace(/\]\([^)]*\)/g, ']')
      .replace(/\b(href|src|to)=\{?["'][^"']*["']\}?/g, '')
      .replace(/https?:\/\/\S+/g, '');
    for (const { pattern, label, only } of config.obsolete) {
      if (only && !only.test(rel)) continue;
      if (pattern.test(text)) findings.add('content.obsolete', at(index), label);
    }
    for (const { avoid, prefer } of config.terms[lang] ?? []) {
      if (new RegExp(`\\b${avoid}\\b`, 'i').test(text)) {
        findings.add('content.term', at(index), `"${avoid}" → "${prefer}"`);
      }
    }

    // Links to other Markdown files
    for (const [, target] of line.matchAll(/\]\((?!https?:|mailto:|#|\/)([^)\s]+?\.mdx?)(?:#[^)\s]*)?\)/g)) {
      // Docusaurus resolves a link from the file, then from the docs root
      const candidates = [path.dirname(file), ...roots].map((dir) => path.resolve(dir, decodeURI(target)));
      if (!candidates.some((candidate) => fs.existsSync(candidate))) {
        findings.add('content.link-broken', at(index), target);
      }
    }

    // Images, Markdown and HTML syntax
    const images = [
      ...[...line.matchAll(/!\[([^\]]*)\]\(([^)\s]+)[^)]*\)/g)].map((m) => ({ alt: m[1], src: m[2] })),
      ...[...line.matchAll(/<img\b[^>]*>/g)].map((m) => ({
        alt: m[0].match(/\balt=["']([^"']*)["']/)?.[1] ?? '',
        src: m[0].match(/\bsrc=["']([^"']+)["']/)?.[1] ?? m[0].match(/\bsrc=\{require\(["']([^"']+)["']\)/)?.[1] ?? '',
      })),
    ];
    for (const { alt, src } of images) {
      if (config.meaninglessAlt.includes(alt.trim().toLowerCase())) {
        findings.add('image.alt-missing', at(index), src);
      }
      if (!src || /^(https?:|data:|\/)/.test(src)) continue;
      const image = path.resolve(path.dirname(file), decodeURI(src.split(/[?#]/)[0]));
      if (!fs.existsSync(image)) {
        findings.add('image.missing', at(index), src);
        continue;
      }
      const size = fs.statSync(image).size;
      if (size > config.heavyImageBytes) {
        findings.add('image.heavy', at(index), `${src} (${(size / 1048576).toFixed(1)} MB)`);
      }
      if (/\.gif$/i.test(image)) findings.add('image.gif', at(index), src);
    }
  });
}

// Tracked files must not contain private information (preview address,
// passwords…). Patterns are read from .local/forbidden-patterns.txt, which is
// itself never committed.
function checkForbiddenPatterns({ root, findings }) {
  const list = path.join(root, '.local/forbidden-patterns.txt');
  if (!fs.existsSync(list)) return false;
  const patterns = fs
    .readFileSync(list, 'utf8')
    .split('\n')
    .map((line) => line.trim())
    .filter((line) => line && !line.startsWith('#'));
  for (const pattern of patterns) {
    let output = '';
    try {
      output = execFileSync('git', ['grep', '-n', '-I', '--fixed-strings', pattern], { cwd: root, encoding: 'utf8' });
    } catch {
      continue; // git grep exits with 1 when nothing matches
    }
    for (const match of output.trim().split('\n')) {
      const [file, line] = match.split(':');
      findings.add('repo.forbidden-pattern', `${file}:${line}`, 'pattern from .local/forbidden-patterns.txt');
    }
  }
  return true;
}

export function checkSources({ root, config, findings, versions, log }) {
  const latest = versions[0];
  let total = 0;
  for (const instance of config.instances) {
    const enDir = path.join(root, instance.en.replace('{version}', latest));
    const frDir = path.join(root, instance.fr.replace('{version}', latest));
    const enDocs = listDocs(enDir);
    const frDocs = new Set(listDocs(frDir).map((file) => path.relative(frDir, file)));

    for (const file of enDocs) {
      checkDoc({ file, rel: path.relative(root, file), lang: 'en', config, findings, roots: [enDir] });
      const relInInstance = path.relative(enDir, file);
      if (!frDocs.has(relInInstance)) findings.add('i18n.fr-missing', path.relative(root, file));
    }
    for (const relInInstance of frDocs) {
      const file = path.join(frDir, relInInstance);
      // A French page may link to a page that only exists in English
      const roots = [frDir, enDir, path.dirname(path.join(enDir, relInInstance))];
      checkDoc({ file, rel: path.relative(root, file), lang: 'fr', config, findings, roots });
    }
    log(`  ${instance.id}: ${enDocs.length} EN pages, ${frDocs.size} FR pages`);
    total += enDocs.length + frDocs.size;
  }
  const forbidden = checkForbiddenPatterns({ root, findings });
  if (!forbidden) log('  (no .local/forbidden-patterns.txt: private information check skipped)');
  return total;
}
