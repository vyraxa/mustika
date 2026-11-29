const fs = require('fs');
const path = require('path');
const https = require('https');

const baseUrl = 'https://www.figma.com/api/mcp/asset/5a85b498-81d5-4cf9-9352-75f06900a533';
const assets = [
  { url: `${baseUrl}/ba293.png`, dest: 'gallery-serimpi.png' },
  { url: `${baseUrl}/722b7.png`, dest: 'gallery-legong.png' },
  { url: `${baseUrl}/8195b.png`, dest: 'gallery-kontemporer.png' },
  { url: `${baseUrl}/1c0ca.png`, dest: 'gallery-practice.png' },
  { url: `${baseUrl}/e4a1c.png`, dest: 'gallery-kidung.png' },
  { url: `${baseUrl}/87a92.png`, dest: 'gallery-costume.png' },
  { url: `${baseUrl}/aedcc.svg`, dest: 'icon-gallery-expand.svg' },
  { url: `${baseUrl}/58e1a.svg`, dest: 'gallery-corner-ornament.svg' },
  { url: `${baseUrl}/00da5.svg`, dest: 'gallery-emblem-art.svg' },
];

const targetDir = path.join(__dirname, '..', 'assets');
if (!fs.existsSync(targetDir)) {
  fs.mkdirSync(targetDir, { recursive: true });
}

function download(url, destPath) {
  return new Promise((resolve, reject) => {
    https.get(url, (res) => {
      if (res.statusCode >= 300 && res.statusCode < 400 && res.headers.location) {
        return download(res.headers.location, destPath).then(resolve).catch(reject);
      }
      if (res.statusCode !== 200) {
        return reject(new Error(`Failed to download ${url}: status code ${res.statusCode}`));
      }
      const file = fs.createWriteStream(destPath);
      res.pipe(file);
      file.on('finish', () => {
        file.close(() => resolve(destPath));
      });
      file.on('error', (err) => {
        fs.unlink(destPath, () => {});
        reject(err);
      });
    }).on('error', reject);
  });
}

async function main() {
  for (const asset of assets) {
    const destPath = path.join(targetDir, asset.dest);
    try {
      console.log(`Downloading ${asset.dest}...`);
      await download(asset.url, destPath);
      console.log(`Saved ${asset.dest}`);
    } catch (e) {
      console.error(`Error downloading ${asset.dest}:`, e.message);
    }
  }
}

main();
