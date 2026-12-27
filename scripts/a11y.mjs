/**
 * Accessibility smoke test: axe-core (WCAG 2 A/AA), keyboard tab order with
 * a focus-ring check, and reduced motion.
 *
 * Start the app first, then `npm run a11y`. Override the target with
 * BASE_URL. The inside of the Substack iframe is skipped: it's their markup.
 */
import { AxeBuilder } from "@axe-core/playwright";
import { chromium } from "playwright";

const baseUrl = process.env.BASE_URL ?? "http://localhost:3000";

const browser = await chromium.launch();
const context = await browser.newContext({ viewport: { width: 390, height: 844 } });
const page = await context.newPage();
await page.goto(baseUrl, { waitUntil: "networkidle" });

const results = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa"]).exclude("iframe").analyze();
console.log("Violations (own markup only):", results.violations.length);
for (const violation of results.violations) {
  console.log(`\n[${violation.impact}] ${violation.id}: ${violation.help}`);
  for (const node of violation.nodes) {
    console.log("  target:", node.target.join(", "));
    console.log("  summary:", node.failureSummary);
  }
}

console.log("\n--- Tab order ---");
const linkCount = await page.locator("main a").count();
for (let i = 1; i <= linkCount; i++) {
  await page.keyboard.press("Tab");
  const { label, hasRing } = await page.evaluate(() => {
    const el = document.activeElement;
    return {
      label: el?.textContent?.trim() ?? "(none)",
      hasRing: el ? getComputedStyle(el).boxShadow !== "none" : false,
    };
  });
  console.log(`  Tab ${i}: ${label} ${hasRing ? "(focus ring OK)" : "(FAIL: no focus ring)"}`);
}

await page.emulateMedia({ reducedMotion: "reduce" });
const duration = await page
  .locator("main a")
  .first()
  .evaluate((el) => getComputedStyle(el).transitionDuration);
console.log("\nLink transition-duration under prefers-reduced-motion:", duration);

await browser.close();
