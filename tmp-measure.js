const puppeteer = require("puppeteer-core");

(async () => {
  const browser = await puppeteer.launch({
    executablePath: "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
    headless: "new",
    args: ["--no-sandbox", "--disable-gpu"],
  });
  const page = await browser.newPage();
  await page.setCacheEnabled(false);
  await page.setViewport({ width: 1600, height: 1000, deviceScaleFactor: 2 });
  await page.goto("http://localhost:3000", { waitUntil: "networkidle0", timeout: 30000 });
  await new Promise((r) => setTimeout(r, 1500));

  const nav = await page.$("aside");
  await nav.screenshot({ path: "/Users/deepshikhakaul/Documents/GitHub/divijmuthu.github.io/tmp-nav.png" });
  await browser.close();
})().catch((e) => {
  console.error(e);
  process.exit(1);
});
