// @ts-check
import { defineConfig } from 'astro/config';

// Le site est servi sur https://nouster.github.io/EPSI-Gone/
// SITE_BASE permet de changer de chemin (domaine perso → "/").
export default defineConfig({
  site: process.env.SITE_URL ?? 'https://nouster.github.io',
  base: process.env.SITE_BASE ?? '/EPSI-Gone',
  trailingSlash: 'always',
  build: { format: 'directory' },
});
