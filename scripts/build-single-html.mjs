import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');
const distDir = path.join(rootDir, 'dist');
const imagesDir = path.join(rootDir, 'src', 'assets', 'images');
const outDir = path.join(rootDir, 'standalone');
const outFile = path.join(outDir, 'index.html');

function optimizeImageToDataUri(filePath) {
  const ext = path.extname(filePath).toLowerCase();
  const mime = ext === '.png' ? 'image/png' : ext === '.webp' ? 'image/webp' : 'image/jpeg';
  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'th-single-'));
  const tmpFile = path.join(tmpDir, path.basename(filePath));

  try {
    execFileSync(
      'convert',
      [filePath, '-resize', '1200x1200>', '-quality', '78', '-strip', tmpFile],
      { stdio: 'ignore' },
    );
    const bytes = fs.readFileSync(tmpFile);
    return `data:${mime};base64,${bytes.toString('base64')}`;
  } catch {
    const bytes = fs.readFileSync(filePath);
    return `data:${mime};base64,${bytes.toString('base64')}`;
  } finally {
    fs.rmSync(tmpDir, { recursive: true, force: true });
  }
}

const distHtmlPath = path.join(distDir, 'index.html');
if (!fs.existsSync(distHtmlPath)) {
  throw new Error('dist/index.html not found. Run "npm run build" first.');
}

let html = fs.readFileSync(distHtmlPath, 'utf8');

// Inline CSS files referenced by Vite
html = html.replace(
  /<link\s+rel="stylesheet"[^>]*href="([^"]+)"[^>]*>/g,
  (_match, href) => {
    const assetPath = path.join(distDir, href.replace(/^\//, ''));
    if (!fs.existsSync(assetPath)) {
      throw new Error(`Missing CSS asset: ${assetPath}`);
    }
    const css = fs.readFileSync(assetPath, 'utf8').replace(/<\/style/gi, '\\3C/style');
    return `<style>${css}</style>`;
  },
);

// Build base64 data URI map for all storefront images
const imageMap = new Map();
if (fs.existsSync(imagesDir)) {
  for (const name of fs.readdirSync(imagesDir)) {
    const fullPath = path.join(imagesDir, name);
    if (fs.statSync(fullPath).isFile()) {
      imageMap.set(`/src/assets/images/${name}`, optimizeImageToDataUri(fullPath));
    }
  }
}

// Inline JS modules referenced by Vite and embed image data URIs
html = html.replace(
  /<script\s+type="module"[^>]*src="([^"]+)"[^>]*><\/script>/g,
  (_match, src) => {
    const assetPath = path.join(distDir, src.replace(/^\//, ''));
    if (!fs.existsSync(assetPath)) {
      throw new Error(`Missing JS asset: ${assetPath}`);
    }
    let js = fs.readFileSync(assetPath, 'utf8');
    for (const [imgPath, dataUri] of imageMap.entries()) {
      js = js.split(imgPath).join(dataUri);
    }
    js = js.replace(/<\/script/gi, '\\x3C/script');
    return `<script type="module">${js}</script>`;
  },
);

fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(outFile, html, 'utf8');

const sizeKb = (Buffer.byteLength(html, 'utf8') / 1024).toFixed(1);
console.log(`Generated standalone/index.html (${sizeKb} KB, ${imageMap.size} images embedded).`);
