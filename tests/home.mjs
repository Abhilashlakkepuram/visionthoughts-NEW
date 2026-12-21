import { chromium } from "playwright";
import { AxeBuilder } from "@axe-core/playwright";
import fs from "node:fs";
import assert from "node:assert/strict";
import sharp from "sharp";
const browser = await chromium.launch({
  channel: "chrome",
  args: ["--enable-unsafe-swiftshader", "--use-angle=swiftshader"],
});
const url = process.env.URL || "http://127.0.0.1:3000";
const errors = [];
try {
  for (const [name, width, height] of [
    ["desktop", 1440, 900],
    ["mobile", 390, 844],
    ["tablet", 768, 1024],
  ]) {
    const context = await browser.newContext({
      viewport: { width, height },
      hasTouch: width < 800,
    });
    const p = await context.newPage();
    p.on("console", (m) => {
      if (m.type() === "error") errors.push(m.text().slice(0, 170));
    });
    p.on("pageerror", (e) => errors.push(e.message));
    p.on("response", (r) => {
      if (r.status() >= 400) errors.push(r.url());
    });
    await p.goto(url);
    await p.waitForSelector("[data-live]", { timeout: 50000 });
    await p.evaluate(() => document.fonts.ready);
    await p.waitForTimeout(900);
    const go = async (id) => {
      await p.evaluate(
        (id) =>
          document.getElementById(id).scrollIntoView({ behavior: "instant" }),
        id,
      );
      await p.waitForSelector("#" + id + ".seen");
      await p.waitForTimeout(1200);
    };
    const shot = async (suffix) => {
      await p.evaluate(() =>
        Promise.all(
          document.getAnimations().map((a) => a.finished.catch(() => {})),
        ),
      );
      const data = await p.screenshot({
        path: "review/" + name + "-" + suffix + ".png",
      });
      await sharp(data)
        .resize({ width: Math.min(720, width) })
        .toFile("review/check-" + name + "-" + suffix + ".jpg");
    };
    await shot("hero");
    for (const [pos, stage] of [
      [0.08, "draft"],
      [0.24, "explode"],
      [0.75, "align"],
      [1, "lock"],
      [0, "explode"],
    ]) {
      await p.evaluate(
        (x) =>
          window.scrollTo({
            top:
              x * (document.querySelector(".track").offsetHeight - innerHeight),
            behavior: "instant",
          }),
        pos,
      );
      await p.waitForSelector("[data-stage=" + stage + "]");
    }
    await go("work");
    await shot("work");
    for (let i = 1; i <= 3; i++) {
      await p.click('[aria-label="Next project"]');
      await p.waitForTimeout(790);
      assert(await p.locator(".work.theme" + (i % 3)).count());
      if (i !== 3 && width === 1440) await shot("work" + i);
    }
    await p.click('[aria-label="Previous project"]');
    await go("services");
    await p.waitForSelector("#machine canvas");
    if (process.env.POSTER && width === 1440) {
      let data = await p.evaluate(
        () =>
          new Promise((resolve) => {
            window.dispatchEvent(new Event("scroll"));
            requestAnimationFrame(() =>
              resolve(
                document
                  .querySelector("#machine canvas")
                  .toDataURL("image/webp", 0.95),
              ),
            );
          }),
      );
      fs.writeFileSync(
        "public/services.webp",
        Buffer.from(data.split(",")[1], "base64"),
      );
    }
    await shot("services");
    for (let i = 0; i < 6; i++) {
      await p.locator(".choices button").nth(i).click();
      await p.waitForTimeout(520);
      assert.equal(
        await p.locator("#machine").getAttribute("data-selected"),
        String(i),
      );
    }
    await go("studio");
    await shot("studio");
    for (let i = 0; i < 5; i++) {
      const item = p.locator(".sequence details").nth(i);
      await item.locator("summary").click();
      assert.equal(await item.evaluate((d) => d.open), i !== 0);
    }
    await go("contact");
    await shot("contact");
    assert(
      await p.evaluate(
        () => document.documentElement.scrollWidth === innerWidth,
      ),
    );
    const axe = await new AxeBuilder({ page: p }).analyze();
    console.log(
      name,
      axe.violations.map((v) => [
        v.id,
        v.nodes
          .map((n) => n.target.join())
          .join(" ")
          .slice(0, 200),
      ]),
      errors,
    );
    await context.close();
  }
} finally {
  await browser.close();
}
assert.deepEqual(errors, []);
