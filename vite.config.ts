import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import {readFileSync} from 'fs';
import path from 'path';
import {defineConfig} from 'vite';

/** The page without JavaScript says the same as the page with it. */
const facts = () => ({
  name: 'facts-in-html',
  transformIndexHtml(html: string) {
    const {version, agents, languages, platforms} = JSON.parse(readFileSync(path.resolve(__dirname, 'src/facts.json'), 'utf8'));
    return html
      .replaceAll('{{version}}', version)
      .replaceAll('{{constraint}}', version.split('.').slice(0, 2).join('.'))
      .replaceAll('{{platforms}}', platforms.map((platform: {name: string}) => platform.name).join(', '))
      .replaceAll('{{agents}}', agents.join(', '))
      .replaceAll('{{languages}}', languages.slice(0, -1).map((row: string[]) => row[0]).join(', '));
  },
});

export default defineConfig(() => {
  const repositoryName = process.env.GITHUB_REPOSITORY?.split('/')[1];
  const base = process.env.GITHUB_ACTIONS === 'true' && repositoryName ? `/${repositoryName}/` : '/';

  return {
    base,
    plugins: [facts(), react(), tailwindcss()],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    server: {
      // HMR can be disabled via DISABLE_HMR for automated editing sessions.
      // Do not modify—file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
