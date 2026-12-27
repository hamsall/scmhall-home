/**
 * Screenshots the page at desktop, mobile and the narrowest common phone
 * widths, where layouts are most likely to wrap or overflow.
 *
 * Start the app first, then `npm run screenshot`. Override the target with
 * BASE_URL. Output goes to scripts/out-*.png (gitignored).
 */
import { chromium } from "playwright";

const baseUrl = process.env.BASE_URL ?? "http://localhost:3000";
const viewports = [
  { name: "desktop", width: 1440, height: 900 },
  { name: "mobile", width: 390, height: 844 },
  { name: "width-360", width: 360, height: 800 },
  { name: "width-320", width: 320, height: 700 },
];

const browser = await chromium.launch();

for (const { name, width, height } of viewports) {
  const page = await browser.newPage({ viewport: { width, height }, deviceScaleFactor: 2 });
  await page.goto(baseUrl, { waitUntil: "networkidle" });
  // The Substack embed is lazy-loaded, so scroll to it before capturing.
  await page.locator("iframe").scrollIntoViewIfNeeded();
  await page.waitForTimeout(1500);
  // Back to the top, or the fixed background is captured partway down the page.
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.screenshot({ path: `scripts/out-${name}.png`, fullPage: true });

  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
  console.log(`${name}: ${overflow > 0 ? `FAIL, ${overflow}px sideways scroll` : "OK"}`);
}

await browser.close();
