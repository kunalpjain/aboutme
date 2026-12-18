// Ship the complete portfolio to link previews and readers without JavaScript.
import { build } from 'esbuild';
import { readFile, writeFile, unlink } from 'node:fs/promises';
import { renderToString } from 'react-dom/server';
import { createElement } from 'react';
const outfile = './build/.render.mjs';
await build({
  entryPoints: ['src/App.tsx'],
  bundle: true,
  platform: 'node',
  format: 'esm',
  packages: 'external',
  jsx: 'automatic',
  outfile,
});
try {
  const { default: App } = await import(outfile);
  const html = await readFile('build/index.html', 'utf8');
  const slot = '<div id="root"></div>';
  if (!html.includes(slot)) throw new Error('Missing app mount');
  await writeFile(
    'build/index.html',
    html.replace(slot, () => '<div id="root">' + renderToString(createElement(App)) + '</div>'),
  );
} finally {
  await unlink(outfile);
}
