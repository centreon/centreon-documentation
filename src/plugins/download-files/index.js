/**
 * Files offered for download from the docs (centreon.cnf, view_creation.sql...),
 * linked as <a href={require('../assets/.../centreon.cnf').default} download>.
 *
 * Docusaurus only copies a few file types required from a page (pdf, docx,
 * xlsx, zip, rar): other ones are parsed as JavaScript and break the build.
 * This plugin copies the extensions below the same way, to
 * assets/files/<name>-<hash>.<ext>, with Docusaurus' own file loader.
 * Add an extension here before linking to a new type of file.
 */
const { createRequire } = require('module');

const EXTENSIONS = ['cnf', 'sql'];

// @docusaurus/utils is a dependency of the core, not of the site.
const { getFileLoaderUtils } = createRequire(
  require.resolve('@docusaurus/core/package.json'),
)('@docusaurus/utils');

module.exports = function downloadFilesPlugin() {
  return {
    name: 'download-files',

    configureWebpack(config, isServer) {
      const { loaders } = getFileLoaderUtils(isServer);
      return {
        module: {
          rules: [
            {
              test: new RegExp(`\\.(?:${EXTENSIONS.join('|')})$`, 'i'),
              use: [loaders.file({ folder: 'files' })],
            },
          ],
        },
      };
    },
  };
};
