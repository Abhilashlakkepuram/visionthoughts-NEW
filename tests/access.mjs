import { chromium } from "playwright";
import assert from "node:assert/strict";
const b = await chromium.launch({
  channel: "chrome",
  args: ["--enable-unsafe-swiftshader", "--use-angle=swiftshader"],
});
const url = process.env.URL || "http://127.0.0.1:3400";
try {
  for (const config of [
    { reducedMotion: "reduce" },
    { javaScriptEnabled: false },
    { webgl: false },
  ]) {
    const p = await b.newPage({
      ...config,
      viewport: { width: 390, height: 844 },
      hasTouch: true,
    });
    if (config.webgl === false)
      await p.addInitScript(() => {
        const get = HTMLCanvasElement.prototype.getContext;
        HTMLCanvasElement.prototype.getContext = function (t, ...args) {
          return t.includes("webgl") ? null : get.call(this, t, ...args);
        };
      });
    p.on("pageerror", (e) => console.error(e.message));
    await p.goto(url);
    await p.waitForTimeout(1500);
    assert.equal(await p.locator("canvas").count(), 0);
    await p.locator("header summary").tap();
    if (config.javaScriptEnabled !== false) {
      await p.keyboard.press("Escape");
      assert.equal(
        await p.locator("header details").evaluate((e) => e.open),
        false,
      );
      await p.locator("header summary").tap();
    }
    await p.locator('header details a[href="#work"]').tap();
    await p.waitForURL("**/#work");
    if (config.javaScriptEnabled !== false) {
      const c = await p.context().newCDPSession(p);
      for (const [type, x] of [
        ["touchStart", 325],
        ["touchMove", 160],
        ["touchEnd", 0],
      ])
        await c.send("Input.dispatchTouchEvent", {
          type,
          touchPoints: x ? [{ x, y: 320 }] : [],
        });
      await p.waitForSelector(".theme1", { timeout: 5000 });
      await p.locator(".choices button").last().tap();
      assert.equal(
        await p.locator("#machine").getAttribute("data-selected"),
        "5",
      );
    } else {
      assert.equal(await p.locator(".work-list a:visible").count(), 3);
      assert.equal(await p.locator(".service-copy h3:visible").count(), 6);
    }
    await p.locator("#machine").scrollIntoViewIfNeeded();
    await p.waitForFunction(
      () => document.querySelector("#machine img").naturalWidth > 0,
    );
    assert(await p.locator('.legal a[href="#intro"]').isVisible());
    console.log(config, "PASS");
    await p.close();
  }
} finally {
  await b.close();
}
