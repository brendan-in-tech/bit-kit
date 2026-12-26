import { defineConfig } from 'vite';
import { APP_NAME, renderAppName } from './src/config.ts';

export default defineConfig({
  plugins: [
    {
      name: 'app-name',
      transformIndexHtml: (html) => renderAppName(html, APP_NAME),
    },
  ],
});
