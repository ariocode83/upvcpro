// @ts-check
import { defineConfig } from 'astro/config';
import react from '@astrojs/react';

import cloudflare from "@astrojs/cloudflare";

export default defineConfig({
  output: 'static',
  integrations: [react()],
  site: 'https://upvcpro.id',
  adapter: cloudflare()
});