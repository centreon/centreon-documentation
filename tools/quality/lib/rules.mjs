/**
 * Catalog of the checks. Levels:
 * - error: broken or missing essentials, fails the checklist
 * - warning: quality debt, fails only if it grows beyond the baseline
 * - info: reported, never fails
 */
export const RULES = {
  // Sources: metadata
  'meta.title-missing': { level: 'error', category: 'Metadata', title: 'Page without a title' },
  'meta.description-missing': { level: 'warning', category: 'Metadata', title: 'Page without a meta description' },
  'meta.description-short': { level: 'warning', category: 'Metadata', title: 'Meta description too short' },
  'meta.description-long': { level: 'warning', category: 'Metadata', title: 'Meta description too long' },
  'meta.doc-type-missing': { level: 'warning', category: 'Metadata', title: 'Page without a doc_type' },
  'meta.doc-type-invalid': { level: 'error', category: 'Metadata', title: 'Unknown doc_type value' },

  // Sources: content quality
  'content.h1-in-body': { level: 'warning', category: 'Content', title: 'H1 heading in the body (the title is already the H1)' },
  'content.heading-skip': { level: 'warning', category: 'Content', title: 'Heading level skipped' },
  'content.link-broken': { level: 'error', category: 'Content', title: 'Link to a missing Markdown file' },
  'content.obsolete': { level: 'warning', category: 'Content', title: 'Outdated content' },
  'content.term': { level: 'warning', category: 'Content', title: 'Term to avoid (terminology)' },

  // Sources: images
  'image.alt-missing': { level: 'warning', category: 'Images', title: 'Image without a useful alternative text' },
  'image.heavy': { level: 'warning', category: 'Images', title: 'Image heavier than 1 MB' },
  'image.gif': { level: 'info', category: 'Images', title: 'Animated GIF (prefer a short video)' },
  'image.missing': { level: 'error', category: 'Images', title: 'Image file not found' },

  // Sources: translation
  'i18n.fr-missing': { level: 'warning', category: 'Translation', title: 'English page without a French version' },
  'i18n.fr-description-missing': { level: 'warning', category: 'Translation', title: 'French page without a meta description' },

  // Sources: hygiene
  'hygiene.bom': { level: 'info', category: 'Hygiene', title: 'File starts with a BOM' },
  'hygiene.crlf': { level: 'info', category: 'Hygiene', title: 'Windows line endings (CRLF)' },
  'repo.forbidden-pattern': { level: 'error', category: 'Hygiene', title: 'Private information in a tracked file' },

  // Build: SEO
  'seo.title-missing': { level: 'error', category: 'SEO', title: 'HTML page without <title>' },
  'seo.title-long': { level: 'warning', category: 'SEO', title: 'HTML title too long' },
  'seo.title-duplicate': { level: 'warning', category: 'SEO', title: 'Same title on several pages' },
  'seo.description-missing': { level: 'error', category: 'SEO', title: 'HTML page without a meta description' },
  'seo.canonical-missing': { level: 'error', category: 'SEO', title: 'HTML page without a canonical URL' },
  'seo.canonical-mismatch': { level: 'warning', category: 'SEO', title: 'Canonical URL different from the page URL' },
  'seo.hreflang-missing': { level: 'warning', category: 'SEO', title: 'Missing hreflang alternates (en, fr, x-default)' },
  'seo.og-image-missing': { level: 'warning', category: 'SEO', title: 'No sharing image (og:image)' },
  'seo.h1-count': { level: 'warning', category: 'SEO', title: 'Page without exactly one H1' },
  'seo.lang-missing': { level: 'error', category: 'SEO', title: 'No lang attribute on <html>' },
  'seo.noindex': { level: 'warning', category: 'SEO', title: 'Page marked noindex' },
  'seo.robots-missing': { level: 'error', category: 'SEO', title: 'No robots.txt' },
  'seo.robots-no-sitemap': { level: 'warning', category: 'SEO', title: 'robots.txt does not declare the sitemap' },
  'seo.sitemap-missing': { level: 'error', category: 'SEO', title: 'No sitemap.xml' },
  'seo.404-missing': { level: 'error', category: 'SEO', title: 'No 404 page' },

  // Build: GEO (AI assistants)
  'geo.jsonld-missing': { level: 'warning', category: 'GEO', title: 'Doc page without structured data (JSON-LD)' },
  'geo.jsonld-invalid': { level: 'error', category: 'GEO', title: 'Invalid JSON-LD' },
  'geo.markdown-alternate-missing': { level: 'warning', category: 'GEO', title: 'Current doc page without a Markdown version' },
  'geo.markdown-alternate-broken': { level: 'error', category: 'GEO', title: 'Markdown version announced but missing' },
  'geo.llms-missing': { level: 'error', category: 'GEO', title: 'llms file missing' },
  'geo.llms-format': { level: 'error', category: 'GEO', title: 'llms.txt does not follow the llmstxt.org format' },
  'geo.llms-link-broken': { level: 'error', category: 'GEO', title: 'Broken link in an llms file' },
  'geo.ai-crawler-blocked': { level: 'warning', category: 'GEO', title: 'AI crawler blocked by robots.txt' },

  // Build: performance
  'perf.html-heavy': { level: 'warning', category: 'Performance', title: 'HTML page heavier than 500 KB' },
};

export const CATEGORIES = ['Metadata', 'Content', 'Images', 'Translation', 'Hygiene', 'SEO', 'GEO', 'Performance'];

export class Findings {
  constructor() {
    this.items = new Map(Object.keys(RULES).map((id) => [id, []]));
  }

  add(rule, where, detail = '') {
    if (!RULES[rule]) {
      throw new Error(`Unknown rule ${rule}`);
    }
    this.items.get(rule).push({ where, detail });
  }

  counts() {
    return Object.fromEntries([...this.items].map(([id, list]) => [id, list.length]));
  }
}
