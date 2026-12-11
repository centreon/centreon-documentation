/**
 * Release tags of the product repositories, and the ref of a documentation in
 * openapi/sources.yaml. Used by `pnpm api:sync --tag <tag>` (sync.mjs).
 *
 * The release workflow of centreon (release-new.yml) pushes the tag to the
 * repositories it releases (centreon, centreon-modules):
 *   release-onprem-<YYYYMMNN>-<X.Y>    OnPrem release of version X.Y
 *   release-cloud-<YYYYMMNN>-<YY.MM>   Cloud release
 * YYYYMMNN is the year, the month and the number of the release in the month
 * (00 for the first one): it orders the releases of a version.
 */

import yaml from 'js-yaml';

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
 * What a release tag changes in the documentation of its version. Each
 * repository of its APIs takes the tag when it has it and is not at a more
 * recent release already; the others keep their ref. hasTag(repo) says
 * whether a repository has the tag (it may throw).
 *
 * Returns { ref, refs, taking, keeping } for setVersionRef, or null when no
 * repository takes the tag (a late or repeated dispatch). Throws when no
 * repository has the tag, or when a repository without it would stay on a
 * branch while the documentation is released.
 */
export function planRelease(sources, release, hasTag) {
  const entry = sources.versions[release.version];
  const repos = [];
  for (const api of entry.apis) {
    if (!sources.apis[api]) throw new Error(`${release.version}: unknown API ${api}`);
    const { repo } = sources.apis[api];
    if (repo && !repos.includes(repo)) repos.push(repo);
  }
  if (repos.length === 0) throw new Error(`${release.version} takes no spec from a repository`);

  const tagged = repos.filter((repo) => hasTag(repo));
  if (tagged.length === 0) throw new Error(`no tag ${release.tag} in ${repos.join(', ')}`);
  const taking = tagged.filter((repo) => !isNewerRelease(refOf(entry, repo), release.tag));
  if (taking.length === 0) return null;

  const ref = isNewerRelease(entry.ref, release.tag) ? entry.ref : release.tag;
  const refs = {};
  for (const repo of repos) {
    const repoRef = taking.includes(repo) ? release.tag : refOf(entry, repo);
    if (repoRef === ref) continue;
    if (!parseReleaseTag(repoRef)) {
      throw new Error(`${repo} has no tag ${release.tag} and would stay on ${repoRef}: tag it, or sync by hand`);
    }
    refs[repo] = repoRef;
  }
  return { ref, refs, taking, keeping: repos.filter((repo) => !taking.includes(repo)) };
}

/**
 * The text of sources.yaml with the ref of a documentation set to ref, and
 * its `refs` (repository: ref, for the repositories not at ref) set to refs.
 * Only the value of its `ref:` line and its `refs:` block change: the
 * comments and the layout of the file are kept. Throws when the result does
 * not read back as asked (a layout it does not handle).
 */
export function setVersionRef(text, version, ref, refs = {}) {
  const lines = text.split('\n');
  const keys = [`  "${version}":`, `  '${version}':`, `  ${version}:`];
  const versionsAt = lines.findIndex((line) => /^versions:\s*(#.*)?$/.test(line));
  const start = versionsAt === -1 ? -1 : lines.findIndex((line, index) => index > versionsAt && keys.includes(line.trimEnd()));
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
    entry[refAt].replace(/^( {4}ref:\s*)[^\s#]*/, `$1${ref}`),
    ...(repos.length > 0 ? ['    refs:', ...repos.map((repo) => `      ${repo}: ${refs[repo]} # not tagged by ${ref}`)] : []),
  );
  const result = [...lines.slice(0, start + 1), ...entry, ...lines.slice(end)].join('\n');

  let written;
  try {
    written = yaml.load(result).versions[version];
  } catch (error) {
    throw new Error(`cannot rewrite the ref of "${version}" in sources.yaml: ${error.message}`);
  }
  const writtenRefs = written.refs ?? {};
  if (
    written.ref !== ref ||
    Object.keys(writtenRefs).length !== repos.length ||
    repos.some((repo) => writtenRefs[repo] !== refs[repo])
  ) {
    throw new Error(`cannot rewrite the ref of "${version}" in sources.yaml: unexpected layout`);
  }
  return result;
}
