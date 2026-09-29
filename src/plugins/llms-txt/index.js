/**
 * Generates files for AI assistants and agents (https://llmstxt.org), for
 * each locale, from the current version of every documentation instance:
 *
 * - /llms.txt             curated index: platform summary, key facts, entry
 *                         points and one section per product
 * - /llms-connectors.txt  catalog of the monitoring connectors
 * - /llms-full.txt        full Markdown content (connectors excluded)
 * - <page>.md             Markdown version of every page (the page URL
 *                         without its trailing slash, plus ".md")
 *
 * Everything is derived from the sidebars and the docs at build time, so the
 * files follow the documentation without manual upkeep. Only the curated
 * texts (introduction, key facts, key pages) are written by hand, in
 * ./content.js. "{version}" in these texts is replaced by the current
 * OnPrem version.
 */
const fs = require('fs/promises');
const path = require('path');

const CONNECTORS_PLUGIN = 'pp';

// ---------------------------------------------------------------------------
// Markdown cleanup: MDX pages become plain Markdown
// ---------------------------------------------------------------------------

function stripFrontMatter(source) {
  return source.replace(/^﻿?---\n[\s\S]*?\n---\n/, '');
}

// Relative links to other docs become absolute URLs; images keep only a
// meaningful alternative text.
function rewriteLinks(markdown, doc, docsBySource, siteUrl, baseUrl) {
  const dir = path.dirname(doc.sourcePath);
  let out = markdown.replace(/!\[([^\]]*)\]\([^)]*\)/g, (match, alt) => {
    const text = alt.trim();
    return text && !/^(image|imaage|img|screenshot)$/i.test(text) ? `[Image: ${text}]` : '';
  });
  out = out.replace(/\]\((?!https?:|mailto:|#)([^)\s]+?\.mdx?)(#[^)\s]*)?\)/g, (match, target, anchor = '') => {
    const target_ = docsBySource.get(path.resolve(dir, target));
    // Links point to the Markdown versions, so that agents stay in Markdown
    return target_ ? `](${siteUrl}${target_.permalink.replace(/\/$/, '')}.md${anchor})` : match;
  });
  // Root-relative links ("/docs/…") are relative to the site base URL
  out = out.replace(/\]\(\/(?!\/)([^)\s]*)\)/g, (match, target) => `](${siteUrl}${baseUrl}${target})`);
  return out;
}

