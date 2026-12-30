import { readFile, writeFile } from 'node:fs/promises';
import { render } from '../dist-server/entry-server.js';

const htmlPath = new URL('../dist/index.html', import.meta.url);

async function prerender() {
  const template = await readFile(htmlPath, 'utf8');
  const appHtml = render();

  const rootPlaceholder = '<div id="root"></div>';

  if (!template.includes(rootPlaceholder)) {
    throw new Error('Root placeholder not found in index.html');
  }

  if (!/<h1(?:\s|>)/i.test(appHtml)) {
    throw new Error('H1 heading not found in rendered HTML');
  }

  const finalHtml = template.replace(
    rootPlaceholder,
    () => `<div id="root">${appHtml}</div>`
  );

  await writeFile(htmlPath, finalHtml, 'utf8');

  console.log('Static pre-rendering completed successfully.');
  console.log('H1 heading verified in generated HTML.');
}

prerender().catch((error) => {
  console.error('Pre-rendering failed:', error);
  process.exit(1);
});