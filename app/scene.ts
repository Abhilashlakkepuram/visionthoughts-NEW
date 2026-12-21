import * as T from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { build, layers } from "./model";
import { explorer } from "./explorer";

export function mount(host: HTMLDivElement) {
  const service = document.getElementById("machine")!;
  const track = host.closest(".track")!;
  const element = document.createElement("canvas");
  const context = element.getContext("webgl2", {
    antialias: true,
    alpha: true,
    powerPreference: "low-power",
  });
  if (!context) throw Error("WebGL unavailable");
  const renderer = new T.WebGLRenderer({
    canvas: element,
    context,
    antialias: true,
    alpha: true,
    powerPreference: "low-power",
  });
  const canvas = renderer.domElement,
    scene = new T.Scene(),
    camera = new T.PerspectiveCamera();
  host.append(canvas);
  const engine = build();
  scene.add(engine.root);
  const env = new RoomEnvironment(),
    gen = new T.PMREMGenerator(renderer),
    target = gen.fromScene(env, 0.04);
  scene.environment = target.texture;
  const atlas = explorer(engine.pivots[3].g, engine.pivots[5].g);
  function pick(e: MouseEvent) {
    const b = service.getBoundingClientRect();
    const index = atlas.pick(
      (2 * (e.clientX - b.left)) / b.width - 1,
      1 - (2 * (e.clientY - b.top)) / b.height,
    );
    service.style.cursor = index >= 0 ? "pointer" : "";
    if (e.type === "click" && index >= 0)
      document
        .querySelectorAll<HTMLButtonElement>(".choices button")
        [index]?.click();
  }
  service.addEventListener("click", pick);
  service.addEventListener("mousemove", pick);
  atlas.scene.environment = target.texture;
  atlas.choose(Number(service.dataset.selected));
  function select(e: Event) {
    atlas.choose((e as CustomEvent<number>).detail);
    request();
  }
  window.addEventListener("select-service", select);
  scene.environmentIntensity = 1.15;
  gen.dispose();
  env.dispose();
  const key = new T.DirectionalLight(0xfffaff, 2.4);
  key.position.set(-4, 8, 6);
  const rim = new T.DirectionalLight(0x9ecaff, 3);
  rim.position.set(4, 2, -2);
  scene.add(key, rim, new T.HemisphereLight(0xe9f6ff, 0x395da9, 1));
  function feather(color: string) {
    const el = document.createElement("canvas");
    el.width = el.height = 128;
    const ctx = el.getContext("2d")!,
      gradient = ctx.createRadialGradient(64, 64, 0, 64, 64, 64);
    gradient.addColorStop(0, "#fff");
    gradient.addColorStop(0.45, "#ffffff70");
    gradient.addColorStop(1, "#ffffff00");
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, 128, 128);
    const s = new T.Sprite(
      new T.SpriteMaterial({
        map: new T.CanvasTexture(el),
        color,
        transparent: true,
        depthWrite: false,
      }),
    );
    scene.add(s);
    return s;
  }
  const shadow = feather("#244988"),
    flare = feather("#ff5a00"),
    beam = feather("#ff8b00");
  shadow.renderOrder = -3;
  shadow.material.opacity = 0.48;
  for (const s of [beam, flare]) {
    s.material.depthTest = false;
    s.renderOrder = 5;
  }
  let x = 0,
    y = 0,
    tx = 0,
    ty = 0,
    raf = 0,
    w = 0,
    h = 0,
    small = false,
    alive = true;
  const rad = T.MathUtils.degToRad;
  const point = new T.Vector3();
  function draw() {
    raf = 0;
    if (!alive) return;
    const region = track.getBoundingClientRect();
    const bounds = service.getBoundingClientRect();
    const exploring = bounds.top < innerHeight && bounds.bottom > 0;
    const surface = exploring ? service : host;
    if (!exploring && region.bottom <= 0) return;
    if (
      canvas.parentElement !== surface ||
      w !== surface.clientWidth ||
      h !== surface.clientHeight
    ) {
      surface.append(canvas);
      w = surface.clientWidth;
      h = surface.clientHeight;
      renderer.setSize(w, h, false);
    }
    if (exploring) {
      if (
        atlas.render(
          renderer,
          w,
          h,
          T.MathUtils.smoothstep((innerHeight - bounds.top) / h, 0, 0.7),
        )
      )
        request();
      return;
    }
    const max = region.height - innerHeight;
    const p = max > 0 ? T.MathUtils.clamp(-region.top / max, 0, 1) : 0;
    const draft = p > 0.005 && p < 0.14;
    const lock = T.MathUtils.smoothstep(p, 0.25, 0.96);
    const gap =
      p < 0.75
        ? 38 - 28 * T.MathUtils.smoothstep(p, 0.25, 0.75)
        : 10 * (1 - T.MathUtils.smoothstep(p, 0.75, 0.96));
    // Open on the art-directed mixed pose, then trace the six layers in order.
    const outlines =
      p < 0.075
        ? 1 + Math.floor(p / 0.015)
        : 6 - Math.floor(Math.max(0, p - 0.105) / 0.021);
    engine.pose(gap, Math.max(0, Math.min(6, outlines)));
    host.dataset.stage = draft
      ? "draft"
      : p < 0.25
        ? "explode"
        : p < 0.96
          ? "align"
          : "lock";
    x += (tx - x) * 0.14;
    y += (ty - y) * 0.14;
    const root = engine.root;
    root.rotation.set(
      rad(5 + y),
      rad(-61 + 37 * lock + x),
      rad(18 - 12 * lock),
      "ZXY",
    );
    root.updateMatrixWorld();
    const distance = (small ? 645 : 570) * (1 - lock * 0.15);
    let left = Infinity,
      right = -Infinity,
      top = -Infinity,
      bottom = Infinity;
    engine.pivots.forEach(({ g }, i) => {
      for (const a of [-1, 1])
        for (const b of [-1, 1])
          for (const c of [-1, 1]) {
            point
              .set(
                (a * layers[i][2]) / 2,
                (b * layers[i][3]) / 2,
                (c * layers[i][1]) / 2,
              )
              .applyMatrix4(g.matrixWorld);
            const k = distance / (distance - point.z);
            left = Math.min(left, point.x * k);
            right = Math.max(right, point.x * k);
            top = Math.max(top, point.y * k);
            bottom = Math.min(bottom, point.y * k);
          }
    });
    const settle = T.MathUtils.smoothstep(p, 0.2, 0.76);
    host.parentElement?.style.setProperty(
      "--heading",
      String(small ? 1 : 1 - 0.48 * settle),
    );
    const scale = Math.min(
      (w * (small ? 0.93 : 0.84 - 0.42 * settle)) / (right - left),
      (h * (small ? 0.315 : 0.75 - 0.26 * settle)) / (top - bottom),
      w / (small ? 128 : 190),
    );
    camera.aspect = w / h;
    camera.position.z = distance;
    camera.near = 1;
    camera.far = 1300;
    camera.fov = T.MathUtils.radToDeg(
      2 * Math.atan(h / (2 * scale * distance)),
    );
    camera.setViewOffset(
      w,
      h,
      ((left + right) * scale) / 2 - w * (small ? 0 : 0.025 - 0.035 * settle),
      (-(top + bottom) * scale) / 2 - h * (small ? -0.01 : 0.036),
      w,
      h,
    );
    camera.updateProjectionMatrix();
    const mid = (left + right) / 2;
    shadow.position.set(mid + 18, bottom + (top - bottom) * 0.19, -150);
    shadow.scale.set((right - left) * 1.55, 27, 1);
    shadow.material.rotation = rad(13 - 9 * lock);
    engine.pivots[3].g.getWorldPosition(point);
    for (const s of [flare, beam]) {
      s.position.copy(point);
      s.visible = !draft;
      s.material.rotation = rad(18 - 11 * lock);
    }
    flare.scale.set(55, 26, 1);
    flare.material.opacity = 0.66;
    beam.scale.set(150, 1.25, 1);
    renderer.render(scene, camera);
    host.dataset.live = "true";
    if (Math.abs(x - tx) + Math.abs(y - ty) > 0.015) request();
  }
  function request() {
    if (!raf && alive) raf = requestAnimationFrame(draw);
  }
  function resize() {
    w = 0;
    h = 0;
    small = matchMedia("(max-width:850px),(max-aspect-ratio:6/5)").matches;
    renderer.setPixelRatio(Math.min(devicePixelRatio, small ? 1.25 : 1.6));
    request();
  }
  function move(e: PointerEvent) {
    if (
      !w ||
      small ||
      e.pointerType !== "mouse" ||
      scrollY > track.clientHeight
    )
      return;
    tx = 4 * (e.clientX / w - 0.5);
    ty = 4 * (e.clientY / h - 0.5);
    request();
  }
  function reset() {
    tx = ty = 0;
    request();
  }
  function lost() {
    alive = false;
    delete host.dataset.live;
    host.parentElement?.style.removeProperty("--heading");
    host.dataset.stage = "fallback";
    canvas.hidden = true;
  }
  const observer = new ResizeObserver(resize);
  observer.observe(host);
  observer.observe(service);
  canvas.addEventListener("webglcontextlost", lost);
  window.addEventListener("scroll", request, { passive: true });
  window.addEventListener("pointermove", move);
  document.addEventListener("pointerleave", reset);
  resize();
  return () => {
    lost();
    cancelAnimationFrame(raf);
    observer.disconnect();
    service.removeEventListener("click", pick);
    service.removeEventListener("mousemove", pick);
    window.removeEventListener("scroll", request);
    window.removeEventListener("pointermove", move);
    document.removeEventListener("pointerleave", reset);
    canvas.removeEventListener("webglcontextlost", lost);
    window.removeEventListener("select-service", select);
    for (const group of [scene, atlas.scene])
      group.traverse((o) => {
        if (
          o instanceof T.Mesh ||
          o instanceof T.Line ||
          o instanceof T.Sprite
        ) {
          o.geometry.dispose();
          o.material.map?.dispose();
          o.material.dispose();
        }
      });
    target.dispose();
    renderer.dispose();
    canvas.remove();
  };
}
