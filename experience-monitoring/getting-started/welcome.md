---
id: welcome
title: Centreon Experience Monitoring
description: "Centreon Experience Monitoring documentation: monitor your websites from your users' point of view with user journeys, real user monitoring, Web Vitals and digital sobriety."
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
  tagline="Monitor your websites and web applications from your users' point of view: scripted user journeys, real user monitoring, Web Vitals and digital sobriety."
  searchLabel="Search Experience Monitoring"
  stats={[
    {value: 'STM', label: 'scripted user journeys', accent: true},
    {value: 'RUM', label: 'real user monitoring', accent: true},
    {value: 'DSS', label: 'digital sobriety score'},
  ]}
  summaryLabel="Contents"
  intents={[
    {icon: 'discover', title: 'Discover', description: 'What it measures, navigation, metrics', href: '/experience-monitoring/getting-started/experience-monitoring-solution/'},
    {icon: 'install', title: 'Set up', description: 'Checklist, access tokens, users and rights', href: '/experience-monitoring/installation/installation-checklist/'},
    {icon: 'journey', title: 'Monitor user journeys', description: 'Scripted scenarios, private zones, notifications', href: '/experience-monitoring/configuration/user-journey/user-journey-intro/'},
    {icon: 'user', title: 'Monitor real users', description: 'RUM script, results, optimization', href: '/experience-monitoring/rum/'},
    {icon: 'gauge', title: 'Analyze performance', description: 'Web Vitals, charts, dashboards, load tests', href: '/experience-monitoring/performance-analysis/metrics/overview-of-metrics/'},
    {icon: 'leaf', title: 'Reduce your footprint', description: 'Digital Sobriety Score and how to improve it', href: '/experience-monitoring/digital-sobriety/digital-sobriety-concepts/'},
    {icon: 'reference', title: 'Reference', description: 'Glossary, troubleshooting, release notes', href: '/experience-monitoring/experience-monitoring-glossary/'},
  ]}
  crossLink={{label: 'Link web performance to your revenue with Google Analytics or Matomo data.', href: '/experience-monitoring/getting-started/business-view/'}}
  quickStartTitle="Get started quickly"
  quickStartSubtitle="the most common tasks"
  quickStart={[
    {icon: 'journey', title: 'Create your first user journey', kind: 'Guide', href: '/experience-monitoring/configuration/user-journey/create-a-scenario/'},
    {icon: 'user', title: 'Set up Real User Monitoring', kind: 'Guide', href: '/experience-monitoring/installation/real-user-monitoring-installation/'},
    {icon: 'server', title: 'Install the agent on a server', kind: 'Guide', href: '/experience-monitoring/installation/servers/install-system-agents/'},
  ]}
  resourcesTitle="Resources"
  resourcesSubtitle="reference and troubleshooting"
  resources={[
    {icon: 'troubleshoot', title: 'Troubleshooting', href: '/experience-monitoring/troubleshooting/'},
    {icon: 'extend', title: 'Automate journeys and alerts with the API', href: '/experience-monitoring/configuration/advanced-configuration/enable-disable-scenario-or-alert-via-api/'},
    {icon: 'reference', title: 'Release notes', href: '/experience-monitoring/release-notes/'},
    {icon: 'book', title: 'Glossary', href: '/experience-monitoring/experience-monitoring-glossary/'},
  ]}
/>
