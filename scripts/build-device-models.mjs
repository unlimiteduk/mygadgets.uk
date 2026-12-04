/**
 * Original studio device meshes for the homepage hero.
 * No brand marks. Compressed with EXT_meshopt_compression.
 * Run: node scripts/build-device-models.mjs
 */
import { mkdir, stat } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { Document, NodeIO } from "@gltf-transform/core";
import { ALL_EXTENSIONS } from "@gltf-transform/extensions";
import { meshopt } from "@gltf-transform/functions";
import { MeshoptEncoder } from "meshoptimizer";
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";

const outDir = new URL("../public/models/", import.meta.url);

function rounded(w, h, d, radius, segments = 3) {
  const r = Math.min(radius, w / 2 - 0.0001, h / 2 - 0.0001, d / 2 - 0.0001);
  return new RoundedBoxGeometry(w, h, d, segments, Math.max(r, 0.0004));
}

function materials(doc) {
  const metal = (name, hex, roughness, metalness = 1) => {
    const color = new THREE.Color(hex);
    return doc
      .createMaterial(name)
      .setBaseColorFactor([color.r, color.g, color.b, 1])
      .setMetallicFactor(metalness)
      .setRoughnessFactor(roughness);
  };
  return {
    silver: metal("silver", "#d5d6da", 0.22),
    graphite: metal("graphite", "#3c3d42", 0.32),
    black: metal("black", "#141416", 0.45, 0.4),
    glass: metal("glass", "#0c0d10", 0.08, 0),
    key: metal("key", "#1c1d21", 0.62, 0.15),
    pcb: metal("pcb", "#0f6a38", 0.55, 0.05),
    gold: metal("gold", "#c6a15b", 0.28, 1),
    chip: metal("chip", "#1a1b1e", 0.4, 0.2),
    rubber: metal("rubber", "#2a2b30", 0.72, 0),
  };
}

function ensureIndex(geometry) {
  if (!geometry.getIndex()) {
    const count = geometry.getAttribute("position").count;
    const arr = new Uint32Array(count);
    for (let i = 0; i < count; i += 1) arr[i] = i;
    geometry.setIndex(new THREE.BufferAttribute(arr, 1));
  }
  return geometry;
}

function addGeo(doc, buffer, name, geometry, material, translation) {
  ensureIndex(geometry);
  const position = geometry.getAttribute("position");
  const normal = geometry.getAttribute("normal");
  const uv = geometry.getAttribute("uv");
  const index = geometry.getIndex();
  const prim = doc
    .createPrimitive()
    .setAttribute(
      "POSITION",
      doc.createAccessor().setType("VEC3").setArray(new Float32Array(position.array)).setBuffer(buffer),
    )
    .setAttribute(
      "NORMAL",
      doc.createAccessor().setType("VEC3").setArray(new Float32Array(normal.array)).setBuffer(buffer),
    )
    .setIndices(
      doc
        .createAccessor()
        .setType("SCALAR")
        .setArray(Uint32Array.from(index.array))
        .setBuffer(buffer),
    )
    .setMaterial(material);
  if (uv) {
    prim.setAttribute(
      "TEXCOORD_0",
      doc.createAccessor().setType("VEC2").setArray(new Float32Array(uv.array)).setBuffer(buffer),
    );
  }
  const mesh = doc.createMesh(name).addPrimitive(prim);
  const node = doc.createNode(name).setMesh(mesh);
  if (translation) node.setTranslation(translation);
  return node;
}

async function write(doc, filename) {
  await MeshoptEncoder.ready;
  await doc.transform(meshopt({ encoder: MeshoptEncoder, level: "medium" }));
  const io = new NodeIO().registerExtensions(ALL_EXTENSIONS).registerDependencies({
    "meshopt.encoder": MeshoptEncoder,
  });
  const path = fileURLToPath(new URL(filename, outDir));
  await io.write(path, doc);
  const size = (await stat(path)).size;
  console.log(`${filename} ${(size / 1024).toFixed(0)} KB`);
}

await mkdir(outDir, { recursive: true });

