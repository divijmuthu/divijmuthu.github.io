const puppeteer = require("puppeteer-core");

(async () => {
  const browser = await puppeteer.launch({
    executablePath: "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
    headless: "new",
    args: ["--no-sandbox", "--disable-gpu"],
  });
  const page = await browser.newPage();
  await page.setCacheEnabled(false);
  await page.setViewport({ width: 1600, height: 1000 });
  await page.goto("http://localhost:3001", { waitUntil: "networkidle0", timeout: 20000 });
  await new Promise((r) => setTimeout(r, 1200));
  await page.reload({ waitUntil: "networkidle0" });
  await new Promise((r) => setTimeout(r, 1500));
  await page.screenshot({ path: "/Users/deepshikhakaul/Documents/GitHub/divijmuthu.github.io/tmp-opacity.png" });
  await browser.close();
})().catch((e) => {
  console.error(e);
  process.exit(1);
});
