/**
 * Layout of an ArchitectureDiagram: turns the description written in the page
 * (zones, nodes on a grid, flows, side panels) into positions and paths in
 * SVG units. Kept apart from the component so that it can be tested without
 * React (tests/components/architecture-diagram.test.mjs).
 */

const MARGIN = 8;
const PANEL_WIDTH = 120;
const PANEL_GAP = 14;
const ZONE_PADDING_X = 18;
const ZONE_TITLE_HEIGHT = 40;
const ZONE_PADDING_BOTTOM = 56;
const ZONE_GAP = 18;
const NODE_WIDTH = 124;
const NODE_HEIGHT = 40;
const COLUMN_GAP = 48;
const ROW_GAP = 52;
const TAG_LINE_HEIGHT = 10;
const TAG_CHAR_WIDTH = 4.9;

const lines = (text = '') => String(text).split('\n');
const oneLine = (text = '') => String(text).replace(/\s*\n\s*/g, ' ');

function tagBox(label, x, y) {
  const tagLines = lines(label);
  const width = Math.max(40, Math.ceil(Math.max(...tagLines.map((line) => line.length)) * TAG_CHAR_WIDTH + 12));
  const height = tagLines.length * TAG_LINE_HEIGHT + 6;
  return { lines: tagLines, width, height, x, y };
}

// Tag centered above a horizontal segment.
function tagAbove(label, x, lineY) {
  const tag = tagBox(label, x, 0);
  tag.y = lineY - tag.height / 2 - 6;
  return tag;
}

// Tag on the right of a vertical segment.
function tagBeside(label, lineX, y) {
  const tag = tagBox(label, 0, y);
  tag.x = lineX + tag.width / 2 + 10;
  return tag;
}

function layoutPanel(side, panel, x) {
  const titleLines = lines(panel.title);
  const items = panel.items ?? [];
  const withLabels = items.some((item) => item.label);
  const size = withLabels ? 28 : 44;
  const step = withLabels ? 58 : 64;
  const itemHeight = size + (withLabels ? 18 : 0);
  const titleY = MARGIN + 22;
  const itemsY = titleY + (titleLines.length - 1) * 16 + 22;
  return {
    side,
    x,
    y: MARGIN,
    width: PANEL_WIDTH,
    centerX: x + PANEL_WIDTH / 2,
    title: oneLine(panel.title),
    titleLines,
    titleY,
    items: items.map((item, i) => ({ icon: item.icon, label: item.label, size, y: itemsY + i * step })),
    bottom: items.length ? itemsY + (items.length - 1) * step + itemHeight + 16 : itemsY,
  };
}

