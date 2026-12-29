import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://www.bluexiii.com',
  output: 'static',
  base: '/acdl',
  trailingSlash: 'always',
  build: { format: 'directory' },
  server: { port: 4330 },
  markdown: {
    syntaxHighlight: false,
  },
});
