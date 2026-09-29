---
id: welcome
title: Centreon Experience Monitoring
description: "Documentation de Centreon Experience Monitoring : supervisez vos sites du point de vue de vos utilisateurs avec les parcours utilisateurs, le real user monitoring, les Web Vitals et la sobriété numérique."
landing: true
hide_title: true
hide_table_of_contents: true
displayed_sidebar: null
pagination_prev: null
pagination_next: null
---

import ProductLanding from '@site/src/components/ProductLanding';

<ProductLanding
  eyebrow="Documentation"
  title="Centreon Experience Monitoring"
  tagline="Supervisez vos sites et applications web du point de vue de vos utilisateurs : parcours utilisateurs scriptés, real user monitoring, Web Vitals et sobriété numérique."
  searchLabel="Rechercher dans Experience Monitoring"
  stats={[
    {value: 'STM', label: 'parcours scriptés', accent: true},
    {value: 'RUM', label: 'real user monitoring', accent: true},
    {value: 'DSS', label: 'sobriété numérique'},
  ]}
  summaryLabel="Sommaire"
  intents={[
    {icon: 'discover', title: 'Je découvre', description: 'Ce qui est mesuré, navigation, métriques', href: '/experience-monitoring/getting-started/experience-monitoring-solution/'},
    {icon: 'install', title: 'Je mets en place', description: 'Checklist, jetons d\'accès, utilisateurs et droits', href: '/experience-monitoring/installation/installation-checklist/'},
    {icon: 'journey', title: 'Je supervise des parcours', description: 'Scénarios scriptés, zones privées, notifications', href: '/experience-monitoring/configuration/user-journey/user-journey-intro/'},
    {icon: 'user', title: 'Je supervise les vrais utilisateurs', description: 'Script RUM, résultats, optimisation', href: '/experience-monitoring/rum/'},
    {icon: 'gauge', title: 'J\'analyse les performances', description: 'Web Vitals, graphiques, tableaux de bord, tests de charge', href: '/experience-monitoring/performance-analysis/metrics/overview-of-metrics/'},
    {icon: 'leaf', title: 'Je réduis mon empreinte', description: 'Score de sobriété numérique et comment l\'améliorer', href: '/experience-monitoring/digital-sobriety/digital-sobriety-concepts/'},
    {icon: 'reference', title: 'Je consulte la référence', description: 'Glossaire, dépannage, notes de release', href: '/experience-monitoring/experience-monitoring-glossary/'},
  ]}
  crossLink={{label: 'Reliez la performance web à votre chiffre d\'affaires avec les données Google Analytics ou Matomo.', href: '/experience-monitoring/getting-started/business-view/'}}
  quickStartTitle="Démarrer rapidement"
  quickStartSubtitle="les tâches les plus courantes"
  quickStart={[
    {icon: 'journey', title: 'Créer votre premier parcours utilisateur', kind: 'Guide', href: '/experience-monitoring/configuration/user-journey/create-a-scenario/'},
    {icon: 'user', title: 'Installer le Real User Monitoring', kind: 'Guide', href: '/experience-monitoring/installation/real-user-monitoring-installation/'},
    {icon: 'server', title: 'Installer l\'agent sur un serveur', kind: 'Guide', href: '/experience-monitoring/installation/servers/install-system-agents/'},
  ]}
  resourcesTitle="Ressources"
  resourcesSubtitle="référence et dépannage"
  resources={[
    {icon: 'troubleshoot', title: 'Dépannage', href: '/experience-monitoring/troubleshooting/'},
    {icon: 'extend', title: 'Automatiser parcours et alertes par API', href: '/experience-monitoring/configuration/advanced-configuration/enable-disable-scenario-or-alert-via-api/'},
    {icon: 'reference', title: 'Notes de release', href: '/experience-monitoring/release-notes/'},
    {icon: 'book', title: 'Glossaire', href: '/experience-monitoring/experience-monitoring-glossary/'},
  ]}
/>
