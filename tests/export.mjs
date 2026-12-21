import { GLTFExporter } from "three/examples/jsm/exporters/GLTFExporter.js";
import { build } from "../app/model.ts";
import fs from "node:fs";
globalThis.FileReader = class {
  async readAsArrayBuffer(blob) {
    this.result = await blob.arrayBuffer();
    this.onloadend();
  }
};
const { root, pose } = build();
pose(38);
root.scale.setScalar(0.001);
const data = await new GLTFExporter().parseAsync(root, {
  binary: true,
  onlyVisible: true,
});
const buf = Buffer.from(data);
const json = JSON.parse(buf.subarray(20, 20 + buf.readUInt32LE(12)).toString());
console.log(
  json.nodes.filter((n) => n.children).map((n) => n.name),
  buf.length,
);
fs.writeFileSync("review/vision-engine.glb", buf);
