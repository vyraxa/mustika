const fs = require('fs');
const path = require('path');
const https = require('https');

const baseUrl = 'https://www.figma.com/api/mcp/asset/68dbe7b0-2e0f-490b-9d50-cdf5fc430e77';
const assets = [
  { url: `${baseUrl}/27480.png`, dest: 'pattern-texture.png' },
  { url: `${baseUrl}/3c186.png`, dest: 'profile-history.png' },
  { url: `${baseUrl}/112b5.png`, dest: 'profile-hero-banner.png' },
  { url: `${baseUrl}/1ec86.png`, dest: 'dance-legong.png' },
  { url: `${baseUrl}/17212.png`, dest: 'dance-joko-lodro.png' },
  { url: `${baseUrl}/73206.png`, dest: 'dance-jathilan.png' },
  { url: `${baseUrl}/10eb4.png`, dest: 'music-gamelan-jawa.png' },
  { url: `${baseUrl}/350fc.png`, dest: 'music-gamelan-bali.png' },
  { url: `${baseUrl}/6b2e3.png`, dest: 'music-angklung.png' },
  { url: `${baseUrl}/b42e6.png`, dest: 'instructor-sekar.png' },
  { url: `${baseUrl}/77cce.png`, dest: 'instructor-gatot.png' },
  { url: `${baseUrl}/0b9a3.png`, dest: 'instructor-kirti.png' },
  { url: `${baseUrl}/cc58f.png`, dest: 'instructor-bayu.png' },
  { url: `${baseUrl}/3a65e.svg`, dest: 'divider-ornament.svg' },
  { url: `${baseUrl}/29212.svg`, dest: 'icon-arrow-slider.svg' },
  { url: `${baseUrl}/77818.svg`, dest: 'brand-logo.svg' },
  { url: `${baseUrl}/fa190.svg`, dest: 'icon-social-1.svg' },
  { url: `${baseUrl}/66660.svg`, dest: 'icon-social-2.svg' },
  { url: `${baseUrl}/a7c37.svg`, dest: 'icon-social-3.svg' },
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
