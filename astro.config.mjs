import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import react from '@astrojs/react';
import sitemap from '@astrojs/sitemap';
import { readdir, readFile, rm } from 'node:fs/promises';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

// Icons render to static SVG on the server, so the React client runtime ships only when a page hydrates an island.
const pruneUnusedScripts = {
  name: 'prune-unused-scripts',
  hooks: {
    'astro:build:done': async ({ dir, logger }) => {
      const root = fileURLToPath(dir);
      const files = await readdir(root, { recursive: true });
      const texts = await Promise.all(files.filter((f) => /\.(html|js|json|css)$/.test(f)).map(async (f) => [f, await readFile(join(root, f), 'utf8')]));
      for (const [file] of texts.filter(([f]) => /^_astro[\\/].+\.js$/.test(f))) {
        const name = file.split(/[\\/]/).pop();
        if (!texts.some(([other, text]) => other !== file && text.includes(name))) {
          await rm(join(root, file));
          logger.info(`removed unused ${name}`);
        }
      }
    },
  },
};

const redirects = ['/samples/', '/production/security-networking/', '/production/identity-access/', '/production/data-residency/', '/production/governance-risk/'];

export default defineConfig({
  site: 'https://dhangerkapil.github.io',
  base: '/ai-for-fsi/',
  output: 'static',
  trailingSlash: 'always',
  // Redirect pages (meta refresh, noindex) stay out of the sitemap.
  integrations: [react(), mdx(), sitemap({ filter: (page) => !redirects.some((r) => page.endsWith(r)) }), pruneUnusedScripts],
});