function fresh() {
  const doc = new Document();
  const buffer = doc.createBuffer();
  const mats = materials(doc);
  const root = doc.createNode("model");
  doc.createScene("hero").addChild(root);
  const add = (name, geometry, material, translation) => {
    const node = addGeo(doc, buffer, name, geometry, material, translation);
    return node;
  };
  return { doc, mats, root, add };
}

function buildLaptop() {
  const { doc, mats, root, add } = fresh();
  root.addChild(add("chassis", rounded(0.34, 0.016, 0.228, 0.004, 4), mats.silver, [0, 0.008, 0]));
  const keys = [];
  for (let row = 0; row < 5; row += 1) {
    for (let col = 0; col < 12; col += 1) {
      const key = rounded(0.02, 0.0016, 0.016, 0.0006, 2);
      key.translate(-0.132 + col * 0.024, 0.0172, -0.068 + row * 0.02);
      keys.push(key);
    }
  }
  root.addChild(add("keys", mergeGeometries(keys), mats.key));
  root.addChild(add("trackpad", rounded(0.092, 0.001, 0.058, 0.002, 2), mats.black, [0, 0.0166, 0.072]));

  const lid = doc.createNode("lid");
  lid.setTranslation([0, 0.016, -0.112]);
  const shell = rounded(0.34, 0.222, 0.008, 0.0035, 4);
  shell.translate(0, 0.111, 0);
  lid.addChild(add("lid-shell", shell, mats.silver));
  const screen = new THREE.PlaneGeometry(0.308, 0.19);
  screen.translate(0, 0.114, 0.0046);
  lid.addChild(add("screen", screen, mats.glass));
  root.addChild(lid);
  return doc;
}

function buildPhone(kind) {
  const { doc, mats, root, add } = fresh();
  const bodyMat = kind === "galaxy" ? mats.graphite : mats.silver;
  const w = kind === "galaxy" ? 0.078 : 0.074;
  const h = kind === "galaxy" ? 0.164 : 0.156;
  const d = 0.0082;
  root.addChild(add("body", rounded(w, h, d, 0.006, 5), bodyMat, [0, h / 2, 0]));
  const screen = new THREE.PlaneGeometry(w - 0.008, h - 0.01);
  screen.translate(0, h / 2, d / 2 + 0.0004);
  root.addChild(add("screen", screen, mats.glass));
  if (kind === "galaxy") {
    const bar = rounded(0.028, 0.01, 0.002, 0.0015, 2);
    root.addChild(add("cameras", bar, mats.black, [0, h - 0.02, -d / 2 - 0.0006]));
    const lens = new THREE.CylinderGeometry(0.0032, 0.0032, 0.001, 16);
    lens.rotateX(Math.PI / 2);
    lens.translate(-0.007, h - 0.02, -d / 2 - 0.0016);
    const lens2 = lens.clone().translate(0.014, 0, 0);
    root.addChild(add("lenses", mergeGeometries([lens, lens2]), mats.glass));
  } else {
    const bump = rounded(0.026, 0.026, 0.0022, 0.004, 3);
    root.addChild(add("cameras", bump, mats.graphite, [-w / 2 + 0.02, h - 0.022, -d / 2 - 0.0008]));
    const lens = new THREE.CylinderGeometry(0.0034, 0.0034, 0.001, 16);
    lens.rotateX(Math.PI / 2);
    const a = lens.clone();
    a.translate(-w / 2 + 0.014, h - 0.016, -d / 2 - 0.002);
    const b = lens.clone();
    b.translate(-w / 2 + 0.026, h - 0.028, -d / 2 - 0.002);
    root.addChild(add("lenses", mergeGeometries([a, b]), mats.black));
  }
  return doc;
}

