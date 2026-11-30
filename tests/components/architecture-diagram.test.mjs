import { test } from 'node:test';
import assert from 'node:assert/strict';
import { layout } from '../../src/components/ArchitectureDiagram/layout.mjs';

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

test('draws flows horizontally on a row and vertically in a column', () => {
  const result = layout(diagram);
  assert.match(byKey(result, 'web', 'db').path, /^M\S+ \S+ H\S+$/);
  assert.match(byKey(result, 'master', 'db').path, /^M\S+ \S+ V\S+$/);
  assert.match(byKey(result, 'gorgone', 'pollerEngine').path, /^M\S+ \S+ V\S+ H\S+$/);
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
