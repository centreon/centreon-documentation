/**
 * Settings of the quality checklist (see ./checklist.mjs). Thresholds follow
 * common SEO guidance; the lexicons are a starting point to be completed by
 * the documentation team.
 */
export default {
  // Documentation instances checked in the sources: English folder and its
  // French translation. "{version}" is the latest OnPrem version.
  instances: [
    {
      id: 'default',
      en: 'versioned_docs/version-{version}',
      fr: 'i18n/fr/docusaurus-plugin-content-docs/version-{version}',
    },
    { id: 'cloud', en: 'cloud', fr: 'i18n/fr/docusaurus-plugin-content-docs-cloud/current' },
    { id: 'pp', en: 'pp', fr: 'i18n/fr/docusaurus-plugin-content-docs-pp/current' },
    {
      id: 'experience-monitoring',
      en: 'experience-monitoring',
      fr: 'i18n/fr/docusaurus-plugin-content-docs-experience-monitoring/current',
    },
    {
      id: 'logmanagement',
      en: 'logmanagement',
      fr: 'i18n/fr/docusaurus-plugin-content-docs-logmanagement/current',
    },
  ],

  docTypes: ['concept', 'how-to', 'tutorial', 'reference'],

  description: { min: 70, max: 160 },
  // Page title as rendered, including " | Centreon Documentation"
  htmlTitleMax: 70,
  heavyImageBytes: 1024 * 1024,
  heavyHtmlBytes: 500 * 1024,

  // Alternative texts that describe nothing
  meaninglessAlt: ['', 'image', 'imaage', 'img', 'screenshot', 'capture', 'picture'],

  // Outdated content. `only` limits a pattern to some paths (CentOS 7 is
  // legitimate in the migration guides, not in the connector pages).
  obsolete: [
    { pattern: /CentOS 7/, label: 'CentOS 7 (end of life)', only: /(^|\/)pp\/|docs-pp\// },
    { pattern: /Since Centreon 22\.04/i, label: '"Since Centreon 22.04"' },
    { pattern: /⭐/, label: 'star in a version label' },
  ],

  // Words to avoid, per language, and what to write instead. Matched as
  // whole words outside code.
  terms: {
    en: [
      { avoid: 'supervision', prefer: 'monitoring' },
      { avoid: 'poller server', prefer: 'poller' },
      { avoid: 'network supervisor', prefer: 'monitoring server' },
    ],
    fr: [
      { avoid: 'downtime', prefer: 'plage de maintenance' },
      { avoid: 'downtimes', prefer: 'plages de maintenance' },
    ],
  },

  // AI crawlers that must not be blocked by robots.txt
  aiCrawlers: ['GPTBot', 'ClaudeBot', 'PerplexityBot', 'Google-Extended'],
};
