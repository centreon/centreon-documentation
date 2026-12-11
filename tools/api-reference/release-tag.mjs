/**
 * Release tags of the product repositories, and the ref of a documentation in
 * openapi/sources.yaml. Used by `pnpm api:sync --tag <tag>` (sync.mjs).
 *
 * The release workflow of centreon (release-new.yml) pushes the same tag to
 * centreon and centreon-modules:
 *   release-onprem-<YYYYMMNN>-<X.Y>    OnPrem release of version X.Y
 *   release-cloud-<YYYYMMNN>-<YY.MM>   Cloud release
 * YYYYMMNN is the year, the month and the number of the release in the month
 * (00 for the first one): it orders the releases of a version.
 */

const RELEASE_TAG = /^release-(onprem|cloud)-(\d{8})-(\d{2}\.\d{2})$/;

/**
 * { tag, scope, number, major, version } of a release tag, or null when it is
 * not one. version is the key of the documentation in sources.yaml: the
 * OnPrem version, or "cloud".
 */
export function parseReleaseTag(tag) {
  const match = RELEASE_TAG.exec(typeof tag === 'string' ? tag : '');
  if (!match) return null;
  const [, scope, number, major] = match;
  return { tag, scope, number, major, version: scope === 'cloud' ? 'cloud' : major };
}

/**
 * True when ref, the current ref of a documentation, is a release tag of the
 * same scope that is more recent than tag: syncing tag would go back in time
 * (a late or repeated dispatch). A branch (develop) is never more recent.
 */
export function isNewerRelease(ref, tag) {
  const current = parseReleaseTag(ref);
  const next = parseReleaseTag(tag);
  return Boolean(current && next && current.scope === next.scope && current.number > next.number);
}

/**
 * Ref of a repository for a documentation of sources.yaml: its own ref in
 * `refs` when the last release did not tag it, or the ref of the
 * documentation.
 */
export const refOf = (entry, repo) => entry.refs?.[repo] ?? entry.ref;

/**
 * The text of sources.yaml with the ref of a documentation set to ref, and
 * its `refs` (repository: ref, for the repositories that ref does not tag)
 * set to refs. Only the `ref:` line and the `refs:` block of that
 * documentation change: the comments and the layout of the file are kept.
 */
export function setVersionRef(text, version, ref, refs = {}) {
  const lines = text.split('\n');
  const keys = [`  "${version}":`, `  '${version}':`, `  ${version}:`];
  const start = lines.findIndex((line) => keys.includes(line.trimEnd()));
  if (start === -1) {
    throw new Error(`no documentation "${version}" in versions of sources.yaml`);
  }
  // End of the entry: the next documentation, or the next top-level key.
  let end = start + 1;
  while (end < lines.length && !(/^ {0,2}\S/.test(lines[end]) && !/^\s*#/.test(lines[end]))) end += 1;
  const entry = lines.slice(start + 1, end);

  // Former refs block: its key and the lines indented below it.
  const refsAt = entry.findIndex((line) => /^ {4}refs:\s*(#.*)?$/.test(line));
  if (refsAt !== -1) {
    let refsEnd = refsAt + 1;
    while (refsEnd < entry.length && /^ {6,}\S/.test(entry[refsEnd])) refsEnd += 1;
    entry.splice(refsAt, refsEnd - refsAt);
  }

  const refAt = entry.findIndex((line) => /^ {4}ref:/.test(line));
  if (refAt === -1) {
    throw new Error(`documentation "${version}" of sources.yaml has no ref`);
  }
  const repos = Object.keys(refs).sort();
  entry.splice(
    refAt,
    1,
    `    ref: ${ref}`,
    ...(repos.length > 0 ? ['    refs:', ...repos.map((repo) => `      ${repo}: ${refs[repo]} # not tagged by ${ref}`)] : []),
  );
  return [...lines.slice(0, start + 1), ...entry, ...lines.slice(end)].join('\n');
}
