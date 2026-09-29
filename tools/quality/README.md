# Documentation quality checklist

One command checks the documentation sources and the built site: metadata,
content, images, translation, hygiene, SEO, GEO (AI assistants) and page
weight. No dependency beyond Node 22.

```shell
pnpm check:source   # sources only, about 2 seconds
pnpm check          # sources + the existing build/ directory
pnpm check:full     # build first (VERSIONS, PP… read from the environment), then check
```

Options: `--dir <build>` to check another build directory, `--report <dir>`
for the reports (default `.local/quality/`: `report.md` and `report.json`,
with every finding), `--examples <n>` for the examples printed per check.

## What is checked

| Area | Checks |
|---|---|
| Metadata | title, meta description (present, 70 to 160 characters), `doc_type` (present and valid) |
| Content | H1 in the body, skipped heading levels, links to missing Markdown files, outdated content, terms to avoid |
| Images | useful alternative text, missing files, images over 1 MB, animated GIFs |
| Translation | English pages without a French version, French pages without a description |
| Hygiene | BOM, CRLF line endings, private information in tracked files |
| SEO | HTML title (present, length, duplicates), meta description, canonical URL, hreflang, `og:image`, one H1, `lang`, `noindex`, robots.txt, sitemap, 404 page |
| GEO | JSON-LD (present and valid), Markdown version of each page, `llms.txt` files (format, broken links), AI crawlers allowed by robots.txt |
| Performance | HTML pages over 500 KB |

Sources are checked for the current version of each documentation (latest
OnPrem version, Cloud, connectors, Experience Monitoring, Log Management), in
English and French. Thresholds, outdated patterns and the terminology lists
are in [`config.mjs`](config.mjs).

## Baseline: no new debt

The documentation has existing debt (short descriptions, images without
alternative text…). [`baseline.json`](baseline.json) records the current
count of each check. The checklist fails when:

- a check counts **more** problems than in the baseline, or
- a check absent from the baseline finds a problem, or
- a step fails (for example the build).

When debt is paid off, record the new counts so that it cannot come back:

```shell
pnpm check --update-baseline
```

Record the baseline from a build made like the CI one (latest version only):
the counts of the build checks depend on what was built.

## Private information

Tracked files are searched for the strings listed in
`.local/forbidden-patterns.txt` (one per line), a file that is never
committed. Use it for internal addresses or passwords. Without it, the check
is skipped.

## Adding a check

1. Declare it in [`lib/rules.mjs`](lib/rules.mjs) (id, level, category, title).
2. Report findings with `findings.add('<id>', '<file:line>', '<detail>')` in
   [`checks/source.mjs`](checks/source.mjs) or [`checks/build.mjs`](checks/build.mjs).
3. Run `pnpm check --update-baseline` if the check starts with existing debt.

## In CI

The checklist is not run by the CI yet. In a GitHub Actions job, it adds its
report to the run summary (`GITHUB_STEP_SUMMARY`); run it with
`continue-on-error: true` to report without blocking.
