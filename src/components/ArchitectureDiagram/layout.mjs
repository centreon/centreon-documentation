/**
 * Layout of an ArchitectureDiagram: turns the description written in the page
 * (zones, nodes on a grid, flows, side panels) into positions and paths in
 * SVG units. Kept apart from the component so that it can be tested without
 * React (tests/components/architecture-diagram/layout.test.mjs).
 *
 * The page only places the boxes. The flows are routed here: each one takes
 * the shortest path with the fewest turns, at right angles, through the gaps
 * between the boxes, without crossing a box or a zone title, and without
 * running along another flow (unless both start from, or both end at, the
 * same box). Their tags are then placed where they hide neither a box nor
 * another flow.
 */

const MARGIN = 8;
const PANEL_WIDTH = 120;
const PANEL_GAP = 14;
const ZONE_PADDING_X = 18;
const ZONE_TITLE_HEIGHT = 48;
// Below the last row of a zone: room for a flow to run under the boxes.
const ZONE_PADDING_BOTTOM = 56;
const ZONE_GAP = 18;
const NODE_WIDTH = 124;
const NODE_HEIGHT = 40;
const COLUMN_GAP = 48;
const ROW_GAP = 52;
const TAG_LINE_HEIGHT = 10;
const TAG_CHAR_WIDTH = 4.9;

// Costs of the routing: a turn is worth 60 units of length, crossing another
// flow 30, and running along another flow is avoided whenever possible.
const TURN_COST = 60;
const CROSSING_COST = 30;
const OVERLAP_COST = 5000;

const lines = (text = '') => String(text).split('\n');
const oneLine = (text = '') => String(text).replace(/\s*\n\s*/g, ' ');

function tagBox(label) {
  const tagLines = lines(label);
  const width = Math.max(40, Math.ceil(Math.max(...tagLines.map((line) => line.length)) * TAG_CHAR_WIDTH + 8));
  const height = tagLines.length * TAG_LINE_HEIGHT + 6;
  return { lines: tagLines, width, height };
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
    right: x + PANEL_WIDTH,
    centerX: x + PANEL_WIDTH / 2,
    title: oneLine(panel.title),
    titleLines,
    titleY,
    items: items.map((item, i) => ({ icon: item.icon, label: item.label, size, y: itemsY + i * step })),
    bottom: items.length ? itemsY + (items.length - 1) * step + itemHeight + 16 : itemsY,
  };
}

// Room taken by the title of a zone, at its top left corner: the title
// starts 14px from the zone edge, and its letters are about 6px wide.
const titleBox = (zone) => ({
  x: zone.x + 8,
  y: zone.y + 8,
  right: zone.x + 16 + oneLine(zone.title).length * 6,
  bottom: zone.y + 28,
});

const overlaps = (a, b) => a.x < b.right && b.x < a.right && a.y < b.bottom && b.y < a.bottom;

// A binary heap of [cost, state] pairs, for the shortest path search.
class Heap {
  constructor() {
    this.items = [];
  }

  push(item) {
    const a = this.items;
    a.push(item);
    let i = a.length - 1;
    while (i > 0) {
      const parent = (i - 1) >> 1;
      if (a[parent][0] <= a[i][0]) break;
      [a[parent], a[i]] = [a[i], a[parent]];
      i = parent;
    }
  }

  pop() {
    const a = this.items;
    const top = a[0];
    const last = a.pop();
    if (a.length) {
      a[0] = last;
      let i = 0;
      for (;;) {
        const l = 2 * i + 1;
        const r = l + 1;
        let m = i;
        if (l < a.length && a[l][0] < a[m][0]) m = l;
        if (r < a.length && a[r][0] < a[m][0]) m = r;
        if (m === i) break;
        [a[m], a[i]] = [a[i], a[m]];
        i = m;
      }
    }
    return top;
  }

  get size() {
    return this.items.length;
  }
}

// Directions: 0 right, 1 left, 2 down, 3 up.
const OPPOSITE = [1, 0, 3, 2];

const inside = (rect, x, y, margin = 0) =>
  x > rect.x - margin && x < rect.right + margin && y > rect.y - margin && y < rect.bottom + margin;

// Whether the segment (x1, y1)-(x2, y2), horizontal or vertical, enters the
// rectangle (touching its border is allowed).
function segmentHitsRect([x1, y1], [x2, y2], rect) {
  if (y1 === y2) {
    return y1 > rect.y && y1 < rect.bottom && Math.max(x1, x2) > rect.x && Math.min(x1, x2) < rect.right;
  }
  return x1 > rect.x && x1 < rect.right && Math.max(y1, y2) > rect.y && Math.min(y1, y2) < rect.bottom;
}

