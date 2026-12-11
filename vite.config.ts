import { defineConfig } from 'vite';
import { readFileSync } from 'node:fs';

const games: Record<string, string> = {
  expedition: 'expedition',
  'fabrica-de-tonicos': 'factory',
};

export default defineConfig({
  base: './',
  plugins: [
    {
      name: 'game-entries',
      transformIndexHtml: {
        order: 'pre',
        handler(html) {
          // Pages serves the checked-in bundles. Vite always loads the editable source.
          for (const [page, game] of Object.entries(games)) {
            html = html.replace('./published/' + page + '.js', './src/games/' + game + '/game.js');
          }
          return html;
        },
      },
    },
  ],
  server: { watch: { ignored: ['**/test-results/**', '**/playwright-report/**', '**/published/**'] } },
  build: {
    rollupOptions: {
      input: ['index.html', ...Object.keys(games).map((key) => key + '.html')],
      output: {
        entryFileNames: 'published/[name].js',
        chunkFileNames: 'published/[name].js',
        banner: (chunk) =>
          chunk.isEntry ? '' : '/*!\n' + readFileSync('node_modules/three/LICENSE', 'utf8').trim() + '\n*/',
      },
    },
  },
});
