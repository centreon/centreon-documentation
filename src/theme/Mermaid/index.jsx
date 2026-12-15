import React, { useEffect, useRef } from 'react';
import Mermaid from '@theme-original/Mermaid';
import { useDiagramZoom } from '@site/src/components/DiagramZoom';
// Adds transition() to d3 selections, which Mermaid uses to show node
// tooltips on hover. Mermaid gets it through the d3 package, which declares
// no side effects: the bundler drops it, and hovering a node throws
// "tooltipElem.transition is not a function".
import 'd3-transition';

/**
 * Moves the title of each group (subgraph) to its top left corner. Mermaid
 * centers it, where the links that enter the group cross it.
 */
function moveGroupTitles(container) {
  container.querySelectorAll('.cluster').forEach((group) => {
    const frame = group.querySelector(':scope > rect');
    const title = group.querySelector(':scope > .cluster-label');
    if (!frame || !title) {
      return;
    }
    const x = Number(frame.getAttribute('x')) + 12;
    const y = Number(frame.getAttribute('y')) + 6;
    title.setAttribute('transform', `translate(${x}, ${y})`);
  });
}

/**
 * Mermaid diagram, with its source kept in the page.
 *
 * The diagram itself is only drawn in the browser: the static HTML has no
 * trace of it. The Mermaid source is therefore also written, hidden, in a
 * code block, so that the content of the diagram stays readable by tools that
 * read the HTML (search engines, LLMs) and by the llms-txt export, which turns
 * it back into a ```mermaid code block (src/plugins/llms-txt/markdown.mjs).
 */
export default function MermaidWrapper(props) {
  const ref = useRef(null);
  const zoom = useDiagramZoom(ref);

  // The diagram is drawn asynchronously, and again when the theme changes.
  useEffect(() => {
    const container = ref.current;
    if (!container || typeof MutationObserver === 'undefined') {
      return undefined;
    }
    moveGroupTitles(container);
    const observer = new MutationObserver(() => moveGroupTitles(container));
    observer.observe(container, { childList: true, subtree: true });
    return () => observer.disconnect();
  }, []);

  return (
    <figure ref={ref} {...zoom.figureProps} className={`theme-mermaid ${zoom.figureProps.className}`}>
      {zoom.button}
      <Mermaid {...props} />
      <pre className="theme-mermaid-source language-mermaid" hidden>
        <code className="language-mermaid">{props.value}</code>
      </pre>
      {zoom.overlay}
    </figure>
  );
}