/**
 * Routes the flows one after the other on a grid of candidate lines: the
 * centers of the boxes, the middles of the gaps between them and between the
 * zones, and lanes along the zone borders.
 */
function routeFlows(flows, { nodes, panels, zones, width, height }) {
  // The boxes, the panels and the zone titles: no flow runs over them.
  const obstacles = [
    ...nodes,
    ...panels.map((panel) => ({ ...panel, bottom: panel.y + panel.height })),
    ...zones.map(titleBox),
  ];

  const xs = new Set();
  const ys = new Set();
  nodes.forEach((node) => {
    xs.add(node.cx).add(node.x - COLUMN_GAP / 2).add(node.right + COLUMN_GAP / 2);
    ys.add(node.cy).add(node.y - ROW_GAP / 2).add(node.bottom + ROW_GAP / 2);
  });
  zones.forEach((zone) => {
    const right = zone.x + zone.width;
    const bottom = zone.y + zone.height;
    xs.add(zone.x + ZONE_PADDING_X / 2).add(right - ZONE_PADDING_X / 2);
    ys.add(zone.y + ZONE_TITLE_HEIGHT - 12).add(bottom - ZONE_PADDING_BOTTOM / 2);
    ys.add(zone.y - ZONE_GAP / 2).add(bottom + ZONE_GAP / 2);
  });

  // Points: the crossings of the candidate lines outside the boxes, and the
  // ports of the boxes (the middle of each side), which only lead outwards.
  const points = [];
  const pointAt = new Map();
  const addPoint = (x, y, port) => {
    const key = `${x},${y}`;
    if (pointAt.has(key)) {
      if (port) points[pointAt.get(key)].port = port;
      return pointAt.get(key);
    }
    points.push({ x, y, port });
    pointAt.set(key, points.length - 1);
    return points.length - 1;
  };
  xs.forEach((x) =>
    ys.forEach((y) => {
      if (x > 1 && x < width - 1 && y > 1 && y < height - 1 && !obstacles.some((rect) => inside(rect, x, y, 2))) {
        addPoint(x, y);
      }
    }),
  );

  const portsOf = new Map();
  nodes.forEach((node) => {
    portsOf.set(node, [
      addPoint(node.right, node.cy, { owner: node, dir: 0 }),
      addPoint(node.x, node.cy, { owner: node, dir: 1 }),
      addPoint(node.cx, node.bottom, { owner: node, dir: 2 }),
      addPoint(node.cx, node.y, { owner: node, dir: 3 }),
    ]);
  });
  panels.forEach((panel) => {
    const edge = panel.side === 'left' ? panel.right : panel.x;
    const dir = panel.side === 'left' ? 0 : 1;
    const ids = [];
    ys.forEach((y) => {
      if (y > panel.y + 24 && y < panel.y + panel.height - 12) ids.push(addPoint(edge, y, { owner: panel, dir }));
    });
    portsOf.set(panel, ids);
  });

  // Neighbors of each point, in each direction: the next point on the same
  // line, when the segment between them crosses no obstacle.
  const neighbors = points.map(() => [-1, -1, -1, -1]);
  const link = (sorted, forward, backward) => {
    for (let i = 0; i + 1 < sorted.length; i += 1) {
      const a = sorted[i];
      const b = sorted[i + 1];
      const pa = points[a];
      const pb = points[b];
      if (obstacles.some((rect) => segmentHitsRect([pa.x, pa.y], [pb.x, pb.y], rect))) continue;
      if (pa.port && pa.port.dir !== forward) continue;
      if (pb.port && pb.port.dir !== backward) continue;
      neighbors[a][forward] = b;
      neighbors[b][backward] = a;
    }
  };
  const byLine = (key, other) => {
    const groups = new Map();
    points.forEach((point, i) => {
      if (!groups.has(point[key])) groups.set(point[key], []);
      groups.get(point[key]).push(i);
    });
    return [...groups.values()].map((ids) => ids.sort((a, b) => points[a][other] - points[b][other]));
  };
  byLine('y', 'x').forEach((ids) => link(ids, 0, 1));
  byLine('x', 'y').forEach((ids) => link(ids, 2, 3));

  const routed = []; // { flow, a: [x, y], b: [x, y] }
  const sharesEnd = (f, g) => f.from === g.from || f.to === g.to;

  const moveCost = (flow, a, b) => {
    let cost = Math.abs(a.x - b.x) + Math.abs(a.y - b.y);
    const horizontal = a.y === b.y;
    for (const segment of routed) {
      const [sa, sb] = [segment.a, segment.b];
      const segmentHorizontal = sa[1] === sb[1];
      if (horizontal === segmentHorizontal) {
        const sameLine = horizontal ? a.y === sa[1] : a.x === sa[0];
        if (!sameLine) continue;
        const k = horizontal ? 0 : 1;
        const [lo, hi] = horizontal ? [Math.min(a.x, b.x), Math.max(a.x, b.x)] : [Math.min(a.y, b.y), Math.max(a.y, b.y)];
        const [slo, shi] = [Math.min(sa[k], sb[k]), Math.max(sa[k], sb[k])];
        if (Math.min(hi, shi) - Math.max(lo, slo) > 0.5 && !sharesEnd(flow, segment.flow)) cost += OVERLAP_COST;
      } else {
        const [h1, h2, v1, v2] = horizontal
          ? [a, b, { x: sa[0], y: sa[1] }, { x: sb[0], y: sb[1] }]
          : [{ x: sa[0], y: sa[1] }, { x: sb[0], y: sb[1] }, a, b];
        const crosses =
          v1.x > Math.min(h1.x, h2.x) && v1.x < Math.max(h1.x, h2.x) && h1.y > Math.min(v1.y, v2.y) && h1.y < Math.max(v1.y, v2.y);
        if (crosses && !sharesEnd(flow, segment.flow)) cost += CROSSING_COST;
      }
    }
    return cost;
  };

  return flows.map((flow) => {
    const starts = portsOf.get(flow.fromEnd);
    const goals = new Set(portsOf.get(flow.toEnd));
    const best = new Map();
    const previous = new Map();
    const heap = new Heap();
    starts.forEach((id) => {
      const state = id * 4 + points[id].port.dir;
      best.set(state, 0);
      heap.push([0, state]);
    });
    let found = -1;
    while (heap.size) {
      const [cost, state] = heap.pop();
      if (cost > (best.get(state) ?? Infinity)) continue;
      const id = state >> 2;
      const dir = state & 3;
      if (goals.has(id) && cost > 0) {
        found = state;
        break;
      }
      for (let next = 0; next < 4; next += 1) {
        if (next === OPPOSITE[dir]) continue;
        const to = neighbors[id][next];
        if (to < 0) continue;
        // A port only leads outwards from its own box.
        if (points[to].port && !goals.has(to)) continue;
        const nextCost = cost + moveCost(flow, points[id], points[to]) + (next === dir ? 0 : TURN_COST);
        const nextState = to * 4 + next;
        if (nextCost < (best.get(nextState) ?? Infinity)) {
          best.set(nextState, nextCost);
          previous.set(nextState, state);
          heap.push([nextCost, nextState]);
        }
      }
    }
    if (found < 0) {
      throw new Error(`ArchitectureDiagram: no route for the flow "${flow.from} -> ${flow.to}".`);
    }

    // Back from the goal, keeping the corners only.
    const path = [];
    for (let state = found; state !== undefined; state = previous.get(state)) {
      const point = points[state >> 2];
      path.unshift([point.x, point.y]);
    }
    const corners = path.filter((point, i) => {
      if (i === 0 || i === path.length - 1) return true;
      const [before, after] = [path[i - 1], path[i + 1]];
      return !((before[0] === point[0] && point[0] === after[0]) || (before[1] === point[1] && point[1] === after[1]));
    });
    for (let i = 0; i + 1 < corners.length; i += 1) routed.push({ flow, a: corners[i], b: corners[i + 1] });
    return corners;
  });
}

