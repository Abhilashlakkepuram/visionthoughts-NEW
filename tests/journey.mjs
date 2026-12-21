import { chromium } from "playwright";
import assert from "node:assert/strict";
import sharp from "sharp";
const browser = await chromium.launch({
  channel: "chrome",
  args: ["--enable-unsafe-swiftshader", "--use-angle=swiftshader"],
});
try {
  const p = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  const errors = [];
  p.on("pageerror", (e) => errors.push(e.message));
  await p.goto(process.env.URL || "http://127.0.0.1:3400");
  await p.waitForSelector("[data-live]");
  await p.click(".intro a");
  await p.waitForURL("**/#work");
  await p.waitForFunction(
    () =>
      Math.abs(document.getElementById("work").getBoundingClientRect().top) < 2,
  );
  await p.waitForSelector("#work.seen");
  await p.evaluate(() =>
    Promise.all(
      document.getAnimations().map((a) => a.finished.catch(() => {})),
    ),
  );
  await p.waitForTimeout(650);
  const screen = await p.screenshot({ path: "review/desktop-work.png" });
  await sharp(screen)
    .resize({ width: 720 })
    .toFile("review/check-desktop-work.jpg");
  await p.evaluate(() =>
    document.getElementById("services").scrollIntoView({ behavior: "instant" }),
  );
  await p.waitForSelector("#machine canvas");
  await p.waitForTimeout(1200);
  const box = await p.locator("#machine").boundingBox();
  await p.mouse.click(box.x + box.width * 0.405, box.y + box.height * 0.55);
  await p.waitForSelector('#machine[data-selected="2"]', { timeout: 7000 });
  console.log("3D commerce pick OK");
  await p.locator(".choices button").last().focus();
  await p.keyboard.press("Enter");
  await p.waitForSelector('#machine[data-selected="5"]');
  await p.waitForTimeout(890);
  await p.screenshot({ path: "review/desktop-hosting.png" });
  await p.click('.legal a[href="#intro"]');
  await p.waitForFunction(() => window.scrollY === 0);
  await p.waitForSelector(".engine canvas");
  await p.click("header > .cta");
  await p.waitForURL("**/#contact");
  await p.waitForFunction(
    () =>
      document.querySelector("#contact .cta").getBoundingClientRect().bottom <=
      innerHeight,
  );
  assert.deepEqual(errors, []);
  console.log("Navigation, keyboard service selection, back to top, CTA OK");
} finally {
  await browser.close();
}