function buildController() {
  const { mats, root, add, doc } = fresh();
  root.addChild(add("body", rounded(0.2, 0.034, 0.086, 0.016, 4), mats.graphite, [0, 0.042, -0.012]));
  const shoulderL = rounded(0.078, 0.034, 0.055, 0.014, 3);
  shoulderL.translate(-0.09, 0.038, 0.018);
  const shoulderR = rounded(0.078, 0.034, 0.055, 0.014, 3);
  shoulderR.translate(0.09, 0.038, 0.018);
  const gripL = rounded(0.05, 0.1, 0.044, 0.018, 3);
  gripL.rotateZ(0.48);
  gripL.translate(-0.125, 0.004, 0.04);
  const gripR = rounded(0.05, 0.1, 0.044, 0.018, 3);
  gripR.rotateZ(-0.48);
  gripR.translate(0.125, 0.004, 0.04);
  root.addChild(add("grips", mergeGeometries([ensureIndex(shoulderL), ensureIndex(shoulderR), ensureIndex(gripL), ensureIndex(gripR)]), mats.rubber));
  const stick = new THREE.CylinderGeometry(0.013, 0.015, 0.014, 20);
  const s1 = ensureIndex(stick.clone());
  s1.translate(-0.046, 0.066, 0.012);
  const s2 = ensureIndex(stick.clone());
  s2.translate(0.042, 0.066, -0.018);
  root.addChild(add("sticks", mergeGeometries([s1, s2]), mats.black));
  const buttons = [];
  for (let i = 0; i < 4; i += 1) {
    const b = new THREE.CylinderGeometry(0.0072, 0.0072, 0.005, 16);
    const ang = (i / 4) * Math.PI * 2 - Math.PI / 4;
    b.translate(0.062 + Math.cos(ang) * 0.016, 0.062, -0.028 + Math.sin(ang) * 0.016);
    buttons.push(ensureIndex(b));
  }
  const dpad = ensureIndex(rounded(0.028, 0.005, 0.009, 0.002, 1));
  dpad.translate(-0.064, 0.06, -0.02);
  const dpad2 = ensureIndex(rounded(0.009, 0.005, 0.028, 0.002, 1));
  dpad2.translate(-0.064, 0.06, -0.02);
  buttons.push(dpad, dpad2);
  root.addChild(add("buttons", mergeGeometries(buttons), mats.silver));
  root.addChild(add("touch", rounded(0.034, 0.003, 0.02, 0.004, 2), mats.black, [0, 0.061, -0.008]));
  return doc;
}

function buildUpgrades() {
  const { doc, mats, root, add } = fresh();
  const ram = doc.createNode("ram");
  const board = rounded(0.22, 0.005, 0.046, 0.0012, 2);
  ram.addChild(add("ram-board", board, mats.pcb, [0, 0.006, 0]));
  const chips = [];
  for (let i = 0; i < 8; i += 1) {
    const chip = rounded(0.018, 0.0022, 0.022, 0.0006, 1);
    chip.translate(-0.078 + i * 0.022, 0.01, 0.002);
    chips.push(chip);
  }
  ram.addChild(add("ram-chips", mergeGeometries(chips), mats.chip));
  const fingers = [];
  for (let i = 0; i < 12; i += 1) {
    const finger = new THREE.BoxGeometry(0.006, 0.0012, 0.012);
    finger.translate(0.1, 0.006, -0.02 + i * 0.0036);
    fingers.push(finger);
  }
  ram.addChild(add("ram-contacts", mergeGeometries(fingers), mats.gold));

  const ssd = doc.createNode("ssd");
  ssd.addChild(add("ssd-board", rounded(0.15, 0.004, 0.034, 0.0012, 2), mats.pcb, [0, 0.004, 0]));
  const nand = rounded(0.032, 0.0024, 0.02, 0.0006, 1);
  ssd.addChild(add("ssd-chip", nand, mats.black, [0.01, 0.008, 0]));
  const contacts = [];
  for (let i = 0; i < 8; i += 1) {
    const c = new THREE.BoxGeometry(0.008, 0.001, 0.004);
    c.translate(-0.066, 0.004, -0.012 + i * 0.0034);
    contacts.push(c);
  }
  ssd.addChild(add("ssd-contacts", mergeGeometries(contacts), mats.gold));
  root.addChild(ram);
  root.addChild(ssd);
  return doc;
}

await write(buildLaptop(), "laptop.glb");
await write(buildPhone("iphone"), "phone.glb");
await write(buildPhone("galaxy"), "galaxy.glb");
await write(buildController(), "controller.glb");
await write(buildUpgrades(), "upgrades.glb");
