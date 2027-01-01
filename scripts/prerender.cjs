// Runs after `react-scripts build`. Turns the single build/index.html into one
// static page per language, with the home page already rendered and its own
// title, description, canonical and hreflang tags, and writes sitemap.xml.
// The rendering itself lives in src/seo/prerender.tsx.
process.env.NODE_ENV = 'production';

const fs = require('node:fs/promises');
const path = require('node:path');
const vm = require('node:vm');
const esbuild = require('esbuild');
// Loads .env files the way `react-scripts build` does, so that PUBLIC_URL and
// REACT_APP_SITE_URL have the same values here as in the browser bundle.
const getClientEnvironment = require('react-scripts/config/env');
const paths = require('react-scripts/config/paths');

async function loadRenderer(env) {
  const result = await esbuild.build({
    entryPoints: [path.join(paths.appSrc, 'seo/prerender.tsx')],
    bundle: true,
    write: false,
    platform: 'node',
    format: 'cjs',
    jsx: 'automatic',
    define: Object.fromEntries(
      ['NODE_ENV', 'PUBLIC_URL'].map((key) => [
        `process.env.${key}`,
        JSON.stringify(env[key]),
      ])
    ),
    logLevel: 'warning',
  });
  const module = { exports: {} };
  vm.runInThisContext(
    `(function(module,exports,require){${result.outputFiles[0].text}\n})`,
    { filename: 'prerender.js' }
  )(module, module.exports, require);
  return module.exports;
}

async function main() {
  const env = getClientEnvironment(paths.publicUrlOrPath.slice(0, -1)).raw;
  const siteUrl = (env.REACT_APP_SITE_URL || '').replace(/\/+$/, '');
  if (!/^https?:\/\//.test(siteUrl)) {
    throw new Error('REACT_APP_SITE_URL must be an absolute URL (see .env).');
  }

  const { renderSite } = await loadRenderer(env);
  const template = await fs.readFile(
    path.join(paths.appBuild, 'index.html'),
    'utf8'
  );
  const files = renderSite(template, {
    siteUrl,
    noindex: process.env.SITE_NOINDEX === 'true',
  });
  for (const [name, content] of Object.entries(files)) {
    const file = path.join(paths.appBuild, name);
    await fs.mkdir(path.dirname(file), { recursive: true });
    await fs.writeFile(file, content);
  }
  console.log(`Prerendered ${Object.keys(files).join(', ')}`);
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
