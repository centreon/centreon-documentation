import React from 'react';
import clsx from 'clsx';
import Link from '@docusaurus/Link';
import { translate } from '@docusaurus/Translate';
import { PageMetadata } from '@docusaurus/theme-common';
import { useCurrentSidebarCategory, useDocById } from '@docusaurus/plugin-content-docs/client';
import useBaseUrl from '@docusaurus/useBaseUrl';
import DocPaginator from '@theme/DocPaginator';
import DocVersionBanner from '@theme/DocVersionBanner';
import DocVersionBadge from '@theme/DocVersionBadge';
import DocBreadcrumbs from '@theme/DocBreadcrumbs';
import Icon from '@site/src/components/Icon';
import FloatingHelpButton from '@site/src/components/FloatingHelpButton';
import styles from './styles.module.css';

/*
 * Generated category index pages (sidebar entries of type "generated-index",
 * such as /docs/category/installation), rendered as "hub" pages following the
 * UX/UI mockup: one card per sub-section, with its links split into "Do"
 * (how-to guides, tutorials) and "Understand" (concepts, reference) when the
 * pages declare a `doc_type`, and a "Start here" row.
 */

const MAX_LINKS_PER_CARD = 5;

// Icon of a card, guessed from its title (English and French keywords).
const ICON_RULES = [
  [/install|poller|collect|remote|distant|central|deploy|déplo|upgrade|update|migrat|mise à jour|montée/i, 'install'],
  [/alert|notif|event|évène|acknowledg|acquitt|downtime|maintenance|ticket/i, 'alert'],
  [/dashboard|tableau|graph|report|visuali|map|carte|view|vue/i, 'dashboard'],
  [/user|utilisateur|access|acl|contact/i, 'user'],
  [/secur|sécur|certificat|password|mot de passe/i, 'administer'],
  [/api|integrat|intégr|develop|dévelop|stream|connector|connecteur|plugin|sdk/i, 'extend'],
  [/monitor|supervis|host|hôte|service|resource|ressource|discover|découv/i, 'server'],
  [/release|note|version|glossar|référence|reference|resource/i, 'reference'],
];

function getIcon(label) {
  const rule = ICON_RULES.find(([pattern]) => pattern.test(label));
  return rule ? rule[1] : 'book';
}

function isDocLink(item) {
  return item.type === 'link' && Boolean(item.docId);
}

// All the pages of a sidebar item, sub-categories included.
function flattenLinks(items) {
  return items.flatMap((item) => {
    if (item.type === 'category') {
      return item.items.length ? flattenLinks(item.items) : [item];
    }
    return item.type === 'link' ? [item] : [];
  });
}

function countPages(items) {
  return flattenLinks(items).length;
}

// Page type, from the doc front matter (`doc_type`, exposed to the sidebar
// through `sidebar_custom_props`, see docusaurus.config.js).
function getGroup(item) {
  const docType = item.customProps?.doc_type;
  if (docType === 'how-to' || docType === 'tutorial') {
    return 'do';
  }
  if (docType === 'concept' || docType === 'reference') {
    return 'understand';
  }
  return 'pages';
}

function groupLabel(group) {
  switch (group) {
    case 'do':
      return translate({ id: 'hub.group.do', message: 'Do' });
    case 'understand':
      return translate({ id: 'hub.group.understand', message: 'Understand' });
    default:
      return translate({ id: 'hub.group.pages', message: 'Pages' });
  }
}

function pageCount(count) {
  return count === 1
    ? translate({ id: 'hub.count.one', message: '1 page' })
    : translate({ id: 'hub.count.many', message: '{count} pages' }, { count });
}

function HubLink({ item, group }) {
  return (
    <li>
      <Link to={item.href} className={clsx(styles.link, group === 'do' && styles.linkDo)}>
        <Icon name={group === 'do' ? 'arrow' : 'reference'} size={15} className={styles.linkIcon} />
        <span>{item.label}</span>
      </Link>
    </li>
  );
}

