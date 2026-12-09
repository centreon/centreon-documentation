import { themes as prismThemes } from 'prism-react-renderer';
import { lastUpdateVcs } from './tools/last-update/index.mjs';

import availableVersions from './versions.json';
import archivedVersions from './archivedVersions.json';

const archivedVersion = process.env.ARCHIVED_VERSION ?? null;

const versions = (() => {
  if (archivedVersion) {
    return [archivedVersion];
  }
  if (process.env.VERSIONS !== undefined) {
    const splittedVersions = process.env.VERSIONS.split(',');
    if (process.env.VERSIONS.trim() === '' || splittedVersions.length === 0) {
      return availableVersions.slice(0,1);
    }
    return splittedVersions;
  }
  return availableVersions;
})();

const pp = (() => {
  if (archivedVersion) {
    return false;
  }
  if (process.env.PP !== undefined && process.env.PP === '0') {
    return false;
  }
  return true;
})();

const cloud = (() => {
  if (archivedVersion) {
    return false;
  }
  if (process.env.CLOUD !== undefined && process.env.CLOUD === '0') {
    return false;
  }
  return true;
})();

const experienceMonitoring = (() => {
  if (archivedVersion) {
    return false;
  }
  if (process.env.EXPERIENCEMONITORING !== undefined && process.env.EXPERIENCEMONITORING === '0') {
    return false;
  }
  return true;
})();

const logmanagement = (() => {
  if (archivedVersion) {
    return false;
  }
  if (process.env.LOGMANAGEMENT !== undefined && process.env.LOGMANAGEMENT === '0') {
    return false;
  }
  return true;
})();

const baseUrl = process.env.BASE_URL ? process.env.BASE_URL : (archivedVersion ? `${archivedVersion}/` : '/');

if (versions.length == 0 && !pp && !cloud && !experienceMonitoring && !logmanagement) {
  throw new Error('Nothing is selected for build');
}

