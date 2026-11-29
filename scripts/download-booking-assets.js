const fs = require('fs');
const path = require('path');
const https = require('https');

const baseUrl = 'https://www.figma.com/api/mcp/asset/5f84c1da-1b7e-4cd4-81b9-9c1de30474c9';
const assets = [
  { url: `${baseUrl}/7dfbb.png`, dest: 'booking-reog.png' },
  { url: `${baseUrl}/a095a.png`, dest: 'booking-footer-logo.png' },
  { url: `${baseUrl}/2ec86.svg`, dest: 'icon-select-arrow.svg' },
  { url: `${baseUrl}/d7e61.svg`, dest: 'icon-event-festival.svg' },
  { url: `${baseUrl}/d1fe5.svg`, dest: 'icon-event-wedding.svg' },
  { url: `${baseUrl}/97fb1.svg`, dest: 'icon-event-instansi.svg' },
  { url: `${baseUrl}/ad7a8.svg`, dest: 'icon-event-perayaan.svg' },
  { url: `${baseUrl}/04d7e.svg`, dest: 'icon-event-sekolah.svg' },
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
