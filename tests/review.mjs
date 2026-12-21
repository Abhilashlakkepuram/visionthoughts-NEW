import { chromium } from "playwright";
import { AxeBuilder } from "@axe-core/playwright";
import fs from "node:fs";
import assert from "node:assert/strict";
const browser = await chromium.launch({
  channel: "chrome",
  args: ["--enable-unsafe-swiftshader", "--use-angle=swiftshader"],
});
const url = process.env.URL || "http://127.0.0.1:3000";
try {
  for (const [name, width, height] of [
    ["desktop", 1440, 900],
    ["tablet", 768, 1024],
    ["mobile", 390, 844],
  ]) {
    const context = await browser.newContext({ viewport: { width, height } });
    const page = await context.newPage();
    page.on("pageerror", console.error);
    page.on("console", (m) => {
      if (m.type() === "error") console.log(m.text().slice(0, 160));
    });
    await page.goto(url, { timeout: 90000 });
    await page.waitForSelector("[data-live]", { timeout: 25000 });
    await page.evaluate(() => document.fonts.ready);
    page.on("response", (r) => {
      if (r.status() >= 400) console.log(r.status(), r.url());
    });
    for (const [stage, p] of [
      ["opening", 0],
      ["draft", 0.08],
      ["explode", 0.24],
      ["align", 0.75],
      ["lock", 1],
    ]) {
      await page.evaluate(
        (p) =>
          window.scrollTo({
            top:
              p * (document.querySelector(".track").offsetHeight - innerHeight),
            behavior: "instant",
          }),
        p,
      );
      await page.waitForSelector(
        "[data-stage=" + (stage === "opening" ? "explode" : stage) + "]",
      );
      await page.waitForTimeout(350);
      await page.screenshot({ path: "review/" + name + "-" + stage + ".png" });
      if (!p && name !== "tablet") {
        let data = await page.evaluate(
          () =>
            new Promise((resolve) => {
              window.dispatchEvent(new Event("scroll"));
              requestAnimationFrame(() =>
                resolve(
                  document
                    .querySelector("canvas")
                    .toDataURL("image/webp", 0.95),
                ),
              );
            }),
        );
        fs.writeFileSync(
          "public/" + (name === "mobile" ? "compact" : "poster") + ".webp",
          Buffer.from(data.split(",")[1], "base64"),
        );
      }
    }
    assert(
      await page.evaluate(
        () => document.documentElement.scrollWidth === innerWidth,
      ),
    );
    if (width < 850) {
      await page.click("header summary");
      await page.keyboard.press("Escape");
      assert(!(await page.locator("header details").evaluate((e) => e.open)));
    }
    console.log(
      name,
      "4 states OK",
      (await new AxeBuilder({ page }).analyze()).violations.map((v) => v.id),
    );
    await context.close();
  }
  for (const options of [
    { reducedMotion: "reduce" },
    { javaScriptEnabled: false },
    { webgl: false },
  ]) {
    const page = await browser.newPage(options);
    if (options.webgl === false)
      await page.addInitScript(() => {
        const get = HTMLCanvasElement.prototype.getContext;
        HTMLCanvasElement.prototype.getContext = function (type, ...args) {
          return type.includes("webgl") ? null : get.call(this, type, ...args);
        };
      });
    await page.goto(url);
    await page.waitForTimeout(1300);
    assert(await page.locator("h1").isVisible());
    assert(
      await page.locator("picture img").evaluate((e) => e.naturalWidth > 0),
    );
    assert.equal(await page.locator("canvas").count(), 0);
    console.log(options, "OK");
    await page.close();
  }
} finally {
  await browser.close();
}
