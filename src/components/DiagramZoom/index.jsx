import React, { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { translate } from '@docusaurus/Translate';
import styles from './styles.module.css';

/**
 * Zoom on a diagram (ArchitectureDiagram, Mermaid), like the zoom on the
 * images of the docs (docusaurus-plugin-image-zoom, which only handles <img>):
 * a click on the diagram, or on its "enlarge" button, shows it alone,
 * enlarged to fit the window. A click, Escape or the close button closes it.
 *
 * The enlarged diagram is a copy of the figure as drawn on the page: its
 * classes are kept, so it keeps its colors in both themes.
 */

// Size of the enlarged diagram: its viewBox, fitted to the window.
function fit(svg) {
  const box = svg.viewBox?.baseVal;
  if (!box || !box.width || !box.height) return;
  const scale = Math.min((window.innerWidth * 0.92) / box.width, (window.innerHeight * 0.8) / box.height);
  svg.style.width = `${Math.round(box.width * scale)}px`;
  svg.style.height = `${Math.round(box.height * scale)}px`;
  svg.style.maxWidth = 'none';
}

function ZoomOverlay({ source, label, onClose }) {
  const holder = useRef(null);
  const closeButton = useRef(null);

  useEffect(() => {
    const copy = source.cloneNode(true);
    copy.querySelectorAll('[data-diagram-zoom]').forEach((node) => node.remove());
    copy.removeAttribute('tabindex');
    holder.current.appendChild(copy);
    const svg = copy.querySelector('svg');
    const resize = () => svg && fit(svg);
    resize();
    closeButton.current.focus();

    const onKey = (event) => {
      if (event.key === 'Escape') onClose();
    };
    const overflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    document.addEventListener('keydown', onKey);
    window.addEventListener('resize', resize);
    return () => {
      document.body.style.overflow = overflow;
      document.removeEventListener('keydown', onKey);
      window.removeEventListener('resize', resize);
    };
  }, [source, onClose]);

  const closeLabel = translate({ id: 'diagram.zoom.close', message: 'Close' });
  // The layer is rendered in the figure's React tree: its clicks must not
  // reach the figure, which would open the zoom again.
  const closeOnClick = (event) => {
    event.stopPropagation();
    onClose();
  };
  return createPortal(
    // The whole layer closes the zoom on a click, as for the images.
    // eslint-disable-next-line jsx-a11y/click-events-have-key-events, jsx-a11y/no-static-element-interactions
    <div className={styles.overlay} onClick={closeOnClick}>
      <div role="dialog" aria-modal="true" aria-label={label} className={styles.dialog}>
        <button ref={closeButton} type="button" className={styles.close} aria-label={closeLabel} title={closeLabel} onClick={closeOnClick}>
          <span aria-hidden="true">×</span>
        </button>
        <div ref={holder} className={styles.holder} />
      </div>
    </div>,
    document.body,
  );
}

/**
 * Makes the figure behind `figureRef` zoomable. Spread `figureProps` on the
 * figure, and render `button` and `overlay` inside it.
 */
export function useDiagramZoom(figureRef) {
  const [open, setOpen] = useState(false);
  const label = translate({ id: 'diagram.zoom.open', message: 'Enlarge the diagram' });
  const close = React.useCallback(() => setOpen(false), []);

  return {
    figureProps: {
      className: styles.zoomable,
      onClick: (event) => {
        // Links in a diagram (Mermaid "click") keep working.
        if (event.target.closest('a')) return;
        setOpen(true);
      },
    },
    button: (
      <button
        type="button"
        data-diagram-zoom
        className={styles.open}
        aria-label={label}
        title={label}
        onClick={(event) => {
          event.stopPropagation();
          setOpen(true);
        }}>
        <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
          <path
            d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </button>
    ),
    overlay: open && figureRef.current ? <ZoomOverlay source={figureRef.current} label={label} onClose={close} /> : null,
  };
}
