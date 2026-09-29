#!/usr/bin/env node
/**
 * Quality checklist of the documentation: sources (metadata, content, images,
 * translation, hygiene), then the built site (SEO, GEO, performance).
 *
 *   node tools/quality/checklist.mjs                 sources + existing build/
 *   node tools/quality/checklist.mjs --build         build first, then check
 *   node tools/quality/checklist.mjs --source-only   sources only (fast)
 *
 * Options:
 *   --dir <path>          build directory to check (default: build)
 *   --report <path>       where to write report.md and report.json
 *                         (default: .local/quality)
 *   --update-baseline     record the current counts as the new baseline
 *   --examples <n>        examples listed per check (default: 5)
 *
 * Exit code 1 when an error-level check fails, or when a warning-level check
 * counts more problems than in tools/quality/baseline.json: existing debt is
 * tolerated, new debt is not. Build options (VERSIONS, PP, CLOUD, BASE_URL…)
 * are read from the environment, as for `pnpm build`.
 */
import fs from 'node:fs';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import config from './config.mjs';
import { RULES, CATEGORIES, Findings } from './lib/rules.mjs';
import { checkSources } from './checks/source.mjs';
import { checkBuild } from './checks/build.mjs';

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(here, '../..');
const baselineFile = path.join(here, 'baseline.json');

// ---------------------------------------------------------------------------
// Options
// ---------------------------------------------------------------------------

const args = process.argv.slice(2);
const flag = (name) => args.includes(name);
const option = (name, fallback) => {
  const index = args.indexOf(name);
  return index >= 0 && args[index + 1] ? args[index + 1] : fallback;
};
const options = {
  build: flag('--build'),
  sourceOnly: flag('--source-only'),
  dir: path.resolve(root, option('--dir', 'build')),
  report: path.resolve(root, option('--report', '.local/quality')),
  updateBaseline: flag('--update-baseline'),
  examples: Number(option('--examples', 5)),
};

const color = process.stdout.isTTY && !process.env.NO_COLOR;
const paint = (code) => (text) => (color ? `\x1b[${code}m${text}\x1b[0m` : text);
const bold = paint('1');
const red = paint('31');
const yellow = paint('33');
const green = paint('32');
const grey = paint('90');
const log = (text = '') => console.log(text);

// ---------------------------------------------------------------------------
// Steps
// ---------------------------------------------------------------------------

const steps = [];
function step(title, run) {
  log(bold(`\n▸ ${title}`));
  const start = Date.now();
  try {
    const summary = run();
    steps.push({ title, ok: true, summary, seconds: (Date.now() - start) / 1000 });
  } catch (error) {
    log(red(`  ${error.message}`));
    steps.push({ title, ok: false, summary: error.message, seconds: (Date.now() - start) / 1000 });
  }
}

const findings = new Findings();
const versions = JSON.parse(fs.readFileSync(path.join(root, 'versions.json'), 'utf8'));

step('Environment', () => {
  const node = process.versions.node;
  log(`  Node ${node}, OnPrem versions ${versions.join(', ')} (latest ${versions[0]})`);
  if (Number(node.split('.')[0]) < 22) throw new Error(`Node 22 or later required (found ${node})`);
  return `Node ${node}`;
});

step('Sources: metadata, content, images, translation, hygiene', () => {
  const count = checkSources({ root, config, findings, versions, log });
  return `${count} pages`;
});

if (options.build) {
  step('Build', () => {
    log(grey(`  docusaurus build --out-dir ${path.relative(root, options.dir)}`));
    const result = spawnSync('npx', ['--yes', 'pnpm@10', 'docusaurus', 'build', '--out-dir', options.dir], {
      cwd: root,
      stdio: 'inherit',
      env: { ...process.env, NODE_OPTIONS: process.env.NODE_OPTIONS ?? '--max_old_space_size=16000' },
    });
    if (result.status !== 0) throw new Error('The build failed (broken links or build error, see above)');
    return 'ok';
  });
}

if (!options.sourceOnly) {
  step('Built site: SEO, GEO, performance', () => {
    const count = checkBuild({ dir: options.dir, config, findings, log });
    return `${count} pages`;
  });
}

// ---------------------------------------------------------------------------
// Results
// ---------------------------------------------------------------------------

const baseline = fs.existsSync(baselineFile) ? JSON.parse(fs.readFileSync(baselineFile, 'utf8')) : {};
const counts = findings.counts();
const checkedBuild = !options.sourceOnly;

