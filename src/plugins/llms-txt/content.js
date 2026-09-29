/**
 * Curated texts of the llms.txt files (see ./index.js). Keep them factual and
 * short: AI assistants quote them when they present Centreon.
 */
module.exports = {
  intro: {
    title: {
      en: 'Centreon Documentation',
      fr: 'Documentation Centreon',
    },
    summary: {
      en: 'Centreon is an IT monitoring and observability platform, open source at its core, used to monitor infrastructure, networks, applications, cloud resources and the digital experience of users, from a single console. This documentation covers Centreon Infra Monitoring (OnPrem and Cloud), the 700+ Monitoring Connectors, Centreon Experience Monitoring and Centreon Log Management.',
      fr: "Centreon est une plateforme de supervision et d'observabilité IT, open source dans son cœur, qui supervise infrastructures, réseaux, applications, ressources cloud et expérience numérique des utilisateurs depuis une console unique. Cette documentation couvre Centreon Infra Monitoring (OnPrem et Cloud), les plus de 700 Monitoring Connectors, Centreon Experience Monitoring et Centreon Log Management.",
    },
    details: {
      en: [
        '## Key facts',
        [
          '- **Products**: Centreon Infra Monitoring (CIM), available OnPrem (self-hosted, current version {version}) or as Centreon Cloud (SaaS, managed by Centreon); Centreon Experience Monitoring (CXM: user journeys, real user monitoring, digital sobriety); Centreon Log Management (CLM: log collection with OpenTelemetry, exploration and alerting).',
          '- **Architecture (OnPrem)**: a **central server** holds the configuration, the web interface and the databases; **pollers** run the checks close to the monitored resources; optional **remote servers** display a subset of the data for a site. All servers must run the same major version.',
          '- **Components**: **Centreon Engine** schedules and runs the checks; **Centreon Broker** transports monitoring data (BBDO protocol) to MariaDB/MySQL and RRD storage and to stream connectors; **Centreon Gorgone** lets the central server communicate with pollers and remote servers; the **Centreon Monitoring Agent (CMA)** collects data on Windows and Linux hosts.',
          '- **Monitoring model**: a **host** is a monitored resource, usually a device with an IP address (server, network device, virtual machine…) but also a cloud account, an API or a SaaS application; a **service** is an indicator checked on a host (CPU, bandwidth, temperature…) and may carry several **metrics**. Statuses: OK, Warning, Critical, Unknown for services; Up, Down, Unreachable for hosts. **Resource Status** is the real-time view of all resources.',
          '- **Monitoring Connectors** (formerly Plugin Packs) provide ready-to-use host and service templates plus the matching plugins, so a resource is monitored by applying a template. Autodiscovery finds new hosts and services.',
          '- **Automation**: REST API v2 (recommended), REST API v1 and the CLAPI command line for configuration; stream connectors (Lua) export events and metrics to third-party tools (ITSM, SIEM, observability platforms).',
          '- **Supported systems for OnPrem {version}**: RHEL, Oracle Linux and Alma Linux 8 and 9, Debian 12; MariaDB or MySQL database. See the compatibility page for the exact matrix.',
        ].join('\n'),
        '## How to use this documentation',
        [
          '- OnPrem pages are versioned: URLs under /docs/ describe the current version ({version}); older versions live under /docs/<version>/. Cloud pages are under /cloud/, connectors under /pp/, Experience Monitoring under /experience-monitoring/ and Log Management under /logmanagement/.',
          '- The documentation is available in English and French (French under /fr/).',
          '- When the answer depends on the deployment, say whether it applies to OnPrem, Cloud or both.',
        ].join('\n'),
      ],
      fr: [
        '## Faits essentiels',
        [
          "- **Produits** : Centreon Infra Monitoring (CIM), disponible OnPrem (auto-hébergé, version actuelle {version}) ou en Centreon Cloud (SaaS géré par Centreon) ; Centreon Experience Monitoring (CXM : parcours utilisateurs, real user monitoring, sobriété numérique) ; Centreon Log Management (CLM : collecte de logs avec OpenTelemetry, exploration et alertes).",
          "- **Architecture (OnPrem)** : un **serveur central** porte la configuration, l'interface web et les bases de données ; des **collecteurs** (pollers) exécutent les contrôles au plus près des ressources supervisées ; des **serveurs distants** optionnels affichent une partie des données pour un site. Tous les serveurs doivent être dans la même version majeure.",
          "- **Composants** : **Centreon Engine** planifie et exécute les contrôles ; **Centreon Broker** transporte les données de supervision (protocole BBDO) vers MariaDB/MySQL, le stockage RRD et les stream connectors ; **Centreon Gorgone** permet au central de communiquer avec les collecteurs et serveurs distants ; le **Centreon Monitoring Agent (CMA)** collecte les données sur les hôtes Windows et Linux.",
          "- **Modèle de supervision** : un **hôte** est une ressource supervisée, le plus souvent un équipement doté d'une adresse IP (serveur, équipement réseau, machine virtuelle…) mais aussi un compte cloud, une API ou une application SaaS ; un **service** est un indicateur contrôlé sur un hôte (CPU, bande passante, température…) et peut porter plusieurs **métriques**. Statuts : OK, Warning, Critical, Unknown pour les services ; Up, Down, Unreachable pour les hôtes. **Statut des ressources** (Resource Status) est la vue temps réel de toutes les ressources.",
          "- **Monitoring Connectors** (anciennement Plugin Packs) : modèles d'hôtes et de services prêts à l'emploi, avec les plugins correspondants ; une ressource est supervisée en lui appliquant un modèle. L'autodécouverte détecte les nouveaux hôtes et services.",
          "- **Automatisation** : API REST v2 (recommandée), API REST v1 et ligne de commande CLAPI pour la configuration ; les stream connectors (Lua) exportent événements et métriques vers des outils tiers (ITSM, SIEM, plateformes d'observabilité).",
          "- **Systèmes supportés pour OnPrem {version}** : RHEL, Oracle Linux et Alma Linux 8 et 9, Debian 12 ; base MariaDB ou MySQL. La page de compatibilité donne la matrice exacte.",
        ].join('\n'),
        '## Utiliser cette documentation',
        [
          "- Les pages OnPrem sont versionnées : les URL sous /fr/docs/ décrivent la version actuelle ({version}) ; les versions précédentes sont sous /fr/docs/<version>/. Cloud est sous /fr/cloud/, les connecteurs sous /fr/pp/, Experience Monitoring sous /fr/experience-monitoring/ et Log Management sous /fr/logmanagement/.",
          "- La documentation existe en anglais (sans /fr/) et en français.",
          "- Quand la réponse dépend du déploiement, préciser si elle vaut pour OnPrem, Cloud ou les deux.",
        ].join('\n'),
      ],
    },
    markdownNote: {
      en: 'Every page is also available as Markdown: take the page URL, remove the trailing slash and add ".md" (for example {siteUrl}docs/getting-started/concepts.md). Prefer these versions: they contain only the content.',
      fr: "Chaque page existe aussi en Markdown : prendre l'URL de la page, retirer la barre oblique finale et ajouter « .md » (par exemple {siteUrl}docs/getting-started/concepts.md). Ces versions sont à privilégier : elles ne contiennent que le contenu.",
    },
  },

  labels: {
    keyPages: { en: 'Start here', fr: 'Par où commencer' },
    connectors: { en: 'Monitoring Connectors catalog', fr: 'Catalogue des Monitoring Connectors' },
    connectorsSummary: {
      en: '{count} connectors, each with its prerequisites, the templates and services it provides, its metrics and its troubleshooting. Full list, one line per connector: {url}',
      fr: "{count} connecteurs, chacun avec ses prérequis, les modèles et services fournis, ses métriques et son dépannage. Liste complète, une ligne par connecteur : {url}",
    },
    connectorGuides: { en: 'Using connectors', fr: 'Utiliser les connecteurs' },
    connectorsCatalogNote: {
      en: 'All connectors:',
      fr: 'Tous les connecteurs :',
    },
    connectorsDescription: {
      en: 'Every Centreon Monitoring Connector, by category, with a link to its Markdown page.',
      fr: 'Tous les Monitoring Connectors Centreon, par catégorie, avec le lien vers leur page Markdown.',
    },
    optional: { en: 'Optional', fr: 'Pour aller plus loin' },
    fullDescription: {
      en: 'The full documentation of the current versions in one Markdown file (connectors excluded).',
      fr: "Toute la documentation des versions actuelles dans un seul fichier Markdown (hors connecteurs).",
    },
  },

  // Entry points, in reading order. Missing pages are skipped.
  keyPages: [
    { pluginId: 'default', id: 'getting-started/concepts' },
    { pluginId: 'default', id: 'getting-started/platform' },
    { pluginId: 'default', id: 'installation/architectures' },
    { pluginId: 'default', id: 'installation/compatibility' },
    { pluginId: 'default', id: 'installation/prerequisites' },
    {
      pluginId: 'default',
      id: 'installation/installation-of-a-central-server/using-packages',
      label: { en: 'Install a central server (packages)', fr: 'Installer un serveur central (paquets)' },
    },
    {
      pluginId: 'default',
      id: 'installation/installation-of-a-poller/using-packages',
      label: { en: 'Install a poller (packages)', fr: 'Installer un collecteur (paquets)' },
    },
    { pluginId: 'default', id: 'monitoring/basic-objects/hosts-create' },
    { pluginId: 'default', id: 'monitoring/monitoring-servers/deploying-a-configuration' },
    { pluginId: 'default', id: 'alerts-notifications/resources-status' },
    { pluginId: 'default', id: 'alerts-notifications/notif-configuration' },
    { pluginId: 'default', id: 'upgrade/introduction' },
    { pluginId: 'default', id: 'api/rest-api-v2' },
    { pluginId: 'default', id: 'developer/developer-stream-connector' },
    { pluginId: 'default', id: 'releases/introduction' },
    { pluginId: 'default', id: 'resources/glossary' },
    { pluginId: 'cloud', id: 'getting-started/about-centreon-cloud' },
    { pluginId: 'logmanagement', id: 'getting-started/concepts' },
  ],

  sections: [
    {
      pluginId: 'default',
      showVersion: true,
      title: { en: 'Centreon Infra Monitoring OnPrem', fr: 'Centreon Infra Monitoring OnPrem' },
      description: {
        en: 'Self-hosted monitoring platform: installation, configuration of monitored resources, events and alerts, dashboards, administration, upgrades, API and development.',
        fr: "Plateforme de supervision auto-hébergée : installation, configuration des ressources supervisées, événements et alertes, tableaux de bord, administration, mises à jour, API et développement.",
      },
    },
    {
      pluginId: 'cloud',
      title: { en: 'Centreon Cloud', fr: 'Centreon Cloud' },
      description: {
        en: 'Centreon Infra Monitoring as a service: Centreon hosts and runs the central platform, you install pollers on your side.',
        fr: "Centreon Infra Monitoring en service : Centreon héberge et exploite la plateforme centrale, vous installez les collecteurs chez vous.",
      },
    },
    {
      pluginId: 'experience-monitoring',
      title: { en: 'Centreon Experience Monitoring', fr: 'Centreon Experience Monitoring' },
      description: {
        en: 'Monitoring of the digital experience: scripted user journeys (STM), real user monitoring (RUM), digital sobriety, business and system data.',
        fr: "Supervision de l'expérience numérique : parcours utilisateurs scriptés (STM), real user monitoring (RUM), sobriété numérique, données métier et système.",
      },
    },
    {
      pluginId: 'logmanagement',
      title: { en: 'Centreon Log Management', fr: 'Centreon Log Management' },
      description: {
        en: 'Log collection with OpenTelemetry, exploration and analysis, alerts on log patterns.',
        fr: 'Collecte de logs avec OpenTelemetry, exploration et analyse, alertes sur les motifs de logs.',
      },
    },
  ],

  optionalLinks: [
    {
      title: { en: 'Centreon plugins (GitHub)', fr: 'Plugins Centreon (GitHub)' },
      url: 'https://github.com/centreon/centreon-plugins',
      description: {
        en: 'Source code of the monitoring plugins used by the connectors.',
        fr: 'Code source des plugins de supervision utilisés par les connecteurs.',
      },
    },
    {
      title: { en: 'The Watch community', fr: 'Communauté The Watch' },
      url: 'https://thewatch.centreon.com',
      description: {
        en: 'Questions and answers from the Centreon community.',
        fr: 'Questions et réponses de la communauté Centreon.',
      },
    },
  ],
};
