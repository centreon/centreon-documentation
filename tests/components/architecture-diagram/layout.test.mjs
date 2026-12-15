import { test } from 'node:test';
import assert from 'node:assert/strict';
import { layout } from '../../../src/components/ArchitectureDiagram/layout.mjs';

const diagram = {
  left: { title: 'Users', items: [{ icon: 'users' }] },
  right: { title: 'Monitored\nresources', items: [{ icon: 'server', label: 'Servers' }] },
  zones: [
    { id: 'central', title: 'Central server', tone: 'blue' },
    { id: 'poller', title: 'Poller', tone: 'grey' },
  ],
  nodes: [
    { id: 'web', zone: 'central', col: 1, row: 1, icon: 'globe', label: 'Web server' },
    { id: 'db', zone: 'central', col: 3, row: 1, icon: 'database', label: 'MariaDB/MySQL\ndatabases' },
    { id: 'gorgone', zone: 'central', col: 1, row: 2, icon: 'settings', label: 'Gorgone' },
    { id: 'engine', zone: 'central', col: 2, row: 2, icon: 'activity', label: 'Engine' },
    { id: 'master', zone: 'central', col: 3, row: 2, icon: 'arrow-left-right', label: 'Broker' },
    { id: 'pollerEngine', zone: 'poller', col: 3, row: 1, icon: 'activity', label: 'Poller Engine' },
  ],
  flows: [
    { from: 'left', to: 'web', label: 'TCP 80/443' },
    { from: 'web', to: 'db' },
    { from: 'master', to: 'db', label: 'TCP 3306\nSQL' },
    { from: 'gorgone', to: 'pollerEngine' },
    { from: 'engine', to: 'right', type: 'check', label: 'checks' },
    { from: 'pollerEngine', to: 'right', type: 'check' },
  ],
};

const byKey = (result, from, to) => result.flows.find((flow) => flow.key.startsWith(`${from}-${to}-`));

test('places the nodes on the grid of their zone', () => {
  const result = layout(diagram);
  const node = (id) => result.nodes.find((n) => n.id === id);
  assert.equal(node('web').x, node('gorgone').x);
  assert.equal(node('db').x, node('master').x);
  assert.equal(node('gorgone').y, node('master').y);
  assert.ok(node('pollerEngine').y > result.zones[0].y + result.zones[0].height);
  assert.deepEqual(node('db').lines, ['MariaDB/MySQL', 'databases']);
});

test('draws flows straight on a row and in a column', () => {
  const result = layout(diagram);
  const web = byKey(result, 'web', 'db').points;
  assert.equal(web.length, 2);
  assert.equal(web[0][1], web[1][1]);
  const master = byKey(result, 'master', 'db').points;
  assert.equal(master.length, 2);
  assert.equal(master[0][0], master[1][0]);
});

test('goes around the nodes in the way to a panel', () => {
  const result = layout(diagram);
  // Broker is on the right of Engine, on the same row: the flow goes below.
  assert.equal(byKey(result, 'engine', 'right').path.split(' L').length, 3);
  // Nothing on the right of the poller Engine: the flow is straight.
  assert.equal(byKey(result, 'pollerEngine', 'right').path.split(' L').length, 2);
});

test('the panels run along all the zones', () => {
  const result = layout(diagram);
  const last = result.zones.at(-1);
  for (const panel of result.panels) {
    assert.equal(panel.y + panel.height, last.y + last.height);
  }
});

test('lists the legend items that the diagram uses', () => {
  assert.deepEqual(layout(diagram).legend, ['flow', 'check', 'tag']);
  assert.deepEqual(layout({ ...diagram, flows: [{ from: 'web', to: 'db' }] }).legend, ['flow']);
});

test('writes each flow as text, for the hidden caption', () => {
  const result = layout(diagram);
  assert.equal(byKey(result, 'left', 'web').text, 'Users → Web server (TCP 80/443)');
  assert.equal(byKey(result, 'master', 'db').text, 'Broker → MariaDB/MySQL databases (TCP 3306 SQL)');
});

test('fails on an unknown node or zone', () => {
  assert.throws(() => layout({ ...diagram, flows: [{ from: 'web', to: 'nope' }] }), /unknown node "nope"/);
  assert.throws(() => layout({ ...diagram, nodes: [{ id: 'a', zone: 'nope' }] }), /unknown zone "nope"/);
});

test('names the zone of a component whose name is used in several zones', () => {
  const nodes = [...diagram.nodes, { id: 'pollerGorgone', zone: 'poller', col: 1, row: 1, icon: 'settings', label: 'Gorgone' }];
  const result = layout({ ...diagram, nodes, flows: [{ from: 'gorgone', to: 'pollerGorgone' }] });
  assert.equal(result.flows[0].text, 'Gorgone (Central server) → Gorgone (Poller)');
});

// Whether the segment enters the box (touching its border is allowed).
const hits = ([x1, y1], [x2, y2], box) =>
  y1 === y2
    ? y1 > box.y && y1 < box.bottom && Math.max(x1, x2) > box.x && Math.min(x1, x2) < box.right
    : x1 > box.x && x1 < box.right && Math.max(y1, y2) > box.y && Math.min(y1, y2) < box.bottom;

const segmentsOf = (flow) => flow.points.slice(1).map((point, i) => [flow.points[i], point]);

test('routes the flows around the boxes, at right angles', () => {
  const result = layout(diagram);
  for (const flow of result.flows) {
    for (const [a, b] of segmentsOf(flow)) {
      assert.ok(a[0] === b[0] || a[1] === b[1], `${flow.key}: not at a right angle`);
      for (const node of result.nodes) assert.ok(!hits(a, b, node), `${flow.key} crosses ${node.id}`);
    }
  }
});

test('keeps flows that share no box apart', () => {
  const result = layout(diagram);
  const ends = (flow) => flow.key.split('-').slice(0, 2);
  for (const f of result.flows) {
    for (const g of result.flows) {
      if (f === g) continue;
      const [fa, fb] = ends(f);
      const [ga, gb] = ends(g);
      if (fa === ga || fb === gb) continue;
      for (const [a, b] of segmentsOf(f)) {
        for (const [c, d] of segmentsOf(g)) {
          const horizontal = a[1] === b[1] && c[1] === d[1] && a[1] === c[1];
          const vertical = a[0] === b[0] && c[0] === d[0] && a[0] === c[0];
          if (!horizontal && !vertical) continue;
          const k = horizontal ? 0 : 1;
          const overlap =
            Math.min(Math.max(a[k], b[k]), Math.max(c[k], d[k])) - Math.max(Math.min(a[k], b[k]), Math.min(c[k], d[k]));
          assert.ok(overlap <= 0.5, `${f.key} runs along ${g.key}`);
        }
      }
    }
  }
});

test('places the tags where they hide no box', () => {
  const result = layout(diagram);
  for (const flow of result.flows.filter((f) => f.tag)) {
    const { x, y, width, height } = flow.tag;
    const box = { x: x - width / 2, y: y - height / 2, right: x + width / 2, bottom: y + height / 2 };
    for (const node of result.nodes) {
      assert.ok(
        !(box.x < node.right && node.x < box.right && box.y < node.bottom && node.y < box.bottom),
        `${flow.key} hides ${node.id}`,
      );
    }
  }
});