/** @type {import('@docusaurus/types').DocusaurusConfig} */
const config = {
  customFields: {
    version: archivedVersion ?? null,
  },

  future: {
    v4: {
      removeLegacyPostBuildHeadAttribute: true,
      useCssCascadeLayers: true,
    },
    faster: {
      swcJsLoader: true,
      swcJsMinimizer: true,
      swcHtmlMinimizer: true,
      lightningCssMinimizer: true,
      rspackBundler: true,
      rspackPersistentCache: false,
      // Opt-in through the environment (deploy-dev / deploy-prod), off by default.
      ssgWorkerThreads: process.env.DOCUSAURUS_SSG_WORKER_THREADS === '1',
      mdxCrossCompilerCache: process.env.DOCUSAURUS_MDX_CROSS_COMPILER_CACHE === '1',
    },
    // "Last updated" dates from one read of the Git history, without the
    // commits that do not change the content (skip-last-update label,
    // .lastupdate-ignore-revs). See tools/last-update/README.md.
    experimental_vcs: lastUpdateVcs,
  },

  title: 'Centreon Documentation',
  tagline: 'Centreon Documentation - Infra Monitoring, Experience Monitoring, Log Management',
  url: 'https://docs.centreon.com',
  baseUrl,
  onBrokenLinks: archivedVersion || !cloud || !pp || !experienceMonitoring || !logmanagement ? 'log' : 'throw',
  markdown: {
    // ```mermaid code blocks are drawn as diagrams (see src/theme/Mermaid).
    mermaid: true,
    hooks: {
      onBrokenMarkdownLinks: archivedVersion || !cloud || !pp || !experienceMonitoring || !logmanagement ? 'log' : 'throw',
    }
  },
  onBrokenAnchors: archivedVersion || !cloud || !pp || !experienceMonitoring || !logmanagement ? 'log' : 'throw',
  favicon: 'img/favicon.ico',
  organizationName: 'Centreon',
  projectName: 'Centreon Documentation',
  trailingSlash: true,

  headTags: [
  // Reader preferences (text size, content width) are applied before the page
  // renders, so that there is no visible jump. See src/theme/Navbar/ReaderSettings.
  {
    tagName: 'script',
    attributes: { type: 'text/javascript' },
    innerHTML:
      `try{var p=JSON.parse(localStorage.getItem('reader-preferences')||'{}');var r=document.documentElement;if(p.font)r.setAttribute('data-reader-font',p.font);if(p.width)r.setAttribute('data-reader-width',p.width)}catch(e){}`,
  },
  {
    tagName: 'script',
    attributes: { type: 'text/javascript' },
    innerHTML:
      // Technical measurement, exempt from consent: loaded unless switched off
      // in the cookie preferences (src/plugins/cookie-consent).
      `(function(){try{var c=JSON.parse(localStorage.getItem('cookie-consent-v2')||'null');if(c&&c.measurement===false)return;}catch(e){}window.__quantaLoaded=true;!function(){if(!window.QTABMR||!window.QTABMR.version&&!window.QTABMR.snippetExecuted){window.QTABMR=window.QTABMR||{};window.QTABMR.snippetStart=(new Date).getTime();window.QTABMR.snippetExecuted=!0;window.QTABMR.snippetVersion=12;QTABMR_URL="https://appstatic.quanta.io/rum/10876/quanta-rum-v2.0.0.min.js";window.QTABMR_BEACON_URL="https://rum-metrics.quanta.io/33aa5a76a5d0b04ecc3606fa62b00d1d765f3fcec233401911/beacon.gif";window.QTABMR.jserr=0;window.addEventListener("error",function(){window.QTABMR.jserr++},!1);var s=document.currentScript||document.getElementsByTagName("script")[0],c=!1,e=document.createElement("link");if(e.relList&&"function"==typeof e.relList.supports&&e.relList.supports("preload")&&"as"in e){window.QTABMR.snippetMethod="p";e.href=QTABMR_URL;e.rel="preload";e.as="script";e.addEventListener("load",function o(){if(!c){var e=document.createElement("script");e.id="boomr-scr-as";e.src=QTABMR_URL;e.async=!0;s.parentNode.appendChild(e);c=!0}});e.addEventListener("error",function(){t(!0)});setTimeout(function(){c||t(!0)},3e3);QTABMR_lstart=(new Date).getTime();s.parentNode.appendChild(e)}else t(!1);window.addEventListener?window.addEventListener("load",n,!1):window.attachEvent&&window.attachEvent("onload",n)}function t(e){c=!0;var t,n,o,i,d=document,a=window;window.QTABMR.snippetMethod=e?"if":"i";n=function(e,t){var n=d.createElement("script");n.id=t||"boomr-if-as";n.src=QTABMR_URL;QTABMR_lstart=(new Date).getTime();(e=e||d.body).appendChild(n)};if(!window.addEventListener&&window.attachEvent&&navigator.userAgent.match(/MSIE [67]\./)){window.QTABMR.snippetMethod="s";n(s.parentNode,"boomr-async")}else{(o=document.createElement("IFRAME")).src="about:blank";o.title="";o.role="presentation";o.loading="eager";(i=(o.frameElement||o).style).width=0;i.height=0;i.border=0;i.display="none";s.parentNode.appendChild(o);try{a=o.contentWindow;d=a.document.open()}catch(r){t=document.domain;o.src="javascript:var d=document.open();d.domain='"+t+"';void 0;";a=o.contentWindow;d=a.document.open()}if(t){d._boomrl=function(){this.domain=t;n()};d.write("")}else{a._boomrl=function(){n()};a.addEventListener?a.addEventListener("load",a._boomrl,!1):a.attachEvent&&a.attachEvent("onload",a._boomrl)}d.close()}}function n(e){window.QTABMR_onload=e&&e.timeStamp||(new Date).getTime()}}();})();`
  },
],

  noIndex: !!archivedVersion,

  i18n: {
    defaultLocale: 'en',
    locales: ['en', 'fr'],
    localeConfigs: {
      en: {
        label: 'English',
      },
      fr: {
        label: 'Français',
        // Same as the inferred value, but explicit so that `build --locale fr`
        // alone (one job per locale) still serves and writes fr under fr/.
        baseUrl: `${baseUrl}fr/`,
      },
    },
  },

  presets: [
    [
      '@docusaurus/preset-classic',
      /** @type {import('@docusaurus/preset-classic').Options} */
      ({
        docs: {
          breadcrumbs: true,
          admonitions: {},
          editUrl: 'https://github.com/centreon/centreon-documentation/edit/staging/',
          editLocalizedFiles: true,
          showLastUpdateTime: true,
          includeCurrentVersion: false,
          onlyIncludeVersions: versions,
          versions: (() => {
            if (archivedVersion) {
              return {
                [archivedVersion]: {
                  label: archivedVersion,
                  banner:'unmaintained',
                }
              }
            }

            return versions.reduce(
              (accumulator, currentValue) => {
                accumulator[currentValue] = {
                  label: currentValue,
                  banner: currentValue === '24.04' ? 'unmaintained' : 'none'
                }

                return accumulator;
              },
              {}
            );
          })(),
        },
        blog: false,
        sitemap: {
          lastmod: 'date',
          changefreq: null,
          priority: null,
          // Only the pages worth indexing: the current version of the docs
          // (older versions duplicate it), and pages that have a last update
          // date (generated category indexes have none). The search page is
          // also left out (it has no date, and is noindex).
          createSitemapItems: async ({ defaultCreateSitemapItems, ...params }) => {
            const items = await defaultCreateSitemapItems(params);
            return items.filter(
              (item) => item.lastmod && !/\/docs\/(\d+\.\d+|next)\//.test(item.url),
            );
          },
        },
        theme: {
          customCss: ['./src/css/custom.css', './src/css/mermaid.css'],
        },
      }),
    ],
  ],

  themes: [
    '@docusaurus/theme-mermaid',
    [
      require.resolve('@easyops-cn/docusaurus-search-local'),
      /** @type {import("@easyops-cn/docusaurus-search-local").PluginOptions} */
      ({
        hashed: true,
        indexBlog: false,
        docsRouteBasePath: ["docs", "cloud", "pp", "experience-monitoring", "logmanagement"],
        docsDir: ["i18n", "versioned_docs", "cloud", "pp", "experience-monitoring", "logmanagement"],
        explicitSearchResultPath: true,
        useAllContextsWithNoSearchContext: true,
        // Split the search index per documentation section so that a search
        // only returns results from the section the user is currently browsing.
        // The homepage (which matches no context) still searches everywhere
        // thanks to `useAllContextsWithNoSearchContext`.
        // Note: on-premise versions are isolated automatically by the plugin
        // (each version has its own index), so no version paths are needed here.
        // Labels mirror the navbar section names (see
        // i18n/fr/docusaurus-theme-classic/navbar.json) so the search context
        // combo box matches the sections users already know. Centreon keeps
        // these as English product names except "Monitoring Connectors".
        searchContextByPaths: [
          {
            label: {
              en: "Infra Monitoring OnPrem",
              fr: "Infra Monitoring OnPrem",
            },
            path: "docs",
          },
          {
            label: {
              en: "Infra Monitoring Cloud",
              fr: "Infra Monitoring Cloud",
            },
            path: "cloud",
          },
          {
            label: {
              en: "Infra Monitoring - Monitoring Connectors",
              fr: "Infra Monitoring - Connecteurs de supervision",
            },
            path: "pp",
          },
          {
            label: {
              en: "Experience Monitoring",
              fr: "Experience Monitoring",
            },
            path: "experience-monitoring",
          },
          {
            label: {
              en: "Log Management",
              fr: "Log Management",
            },
            path: "logmanagement",
          },
        ],
        language: ["en", "fr"],
      }),
    ],
  ],

  plugins: (() => {
    let plugins = [
      [
        '@docusaurus/plugin-ideal-image',
        {
          quality: 70,
          max: 1030, // max resized image's size.
          min: 640, // min resized image's size. if original is lower, use that size.
          steps: 2, // the max number of images generated between min and max (inclusive)
          // Use false to debug, but it incurs huge perf costs
          disableInDev: true,
        },
      ],
      'docusaurus-plugin-image-zoom',
      // Cookie banner and Google Analytics after consent, as on www.centreon.com
      // (replaces the gtag option of the preset, which did not ask).
      ['./src/plugins/cookie-consent', { gaId: 'G-BGL69N5GPJ' }],
      // Copies the .cnf and .sql files the docs link to for download.
      './src/plugins/download-files',
      // Writes the llms.txt files (https://llmstxt.org) of each locale build.
      // The root one comes from src/plugins/llms-txt/editorial/; on-prem pages
      // are indexed for the latest version only ('all' for every built one).
      // Also publishes each doc of these versions as Markdown, unlisted ones
      // excepted: /docs/foo/ gives /docs/foo.md.
      // Joins them into llms-full.txt files, one per index and a root one.
      ['./src/plugins/llms-txt', { onPremVersions: 'latest', markdown: true, full: true }],
    ];

    if (cloud) {
      plugins = [
        ...plugins,
        [
          '@docusaurus/plugin-content-docs',
          {
            id: 'cloud',
            path: 'cloud',
            routeBasePath: 'cloud',
            sidebarPath: './cloud/sidebarsCloud.js',
            breadcrumbs: true,
            editUrl: 'https://github.com/centreon/centreon-documentation/edit/staging/',
            editLocalizedFiles: true,
            showLastUpdateTime: true,
          },
        ],
      ];
    }

    if (pp) {
      plugins = [
        ...plugins,
        [
          '@docusaurus/plugin-content-docs',
          {
            id: 'pp',
            path: 'pp',
            routeBasePath: 'pp',
            sidebarPath: './pp/sidebarsPp.js',
            breadcrumbs: true,
            editUrl: 'https://github.com/centreon/centreon-documentation/edit/staging/',
            editLocalizedFiles: true,
            showLastUpdateTime: true,
          },
        ],
      ];
    }

    if (experienceMonitoring) {
      plugins = [
        ...plugins,
        [
          '@docusaurus/plugin-content-docs',
          {
            id: 'experience-monitoring',
            path: 'experience-monitoring',
            routeBasePath: 'experience-monitoring',
            sidebarPath: './experience-monitoring/sidebarsExperienceMonitoring.js',
            breadcrumbs: true,
            editUrl: 'https://github.com/centreon/centreon-documentation/edit/staging/',
            editLocalizedFiles: true,
            showLastUpdateTime: true,
          },
        ],
      ];
    }

    if (logmanagement) {
      plugins = [
        ...plugins,
        [
          '@docusaurus/plugin-content-docs',
          {
            id: 'logmanagement',
            path: 'logmanagement',
            routeBasePath: 'logmanagement',
            sidebarPath: './logmanagement/sidebarsLogmanagement.js',
            breadcrumbs: true,
            editUrl: 'https://github.com/centreon/centreon-documentation/edit/staging/',
            editLocalizedFiles: true,
            showLastUpdateTime: true,
          },
        ],
      ];
    }

    return plugins;
  })(),

  themeConfig:
    /** @type {import('@docusaurus/preset-classic').ThemeConfig} */
    ({
      // Node colors come from classes styled in src/css/mermaid.css, so that
      // diagrams follow the light and dark themes without per-diagram styles.
      mermaid: {
        theme: { light: 'base', dark: 'dark' },
        options: {
          // Same font as the text (custom.css): Mermaid measures labels with it.
          fontFamily: "'Red Hat Display', sans-serif",
          flowchart: {
            curve: 'basis',
            htmlLabels: true,
            padding: 12,
            wrappingWidth: 220,
            // Room for the title of a group above its first node.
            subGraphTitleMargin: { top: 6, bottom: 10 },
          },
        },
      },
      zoom: {
        selector: '.markdown img',
        background: {
          light: 'rgb(255, 255, 255)',
          dark: 'rgb(0, 0, 61)'
        },
        config: {}
      },

      prism: {
        theme: prismThemes.github,
        darkTheme: prismThemes.dracula,
        defaultLanguage: 'shell',
        additionalLanguages: [
          'diff',
          'java',
          'json',
          'cpp',
          'php',
          'python',
          'ruby',
          'bash',
          'perl',
          'powershell',
        ],
      },

      colorMode: {
        defaultMode: 'light',
        disableSwitch: false,
        respectPrefersColorScheme: true,
      },

      docs: {
        sidebar: {
          hideable: false,
        },
      },

      navbar: {
        hideOnScroll: false,
        title: '',
        logo: {
          alt: 'Logo Centreon Docs',
          src: 'img/logo_centreon_dark.png',
          srcDark: 'img/logo_centreon.png',
          href: '/',
        },
        items: (() => {
          if (archivedVersion) {
            return [
              {
                type: 'html',
                position: 'left',
                value: `<h2 style="margin:0">Centreon OnPrem ${archivedVersion}</h2>`,
              },
              {
                type: 'localeDropdown',
                position: 'right',
              },
            ];
          }

          let items = [];

          const defaultPageId = versions.sort().reverse()[0].match(/(21\.10|22\.04)/)
            ? 'getting-started/installation-first-steps'
            : 'getting-started/welcome';

          items = [
            ...items,
            {
              type: 'doc',
              docId: defaultPageId,
              position: 'left',
              label: 'OnPrem'
            },
          ];

          if (cloud) {
            items = [
              ...items,
              {
                to: '/cloud/getting-started/welcome',
                label: 'Cloud',
                position: 'left',
                activeBaseRegex: '/cloud/',
              },
            ];
          }

          if (pp) {
            items = [
              ...items,
              {
                to: '/pp/integrations/plugin-packs/welcome',
                label: 'Connectors',
                position: 'left',
                activeBaseRegex: '/pp/',
              },
            ];
          }

          if (experienceMonitoring) {
            items = [
              ...items,
              {
                to: '/experience-monitoring/getting-started/welcome',
                label: 'Centreon Experience Monitoring',
                position: 'left',
                activeBaseRegex: '/experience-monitoring/',
              },
            ];
          }

          if (logmanagement) {
            items = [
              ...items,
              {
                to: '/logmanagement/getting-started/welcome',
                label: 'Centreon Log Management',
                position: 'left',
                activeBaseRegex: '/logmanagement/',
              },
            ];
          }


          return [
            {
              type: 'search',
              position: 'right',
            },
            {
              type: 'docsVersionDropdown',
              position: 'right',
              className: 'navbar-version',
              dropdownActiveClassDisabled: true,
              dropdownItemsAfter: [
                {
                  type: 'html',
                  value: '<hr class="dropdown-separator">',
                },
                {
                  type: 'html',
                  className: 'dropdown-archived-versions',
                  value: (() => {
                    switch (process.env.DOCUSAURUS_CURRENT_LOCALE) {
                      case "fr": return "<b>Versions archivées</b>";
                      default: return "<b>Archived versions</b>";
                    }
                  })(),
                },
                ...Object.entries(archivedVersions).map(
                  ([versionName, versionUrl]) => ({
                    label: versionName,
                    href: versionUrl,
                  }),
                ),
              ],
            },
            {
              type: 'localeDropdown',
              position: 'right',
            },
            ...items,
          ];
        })(),
      },

      footer: {
        links: (() => {
          const community = {
            title: 'Community',
            items: [
              {
                label: 'The Watch',
                href: 'https://thewatch.centreon.com/',
              },
              {
                label: 'Support',
                href: 'https://support.centreon.com/',
              },
              {
                label: 'Download',
                href: 'https://download.centreon.com/',
              },
              {
                label: 'Feedback and suggestions',
                to: '/feedback-and-suggestions',
              },
            ],
          };

          // Archived builds only contain one on-premises version.
          if (archivedVersion) {
            return [community];
          }

          const products = [
            { label: 'Infra Monitoring', to: '/docs/getting-started/welcome' },
            ...(experienceMonitoring
              ? [{ label: 'Experience Monitoring', to: '/experience-monitoring/getting-started/welcome' }]
              : []),
            ...(logmanagement
              ? [{ label: 'Log Management', to: '/logmanagement/getting-started/welcome' }]
              : []),
          ];

          return [
            { title: 'Products', items: products },
            {
              title: 'Resources',
              items: [
                { label: 'Release notes', to: '/docs/releases/introduction' },
                { label: 'Compatibility', to: '/docs/installation/compatibility' },
                { label: 'REST API', to: '/docs/api/rest-api-v2' },
                { label: 'Glossary', to: '/docs/resources/glossary' },
              ],
            },
            community,
          ];
        })(),
        copyright: `Copyright © 2005 - 2026 Centreon`,
      },
    }),
};

export default config;
