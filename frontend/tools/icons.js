// Renders the onigiri logo into the integration's brand images and the phone shortcut
// icon. Run by scripts/icons.sh, which provides the browser.
//   node tools/icons.js <brand dir> <docs images dir>
import { join } from "node:path";
import { chromium } from "playwright-core";
import { LOGO, LOGO_OUTLINE } from "../src/logo.js";

const [BRAND, DOCS] = process.argv.slice(2);

// The white rim keeps the outline readable on dark backgrounds, so one image fits both.
const onigiri = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="100%" height="100%">
  <path d="${LOGO_OUTLINE}" fill="#fff" stroke="#fff" stroke-width="1.6" stroke-linejoin="round"/>
  <path d="${LOGO}" fill="#000"/></svg>`;

// Launchers crop shortcut icons to their own shape, so the logo stays in the middle 70%.
const IMAGES = [
  { file: join(BRAND, "icon.png"), size: 256, page: onigiri },
  { file: join(BRAND, "icon@2x.png"), size: 512, page: onigiri },
  {
    file: join(DOCS, "shortcut-icon.png"),
    size: 512,
    page: `<div style="background:#000;width:100%;height:100%;padding:15%;box-sizing:border-box">${onigiri}</div>`,
  },
];

const browser = await chromium.launch({ executablePath: process.env.BROWSER_PATH || undefined });
const page = await browser.newPage();
for (const { file, size, page: body } of IMAGES) {
  await page.setViewportSize({ width: size, height: size });
  await page.setContent(`<body style="margin:0;width:${size}px;height:${size}px">${body}</body>`);
  await page.screenshot({ path: file, omitBackground: true });
}
await browser.close();
