import * as T from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";

// Millimetres, carrier origin, local +Z toward the viewer.
export const layers = [
  ["01 Front bezel", 4, 128, 72],
  ["02 Optical lens", 2, 110, 54],
  ["03 Optical spacer", 2, 114, 60],
  ["04 Ceramic carrier", 4, 110, 54],
  ["05 Frosted diffuser", 2, 112, 56],
  ["06 Rear chassis", 6, 128, 72],
] as const;
function outline(w: number, h: number, r: number) {
  const s = new T.Shape(),
    x = w / 2,
    y = h / 2;
  s.moveTo(-x + r, -y);
  s.lineTo(x - r, -y);
  s.quadraticCurveTo(x, -y, x, -y + r);
  s.lineTo(x, y - r);
  s.quadraticCurveTo(x, y, x - r, y);
  s.lineTo(-x + r, y);
  s.quadraticCurveTo(-x, y, -x, y - r);
  s.lineTo(-x, -y + r);
  s.quadraticCurveTo(-x, -y, -x + r, -y);
  return s;
}
export function build() {
  const root = new T.Group();
  root.name = "Vision Engine • millimetres";
  function metal(
    name: string,
    color: number,
    metalness: number,
    roughness: number,
  ) {
    return new T.MeshStandardMaterial({ name, color, metalness, roughness });
  }
  const blue = metal("Anodized cobalt", 0x0748ea, 0.82, 0.25),
    ceramic = metal("Ceramic", 0xfff8ea, 0.08, 0.45),
    steel = metal("Chrome", 0xbfc9df, 1, 0.18),
    copper = metal("Printed traces", 0xb09070, 0.65, 0.4),
    dark = metal("Recess", 0x07132f, 0.5, 0.28);
  const glass = new T.MeshPhysicalMaterial({
    name: "Optical glass",
    color: 0x91c9ff,
    roughness: 0.12,
    ior: 1.46,
    transparent: true,
    opacity: 0.36,
    depthWrite: false,
    clearcoat: 1,
    side: T.FrontSide,
  });
  const edge = new T.LineBasicMaterial({
    color: 0xf5ffff,
    transparent: true,
    opacity: 0.85,
  });
  const wire = new T.LineBasicMaterial({
    color: 0x1756cc,
    transparent: true,
    opacity: 0.78,
  });
  const core = metal("Amber crystal", 0xff6504, 0.32, 0.18);
  core.emissive.set(0xff3700);
  core.emissiveIntensity = 0.68;
  // Local coordinates keep the machined finish attached to each moving part.
  for (const [index, mat] of [blue, glass, ceramic, core].entries()) {
    mat.customProgramCacheKey = () => "finish" + index;
    mat.onBeforeCompile = (s) => {
      s.vertexShader =
        "varying vec3 localPos;\n" +
        s.vertexShader.replace(
          "#include <begin_vertex>",
          "#include <begin_vertex>\n localPos=position;",
        );
      s.fragmentShader =
        "varying vec3 localPos;\n" +
        s.fragmentShader.replace(
          "#include <opaque_fragment>",
          `
float q=localPos.x+0.48*localPos.y+normal.x*18.;
float shine=pow(abs(sin(q*.036+1.3)),16.);
float grain=fract(sin(dot(floor(localPos.xy*vec2(.17,9.)),vec2(17.3,42.13)))*1785.);
float face=abs(normal.z);
${
  [
    "outgoingLight=outgoingLight*(.14+.75*shine+.14*grain)+vec3(.18,.37,.86)*shine*.48+vec3(.09,.17,.44)*pow(1.-face,3.);",
    "outgoingLight=outgoingLight*.65+vec3(.35,.67,1.)*shine; diffuseColor.a=.12+.32*shine+.4*pow(1.-face,2.);",
    "outgoingLight*=.54+.19*sin(q*.06)+.04*grain;",
    "outgoingLight=vec3(1.,.065,.003)+vec3(1.,.6,.04)*pow(abs(sin(localPos.y*.33+localPos.x*.05)),5.);",
  ][index]
}
#include <opaque_fragment>`,
        );
    };
  }
  const pivots = layers.map(([name, d, w, h], i) => {
    const g = new T.Group();
    g.name = name;
    root.add(g);
    function add(geo: T.BufferGeometry, mat: T.Material, label: string) {
      let mesh = new T.Mesh(geo, mat);
      mesh.name = label;
      g.add(mesh);
      return mesh;
    }
    const shape = outline(w - 1.2, h - 1.2, i === 5 ? 6.4 : 4);
    if (i === 0 || i === 5 || i === 2)
      shape.holes.push(outline(w - 16, h - 16, 3.5));
    if (i === 3) shape.holes.push(outline(26.4, 10.4, 1));
    const geo = new T.ExtrudeGeometry(shape, {
      depth: d - 1.2,
      bevelSize: 0.6,
      bevelThickness: 0.6,
      bevelSegments: 3,
      curveSegments: 5,
    }).center();
    const plate = add(
      geo,
      i === 3 ? ceramic : i === 0 || i === 5 || i === 2 ? blue : glass,
      "Body",
    );
    const edges = new T.LineSegments(
      new T.EdgesGeometry(geo, 26),
      i === 0 ? wire : edge,
    );
    edges.name = "Optical edge";
    edges.visible = i !== 3 && i !== 5;
    g.add(edges);
    const draft = new T.LineSegments(new T.EdgesGeometry(geo, 18), wire);
    draft.name = "Construction";
    g.add(draft);
    if (i === 3) {
      add(new RoundedBoxGeometry(26, 10, 4, 1, 1), core, "Emitter");
      const parts: T.BufferGeometry[] = [];
      for (const sign of [-1, 1])
        for (let k = 0; k < 13; k++) {
          const row = (k - 6) * 3.55;
          let a = new T.Vector3(sign * 14, row * 0.37, 2.09);
          for (const b of [
            new T.Vector3(sign * (19 + Math.abs(k - 6)), a.y, a.z),
            new T.Vector3(sign * (25 + Math.abs(k - 6) * 2), row, a.z),
            new T.Vector3(sign * (48 - (k % 3) * 3), row, a.z),
          ]) {
            parts.push(
              new T.BoxGeometry(a.distanceTo(b), 0.23, 0.08)
                .rotateZ(Math.atan2(b.y - a.y, b.x - a.x))
                .translate((a.x + b.x) / 2, (a.y + b.y) / 2, a.z),
            );
            a = b;
          }
          parts.push(
            new T.CylinderGeometry(0.86, 0.86, 0.2, 8)
              .rotateX(Math.PI / 2)
              .translate(a.x, a.y, a.z),
          );
        }
      add(mergeGeometries(parts), copper, "Copper routing");
    }
    if (i === 5 || i === 0 || i === 3) {
      const circles: T.BufferGeometry[] = [],
        slots: T.BufferGeometry[] = [];
      for (const x of [-1, 1])
        for (const y of [-1, 1]) {
          const X = x * (w / 2 - 5),
            Y = y * (h / 2 - 5);
          circles.push(
            new T.CylinderGeometry(1.7, 2.15, 0.55, 16)
              .rotateX(Math.PI / 2)
              .translate(X, Y, d / 2 + 0.25),
          );
          for (const rot of [0.4, 0.4 + Math.PI / 2])
            slots.push(
              new T.BoxGeometry(2.5, 0.45, 0.08)
                .rotateZ(rot)
                .translate(X, Y, d / 2 + 0.55),
            );
        }
      add(mergeGeometries(circles), steel, "Fasteners");
      add(mergeGeometries(slots), dark, "Cross slots");
    }
    return { g, plate, draft, edges };
  });
  function pose(gap: number, draftCount = 0) {
    let z = 0;
    for (let i = 0; i < 6; i++) {
      const { g, plate, draft, edges } = pivots[i];
      const ghost = i < draftCount;
      g.position.z =
        10 -
        z -
        layers[i][1] / 2 +
        (3 - i) * gap +
        (i === 2 ? 0.48 : 0) * Math.max(0, gap - 10);
      z += layers[i][1];
      for (const obj of g.children)
        obj.visible =
          obj === draft
            ? ghost
            : obj === edges
              ? !ghost && plate.material === glass
              : !ghost;
    }
  }
  pose(38);
  return { root, pivots, pose, core };
}
