import { chromium } from "playwright";

const base = "http://127.0.0.1:3000";
const browser = await chromium.launch({ headless: true });
const results = [];

async function check(name, fn) {
  const page = await browser.newPage();
  try {
    await fn(page);
    results.push({ name, ok: true });
  } catch (error) {
    results.push({ name, ok: false, error: String(error) });
  } finally {
    await page.close();
  }
}

await check("hebrew homepage identity and rtl", async (page) => {
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.goto(`${base}/he`, { waitUntil: "networkidle" });
  const dir = await page.locator("html").getAttribute("dir");
  if (dir !== "rtl") throw new Error(`dir=${dir}`);
  await page.getByText("אלעד זוארץ | מרצה ומומחה להטמעת בינה מלאכותית").waitFor();
  await page.getByRole("heading", { level: 1, name: "האתגר האמיתי מתחיל אחרי שהטכנולוגיה עובדת." }).waitFor();
});

await check("english homepage ltr", async (page) => {
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.goto(`${base}/en`, { waitUntil: "networkidle" });
  const dir = await page.locator("html").getAttribute("dir");
  if (dir !== "ltr") throw new Error(`dir=${dir}`);
  await page.getByText("Elad Zoarets | AI Transformation Expert, Speaker and Consultant").waitFor();
});

await check("language switch preserves path", async (page) => {
  await page.goto(`${base}/he/about`, { waitUntil: "networkidle" });
  await page.getByRole("link", { name: "English" }).click();
  await page.waitForURL("**/en/about");
});

await check("contact query still shows form", async (page) => {
  await page.goto(`${base}/he/contact?service=talk`, { waitUntil: "networkidle" });
  await page.locator("#name").waitFor();
  const selected = await page.locator("#interest").inputValue();
  if (selected !== "talk") throw new Error(`service=${selected}`);
});

await check("contact form validation", async (page) => {
  await page.goto(`${base}/he/contact`, { waitUntil: "networkidle" });
  await page.getByRole("button", { name: "קבלת הצעה" }).click();
  await page.getByText("חסר שם").waitFor();
});

await check("knowledge hub search", async (page) => {
  await page.goto(`${base}/he/perspectives?q=SDLC`, { waitUntil: "networkidle" });
  await page.getByText("Building an Agentic SDLC").first().waitFor();
});

await check("mobile homepage", async (page) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(`${base}/he`, { waitUntil: "networkidle" });
  await page.getByRole("button", { name: "פתיחת תפריט" }).click();
  await page.getByRole("banner").getByRole("link", { name: "אודות" }).waitFor();
});

await check("topic page and faq", async (page) => {
  await page.goto(`${base}/en/agentic-sdlc`, { waitUntil: "networkidle" });
  await page.getByRole("heading", { level: 1 }).waitFor();
  await page.goto(`${base}/he/faq`, { waitUntil: "networkidle" });
  await page.getByText("מי הוא אלעד זוארץ?").waitFor();
});

await browser.close();
const failed = results.filter((item) => !item.ok);
console.log(JSON.stringify(results, null, 2));
if (failed.length) process.exit(1);
