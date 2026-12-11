// Tests of the sources of the API reference: the release tags of
// `pnpm api:sync --tag` (tools/api-reference/release-tag.mjs), and the
// agreement between openapi/sources.yaml, TARGETS (tools/api-reference/apis.mjs),
// the specs of openapi/ and the sidebars. Run with: pnpm test

import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { describe, it } from 'node:test';

import yaml from 'js-yaml';

import { TARGETS } from '../../../tools/api-reference/apis.mjs';
import { isNewerRelease, parseReleaseTag, setVersionRef } from '../../../tools/api-reference/release-tag.mjs';

describe('release tags', () => {
  it('reads OnPrem and Cloud tags', () => {
    assert.deepEqual(parseReleaseTag('release-onprem-20261101-25.10'), {
      tag: 'release-onprem-20261101-25.10',
      scope: 'onprem',
      number: '20261101',
      major: '25.10',
      version: '25.10',
    });
    assert.equal(parseReleaseTag('release-cloud-20261200-26.12').version, 'cloud');
  });

  it('rejects anything else', () => {
    for (const ref of [
      'develop',
      'dev-25.10.x',
      'centreon-web-25.10.20',
      'release-25.10-next',
      'release-onprem-2026110-25.10',
      'release-onprem-20261101-25.10; rm -rf /',
      '',
      undefined,
    ]) {
      assert.equal(parseReleaseTag(ref), null, String(ref));
    }
  });

  it('never goes back to an older release of the same scope', () => {
    assert.equal(isNewerRelease('release-onprem-20261101-25.10', 'release-onprem-20261100-25.10'), true);
    assert.equal(isNewerRelease('release-onprem-20261100-25.10', 'release-onprem-20261101-25.10'), false);
    assert.equal(isNewerRelease('release-onprem-20261101-25.10', 'release-onprem-20261101-25.10'), false);
    assert.equal(isNewerRelease('develop', 'release-onprem-20261101-27.10'), false);
    assert.equal(isNewerRelease(undefined, 'release-cloud-20261200-26.12'), false);
  });
});

describe('setVersionRef', () => {
  const text = [
    'apis:',
    '  web:',
    '    repo: centreon/centreon',
    'versions:',
    '  "26.10":',
    '    ref: release-onprem-20261001-26.10',
    '    apis: [web]',
    '  # Next version: not released yet.',
    '  "27.10":',
    '    ref: develop',
    '    apis: [web]',
    '  cloud:',
    '    ref: release-cloud-20261100-26.11 # last Cloud release',
    '    apis: [web]',
    '  saas:',
    '    apis: [log-management]',
    '',
  ].join('\n');

  it('changes the ref line of the documentation only', () => {
    const changed = setVersionRef(text, '26.10', 'release-onprem-20261002-26.10');
    assert.equal(changed, text.replace('ref: release-onprem-20261001-26.10', 'ref: release-onprem-20261002-26.10'));
    assert.equal(setVersionRef(text, '27.10', 'release-onprem-20271000-27.10').match(/ref: /g).length, 3);
    assert.match(setVersionRef(text, 'cloud', 'release-cloud-20261200-26.12'), /^ {4}ref: release-cloud-20261200-26\.12$/m);
  });

  it('writes the refs of the repositories that the tag does not tag, and drops former ones', () => {
    const changed = setVersionRef(text, 'cloud', 'release-cloud-20261102-26.11', {
      'centreon/centreon-modules': 'release-cloud-20261101-26.11',
    });
    assert.match(
      changed,
      /^ {2}cloud:\n {4}ref: release-cloud-20261102-26\.11\n {4}refs:\n {6}centreon\/centreon-modules: release-cloud-20261101-26\.11 # not tagged by release-cloud-20261102-26\.11\n {4}apis: \[web\]\n {2}saas:/m,
    );
    assert.deepEqual(yaml.load(changed).versions.cloud.refs, { 'centreon/centreon-modules': 'release-cloud-20261101-26.11' });
    // The next release tags both: the refs block goes.
    assert.equal(setVersionRef(changed, 'cloud', 'release-cloud-20261200-26.12'), setVersionRef(text, 'cloud', 'release-cloud-20261200-26.12'));
  });

  it('fails on a documentation without ref, or not in the file', () => {
    assert.throws(() => setVersionRef(text, 'saas', 'x'), /no ref/);
    assert.throws(() => setVersionRef(text, '28.10', 'x'), /no documentation "28.10"/);
  });
});

describe('openapi/sources.yaml and TARGETS', () => {
  const sources = yaml.load(fs.readFileSync(path.join('openapi', 'sources.yaml'), 'utf8'));
  const specFileOf = (api, version) => `centreon-${api}-${version}.json`;
  const produced = new Set(
    Object.entries(sources.versions).flatMap(([version, { apis }]) => apis.map((api) => specFileOf(api, version))),
  );
  const used = new Set(TARGETS.flatMap((target) => target.apis.map(({ spec }) => spec)));

  it('gives each spec of TARGETS a source', () => {
    for (const spec of used) {
      assert.ok(produced.has(spec), `${spec} is published (TARGETS) but not synced (sources.yaml)`);
    }
  });

  it('publishes each synced spec, and commits it', () => {
    for (const spec of produced) {
      assert.ok(used.has(spec), `${spec} is synced (sources.yaml) but never published (TARGETS)`);
      assert.ok(fs.existsSync(path.join('openapi', spec)), `${spec} is missing in openapi/: run pnpm api:sync`);
    }
  });

  it('takes each documentation from a tag of its own release, or a branch', () => {
    for (const [version, { ref, refs = {}, apis }] of Object.entries(sources.versions)) {
      for (const api of apis) {
        assert.ok(sources.apis[api], `${version}: unknown API ${api}`);
      }
      if (apis.every((api) => sources.apis[api].url)) continue; // published spec, no ref
      const repos = new Set(apis.map((api) => sources.apis[api].repo));
      for (const repo of Object.keys(refs)) {
        assert.ok(repos.has(repo), `${version}: refs of ${repo}, which none of its APIs comes from`);
      }
      for (const value of [ref, ...Object.values(refs)]) {
        assert.ok(value, `${version}: no ref`);
        const release = parseReleaseTag(value);
        if (release) {
          assert.equal(release.version, version, `${version}: ref ${value} is a release of ${release.version}`);
        } else {
          assert.doesNotMatch(value, /^release-/, `${version}: ref ${value} is neither a release tag nor a branch`);
        }
      }
    }
  });

  it('gives an API reference to each OnPrem version whose sidebar has one', () => {
    const versions = JSON.parse(fs.readFileSync('versions.json', 'utf8'));
    for (const version of versions) {
      const sidebar = fs.readFileSync(path.join('versioned_sidebars', `version-${version}-sidebars.json`), 'utf8');
      if (!sidebar.includes('api/reference/')) continue;
      assert.ok(sources.versions[version], `${version}: API reference in its sidebar, but not in sources.yaml`);
      assert.ok(
        TARGETS.some((target) => target.version === version),
        `${version}: API reference in its sidebar, but not in TARGETS`,
      );
    }
  });
});
