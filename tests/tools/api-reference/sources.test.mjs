// Tests of the sources of the API reference: the release tags of
// `pnpm api:sync --tag` (tools/api-reference/release-tag.mjs), and the
// agreement between openapi/sources.yaml, TARGETS (tools/api-reference/apis.mjs),
// the specs of openapi/ and the sidebars. Run with: pnpm test

import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { describe, it } from 'node:test';

import yaml from 'js-yaml';

import { TARGETS } from '../../../tools/api-reference/apis.mjs';
import { isNewerRelease, parseReleaseTag, planRelease, setVersionRef } from '../../../tools/api-reference/release-tag.mjs';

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
    assert.equal(isNewerRelease('release-cloud-20261200-26.12', 'release-cloud-20261102-26.11'), true);
    assert.equal(isNewerRelease('release-cloud-20261200-26.12', 'release-onprem-20261100-26.10'), false);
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
    assert.equal(
      setVersionRef(text, '27.10', 'release-onprem-20271000-27.10'),
      text.replace('ref: develop', 'ref: release-onprem-20271000-27.10'),
    );
    assert.equal(
      setVersionRef(text, 'cloud', 'release-cloud-20261200-26.12'),
      text.replace('ref: release-cloud-20261100-26.11 # last', 'ref: release-cloud-20261200-26.12 # last'),
    );
  });

  it('looks for the documentation in versions only', () => {
    const clash = text.replace('apis:\n  web:', 'apis:\n  cloud:\n    repo: x/y\n  web:');
    assert.equal(
      setVersionRef(clash, 'cloud', 'release-cloud-20261200-26.12'),
      clash.replace('ref: release-cloud-20261100-26.11', 'ref: release-cloud-20261200-26.12'),
    );
  });

  it('fails on a layout it cannot rewrite', () => {
    const flow = text.replace('    apis: [web]\n  saas:', '    refs: { centreon/centreon-modules: release-cloud-20261000-26.10 }\n    apis: [web]\n  saas:');
    assert.throws(() => setVersionRef(flow, 'cloud', 'release-cloud-20261200-26.12'), /cannot rewrite the ref of "cloud"/);
  });

  it('rewrites openapi/sources.yaml as it is', () => {
    const real = fs.readFileSync(path.join('openapi', 'sources.yaml'), 'utf8');
    for (const [version, { ref, refs }] of Object.entries(yaml.load(real).versions)) {
      if (!ref) continue;
      assert.equal(setVersionRef(real, version, ref, refs), real, version);
    }
  });

  it('writes the refs of the repositories that the tag does not tag, and drops former ones', () => {
    const changed = setVersionRef(text, 'cloud', 'release-cloud-20261102-26.11', {
      'centreon/centreon-modules': 'release-cloud-20261101-26.11',
    });
    assert.match(
      changed,
      /^ {2}cloud:\n {4}ref: release-cloud-20261102-26\.11 # last Cloud release\n {4}refs:\n {6}centreon\/centreon-modules: release-cloud-20261101-26\.11 # not tagged by release-cloud-20261102-26\.11\n {4}apis: \[web\]\n {2}saas:/m,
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

describe('planRelease', () => {
  const sourcesWith = (cloud) => ({
    apis: { web: { repo: 'centreon/centreon' }, bam: { repo: 'centreon/centreon-modules' }, lm: { url: 'https://x' } },
    versions: { cloud: { apis: ['web', 'bam', 'lm'], ...cloud }, '27.10': { ref: 'develop', apis: ['web', 'bam'] } },
  });
  const tags = (...repos) => (repo) => repos.includes(repo);
  const tag = (name) => parseReleaseTag(name);
  const t00 = 'release-cloud-20261200-26.12';
  const t01 = 'release-cloud-20261201-26.12';
  const t02 = 'release-cloud-20261202-26.12';

  it('moves every repository with the tag to it', () => {
    assert.deepEqual(planRelease(sourcesWith({ ref: t00 }), tag(t01), tags('centreon/centreon', 'centreon/centreon-modules')), {
      ref: t01,
      refs: {},
      taking: ['centreon/centreon', 'centreon/centreon-modules'],
      keeping: [],
    });
  });

  it('keeps the ref of a repository without the tag, across releases', () => {
    const first = planRelease(sourcesWith({ ref: t00 }), tag(t01), tags('centreon/centreon'));
    assert.deepEqual(first.refs, { 'centreon/centreon-modules': t00 });
    assert.deepEqual(first.keeping, ['centreon/centreon-modules']);
    const second = planRelease(sourcesWith({ ref: first.ref, refs: first.refs }), tag(t02), tags('centreon/centreon'));
    assert.deepEqual(second, { ref: t02, refs: { 'centreon/centreon-modules': t00 }, taking: ['centreon/centreon'], keeping: ['centreon/centreon-modules'] });
  });

  it('compares a late tag with the ref of each repository', () => {
    const late = planRelease(sourcesWith({ ref: t02, refs: { 'centreon/centreon': t00 } }), tag(t01), tags('centreon/centreon'));
    assert.deepEqual(late, { ref: t02, refs: { 'centreon/centreon': t01 }, taking: ['centreon/centreon'], keeping: ['centreon/centreon-modules'] });
    assert.equal(planRelease(sourcesWith({ ref: t02 }), tag(t01), tags('centreon/centreon', 'centreon/centreon-modules')), null);
  });

  it('fails when no repository has the tag', () => {
    assert.throws(() => planRelease(sourcesWith({ ref: t00 }), tag(t01), tags()), /no tag release-cloud-20261201-26\.12/);
  });

  it('never leaves a repository on a branch next to a release tag', () => {
    const sources = sourcesWith({ ref: t00 });
    assert.throws(
      () => planRelease(sources, tag('release-onprem-20271000-27.10'), tags('centreon/centreon')),
      /centreon\/centreon-modules has no tag release-onprem-20271000-27\.10 and would stay on develop/,
    );
  });

  it('asks only the repositories of the documentation, and lets their errors through', () => {
    const asked = [];
    planRelease(sourcesWith({ ref: t00 }), tag(t01), (repo) => asked.push(repo) > 0);
    assert.deepEqual(asked, ['centreon/centreon', 'centreon/centreon-modules']);
    assert.throws(
      () =>
        planRelease(sourcesWith({ ref: t00 }), tag(t01), () => {
          throw new Error('network');
        }),
      /network/,
    );
  });
});

describe('pnpm api:sync arguments', () => {
  const sync = (...args) => spawnSync(process.execPath, ['tools/api-reference/sync.mjs', ...args], { encoding: 'utf8' });

  it('rejects what it cannot do, before any sync', () => {
    for (const [args, message] of [
      [['--chek'], /unknown option: --chek/],
      [['99.99'], /unknown version: 99\.99/],
      [['--tag', 'develop'], /not a release tag/],
      [['--tag'], /not a release tag/],
      [['--tag=release-onprem-20261101-26.10', '26.10'], /give no version with it/],
      [['--tag', 'release-onprem-20261100-23.04'], /release of 23\.04, which is not in/],
    ]) {
      const { status, stderr } = sync(...args);
      assert.equal(status, 1, args.join(' '));
      assert.match(stderr, message, args.join(' '));
    }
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
