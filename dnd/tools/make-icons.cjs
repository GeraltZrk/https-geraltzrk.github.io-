// Draw the home-screen icons (assets/ui). Needs Playwright. Run only when the design changes: node tools/make-icons.cjs
const path = require('path');
const fs = require('fs');
const { chromium } = require('playwright');
const OUT = path.resolve(__dirname, '../assets/ui');
const svg = (k) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" width="100%" height="100%" style="display:block"><defs>
<radialGradient id="b" cx=".5" cy=".36" r=".8"><stop offset="0" stop-color="#2b4d5a"/><stop offset=".6" stop-color="#142a32"/><stop offset="1" stop-color="#0a161a"/></radialGradient></defs>
<rect width="512" height="512" fill="url(#b)"/><g transform="translate(256 256) scale(${k}) translate(-256 -256)"><g stroke-linejoin="round" stroke="#3a2712" stroke-width="7">
<polygon points="256,44 440,150 377,334 256,130" fill="#e6c78b"/><polygon points="256,44 72,150 135,334 256,130" fill="#d2aa69"/>
<polygon points="440,150 440,362 377,334" fill="#a87c43"/><polygon points="72,150 72,362 135,334" fill="#9a703b"/>
<polygon points="256,468 440,362 377,334" fill="#7f5a2d"/><polygon points="256,468 72,362 135,334" fill="#86602f"/><polygon points="256,468 135,334 377,334" fill="#93693a"/>
<polygon points="256,130 377,334 135,334" fill="#f2dcb0"/></g>
<text x="254" y="318" font-family="Georgia,'DejaVu Serif',serif" font-weight="700" font-size="86" text-anchor="middle" fill="#582019" letter-spacing="-3">20</text></g></svg>`;
(async () => {
  fs.mkdirSync(OUT, { recursive: true });
  const b = await chromium.launch();
  for (const [name, size, k] of [['icon-180', 180, 0.9], ['icon-192', 192, 0.9], ['icon-512', 512, 0.9], ['icon-maskable-512', 512, 0.72]]) {
    const p = await b.newPage({ viewport: { width: size, height: size } });
    await p.setContent(`<body style="margin:0">${svg(k)}`);
    await p.screenshot({ path: path.join(OUT, name + '.png') });
  }
  await b.close();
})();
