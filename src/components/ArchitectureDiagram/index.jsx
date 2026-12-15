import React, { useId, useRef } from 'react';
import { translate } from '@docusaurus/Translate';
import icons from './icons';
import { layout } from './layout.mjs';
import { useDiagramZoom } from '../DiagramZoom';
import styles from './styles.module.css';

/**
 * Architecture diagram: servers drawn as zones, their components as boxes on
 * a grid, the flows between them, and optional panels on the left (who uses
 * the platform) and on the right (what it monitors).
 *
 * Used instead of Mermaid when a diagram is a grid with horizontal and
 * vertical flows, which Mermaid's automatic layout cannot produce. As with
 * Mermaid, the page only describes the diagram (see CONTRIBUTE.md): the
 * positions of the boxes, the routes of the flows and the legend are computed
 * in src/components/ArchitectureDiagram/layout.js, and the labels are written
 * in the page, so they are translated with it.
 *
 * The llms-txt export (src/plugins/llms-txt) drops <svg> elements: the
 * description and the list of flows are therefore also written, hidden, in
 * the figure caption.
 */

function Icon({ name, x, y, size }) {
  if (!icons[name]) {
    throw new Error(`ArchitectureDiagram: unknown icon "${name}". Available icons: ${Object.keys(icons).join(', ')}.`);
  }
  return (
    <svg
      x={x}
      y={y}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      className={styles.icon}
      aria-hidden="true"
      dangerouslySetInnerHTML={{ __html: icons[name] }}
    />
  );
}

function Lines({ lines, x, y, lineHeight, ...props }) {
  const top = y - ((lines.length - 1) * lineHeight) / 2;
  return (
    <text dominantBaseline="central" {...props}>
      {lines.map((line, i) => (
        // eslint-disable-next-line react/no-array-index-key
        <tspan key={i} x={x} y={top + i * lineHeight}>
          {line}
        </tspan>
      ))}
    </text>
  );
}

function Panel({ panel }) {
  return (
    <g>
      <rect className={styles.panel} x={panel.x} y={panel.y} width={panel.width} height={panel.height} rx="6" />
      <Lines
        className={styles.title}
        lines={panel.titleLines}
        x={panel.centerX}
        y={panel.titleY}
        lineHeight={16}
        textAnchor="middle"
      />
      {panel.items.map((item) => (
        <g key={`${item.icon}-${item.y}`}>
          <Icon name={item.icon} x={panel.centerX - item.size / 2} y={item.y} size={item.size} />
          {item.label && (
            <text className={styles.itemLabel} x={panel.centerX} y={item.y + item.size + 14} textAnchor="middle">
              {item.label}
            </text>
          )}
        </g>
      ))}
    </g>
  );
}

function Tag({ tag }) {
  return (
    <g className={styles.tag}>
      <rect x={tag.x - tag.width / 2} y={tag.y - tag.height / 2} width={tag.width} height={tag.height} rx="3" />
      <Lines lines={tag.lines} x={tag.x} y={tag.y} lineHeight={10} textAnchor="middle" />
    </g>
  );
}

const LEGEND = {
  flow: () =>
    translate({
      id: 'architectureDiagram.legend.flow',
      message: 'Flow between Centreon components',
      description: 'Legend of the solid arrows of an architecture diagram',
    }),
  check: () =>
    translate({
      id: 'architectureDiagram.legend.check',
      message: 'Checks on monitored resources',
      description: 'Legend of the dashed arrows of an architecture diagram',
    }),
  tag: () =>
    translate({
      id: 'architectureDiagram.legend.tag',
      message: 'Port and protocol of the flow',
      description: 'Legend of the labels on the arrows of an architecture diagram',
    }),
};

/**
 * @param {object} props
 * @param {string} props.title Read by screen readers.
 * @param {string} props.description What the diagram shows, in one paragraph.
 *   Read by screen readers, search engines and LLMs.
 * @param {Array} props.zones Servers, drawn from top to bottom:
 *   { id, title, tone: 'blue' | 'grey' | 'green' | 'purple' }.
 * @param {Array} props.nodes Components: { id, zone, col, row, icon, label }.
 *   col and row start at 1, in their zone. \n in a label starts a new line.
 * @param {Array} props.flows { from, to, label, type: 'flow' | 'check' }.
 *   from and to are node ids, or 'left' and 'right' for the panels.
 * @param {object} [props.left] { title, items: [{ icon, label }] }
 * @param {object} [props.right] { title, items: [{ icon, label }] }
 */