/**
 * Places the tag of each flow along one of its segments, the longest first,
 * where it hides no box, no zone title, no other tag and, if possible, no
 * other flow.
 */
function placeTags(flows, routes, { nodes, zones }) {
  // The panels are not blocked: a tag may lie over their edge, as the port
  // of the users' flow does in a narrow gap.
  const blocked = [
    ...nodes.map((node) => ({ x: node.x - 3, y: node.y - 3, right: node.right + 3, bottom: node.bottom + 3 })),
    ...zones.map(titleBox),
  ];
  const segments = routes.flatMap((corners, flowIndex) =>
    corners.slice(1).map((point, i) => ({ flowIndex, a: corners[i], b: point })),
  );
  const length = (u) => Math.abs(u.a[0] - u.b[0]) + Math.abs(u.a[1] - u.b[1]);
  return flows.map((flow, flowIndex) => {
    if (!flow.label) return undefined;
    const tag = tagBox(flow.label);
    const own = segments.filter((segment) => segment.flowIndex === flowIndex).sort((s, t) => length(t) - length(s));
    const positions = flow.type === 'check' ? [0.8, 0.65, 0.5, 0.35] : [0.5, 0.35, 0.65, 0.2, 0.8];
    let fallback;
    for (const segment of own) {
      const horizontal = segment.a[1] === segment.b[1];
      for (const t of positions) {
        const x = segment.a[0] + (segment.b[0] - segment.a[0]) * t;
        const y = segment.a[1] + (segment.b[1] - segment.a[1]) * t;
        // Next to the line, else, in a narrow gap between two boxes, just
        // above or below their row.
        const spots = horizontal
          ? [
              [x, y - tag.height / 2 - 5],
              [x, y + tag.height / 2 + 5],
              [x, y - NODE_HEIGHT / 2 - tag.height / 2 - 4],
              [x, y + NODE_HEIGHT / 2 + tag.height / 2 + 4],
            ]
          : [
              [x + tag.width / 2 + 8, y],
              [x - tag.width / 2 - 8, y],
            ];
        for (const [cx, cy] of spots) {
          const box = { x: cx - tag.width / 2, y: cy - tag.height / 2, right: cx + tag.width / 2, bottom: cy + tag.height / 2 };
          if (blocked.some((rect) => overlaps(rect, box))) continue;
          const hidden = segments.filter(
            (other) => other.flowIndex !== flowIndex && segmentHitsRect(other.a, other.b, box),
          ).length;
          if (hidden === 0) {
            blocked.push(box);
            return { ...tag, x: cx, y: cy };
          }
          if (!fallback || hidden < fallback.hidden) fallback = { hidden, box, cx, cy };
        }
      }
    }
    if (fallback) {
      blocked.push(fallback.box);
      return { ...tag, x: fallback.cx, y: fallback.cy };
    }
    // Nowhere free: on the middle of the longest segment.
    const [a, b] = [own[0].a, own[0].b];
    return { ...tag, x: (a[0] + b[0]) / 2, y: (a[1] + b[1]) / 2 };
  });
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

  // A name used in several zones (the Gorgone of each server) is followed by
  // its zone in the text of the flows.
  placedNodes.forEach((node) => {
    const twins = placedNodes.filter((other) => other.name === node.name);
    node.fullName = twins.length > 1 ? `${node.name} (${oneLine(zoneById.get(node.zone).title)})` : node.name;
  });

  const panelBySide = new Map(panels.map((panel) => [panel.side, panel]));
  const endpoint = (id, flow) => {
    const found = nodeById.get(id) ?? (['left', 'right'].includes(id) && panelBySide.get(id));
    if (!found) {
      throw new Error(`ArchitectureDiagram: flow "${flow.from} -> ${flow.to}" refers to an unknown node "${id}".`);
    }
    return found;
  };
  const resolved = flows.map((flow) => ({
    ...flow,
    type: flow.type === 'check' ? 'check' : 'flow',
    fromEnd: endpoint(flow.from, flow),
    toEnd: endpoint(flow.to, flow),
  }));

  const height = bottom + MARGIN;
  const geometry = { nodes: placedNodes, panels, zones: placedZones, width, height };
  const routes = routeFlows(resolved, geometry);
  const tags = placeTags(resolved, routes, geometry);

  const name = (end) => (end.side ? end.title : end.fullName);
  const placedFlows = resolved.map((flow, i) => ({
    key: `${flow.from}-${flow.to}-${i}`,
    type: flow.type,
    points: routes[i],
    path: routes[i].map(([x, py], j) => `${j ? 'L' : 'M'}${x} ${py}`).join(' '),
    tag: tags[i],
    text: `${name(flow.fromEnd)} → ${name(flow.toEnd)}${flow.label ? ` (${oneLine(flow.label)})` : ''}`,
  }));

  const legend = [...new Set(placedFlows.map((flow) => flow.type))];
  if (placedFlows.some((flow) => flow.tag)) legend.push('tag');

  return {
    width,
    height,
    zones: placedZones,
    panels,
    nodes: placedNodes,
    flows: placedFlows,
    legend,
  };
}
