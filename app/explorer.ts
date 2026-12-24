import * as T from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { serviceIcons as drawings } from "./icons";
export function explorer(carrier: T.Group, chassis: T.Group) {
  const scene = new T.Scene(),
    camera = new T.PerspectiveCamera(26, 3, 0.1, 100);
  const rig = new T.Group();
  scene.add(rig);
  const geometry = new RoundedBoxGeometry(2.2, 3.0, 0.18, 3, 0.18);
  const panels = drawings.map((path, i) => {
    const panel = new T.Group();
    rig.add(panel);
    const mat = new T.MeshPhysicalMaterial({
      metalness: 0.28,
      roughness: 0.21,
      clearcoat: 1,
      transparent: true,
      opacity: 0.78,
    });
    panel.add(new T.Mesh(geometry, mat));
    const el = document.createElement("canvas");
    el.width = el.height = 256;
    const ctx = el.getContext("2d")!;
    ctx.lineWidth = 8;
    ctx.lineJoin = ctx.lineCap = "round";
    ctx.strokeStyle = "white";
    ctx.stroke(new Path2D(path));
    const map = new T.CanvasTexture(el);
    const icon = new T.Mesh(
      new T.PlaneGeometry(2.2, 2.55),
      new T.MeshBasicMaterial({ map, transparent: true, depthWrite: false }),
    );
    icon.position.z = 0.121;
    icon.renderOrder = 15 + i;
    panel.add(icon);
    const line = new T.LineSegments(
      new T.EdgesGeometry(geometry, 25),
      new T.LineBasicMaterial({
        color: 0xefffff,
        transparent: true,
        opacity: 0.8,
      }),
    );
    panel.add(line);
    const level = i === 1 ? 1 : 0;
    return { panel, mat, icon, level, from: level };
  });
  const board = carrier.clone(),
    frame = chassis.clone();
  board.scale.set(0.025, 0.057, 0.05);
  board.position.set(0, 0, -0.22);
  frame.scale.set(0.026, 0.052, 0.065);
  frame.position.set(7, 0, -1.95);
  for (const part of [board, frame]) {
    part.rotation.y = -0.42;
    rig.add(part);
  }
  const ray = new T.Raycaster();
  const light = new T.DirectionalLight(0xffffff, 1.7);
  light.position.set(-4, 6, 5);
  scene.add(light, new T.HemisphereLight(0xffffff, 0x3155ee, 1.35));
  const pale = new T.Color(0x5998e8),
    cobalt = new T.Color(0x002dd9);
  let selected = 1,
    start = -1000;
  return {
    scene,
    pick(x: number, y: number) {
      ray.setFromCamera(new T.Vector2(x, y), camera);
      const hit = ray.intersectObjects(
        panels.map(({ panel }) => panel.children[0]),
        false,
      )[0];
      return hit ? panels.findIndex((p) => p.panel === hit.object.parent) : -1;
    },
    choose(index: number) {
      panels.forEach((p) => (p.from = p.level));
      selected = index;
      start = performance.now();
    },
    render(renderer: T.WebGLRenderer, w: number, h: number, open: number) {
      camera.aspect = w / h;
      camera.position.z = Math.max(14.4, 38 / camera.aspect);
      camera.updateProjectionMatrix();
      rig.rotation.set(-0.19, -0.22, 0.12);
      frame.position.x = 7 * open;
      const t = T.MathUtils.smoothstep(performance.now() - start, 0, 480);
      panels.forEach(({ panel, mat, icon, from }, i) => {
        const amount = T.MathUtils.lerp(from, i === selected ? 1 : 0, t);
        panels[i].level = amount;
        const selectedMix = T.MathUtils.smoothstep(amount, 0.15, 0.85);
        panel.position.set(
          (i - 2.5) * (2.64 + 0.32 * open) + (i < 3 ? -0.24 : 0.24) * open,
          selectedMix * 0.22,
          selectedMix * 0.34 - Math.abs(i - selected) * 0.16,
        );
        panel.scale.setScalar(1 + selectedMix * 0.08);
        panel.rotation.set(0.04, -0.48 + amount * 0.36, -0.09 + amount * 0.09);
        mat.color.copy(pale).lerp(cobalt, amount);
        mat.opacity = 0.76 + 0.24 * amount;
        icon.material.opacity = 0.84 + 0.16 * amount;
      });
      board.position.z = -0.22 - 0.85 * Math.max(panels[2].level, panels[3].level);
      renderer.render(scene, camera);
      return t < 1;
    },
  };
}
