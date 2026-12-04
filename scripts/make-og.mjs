// Generates public/og.png (1200x630) for social cards. Run once locally: `npm run og`.
// (Not part of the CI build: it needs system fonts, which CodeBuild images may lack.)
import sharp from 'sharp';
import { writeFileSync } from 'node:fs';

const svg = `
<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <defs>
    <radialGradient id="g" cx="85%" cy="0%" r="70%"><stop offset="0" stop-color="#5eead4" stop-opacity="0.22"/><stop offset="1" stop-color="#0a0e14" stop-opacity="0"/></radialGradient>
  </defs>
  <rect width="1200" height="630" fill="#0a0e14"/><rect width="1200" height="630" fill="url(#g)"/>
  <rect x="40" y="40" width="1120" height="550" rx="24" fill="none" stroke="#1f2a38" stroke-width="2"/>
  <text x="90" y="130" font-family="Menlo, Courier New, monospace" font-size="26" fill="#5eead4">$ whoami</text>
  <text x="90" y="260" font-family="Helvetica, Arial, sans-serif" font-size="84" font-weight="700" fill="#dbe4ee">Amirhesam Ghahari</text>
  <text x="90" y="335" font-family="Helvetica, Arial, sans-serif" font-size="40" font-weight="500" fill="#5eead4">Data Engineering Team Lead</text>
  <text x="90" y="390" font-family="Helvetica, Arial, sans-serif" font-size="40" font-weight="500" fill="#9aa8b8">&amp; Data Solutions Engineer</text>
  <text x="90" y="500" font-family="Menlo, Courier New, monospace" font-size="24" fill="#6b7a8c">AWS · dbt · Airflow · streaming &amp; batch platforms</text>
  <text x="90" y="545" font-family="Menlo, Courier New, monospace" font-size="24" fill="#5eead4">amir-ghahari.ca</text>
</svg>`;
const png = await sharp(Buffer.from(svg)).png().toBuffer();
writeFileSync(new URL('../public/og.png', import.meta.url), png);
console.log('wrote public/og.png', png.length, 'bytes');
