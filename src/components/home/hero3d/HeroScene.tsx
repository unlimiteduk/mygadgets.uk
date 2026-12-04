import { Suspense, useEffect, useLayoutEffect, useMemo, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { ContactShadows, Environment, useGLTF, useTexture } from "@react-three/drei";
import { Bloom, EffectComposer } from "@react-three/postprocessing";
import gsap from "gsap";
import { Box3, MeshBasicMaterial, SRGBColorSpace, Vector3, type Group, type Object3D } from "three";
import type { RefObject } from "react";
import type { HeroPointer } from "./HeroCanvas";
import { useSlideIndex } from "../swipe-bus";

const MODELS = {
  laptop: "/models/laptop.glb",
  phone: "/models/phone.glb",
  galaxy: "/models/galaxy.glb",
  controller: "/models/controller.glb",
  upgrades: "/models/upgrades.glb",
} as const;

for (const url of Object.values(MODELS)) useGLTF.preload(url, false, true);

const EASE = "power4.out";
const CLOSED = Math.PI / 2;
const OPEN = -0.32;
const MAX_Y = (15 * Math.PI) / 180;
const box = new Box3();
const point = new Vector3();

function paintScreen(root: Object3D, material: MeshBasicMaterial) {
  const screen = root.getObjectByName("screen");
  if (screen && "isMesh" in screen && screen.isMesh) {
    (screen as unknown as { material: MeshBasicMaterial }).material = material;
  }
}

function useClone(url: string) {
  const gltf = useGLTF(url, false, true);
  return useMemo(() => gltf.scene.clone(true), [gltf.scene]);
}

interface SceneProps {
  pointerRef: RefObject<HeroPointer>;
  scrollRef: RefObject<number>;
  onReady: () => void;
  mobile: boolean;
}

function Slides({ pointerRef, scrollRef, onReady, mobile }: SceneProps) {
  const laptop = useClone(MODELS.laptop);
  const phone = useClone(MODELS.phone);
  const galaxy = useClone(MODELS.galaxy);
  const controller = useClone(MODELS.controller);
  const upgrades = useClone(MODELS.upgrades);
  const fanLaptop = useClone(MODELS.laptop);
  const fanPhone = useClone(MODELS.phone);
  const fanGalaxy = useClone(MODELS.galaxy);
  const green = useTexture("/images/swipe/screen-green.webp");
  const phoneTex = useTexture("/images/swipe/screen-phone.webp");
  const galaxyTex = useTexture("/images/swipe/screen-galaxy.webp");
  const outers = useRef<(Group | null)[]>([null, null, null, null, null, null]);
  const inners = useRef<(Group | null)[]>([null, null, null, null, null, null]);
  const settled = useRef(false);
  const idle = useRef(0);
  const yaw = useRef(0);
  const pitch = useRef(0);
  const prev = useRef<number | null>(null);
  const readySent = useRef(false);
  const onReadyRef = useRef(onReady);
  onReadyRef.current = onReady;
  const index = useSlideIndex();
  const { camera, gl, scene } = useThree();

  const mats = useMemo(() => {
    const prepare = (source: typeof green) => {
      const map = source.clone();
      map.colorSpace = SRGBColorSpace;
      map.anisotropy = 4;
      map.needsUpdate = true;
      return map;
    };
    return {
      green: new MeshBasicMaterial({ map: prepare(green), toneMapped: false }),
      phone: new MeshBasicMaterial({ map: prepare(phoneTex), toneMapped: false }),
      galaxy: new MeshBasicMaterial({ map: prepare(galaxyTex), toneMapped: false }),
    };
  }, [green, phoneTex, galaxyTex]);

  useLayoutEffect(() => {
    paintScreen(laptop, mats.green);
    paintScreen(phone, mats.phone);
    paintScreen(galaxy, mats.galaxy);
    paintScreen(fanLaptop, mats.green);
    paintScreen(fanPhone, mats.phone);
    paintScreen(fanGalaxy, mats.galaxy);
    const lid = laptop.getObjectByName("lid");
    const fanLid = fanLaptop.getObjectByName("lid");
    if (lid) lid.rotation.x = CLOSED;
    if (fanLid) fanLid.rotation.x = CLOSED;
    inners.current.forEach((inner) => {
      if (inner) inner.visible = false;
    });
  }, [laptop, phone, galaxy, fanLaptop, fanPhone, fanGalaxy, mats]);

  function playIn(next: number, tl: gsap.core.Timeline) {
    const inner = inners.current[next];
    if (!inner) return;
    inner.visible = true;
    inner.position.set(0, 0, 0);
    inner.rotation.set(0, 0, 0);
    gsap.killTweensOf([inner.position, inner.rotation]);
    if (next === 0) {
      const lid = laptop.getObjectByName("lid");
      if (!lid) return;
      gsap.killTweensOf(lid.rotation);
      inner.position.set(1.15, 0.12, 0);
      inner.rotation.set(0.12, -0.62 + Math.PI * 2, 0);
      lid.rotation.x = CLOSED;
      tl.to(inner.position, { x: -0.04, y: 0, z: 0, duration: 1.35, ease: EASE }, 0);
      tl.to(inner.rotation, { x: 0.08, y: -0.62, z: 0, duration: 1.4, ease: EASE }, 0);
      tl.to(lid.rotation, { x: OPEN, duration: 0.95, ease: "power3.inOut" }, 0.48);
    } else if (next === 1) {
      inner.position.set(0, 0.02, -0.2);
      inner.rotation.set(0.04, Math.PI, 0);
      tl.to(inner.position, { y: 0, z: 0, duration: 1.3, ease: EASE }, 0);
      tl.to(inner.rotation, { x: 0.1, y: -0.46, z: 0, duration: 1.4, ease: EASE }, 0);
    } else if (next === 2) {
      const spin = { y: 1.15 };
      scene.environmentRotation.set(0, spin.y, 0);
      inner.position.set(0.15, 0.04, -0.12);
      inner.rotation.set(0.25, Math.PI * 2 + 0.85, 0.12);
      tl.to(inner.position, { x: 0, y: 0, z: 0, duration: 1.4, ease: "power3.out" }, 0);
      tl.to(inner.rotation, { x: 0.14, y: 0.68, z: 0, duration: 1.5, ease: "power3.out" }, 0);
      tl.to(spin, {
        y: -0.2,
        duration: 1.5,
        ease: "power2.out",
        onUpdate: () => scene.environmentRotation.set(0, spin.y, 0),
      }, 0);
    } else if (next === 3) {
      inner.position.set(0, 0.28, -0.08);
      inner.rotation.set(1.15, -2.2, 0.7);
      tl.to(inner.position, { y: 0.02, z: 0, duration: 1.35, ease: EASE }, 0);
      tl.to(inner.rotation, { x: 0.62, y: -0.5, z: 0.04, duration: 1.4, ease: EASE }, 0);
    } else if (next === 4) {
      const ram = upgrades.getObjectByName("ram");
      const ssd = upgrades.getObjectByName("ssd");
      if (!ram || !ssd) return;
      gsap.killTweensOf([ram.position, ssd.position]);
      inner.rotation.set(0.55, -0.35, 0);
      ram.position.x = -0.62;
      ssd.position.x = 0.62;
      tl.to(inner.rotation, { x: 0.62, y: -0.2, z: 0, duration: 1.15, ease: EASE }, 0);
      tl.to(ram.position, { x: -0.13, duration: 1.05, ease: EASE }, 0);
      tl.to(ssd.position, { x: 0.11, duration: 1.05, ease: EASE }, 0);
      tl.to(ram.position, { x: -0.116, duration: 0.1, ease: "power2.out" }, 1.05);
      tl.to(ssd.position, { x: 0.066, duration: 0.1, ease: "power2.out" }, 1.05);
    } else {
      const lid = fanLaptop.getObjectByName("lid");
      if (!lid) return;
      gsap.killTweensOf([fanPhone.position, fanPhone.rotation, fanGalaxy.position, fanGalaxy.rotation, fanLaptop.rotation, lid.rotation]);
      fanPhone.scale.setScalar(1.75);
      fanGalaxy.scale.setScalar(1.7);
      inner.position.set(-0.02, 0, 0);
      fanLaptop.position.set(0, 0, -0.02);
      fanPhone.position.set(-0.04, 0, 0.02);
      fanGalaxy.position.set(0.04, 0, 0.02);
      fanLaptop.rotation.set(0.08, 0.15, 0);
      fanPhone.rotation.set(0.1, 0.2, 0);
      fanGalaxy.rotation.set(0.1, -0.2, 0);
      lid.rotation.x = CLOSED;
      tl.to(fanLaptop.rotation, { x: 0.06, y: -0.42, z: 0, duration: 1.25, ease: "power3.out" }, 0);
      tl.to(lid.rotation, { x: OPEN * 0.9, duration: 0.95, ease: "power3.inOut" }, 0.28);
      tl.to(fanPhone.position, { x: -0.28, y: 0.01, z: 0.08, duration: 1.3, ease: "power3.out" }, 0.08);
      tl.to(fanPhone.rotation, { x: 0.06, y: -0.5, z: 0.04, duration: 1.3, ease: "power3.out" }, 0.08);
      tl.to(fanGalaxy.position, { x: 0.29, y: 0.01, z: 0.06, duration: 1.3, ease: "power3.out" }, 0.14);
      tl.to(fanGalaxy.rotation, { x: 0.08, y: 0.62, z: -0.04, duration: 1.3, ease: "power3.out" }, 0.14);
    }
  }

  function playOut(previous: number, tl: gsap.core.Timeline) {
    const inner = inners.current[previous];
    if (!inner) return;
    tl.to(inner.rotation, { y: inner.rotation.y - Math.PI * 1.15, duration: 0.72, ease: "power3.in" }, 0);
    tl.to(inner.position, { z: -0.45, y: inner.position.y + 0.12, duration: 0.72, ease: "power3.in" }, 0);
    tl.set(inner, { visible: false }, 0.74);
  }

  useEffect(() => {
    const from = prev.current;
    settled.current = false;
    const tl = gsap.timeline({
      onComplete: () => {
        settled.current = true;
      },
    });
    if (from !== null && from !== index) playOut(from, tl);
    playIn(index, tl);
    if (!readySent.current) {
      readySent.current = true;
      onReadyRef.current();
    }
    prev.current = index;
    return () => {
      tl.kill();
    };
    // playIn closes over stable cloned scenes. Re-running only when the slide changes.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [index]);

  useFrame((_, delta) => {
    const outer = outers.current[index];
    const inner = inners.current[index];
    if (!outer || !inner) return;
    const dt = Math.min(delta, 0.05);
    if (settled.current) idle.current += dt;
    const pointer = pointerRef.current;
    const aimY = pointer?.on ? pointer.x * 2 * MAX_Y : 0;
    const aimX = pointer?.on ? -pointer.y * 2 * MAX_Y * 0.55 : 0;
    yaw.current += (aimY - yaw.current) * 0.08;
    pitch.current += (aimX - pitch.current) * 0.08;
    const turn = settled.current && !pointer?.on ? Math.sin(idle.current * 0.35) * 0.07 : 0;
    const bob = settled.current ? Math.sin(idle.current * 0.8) * 0.008 : 0;
    outer.rotation.y = yaw.current + turn;
    outer.rotation.x = pitch.current;
    outer.position.y = bob;
    const scroll = scrollRef.current ?? 0;
    const shrink = 1 - Math.min(1, Math.max(0, scroll)) * 0.18;
    outer.scale.setScalar(shrink);
    outer.rotation.z = scroll * -0.15;

    if (mobile || !inner.visible) return;
    const stage = gl.domElement.closest(".swipe-stage");
    if (!stage) return;
    box.setFromObject(inner);
    const host = stage.getBoundingClientRect();
    const view = gl.domElement.getBoundingClientRect();
    let best = -Infinity;
    let worst = Infinity;
    let tr = { x: 0, y: 0 };
    let bl = { x: 0, y: 0 };
    for (const x of [box.min.x, box.max.x]) {
      for (const y of [box.min.y, box.max.y]) {
        for (const z of [box.min.z, box.max.z]) {
          point.set(x, y, z).project(camera);
          const sx = (point.x * 0.5 + 0.5) * view.width + view.left - host.left;
          const sy = (-point.y * 0.5 + 0.5) * view.height + view.top - host.top;
          const score = sx - sy;
          if (score > best) {
            best = score;
            tr = { x: sx, y: sy };
          }
          if (score < worst) {
            worst = score;
            bl = { x: sx, y: sy };
          }
        }
      }
    }
    const blEl = stage.querySelector<HTMLElement>('.swipe-scene.is-on [data-pill="bl"]');
    const trEl = stage.querySelector<HTMLElement>('.swipe-scene.is-on [data-pill="tr"]');
    const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value));
    if (blEl) {
      const width = blEl.offsetWidth || 148;
      blEl.style.left = `${clamp(bl.x - width - 8, 8, stage.clientWidth - width - 8)}px`;
      blEl.style.top = `${clamp(bl.y + 6, 8, stage.clientHeight - 44)}px`;
    }
    if (trEl) {
      const width = trEl.offsetWidth || 150;
      trEl.style.left = `${clamp(tr.x + 10, 8, stage.clientWidth - width - 8)}px`;
      trEl.style.top = `${clamp(tr.y - 20, 8, stage.clientHeight - 44)}px`;
    }
  });

  const slide = (index: number, node: Object3D, scale: number) => (
    <group key={index} ref={(nodeRef) => { outers.current[index] = nodeRef; }}>
      <group ref={(nodeRef) => { inners.current[index] = nodeRef; }} scale={scale}>
        {index === 5 ? (
          <>
            <primitive object={fanLaptop} />
            <primitive object={fanPhone} />
            <primitive object={fanGalaxy} />
          </>
        ) : (
          <primitive object={node} />
        )}
      </group>
    </group>
  );

  return (
    <>
      {slide(0, laptop, 1.62)}
      {slide(1, phone, 3.05)}
      {slide(2, galaxy, 2.95)}
      {slide(3, controller, 2.45)}
      {slide(4, upgrades, 2.05)}
      {slide(5, fanLaptop, 0.98)}
    </>
  );
}

function Aim() {
  const camera = useThree((state) => state.camera);
  useLayoutEffect(() => {
    camera.position.set(0, 0.22, 1.78);
    camera.lookAt(0, 0.1, 0);
    camera.updateProjectionMatrix();
  }, [camera]);
  return null;
}

export default function HeroScene(props: SceneProps) {
  return (
    <Suspense fallback={null}>
      <Aim />
      <ambientLight intensity={0.35} />
      <directionalLight position={[2.4, 3.2, 2.2]} intensity={1.15} />
      <directionalLight position={[-2.2, 1.4, -1.2]} intensity={0.28} />
      <Environment files="/hdri/studio_small_09_1k.hdr" environmentIntensity={0.85} />
      <ContactShadows position={[0, 0, 0]} opacity={0.32} scale={3.4} blur={2.6} far={0.8} color="#1c1914" resolution={props.mobile ? 256 : 512} />
      <Slides {...props} />
      {props.mobile ? null : (
        <EffectComposer multisampling={0} enableNormalPass={false}>
          <Bloom luminanceThreshold={0.92} mipmapBlur intensity={0.18} radius={0.35} />
        </EffectComposer>
      )}
    </Suspense>
  );
}