function HubCard({ title, href, description, items, showAll = false }) {
  const links = items.filter((item) => item.type === 'link' || item.type === 'category');
  // Without a page of its own to link to, a card lists all its pages
  const shown = showAll ? links : links.slice(0, MAX_LINKS_PER_CARD);
  const hidden = links.length - shown.length;
  const groups = ['do', 'understand', 'pages']
    .map((group) => [group, shown.filter((item) => getGroup(item) === group)])
    .filter(([, groupItems]) => groupItems.length > 0);

  return (
    <section className={styles.card}>
      <header className={styles.cardHeader}>
        <span className={styles.cardIcon}>
          <Icon name={getIcon(title)} size={18} />
        </span>
        {href ? (
          <Link to={href} className={styles.cardTitle}>
            {title}
          </Link>
        ) : (
          <span className={styles.cardTitle}>{title}</span>
        )}
        <span className={styles.count}>{pageCount(countPages(items))}</span>
      </header>
      {description && <p className={styles.cardText}>{description}</p>}
      {groups.map(([group, groupItems]) => (
        <div key={group} className={styles.group}>
          <p className={styles.groupLabel}>{groupLabel(group)}</p>
          <ul>
            {groupItems.map((item) => (
              <HubLink key={item.href} item={item} group={group} />
            ))}
          </ul>
        </div>
      ))}
      {hidden > 0 && href && (
        <Link to={href} className={styles.more}>
          {translate({ id: 'hub.more', message: '+ {count} more' }, { count: hidden })}
        </Link>
      )}
    </section>
  );
}

// Card of a single page (categories that only contain pages).
function PageCard({ item }) {
  const doc = useDocById(item.docId ?? undefined);
  return (
    <Link to={item.href} className={clsx(styles.card, styles.docCard)}>
      <header className={styles.cardHeader}>
        <span className={styles.cardIcon}>
          <Icon name={getIcon(item.label)} size={18} />
        </span>
        <span className={styles.cardTitle}>{item.label}</span>
      </header>
      {(item.description ?? doc?.description) && (
        <p className={styles.cardText}>{item.description ?? doc?.description}</p>
      )}
    </Link>
  );
}

function StartHere({ items }) {
  return (
    <section className={styles.start}>
      <p className={styles.startLabel}>
        {translate({ id: 'hub.start', message: 'Start here' })}
      </p>
      <ul className={styles.startList}>
        {items.map((item, index) => (
          <li key={item.href}>
            <Link to={item.href} className={styles.startItem}>
              <span className={styles.startStep}>{index + 1}</span>
              <span>{item.label}</span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}

function HubContent({ categoryGeneratedIndex }) {
  const category = useCurrentSidebarCategory();
  const items = category.items;
  const directDocs = items.filter(isDocLink);
  const subCategories = items.filter((item) => item.type === 'category');
  const total = countPages(items);

  // "Start here": the first pages of the section, in reading order.
  const startItems = flattenLinks(items).slice(0, 3);

  const description =
    categoryGeneratedIndex.description ||
    translate(
      { id: 'hub.description', message: '{count} pages in this section.' },
      { count: total },
    );

  return (
    <div className={styles.hub}>
      <DocVersionBanner />
      <DocBreadcrumbs />
      <DocVersionBadge />
      <header className={styles.header}>
        <p className={styles.eyebrow}>
          {translate({ id: 'hub.eyebrow', message: 'Documentation' })}
        </p>
        <h1 className={styles.title}>{categoryGeneratedIndex.title}</h1>
        <p className={styles.description}>{description}</p>
      </header>

      {subCategories.length > 0 ? (
        <div className={styles.grid}>
          {directDocs.length > 0 && (
            <HubCard
              title={translate({ id: 'hub.essentials', message: 'Essentials' })}
              items={directDocs}
              showAll
            />
          )}
          {subCategories.map((sub) => (
            <HubCard
              key={sub.label}
              title={sub.label}
              href={sub.href}
              description={sub.description}
              items={sub.items}
            />
          ))}
        </div>
      ) : (
        <div className={styles.grid}>
          {directDocs.map((item) => (
            <PageCard key={item.href} item={item} />
          ))}
        </div>
      )}

      {startItems.length > 1 && <StartHere items={startItems} />}

      <footer className={styles.footer}>
        <DocPaginator
          previous={categoryGeneratedIndex.navigation.previous}
          next={categoryGeneratedIndex.navigation.next}
        />
      </footer>
    </div>
  );
}

export default function DocCategoryGeneratedIndexPage({ categoryGeneratedIndex }) {
  return (
    <>
      <PageMetadata
        title={categoryGeneratedIndex.title}
        description={categoryGeneratedIndex.description}
        keywords={categoryGeneratedIndex.keywords}
        image={useBaseUrl(categoryGeneratedIndex.image)}
      />
      <HubContent categoryGeneratedIndex={categoryGeneratedIndex} />
      {/* No edit URL: these pages have no source file (MON-201729) */}
      <FloatingHelpButton />
    </>
  );
}
