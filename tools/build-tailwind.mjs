import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { compile } from 'tailwindcss';

const toolsDir = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(toolsDir, '..');
const tailwindEntry = fileURLToPath(import.meta.resolve('tailwindcss'));
const tailwindRoot = path.resolve(path.dirname(tailwindEntry), '..');

const extensions = new Set(['.php', '.html', '.js', '.jsx', '.mjs']);
const ignoredDirs = new Set(['.git', 'node_modules', 'vendor', 'PHPMailer']);
const files = [];
async function walk(dir) {
  for (const entry of await fs.readdir(dir, { withFileTypes: true })) {
    if (entry.isDirectory() && ignoredDirs.has(entry.name)) continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) await walk(full);
    else if (extensions.has(path.extname(entry.name).toLowerCase())) files.push(full);
  }
}
await walk(root);

const candidates = new Set();
const tokenRe = /[!A-Za-z0-9_:\-\/\.\[\]%#(),]+/g;
for (const file of files) {
  const text = await fs.readFile(file, 'utf8');
  for (const token of text.match(tokenRe) ?? []) {
    if (token.length > 120 || token.startsWith('http') || token.includes('php')) continue;
    // Build() safely ignores non-Tailwind tokens. Keeping the scanner broad also catches
    // classes created in PHP/JS strings, not only literal class="..." attributes.
    candidates.add(token);
  }
}

const compiler = await compile('@import "tailwindcss";', {
  from: path.join(root, 'tools', 'tailwind.input.css'),
  async loadStylesheet(id, base) {
    const filename = id === 'tailwindcss'
      ? path.join(tailwindRoot, 'index.css')
      : path.resolve(base, id);
    return { content: await fs.readFile(filename, 'utf8'), base: path.dirname(filename) };
  },
});
const css = compiler.build([...candidates].sort());
const out = path.join(root, 'assets', 'css', 'tailwind.css');
await fs.mkdir(path.dirname(out), { recursive: true });
await fs.writeFile(out, css);
console.log(`Research Vault Tailwind: ${candidates.size} candidates -> ${Math.round(css.length / 1024)} KB`);
