import { defineConfig } from 'astro/config';
import { siteOrigin } from './src/lib/site.js';

export default defineConfig({ output: 'static', trailingSlash: 'always', site: siteOrigin });