// MDX syntax outside code blocks becomes plain Markdown; fenced code (XML,
// Java generics…) is kept as is.
function cleanProse(text) {
  let md = text.replace(/^import\s.+?from\s+['"].+?['"];?\s*$/gm, '');
  md = md.replace(/<!--[\s\S]*?-->/g, '');
  // Tabs: each tab becomes a bold label
  md = md.replace(/<TabItem[^>]*label=["']([^"']+)["'][^>]*>/g, '\n**$1**\n');
  md = md.replace(/<TabItem[^>]*value=["']([^"']+)["'][^>]*>/g, '\n**$1**\n');
  md = md.replace(/<\/?(Tabs|TabItem|Steps)[^>]*>/g, '');
  // Other MDX components (self-closing or not) are dropped
  md = md.replace(/<[A-Z][A-Za-z]*\b[^>]*\/>/g, '');
  md = md.replace(/<\/?[A-Z][A-Za-z]*\b[^>]*>/g, '');
  return md;
}

function mdxToMarkdown(source, rewrite) {
  const parts = stripFrontMatter(source).split(/(^\s*(?:```|~~~)[^\n]*\n[\s\S]*?^\s*(?:```|~~~)\s*$)/m);
  const md = parts
    .map((part, index) => (index % 2 ? part : rewrite(cleanProse(part))))
    .join('');
  return md.replace(/\n{3,}/g, '\n\n').trim();
}

// ---------------------------------------------------------------------------
// Sidebars
// ---------------------------------------------------------------------------

function flattenDocIds(items) {
  return items.flatMap((item) => {
    if (item.type === 'doc') {
      return [item.id];
    }
    if (item.type === 'category') {
      const own = item.link?.type === 'doc' ? [item.link.id] : [];
      return [...own, ...flattenDocIds(item.items)];
    }
    return [];
  });
}

function firstSidebar(version) {
  const sidebars = Object.values(version.sidebars ?? {});
  return sidebars[0] ?? [];
}

// ---------------------------------------------------------------------------
// Plugin
// ---------------------------------------------------------------------------

module.exports = function llmsTxtPlugin(context, options) {
  const { siteDir } = context;
  let instances = [];

  const resolveSource = (source) => path.join(siteDir, source.replace(/^@site\//, ''));

  return {
    name: 'centreon-llms-txt',

    async allContentLoaded({ allContent }) {
      const docsPlugins = allContent['docusaurus-plugin-content-docs'] ?? {};
      instances = Object.entries(docsPlugins).map(([pluginId, content]) => {
        const version =
          content.loadedVersions.find((v) => v.isLast) ?? content.loadedVersions[0];
        const docs = version.docs
          .filter((doc) => !doc.unlisted)
          .map((doc) => ({
            id: doc.id,
            title: doc.title,
            description: doc.description,
            permalink: doc.permalink,
            sourcePath: resolveSource(doc.source),
            landing: Boolean(doc.frontMatter?.landing),
          }));
        return {
          pluginId,
          versionName: version.versionName,
          versionLabel: version.label,
          sidebar: firstSidebar(version),
          docs,
          docsById: new Map(docs.map((doc) => [doc.id, doc])),
        };
      });
    },

    async postBuild({ outDir, siteConfig, baseUrl }) {
      const locale = context.i18n.currentLocale;
      const currentVersion = instances.find((i) => i.pluginId === 'default')?.versionLabel ?? '';
      const t = (value) =>
        (typeof value === 'string' ? value : value?.[locale] ?? value?.en ?? '').replaceAll('{version}', currentVersion);
      const siteUrl = siteConfig.url;
      const pageUrl = (doc) => `${siteUrl}${doc.permalink.replace(/\/?$/, '/')}`;
      const mdPath = (doc) => doc.permalink.replace(/\/$/, '') + '.md';
      const mdUrl = (doc) => `${siteUrl}${mdPath(doc)}`;
      const line = (doc) => `- [${doc.title}](${mdUrl(doc)})${doc.description ? `: ${doc.description}` : ''}`;

      const docsBySource = new Map(
        instances.flatMap((inst) => inst.docs.map((doc) => [doc.sourcePath, doc])),
      );

      // 1. Markdown version of every page
      const markdownByDoc = new Map();
      for (const inst of instances) {
        for (const doc of inst.docs) {
          let body;
          if (doc.landing) {
            body = doc.description ?? '';
          } else {
            const source = await fs.readFile(doc.sourcePath, 'utf8').catch(() => null);
            if (source === null) continue;
            body = mdxToMarkdown(source, (text) => rewriteLinks(text, doc, docsBySource, siteUrl, baseUrl));
          }
          const catalog =
            inst.pluginId === CONNECTORS_PLUGIN
              ? `  \n${t(options.labels?.connectorsCatalogNote)} ${siteUrl}${baseUrl}llms-connectors.txt`
              : '';
          const header = [
            `# ${doc.title}`,
            doc.description && `> ${doc.description}`,
            `Source: ${pageUrl(doc)}${catalog}`,
          ]
            .filter(Boolean)
            .join('\n\n');
          const markdown = `${header}\n\n${body}\n`;
          markdownByDoc.set(doc, markdown);
          const file = path.join(outDir, mdPath(doc).slice(baseUrl.length));
          await fs.mkdir(path.dirname(file), { recursive: true });
          await fs.writeFile(file, markdown);
        }
      }

      // 2. llms.txt
      const intro = options.intro ?? {};
      const out = [];
      out.push(`# ${t(intro.title)}`, '', `> ${t(intro.summary)}`, '');
      for (const paragraph of intro.details?.[locale] ?? intro.details?.en ?? []) {
        out.push(t(paragraph), '');
      }
      out.push(t(intro.markdownNote).replaceAll('{siteUrl}', `${siteUrl}${baseUrl}`), '');

      // Key pages ("start here"), in the order given in the options
      const keyLines = (options.keyPages ?? []).flatMap(({ pluginId, id, label }) => {
        const doc = instances.find((i) => i.pluginId === pluginId)?.docsById.get(id);
        return doc ? [line(label ? { ...doc, title: t(label) } : doc)] : [];
      });
      if (keyLines.length) {
        out.push(`## ${t(options.labels?.keyPages)}`, '', ...keyLines, '');
      }

      // One section per product, built from its sidebar
      for (const section of options.sections ?? []) {
        const inst = instances.find((i) => i.pluginId === section.pluginId);
        if (!inst) continue;
        const version = section.showVersion ? ` (${inst.versionLabel})` : '';
        out.push(`## ${t(section.title)}${version}`, '', t(section.description), '');
        for (const item of inst.sidebar) {
          if (item.type === 'category') {
            const ids = flattenDocIds(item.items);
            const first = inst.docsById.get(item.link?.type === 'doc' ? item.link.id : ids[0]);
            if (!first) continue;
            const url =
              item.link?.type === 'generated-index'
                ? `${siteUrl}${item.link.permalink.replace(/\/?$/, '/')}`
                : mdUrl(first);
            const topics = ids
              .map((id) => inst.docsById.get(id)?.title)
              .filter(Boolean)
              .slice(0, 8)
              .join(', ');
            out.push(`- [${item.label}](${url}): ${topics}${ids.length > 8 ? ', …' : ''}`);
          } else if (item.type === 'doc') {
            const doc = inst.docsById.get(item.id);
            if (doc) out.push(line(doc));
          }
        }
        out.push('');
      }

      // Connectors: summary by category, full list in llms-connectors.txt
      const connectors = instances.find((i) => i.pluginId === CONNECTORS_PLUGIN);
      const connectorLines = [];
      if (connectors) {
        // Catalog categories only, not the "Getting started" guides
        const categories = connectors.sidebar.filter(
          (item) => item.type === 'category' && item.link?.type !== 'doc',
        );
        const total = categories.reduce((sum, category) => sum + flattenDocIds(category.items).length, 0);
        out.push(
          `## ${t(options.labels?.connectors)}`,
          '',
          t(options.labels?.connectorsSummary).replace('{count}', String(total)).replace('{url}', `${siteUrl}${baseUrl}llms-connectors.txt`),
          '',
        );
        // Guides on using connectors come first
        const guides = connectors.sidebar
          .filter((item) => item.type === 'category' && item.link?.type === 'doc')
          .flatMap((item) => flattenDocIds([item]))
          .map((id) => connectors.docsById.get(id))
          .filter(Boolean);
        if (guides.length) {
          out.push(...guides.slice(0, 4).map(line));
          connectorLines.push(`## ${t(options.labels?.connectorGuides)}`, '', ...guides.map(line), '');
        }
        for (const category of categories) {
          const ids = flattenDocIds(category.items);
          const names = ids.map((id) => connectors.docsById.get(id)?.title).filter(Boolean);
          out.push(`- ${category.label} (${ids.length}): ${names.slice(0, 12).join(', ')}${names.length > 12 ? ', …' : ''}`);
          connectorLines.push(`## ${category.label} (${ids.length})`, '');
          for (const id of ids) {
            const doc = connectors.docsById.get(id);
            if (doc) connectorLines.push(line(doc));
          }
          connectorLines.push('');
        }
        out.push('');
      }

      out.push(
        `## ${t(options.labels?.optional)}`,
        '',
        `- [llms-full.txt](${siteUrl}${baseUrl}llms-full.txt): ${t(options.labels?.fullDescription)}`,
        `- [llms-connectors.txt](${siteUrl}${baseUrl}llms-connectors.txt): ${t(options.labels?.connectorsDescription)}`,
        ...(options.optionalLinks ?? []).map((link) => `- [${t(link.title)}](${link.url}): ${t(link.description)}`),
        '',
      );
      await fs.writeFile(path.join(outDir, 'llms.txt'), out.join('\n'));

      // 3. llms-connectors.txt
      if (connectors) {
        await fs.writeFile(
          path.join(outDir, 'llms-connectors.txt'),
          [`# ${t(options.labels?.connectors)}`, '', `> ${t(options.labels?.connectorsDescription)}`, '', ...connectorLines].join('\n'),
        );
      }

      // 4. llms-full.txt: every page of every product except the connectors,
      // in sidebar order
      const full = [`# ${t(intro.title)}`, '', `> ${t(intro.summary)}`, ''];
      for (const inst of instances) {
        if (inst.pluginId === CONNECTORS_PLUGIN) continue;
        for (const id of new Set(flattenDocIds(inst.sidebar))) {
          const doc = inst.docsById.get(id);
          const markdown = doc && markdownByDoc.get(doc);
          if (markdown) full.push('---', '', markdown);
        }
      }
      await fs.writeFile(path.join(outDir, 'llms-full.txt'), full.join('\n'));
    },
  };
};