export function layout({ zones = [], nodes = [], flows = [], left, right, nodeWidth = NODE_WIDTH }) {
  const columns = Math.max(1, ...nodes.map((node) => node.col ?? 1));
  const zoneWidth = 2 * ZONE_PADDING_X + columns * nodeWidth + (columns - 1) * COLUMN_GAP;
  const zoneX = MARGIN + (left ? PANEL_WIDTH + PANEL_GAP : 0);
  const width = zoneX + zoneWidth + (right ? PANEL_GAP + PANEL_WIDTH : 0) + MARGIN;

  // Zones, from top to bottom.
  let y = MARGIN;
  const zoneById = new Map();
  const placedZones = zones.map((zone) => {
    const rows = Math.max(1, ...nodes.filter((node) => node.zone === zone.id).map((node) => node.row ?? 1));
    const height = ZONE_TITLE_HEIGHT + rows * NODE_HEIGHT + (rows - 1) * ROW_GAP + ZONE_PADDING_BOTTOM;
    const placed = { ...zone, rows, x: zoneX, y, width: zoneWidth, height };
    zoneById.set(zone.id, placed);
    y += height + ZONE_GAP;
    return placed;
  });
  const zonesBottom = y - ZONE_GAP;

  const panels = [];
  if (left) panels.push(layoutPanel('left', left, MARGIN));
  if (right) panels.push(layoutPanel('right', right, zoneX + zoneWidth + PANEL_GAP));

  // The panels run along all the zones; the last zone grows if a panel is
  // taller than them.
  const bottom = Math.max(zonesBottom, ...panels.map((panel) => panel.bottom));
  if (placedZones.length) placedZones[placedZones.length - 1].height += bottom - zonesBottom;
  panels.forEach((panel) => {
    panel.height = bottom - MARGIN;
  });

  // Nodes, on the grid of their zone.
  const nodeById = new Map();
  const placedNodes = nodes.map((node) => {
    const zone = zoneById.get(node.zone);
    if (!zone) {
      throw new Error(`ArchitectureDiagram: node "${node.id}" is in an unknown zone "${node.zone}".`);
    }
    const col = node.col ?? 1;
    const row = node.row ?? 1;
    const x = zone.x + ZONE_PADDING_X + (col - 1) * (nodeWidth + COLUMN_GAP);
    const top = zone.y + ZONE_TITLE_HEIGHT + (row - 1) * (NODE_HEIGHT + ROW_GAP);
    const placed = {
      ...node,
      col,
      row,
      lines: lines(node.label),
      name: oneLine(node.label),
      lastRow: row === zone.rows,
      x,
      y: top,
      width: nodeWidth,
      height: NODE_HEIGHT,
      right: x + nodeWidth,
      bottom: top + NODE_HEIGHT,
      cx: x + nodeWidth / 2,
      cy: top + NODE_HEIGHT / 2,
    };
    nodeById.set(node.id, placed);
    return placed;
  });

  const panelBySide = new Map(panels.map((panel) => [panel.side, panel]));
  const endpoint = (id, flow) => {
    const found = nodeById.get(id) ?? (['left', 'right'].includes(id) && panelBySide.get(id));
    if (!found) {
      throw new Error(`ArchitectureDiagram: flow "${flow.from} -> ${flow.to}" refers to an unknown node "${id}".`);
    }
    return found;
  };

  const placedFlows = flows.map((flow, i) => {
    const from = endpoint(flow.from, flow);
    const to = endpoint(flow.to, flow);
    const type = flow.type === 'check' ? 'check' : 'flow';
    let path;
    let tag;

    if (from.side || to.side) {
      // Between a panel and a node: horizontal at the height of the node,
      // or, if other nodes are in the way, along a lane below the node.
      const node = from.side ? to : from;
      const panel = from.side ? from : to;
      const panelEdge = panel.side === 'left' ? panel.x + panel.width : panel.x;
      const nodeEdge = panel.side === 'left' ? node.x : node.right;
      const blocked = placedNodes.some(
        (other) =>
          other !== node &&
          other.zone === node.zone &&
          other.row === node.row &&
          (panel.side === 'left' ? other.col < node.col : other.col > node.col),
      );
      let points;
      if (blocked) {
        const laneY = node.bottom + (node.lastRow ? ZONE_PADDING_BOTTOM : ROW_GAP) / 2;
        points = [
          [node.cx, node.bottom],
          [node.cx, laneY],
          [panelEdge, laneY],
        ];
      } else {
        points = [
          [nodeEdge, node.cy],
          [panelEdge, node.cy],
        ];
      }
      if (from.side) points.reverse();
      path = points.map(([px, py], j) => `${j ? 'L' : 'M'}${px} ${py}`).join(' ');
      if (flow.label) {
        const lineY = blocked ? points[from.side ? 0 : 2][1] : node.cy;
        const nearPanel =
          panel.side === 'left' ? (panelEdge + nodeEdge) / 2 : panelEdge - tagBox(flow.label).width / 2 - 32;
        tag = tagAbove(flow.label, blocked || panel.side === 'right' ? nearPanel : (panelEdge + nodeEdge) / 2, lineY);
      }
    } else if (from.zone === to.zone && from.row === to.row) {
      // Same row: horizontal.
      const [x1, x2] = from.x < to.x ? [from.right, to.x] : [from.x, to.right];
      path = `M${x1} ${from.cy} H${x2}`;
      if (flow.label) tag = tagAbove(flow.label, (x1 + x2) / 2, from.cy);
    } else if (from.col === to.col) {
      // Same column: vertical.
      const [y1, y2] = from.y < to.y ? [from.bottom, to.y] : [from.y, to.bottom];
      path = `M${from.cx} ${y1} V${y2}`;
      if (flow.label) tag = tagBeside(flow.label, from.cx, (y1 + y2) / 2);
    } else {
      // Elsewhere: vertical out of the first node, then horizontal into the
      // second one.
      const y1 = to.cy > from.cy ? from.bottom : from.y;
      const x2 = to.cx > from.cx ? to.x : to.right;
      path = `M${from.cx} ${y1} V${to.cy} H${x2}`;
      if (flow.label) tag = tagBeside(flow.label, from.cx, (y1 + to.cy) / 2);
    }

    const name = (end) => (end.side ? end.title : end.name);
    return {
      key: `${flow.from}-${flow.to}-${i}`,
      type,
      path,
      tag,
      text: `${name(from)} → ${name(to)}${flow.label ? ` (${oneLine(flow.label)})` : ''}`,
    };
  });

  const legend = [...new Set(placedFlows.map((flow) => flow.type))];
  if (placedFlows.some((flow) => flow.tag)) legend.push('tag');

  return {
    width,
    height: bottom + MARGIN,
    zones: placedZones,
    panels,
    nodes: placedNodes,
    flows: placedFlows,
    legend,
  };
}