export default function ArchitectureDiagram(props) {
  const diagram = layout(props);
  const figure = useRef(null);
  const zoom = useDiagramZoom(figure);
  const id = useId().replace(/[^\w-]/g, '');
  const markers = { flow: `${id}-flow`, check: `${id}-check` };
  const legend = ['flow', 'check', 'tag'].filter((item) => diagram.legend.includes(item));
  // The legend is aligned on the drawing: from the left of the zones to the
  // right of the last zone or panel, as percentages of the figure width
  // (the drawing has a margin inside its viewBox).
  const drawingLeft = Math.min(...diagram.zones.map((zone) => zone.x));
  const drawingRight = Math.max(
    ...diagram.zones.map((zone) => zone.x + zone.width),
    ...diagram.panels.map((panel) => panel.x + panel.width),
  );
  const legendInsets = {
    '--legend-left': `${(drawingLeft / diagram.width) * 100}%`,
    '--legend-right': `${((diagram.width - drawingRight) / diagram.width) * 100}%`,
  };

  return (
    <figure ref={figure} {...zoom.figureProps} className={`${styles.figure} ${zoom.figureProps.className}`}>
      {zoom.button}
      <svg
        className={styles.diagram}
        viewBox={`0 0 ${diagram.width} ${diagram.height}`}
        role="img"
        aria-labelledby={`${id}-title`}
        aria-describedby={`${id}-description`}>
        <title id={`${id}-title`}>{props.title}</title>
        <defs>
          {Object.entries(markers).map(([type, markerId]) => (
            <marker
              key={type}
              id={markerId}
              viewBox="0 0 10 10"
              refX="9"
              refY="5"
              markerWidth="7"
              markerHeight="7"
              orient="auto">
              <path d="M0 1 L9 5 L0 9z" className={styles[`${type}Head`]} />
            </marker>
          ))}
        </defs>

        {diagram.panels.map((panel) => (
          <Panel key={panel.side} panel={panel} />
        ))}

        {diagram.zones.map((zone) => (
          <g key={zone.id}>
            <rect
              className={`${styles.zone} ${styles[zone.tone] ?? ''}`}
              x={zone.x}
              y={zone.y}
              width={zone.width}
              height={zone.height}
              rx="6"
            />
            <text className={styles.title} x={zone.x + 14} y={zone.y + 22}>
              {zone.title}
            </text>
          </g>
        ))}

        {diagram.flows.map((flow) => (
          <path
            key={flow.key}
            className={styles[flow.type]}
            d={flow.path}
            markerEnd={`url(#${markers[flow.type]})`}
          />
        ))}

        {diagram.nodes.map((node) => (
          <g key={node.id} className={styles.node}>
            <rect x={node.x} y={node.y} width={node.width} height={node.height} rx="4" />
            <Icon name={node.icon} x={node.x + 12} y={node.y + node.height / 2 - 8} size={16} />
            <Lines lines={node.lines} x={node.x + 34} y={node.y + node.height / 2} lineHeight={13} />
          </g>
        ))}

        {diagram.flows
          .filter((flow) => flow.tag)
          .map((flow) => (
            <Tag key={flow.key} tag={flow.tag} />
          ))}
      </svg>

      {legend.length > 0 && (
        <div className={styles.legend} style={legendInsets} aria-hidden="true">
          {legend.map((item) => (
            <span key={item}>
              {item === 'tag' ? (
                <b className={styles.legendTag}>TCP 5669</b>
              ) : (
                <svg width="40" height="10">
                  <path className={styles[item]} d="M0 5H38" />
                </svg>
              )}
              {LEGEND[item]()}
            </span>
          ))}
        </div>
      )}

      <figcaption id={`${id}-description`} hidden>
        <p>{props.description}</p>
        <ul>
          {diagram.zones.map((zone) => (
            <li key={zone.id}>
              {zone.title}
              <ul>
                {diagram.nodes
                  .filter((node) => node.zone === zone.id)
                  .map((node) => (
                    <li key={node.id}>{node.name}</li>
                  ))}
              </ul>
            </li>
          ))}
          {diagram.panels
            .filter((panel) => panel.items.some((item) => item.label))
            .map((panel) => (
              <li key={panel.side}>
                {panel.title}
                <ul>
                  {panel.items.map((item) => (
                    <li key={item.label}>{item.label}</li>
                  ))}
                </ul>
              </li>
            ))}
        </ul>
        <ul>
          {diagram.flows.map((flow) => (
            <li key={flow.key}>{flow.text}</li>
          ))}
        </ul>
      </figcaption>
      {zoom.overlay}
    </figure>
  );
}