const results = Object.entries(RULES)
  .filter(([id]) => checkedBuild || !isBuildRule(id))
  .map(([id, rule]) => {
    const count = counts[id];
    const allowed = baseline[id] ?? 0;
    let status = 'pass';
    if (count > 0) {
      if (rule.level === 'info') status = 'info';
      else status = count > allowed ? 'fail' : 'debt';
    }
    return { id, ...rule, count, allowed, status, examples: findings.items.get(id) };
  });

function isBuildRule(id) {
  return /^(seo|geo|perf)\./.test(id);
}

const failed = results.filter((r) => r.status === 'fail');
const stepFailed = steps.filter((s) => !s.ok);
const summary = `${results.filter((r) => r.status === 'pass').length} passed, ${
  results.filter((r) => r.status === 'debt').length
} within baseline, ${failed.length} failed`;

log(bold('\n▸ Checklist'));
for (const category of CATEGORIES) {
  const rows = results.filter((r) => r.category === category);
  if (!rows.length) continue;
  log(bold(`\n  ${category}`));
  for (const r of rows) {
    const mark = {
      pass: green('✓'),
      info: grey('i'),
      debt: yellow('~'),
      fail: red('✗'),
    }[r.status];
    const delta = r.status === 'fail' && r.allowed ? red(` (baseline ${r.allowed})`) : '';
    const count = r.count ? ` ${r.count}` : '';
    log(`  ${mark} ${r.title}${count}${delta}`);
    if (r.status === 'fail') {
      for (const e of r.examples.slice(0, options.examples)) log(grey(`      ${e.where}${e.detail ? `  ${e.detail}` : ''}`));
    }
  }
}

// Reports
fs.mkdirSync(options.report, { recursive: true });
fs.writeFileSync(
  path.join(options.report, 'report.json'),
  JSON.stringify({ date: new Date().toISOString(), steps, results }, null, 2),
);
fs.writeFileSync(path.join(options.report, 'report.md'), markdownReport());

if (options.updateBaseline) {
  const next = Object.fromEntries(
    results.filter((r) => r.level !== 'info' && r.count > 0).map((r) => [r.id, r.count]),
  );
  // Keep the build counts when only the sources were checked
  if (!checkedBuild) {
    for (const [id, count] of Object.entries(baseline)) if (isBuildRule(id)) next[id] = count;
  }
  fs.writeFileSync(baselineFile, `${JSON.stringify(next, null, 2)}\n`);
  log(green(`\nBaseline updated: ${path.relative(root, baselineFile)}`));
}

log(`\n${bold('Result:')} ${failed.length || stepFailed.length ? red(summary) : green(summary)}`);
log(grey(`Report: ${path.relative(root, path.join(options.report, 'report.md'))}`));

// GitHub Actions job summary
if (process.env.GITHUB_STEP_SUMMARY) {
  fs.appendFileSync(process.env.GITHUB_STEP_SUMMARY, markdownReport());
}

process.exit(failed.length || stepFailed.length ? (options.updateBaseline ? 0 : 1) : 0);

function markdownReport() {
  const icon = { pass: '✅', info: 'ℹ️', debt: '🟡', fail: '❌' };
  const lines = [
    '# Documentation quality checklist',
    '',
    `${new Date().toISOString().slice(0, 16).replace('T', ' ')} UTC · ${summary}`,
    '',
    '| Step | Result | Time |',
    '|---|---|---|',
    ...steps.map((s) => `| ${s.title} | ${s.ok ? '✅' : '❌'} ${s.summary ?? ''} | ${s.seconds.toFixed(1)} s |`),
    '',
  ];
  for (const category of CATEGORIES) {
    const rows = results.filter((r) => r.category === category);
    if (!rows.length) continue;
    lines.push(`## ${category}`, '', '| | Check | Count | Baseline |', '|---|---|---|---|');
    for (const r of rows) lines.push(`| ${icon[r.status]} | ${r.title} | ${r.count} | ${r.level === 'info' ? '' : r.allowed} |`);
    lines.push('');
    for (const r of rows.filter((row) => row.count > 0 && row.status !== 'pass')) {
      lines.push(`<details><summary>${r.title} (${r.count})</summary>`, '');
      for (const e of r.examples.slice(0, 50)) lines.push(`- \`${e.where}\`${e.detail ? ` ${e.detail}` : ''}`);
      if (r.count > 50) lines.push(`- … and ${r.count - 50} more (see report.json)`);
      lines.push('', '</details>', '');
    }
  }
  return `${lines.join('\n')}\n`;
}
