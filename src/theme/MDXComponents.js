import React from 'react';
import MDXComponents from '@theme-original/MDXComponents';
import Steps from '@site/src/components/Steps';

// A Markdown link to a file (centreon.cnf, a .zip...) points to its copy under
// assets/files/. The Link component that renders Markdown links adds a slash
// to internal URLs (trailingSlash: true), and "file.cnf/" is a 404: such links
// are rendered as plain links, opened in a new tab like Docusaurus does.
function A({ 'data-noBrokenLinkCheck': noBrokenLinkCheck, ...props }) {
  if (typeof props.href === 'string' && props.href.includes('/assets/files/')) {
    return <a rel="noopener noreferrer" {...props} />;
  }
  return <MDXComponents.a data-noBrokenLinkCheck={noBrokenLinkCheck} {...props} />;
}

// Components available in every Markdown/MDX page without an import.
export default {
  ...MDXComponents,
  a: A,
  Steps,
};
