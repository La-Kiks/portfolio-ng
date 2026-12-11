/*
 * Prints cv/cv.html to PDF with Chrome: npm run cv
 * While the page still holds a <mark> to fill in, it only writes a draft next to the source.
 * Set CHROME to the browser's path if it isn't in the default Windows location.
 */
import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { fileURLToPath, pathToFileURL } from 'node:url';

const path = (relative) => fileURLToPath(new URL(relative, import.meta.url));
const chrome = process.env.CHROME ?? 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const source = path('../cv/cv.html');
const draft = readFileSync(source, 'utf8').includes('<mark>');
const output = path(
  draft ? '../cv/CV-brouillon.pdf' : '../public/files/CV-Audroin-Kilian-2026-FR.pdf',
);

execFileSync(chrome, [
  '--headless',
  '--no-pdf-header-footer',
  `--print-to-pdf=${output}`,
  pathToFileURL(source).href,
]);
console.log(draft ? `Draft, some parts are left to fill in: ${output}` : output);
