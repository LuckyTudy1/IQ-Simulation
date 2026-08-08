// @ts-check
import { defineConfig } from 'astro/config';

import { business } from './src/data/business.ts';

export default defineConfig({
  site: business.siteUrl,
  output: 'static',
  compressHTML: true,
  build: {
    // One asset directory keeps the deploy tidy on static hosts.
    assets: 'assets',
    inlineStylesheets: 'auto',
  },
  devToolbar: {
    enabled: false,
  },
});
