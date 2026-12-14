// Dopo la build: mette il testo delle pagine dentro l'HTML (al posto di <!--app-->)
import fs from 'node:fs';
import { render } from './dist-ssr/entry-server.js';

const pagine = [
  ['dist/index.html', 'home'],
  ['dist/caso-portale/index.html', 'caso'],
  ['dist/metodo/index.html', 'metodo'],
  ['dist/in-breve/index.html', 'inbreve'],
  ['dist/privacy/index.html', 'privacy'],
  ['dist/404.html', 'nontrovata'],
];
for (const [file, pagina] of pagine) {
  const html = fs.readFileSync(file, 'utf8');
  if (!html.includes('<!--app-->')) throw new Error(`Segnaposto <!--app--> mancante in ${file}`);
  fs.writeFileSync(file, html.replace('<!--app-->', render(pagina)));
  console.log(`Pagina scritta nell'HTML: ${file}`);
}
