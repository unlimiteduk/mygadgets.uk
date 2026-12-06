import { memo, useLayoutEffect, useRef } from "react";
import { Link } from "react-router";
import { ClipboardCheck, Shield, Star } from "lucide-react";
import { SITE, warrantyHyphen } from "@/data/site";
import { useGoogleRating } from "@/components/useGoogleRating";
import { HERO_HOURS, SLIDES, type SwipeFact, type SwipeIcon } from "./swipe-data";
import { bindSwipeGo, publishSlide } from "./swipe-bus";
import "./swipe-hero.css";

const SIZES = "(max-width: 860px) 78vw, 36vw";
const MAX_TILT = 3;
const EASE_IN = "cubic-bezier(0.22, 1, 0.36, 1)";
const EASE_TINT = "cubic-bezier(0.4, 0, 0.2, 1)";
/** How long a settled slide stays up before the next one starts. The first slide uses the same wait. */
const SLIDE_DWELL_MS = 3000;
/** Pixels this close to the frame's own backdrop become transparent. */
const KEY_LO = 10;
const KEY_HI = 22;

interface SceneBits {
  scene: HTMLElement;
  bg: HTMLElement;
  word: HTMLElement;
  device: HTMLElement;
  tilt: HTMLElement;
  glare: HTMLElement;
  sheen: HTMLElement;
  shadow: HTMLElement;
  video: HTMLVideoElement;
  matte: HTMLCanvasElement;
  ctx: CanvasRenderingContext2D | null;
  raf: number;
  vfc: number;
  pills: HTMLElement[];
  title: HTMLElement | null;
  fades: HTMLElement[];
}

/** Drop the clip's flat backdrop so the square never reads as a box. The backdrop shifts during the spin, so each frame is keyed to its own top edge. */
function keyFrame(video: HTMLVideoElement, canvas: HTMLCanvasElement, ctx: CanvasRenderingContext2D) {
  const w = canvas.width;
  const h = canvas.height;
  ctx.drawImage(video, 0, 0, w, h);
  const image = ctx.getImageData(0, 0, w, h);
  const data = image.data;
  const rs: number[] = [];
  const gs: number[] = [];
  const bs: number[] = [];
  for (let x = 24; x < w - 24; x += 16) {
    const i = (3 * w + x) * 4;
    rs.push(data[i]);
    gs.push(data[i + 1]);
    bs.push(data[i + 2]);
  }
  if (!rs.length) return;
  rs.sort((a, b) => a - b);
  gs.sort((a, b) => a - b);
  bs.sort((a, b) => a - b);
  const mid = rs.length >> 1;
  const br = rs[mid];
  const bg = gs[mid];
  const bb = bs[mid];
  const span = KEY_HI - KEY_LO;
  for (let i = 0; i < data.length; i += 4) {
    const dist = Math.max(Math.abs(data[i] - br), Math.abs(data[i + 1] - bg), Math.abs(data[i + 2] - bb));
    if (dist <= KEY_LO) data[i + 3] = 0;
    else if (dist >= KEY_HI) data[i + 3] = 255;
    else {
      const t = (dist - KEY_LO) / span;
      data[i + 3] = Math.round(t * t * (3 - 2 * t) * 255);
    }
  }
  ctx.putImageData(image, 0, 0);
}

function clamp(value: number, min: number, max: number) {
  return Math.max(min, Math.min(max, value));
}

function FactIcon({ name }: { name: SwipeIcon }) {
  if (name === "shield") return <Shield size={14} strokeWidth={1.75} aria-hidden="true" />;
  if (name === "star") return <Star size={14} strokeWidth={1.5} fill="currentColor" aria-hidden="true" />;
  return <ClipboardCheck size={14} strokeWidth={1.75} aria-hidden="true" />;
}

function HeroTrust() {
  const rating = useGoogleRating();
  const score = rating.average.toFixed(1);
  return (
    <p className="swipe-trust">
      Free diagnosis
      <span aria-hidden="true"> · </span>
      {warrantyHyphen(SITE.repairsWarranty)} warranty
      <span aria-hidden="true"> · </span>
      <Link to="/reviews/">
        {score} from {rating.count} Google reviews
      </Link>
      <span className="swipe-trust-where">
        <span aria-hidden="true"> · </span>
        {SITE.street}, {SITE.locality}
      </span>
    </p>
  );
}

function FactPill({ fact, className, slot }: { fact: SwipeFact; className?: string; slot?: "bl" | "tr" }) {
  const rating = useGoogleRating();
  const text =
    fact.icon === "star"
      ? `${rating.average.toFixed(1)} · ${rating.count} Google reviews`
      : fact.text;
  return (
    <p className={className ?? "swipe-pill"} data-pill={slot}>
      <FactIcon name={fact.icon} />
      <span>{text}</span>
    </p>
  );
}

function Shot({ name, w, h, sw, eager, alt }: { name: string; w: number; h: number; sw: number; eager?: boolean; alt: string }) {
  const avif = `/images/swipe/${name}.avif ${w}w, /images/swipe/${name}-sm.avif ${sw}w`;
  const webp = `/images/swipe/${name}.webp ${w}w, /images/swipe/${name}-sm.webp ${sw}w`;
  return (
    <picture>
      <source type="image/avif" srcSet={avif} sizes={SIZES} />
      <img
        src={`/images/swipe/${name}.webp`}
        srcSet={webp}
        sizes={SIZES}
        alt={alt}
        width={w}
        height={h}
        decoding="async"
        loading={eager ? "eager" : "lazy"}
        fetchPriority={eager ? "high" : "low"}
      />
    </picture>
  );
}

function SwipeHero() {
  const rootRef = useRef<HTMLElement>(null);
  const indexRef = useRef(0);
  const goRef = useRef<(n: number) => void>(() => {});

  useLayoutEffect(() => {
    const rootEl = rootRef.current;
    if (!rootEl) return;
    const root: HTMLElement = rootEl;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const scenes: SceneBits[] = SLIDES.map((_, index) => {
      const scene = root.querySelector<HTMLElement>(`[data-scene="${index}"]`)!;
      const matte = scene.querySelector<HTMLCanvasElement>("[data-matte]")!;
      return {
        scene,
        bg: root.querySelector<HTMLElement>(`[data-bg="${index}"]`)!,
        word: root.querySelector<HTMLElement>(`[data-word="${index}"]`)!,
        device: scene.querySelector<HTMLElement>("[data-device]")!,
        tilt: scene.querySelector<HTMLElement>("[data-tilt]")!,
        glare: scene.querySelector<HTMLElement>("[data-glare]")!,
        sheen: scene.querySelector<HTMLElement>("[data-sheen]")!,
        shadow: scene.querySelector<HTMLElement>("[data-shadow]")!,
        video: scene.querySelector<HTMLVideoElement>("[data-clip]")!,
        matte,
        ctx: matte.getContext("2d", { willReadFrequently: true, alpha: true }),
        raf: 0,
        vfc: 0,
        pills: [...scene.querySelectorAll<HTMLElement>("[data-pill]")],
        title: root.querySelector<HTMLElement>(`[data-title="${index}"]`),
        fades: [...root.querySelectorAll<HTMLElement>(`[data-fade="${index}"]`)],
      };
    });
    const dots = [...root.querySelectorAll<HTMLButtonElement>("[data-dot]")];
    const countEl = root.querySelector<HTMLElement>("[data-count]");
    const stage = root.querySelector<HTMLElement>(".swipe-stage")!;
    const copyCol = root.querySelector<HTMLElement>(".swipe-copycol")!;
    let current = 0;
    let busy = false;
    const timers: number[] = [];
    const later = (fn: () => void, ms: number) => {
      timers.push(window.setTimeout(fn, ms));
    };
    let frame = 0;
    let running = true;
    let seen = false;
    let tiltX = 0;
    let tiltY = 0;
    let targetX = 0;
    let targetY = 0;
    let pointing = false;
    let returning = false;
    let returnStart = 0;
    let returnFromX = 0;
    let returnFromY = 0;
    let pausedFocus = false;
    let pausedTouch = false;
    let remain = SLIDE_DWELL_MS;
    let lastTick = performance.now();

    const reduced = () => motion.matches;
    const mobile = () => root.clientWidth <= 860;
    const allowTilt = () => !reduced() && !mobile();

    function show(index: number) {
      scenes.forEach((scene, sceneIndex) => {
        const on = sceneIndex === index;
        scene.scene.classList.toggle("is-on", on);
        scene.bg.classList.toggle("is-on", on);
        scene.word.classList.toggle("is-on", on);
        scene.scene.toggleAttribute("inert", !on);
        scene.scene.setAttribute("aria-hidden", on ? "false" : "true");
      });
      root.querySelectorAll<HTMLElement>("[data-copy]").forEach((copy) => {
        const on = Number(copy.dataset.copy) === index;
        copy.classList.toggle("is-on", on);
        copy.toggleAttribute("inert", !on);
        copy.setAttribute("aria-hidden", on ? "false" : "true");
      });
      dots.forEach((dot, dotIndex) => {
        const on = dotIndex === index;
        dot.classList.toggle("is-on", on);
        dot.setAttribute("aria-selected", on ? "true" : "false");
      });
      if (countEl) countEl.textContent = String(index + 1).padStart(2, "0");
      document.documentElement.dataset.swipe = SLIDES[index].id;
      publishSlide(index);
    }

    function halt(scene: SceneBits) {
      if (scene.vfc) {
        scene.video.cancelVideoFrameCallback(scene.vfc);
        scene.vfc = 0;
      }
      if (scene.raf) {
        window.cancelAnimationFrame(scene.raf);
        scene.raf = 0;
      }
    }

    function pump(scene: SceneBits) {
      halt(scene);
      const { video, matte, ctx } = scene;
      const tick = () => {
        if (!running) return;
        if (ctx && video.readyState >= 2) keyFrame(video, matte, ctx);
        if (video.paused || video.ended) return;
        if (typeof video.requestVideoFrameCallback === "function") {
          scene.vfc = video.requestVideoFrameCallback(() => tick());
        } else {
          scene.raf = window.requestAnimationFrame(tick);
        }
      };
      tick();
    }

    function stopClip(scene: SceneBits) {
      halt(scene);
      scene.video.classList.remove("is-on");
      scene.matte.classList.remove("is-on");
      scene.video.pause();
    }

    function ensureSources(video: HTMLVideoElement) {
      if (video.dataset.ready === "1") return;
      const webm = document.createElement("source");
      webm.src = video.dataset.webm || "";
      webm.type = "video/webm";
      const mp4 = document.createElement("source");
      mp4.src = video.dataset.mp4 || "";
      mp4.type = "video/mp4";
      video.append(webm, mp4);
      video.dataset.ready = "1";
      video.preload = "auto";
    }

    function playClip(index: number) {
      scenes.forEach((scene, sceneIndex) => {
        if (sceneIndex !== index) stopClip(scene);
      });
      const scene = scenes[index];
      const video = scene.video;
      if (reduced()) return;
      const fresh = !video.querySelector("source");
      ensureSources(video);
      const start = () => {
        if (!running || indexRef.current !== index) return;
        try {
          video.currentTime = 0;
        } catch {
          /* metadata not ready yet */
        }
        video
          .play()
          .then(() => {
            if (indexRef.current !== index) return;
            pump(scene);
            video.classList.add("is-on");
            scene.matte.classList.add("is-on");
          })
          .catch(() => {
            video.classList.remove("is-on");
            scene.matte.classList.remove("is-on");
          });
      };
      if (video.readyState >= 2) start();
      else {
        video.addEventListener("canplay", start, { once: true });
        if (fresh) video.load();
      }
    }

    scenes.forEach((scene) => {
      scene.video.addEventListener("ended", () => {
        halt(scene);
        scene.video.classList.remove("is-on");
        scene.matte.classList.remove("is-on");
      });
    });

    function alphaCorners(img: HTMLImageElement) {
      if (!img.naturalWidth) return null;
      if (img.dataset.corners) return JSON.parse(img.dataset.corners) as { blx: number; bly: number; trx: number; try: number };
      const w = 96;
      const h = Math.max(1, Math.round((w * img.naturalHeight) / img.naturalWidth));
      const canvas = document.createElement("canvas");
      canvas.width = w;
      canvas.height = h;
      const ctx = canvas.getContext("2d", { willReadFrequently: true });
      if (!ctx) return null;
      ctx.drawImage(img, 0, 0, w, h);
      const data = ctx.getImageData(0, 0, w, h).data;
      const solid = (x: number, y: number) => data[(y * w + x) * 4 + 3] > 48;
      const nearest = (x0: number, y0: number) => {
        let best = { x: x0, y: y0, d: Infinity };
        for (let y = 0; y < h; y += 1) {
          for (let x = 0; x < w; x += 1) {
            if (!solid(x, y)) continue;
            const d = (x - x0) ** 2 + (y - y0) ** 2;
            if (d < best.d) best = { x, y, d };
          }
        }
        return best;
      };
      const bl = nearest(0, h - 1);
      const tr = nearest(w - 1, 0);
      const corners = { blx: bl.x / w, bly: bl.y / h, trx: tr.x / w, try: tr.y / h };
      img.dataset.corners = JSON.stringify(corners);
      return corners;
    }

    function layout() {
      const heroH = root.clientHeight;
      const narrow = mobile();
      const stageW = stage.clientWidth;
      const stageH = stage.clientHeight;
      if (stageW < 40) return;
      const heroBox = root.getBoundingClientRect();
      const stageLeft = stage.getBoundingClientRect().left - heroBox.left;
      const svh = window.visualViewport?.height ?? window.innerHeight;
      let ink = 0;
      if (!narrow) {
        copyCol.querySelectorAll<HTMLElement>(".swipe-title span, .swipe-lede, .swipe-cta a").forEach((node) => {
          const range = document.createRange();
          range.selectNodeContents(node);
          ink = Math.max(ink, range.getBoundingClientRect().right - heroBox.left);
        });
      }
      scenes.forEach((scene, index) => {
        const hero = SLIDES[index].hero;
        const aspect = hero.w / hero.h;
        let boxH = narrow ? svh * 0.4 : heroH * 0.58;
        let boxW = boxH * aspect;
        const cap = Math.max(160, stageW - (narrow ? 0 : 16));
        if (boxW > cap) {
          boxW = cap;
          boxH = boxW / aspect;
        }
        // On a phone the sticky bar covers the bottom of the first screen.
        // Keep the product shorter so the slogan, quote and call stay above it.
        if (narrow) {
          const maxH = svh * 0.17;
          if (boxH > maxH) {
            boxH = maxH;
            boxW = boxH * aspect;
          }
        }
        const left = (stageW - boxW) / 2;
        scene.device.style.left = `${left}px`;
        scene.device.style.width = `${boxW}px`;
        scene.device.style.height = `${boxH}px`;
        scene.device.style.bottom = "0px";
        scene.device.style.transform = "none";
        scene.device.style.top = "auto";
        scene.shadow.style.width = `${boxW * 0.7}px`;
        scene.shadow.style.left = `${left + boxW / 2}px`;
        scene.shadow.style.transform = "translateX(-50%)";
        scene.shadow.style.bottom = "-6px";
        scene.device.dataset.boxH = String(boxH);
        const clip = SLIDES[index].clip;
        const side = Math.max(boxW / clip.w, boxH / clip.h);
        const localX = (boxW - clip.w * side) / 2;
        const localY = (boxH - clip.h * side) / 2;
        const clipW = `${side}px`;
        const clipH = `${side}px`;
        const clipL = `${localX - clip.x * side}px`;
        const clipT = `${localY - clip.y * side}px`;
        scene.video.style.width = clipW;
        scene.video.style.height = clipH;
        scene.video.style.left = clipL;
        scene.video.style.top = clipT;
        scene.matte.style.width = clipW;
        scene.matte.style.height = clipH;
        scene.matte.style.left = clipL;
        scene.matte.style.top = clipT;
        const top = (narrow ? boxH : stageH) - boxH;
        const [bl, tr] = scene.pills;
        const img = scene.device.querySelector("img");
        const corners = img ? alphaCorners(img) : null;
        if (!narrow && bl && tr) {
          const anchorL = left + (corners ? corners.blx : 0) * boxW;
          const anchorB = top + (corners ? corners.bly : 1) * boxH;
          const anchorR = left + (corners ? corners.trx : 1) * boxW;
          const anchorT = top + (corners ? corners.try : 0) * boxH;
          const blW = bl.offsetWidth || 148;
          const trW = tr.offsetWidth || 160;
          const minLeft = Math.max(4, ink + 14 - stageLeft);
          bl.style.left = `${Math.min(stageW - blW - 4, Math.max(anchorL - (blW - 24), minLeft))}px`;
          bl.style.top = `${anchorB - 24}px`;
          bl.style.opacity = "1";
          tr.style.left = `${Math.max(4, Math.min(anchorR - 16, stageW - trW - 4))}px`;
          tr.style.top = `${Math.max(0, anchorT - 16)}px`;
          tr.style.opacity = "1";
        }
      });
      if (narrow) {
        const activeH = Number(scenes[current].device.dataset.boxH) || svh * 0.4;
        stage.style.height = `${activeH}px`;
      } else {
        stage.style.height = "";
      }
      if (!narrow) {
        const floor = scenes[current].device.getBoundingClientRect().bottom - heroBox.top;
        scenes.forEach((scene) => {
          scene.word.style.top = "auto";
          scene.word.style.bottom = `${heroBox.height - floor + 18}px`;
        });
      }
    }

    function place() {
      const quiet = !allowTilt();
      const x = quiet ? 0 : tiltX;
      const y = quiet ? 0 : tiltY;
      const scene = scenes[current];
      if (!scene.tilt.getAnimations().length) {
        scene.tilt.style.transform = `rotateX(${x.toFixed(3)}deg) rotateY(${y.toFixed(3)}deg)`;
      }
      const amount = quiet ? 0 : Math.min(1, Math.hypot(x, y) / MAX_TILT);
      scene.glare.style.opacity = (amount * 0.12).toFixed(3);
      scene.sheen.style.transform = `translate3d(${(-y * 10).toFixed(1)}px, ${(x * 8).toFixed(1)}px, 0)`;
      const px = quiet ? 0 : clamp((y / MAX_TILT) * 10, -10, 10);
      const py = quiet ? 0 : clamp((-x / MAX_TILT) * 10, -10, 10);
      scene.pills.forEach((pill) => {
        if (pill.getAnimations().length) return;
        pill.style.transform = `translate3d(${px.toFixed(2)}px, ${py.toFixed(2)}px, 0)`;
      });
    }

    function settle(el: HTMLElement) {
      el.getAnimations().forEach((animation) => animation.cancel());
    }

    function go(next: number) {
      const count = scenes.length;
      next = (next + count) % count;
      if (next < 0) next += count;
      if (busy || next === current) return;
      indexRef.current = next;
      remain = SLIDE_DWELL_MS;
      tiltX = 0;
      tiltY = 0;
      targetX = 0;
      targetY = 0;
      busy = true;
      const outgoing = scenes[current];
      const incoming = scenes[next];
      incoming.bg.classList.add("is-on");
      incoming.bg.style.opacity = "0";
      incoming.bg.animate([{ opacity: 0 }, { opacity: 1 }], {
        duration: 700,
        easing: EASE_TINT,
        fill: "forwards",
      });
      incoming.scene.classList.add("is-on");
      outgoing.word.classList.remove("is-on");
      incoming.word.classList.add("is-on");
      document.documentElement.dataset.swipe = SLIDES[next].id;
      publishSlide(next);
      playClip(next);
      outgoing.tilt.animate(
        [
          { opacity: 1, transform: "rotateX(0deg) rotateY(0deg) scale(1)" },
          { opacity: 0, transform: "rotateX(0deg) rotateY(0deg) scale(0.98)" },
        ],
        { duration: 300, easing: "ease-out", fill: "forwards" },
      );
      incoming.tilt.animate(
        [
          { opacity: 0, transform: "rotateX(0deg) rotateY(0deg) scale(0.98)" },
          { opacity: 1, transform: "rotateX(0deg) rotateY(0deg) scale(1)" },
        ],
        { duration: 500, easing: EASE_IN, fill: "forwards" },
      );
      outgoing.pills.forEach((pill) => {
        pill.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 300, easing: "ease-out", fill: "forwards" });
      });
      incoming.pills.forEach((pill) => {
        pill.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 500, easing: EASE_IN, fill: "forwards" });
      });
      const outCopy = root.querySelector<HTMLElement>(`[data-copy="${current}"]`);
      const inCopy = root.querySelector<HTMLElement>(`[data-copy="${next}"]`);
      inCopy?.classList.add("is-on");
      inCopy?.removeAttribute("inert");
      inCopy?.setAttribute("aria-hidden", "false");
      outCopy?.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 300, easing: "ease-out", fill: "forwards" });
      incoming.fades.forEach((fade) => {
        const order = Number(fade.dataset.stagger ?? 0);
        fade.animate(
          [
            { opacity: 0, transform: "translateY(12px)" },
            { opacity: 1, transform: "translateY(0px)" },
          ],
          { duration: 480, delay: order * 80, easing: EASE_IN, fill: "both" },
        );
      });
      if (incoming.title) {
        incoming.title.animate(
          [
            { opacity: 0, transform: "translateY(16px)" },
            { opacity: 1, transform: "translateY(0px)" },
          ],
          { duration: 520, delay: 70, easing: EASE_IN, fill: "both" },
        );
      }
      const from = current;
      later(() => {
        settle(outgoing.tilt);
        settle(incoming.tilt);
        outgoing.bg.getAnimations().forEach((animation) => animation.cancel());
        incoming.bg.getAnimations().forEach((animation) => animation.cancel());
        incoming.bg.style.opacity = "";
        outgoing.bg.style.opacity = "";
        outgoing.tilt.style.opacity = "";
        outgoing.tilt.style.transform = "";
        incoming.tilt.style.opacity = "";
        incoming.tilt.style.transform = "";
        outgoing.pills.forEach((pill) => {
          settle(pill);
          pill.style.opacity = "1";
        });
        incoming.pills.forEach((pill) => {
          settle(pill);
          pill.style.opacity = "1";
        });
        outCopy?.getAnimations().forEach((animation) => animation.cancel());
        if (outCopy) outCopy.style.opacity = "";
        incoming.fades.forEach((fade) => {
          settle(fade);
          fade.style.opacity = "";
          fade.style.transform = "";
        });
        current = next;
        show(current);
        if (from !== next) {
          const gone = root.querySelector<HTMLElement>(`[data-copy="${from}"]`);
          if (gone) gone.style.opacity = "";
        }
        busy = false;
        layout();
        place();
      }, 720);
    }

    function loop(now: number) {
      if (!running) return;
      const dt = Math.min(500, now - lastTick);
      lastTick = now;
      if (allowTilt() && !busy && seen) {
        if (returning) {
          const t = clamp((now - returnStart) / 400, 0, 1);
          const eased = 1 - (1 - t) ** 3;
          tiltX = returnFromX * (1 - eased);
          tiltY = returnFromY * (1 - eased);
          if (t >= 1) {
            returning = false;
            tiltX = 0;
            tiltY = 0;
          }
          place();
        } else if (pointing) {
          tiltX += (targetX - tiltX) * 0.08;
          tiltY += (targetY - tiltY) * 0.08;
          place();
        }
      }
      // Reduced motion skips the clip in playClip. The slides still advance and crossfade.
      // Hovering only tilts the device; it never stops the slides. Keyboard focus
      // and a finger held on a touch screen still pause, so the slide can be read.
      const paused = pausedFocus || pausedTouch || !seen || busy;
      if (!paused) {
        remain -= dt;
        if (remain <= 0) {
          remain = SLIDE_DWELL_MS;
          go(current + 1);
        }
      }
      const bar = dots[current]?.querySelector("i");
      if (bar) {
        const progress = clamp((SLIDE_DWELL_MS - remain) / SLIDE_DWELL_MS, 0, 1);
        bar.style.transform = `scaleX(${progress.toFixed(4)})`;
      }
      frame = window.requestAnimationFrame(loop);
    }

    goRef.current = go;
    const unbind = bindSwipeGo((index) => go(index));
    show(0);
    layout();
    later(() => playClip(0), 120);
    const onPhoto = () => {
      if (running) layout();
    };
    const photos = [...root.querySelectorAll<HTMLImageElement>(".swipe-tilt img")];
    photos.forEach((photo) => photo.addEventListener("load", onPhoto));
    document.fonts?.ready.then(() => {
      if (running) layout();
    }).catch(() => {});
    const box = root.getBoundingClientRect();
    const viewport = window.innerHeight || document.documentElement.clientHeight;
    const visible = Math.min(box.bottom, viewport) - Math.max(box.top, 0);
    seen = box.height > 0 && visible >= box.height * 0.15;
    document.documentElement.dataset.hero = seen ? "open" : "closed";
    lastTick = performance.now();
    frame = window.requestAnimationFrame(loop);

    const onPointerMove = (event: PointerEvent) => {
      if (!allowTilt() || !pointing || event.pointerType === "touch") return;
      const box = root.getBoundingClientRect();
      const nx = (event.clientX - box.left) / box.width - 0.5;
      const ny = (event.clientY - box.top) / box.height - 0.5;
      targetY = clamp(nx * 2 * MAX_TILT, -MAX_TILT, MAX_TILT);
      targetX = clamp(-ny * 2 * MAX_TILT, -MAX_TILT, MAX_TILT);
    };
    const onEnter = (event: PointerEvent) => {
      if (!allowTilt() || event.pointerType === "touch") return;
      pointing = true;
      returning = false;
    };
    const onLeave = (event: PointerEvent) => {
      if (event.pointerType === "touch") return;
      pointing = false;
      returning = true;
      returnStart = performance.now();
      returnFromX = tiltX;
      returnFromY = tiltY;
      targetX = 0;
      targetY = 0;
    };
    let start: { x: number; y: number; t: number } | null = null;
    const onPointerDown = (event: PointerEvent) => {
      if (event.pointerType === "touch") pausedTouch = true;
      if ((event.target as HTMLElement | null)?.closest("a,button")) return;
      start = { x: event.clientX, y: event.clientY, t: performance.now() };
    };
    const onPointerUp = (event: PointerEvent) => {
      if (event.pointerType === "touch") pausedTouch = false;
      if (!start) return;
      const dx = event.clientX - start.x;
      const dy = event.clientY - start.y;
      const dt = performance.now() - start.t;
      start = null;
      if (Math.abs(dx) > 46 && Math.abs(dx) > Math.abs(dy) * 1.2 && dt < 900) {
        go(current + (dx < 0 ? 1 : -1));
      }
    };
    const onFocusIn = (event: FocusEvent) => {
      // Only keyboard focus pauses. A mouse click on an arrow or dot also focuses it,
      // and that should not stop the slides.
      const target = event.target as HTMLElement | null;
      pausedFocus = Boolean(target?.matches?.(":focus-visible"));
    };
    const onFocusOut = (event: FocusEvent) => {
      if (!root.contains(event.relatedTarget as Node | null)) pausedFocus = false;
    };
    const onKey = (event: KeyboardEvent) => {
      const tag = (event.target as HTMLElement | null)?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT" || !seen) return;
      if (event.key === "ArrowRight") {
        event.preventDefault();
        go(current + 1);
      } else if (event.key === "ArrowLeft") {
        event.preventDefault();
        go(current - 1);
      } else if (/^[1-6]$/.test(event.key)) {
        go(Number(event.key) - 1);
      }
    };
    let wheeled = 0;
    const onWheel = (event: WheelEvent) => {
      if (Math.abs(event.deltaX) <= Math.abs(event.deltaY)) return;
      if (Math.abs(event.deltaX) < 30 || performance.now() - wheeled < 900) return;
      wheeled = performance.now();
      go(current + (event.deltaX > 0 ? 1 : -1));
    };
    const onResize = () => layout();
    const visibility = new IntersectionObserver(
      ([entry]) => {
        seen = entry.isIntersecting;
        document.documentElement.dataset.hero = seen ? "open" : "closed";
      },
      { threshold: 0.15 },
    );
    visibility.observe(root);
    root.addEventListener("pointerenter", onEnter);
    root.addEventListener("pointerleave", onLeave);
    window.addEventListener("pointermove", onPointerMove);
    root.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("pointerup", onPointerUp);
    window.addEventListener("pointercancel", () => {
      start = null;
      pausedTouch = false;
    });
    root.addEventListener("focusin", onFocusIn);
    root.addEventListener("focusout", onFocusOut);
    window.addEventListener("keydown", onKey);
    root.addEventListener("wheel", onWheel, { passive: true });
    window.addEventListener("resize", onResize);

    return () => {
      running = false;
      timers.forEach((id) => window.clearTimeout(id));
      window.cancelAnimationFrame(frame);
      unbind();
      visibility.disconnect();
      document.documentElement.dataset.hero = "closed";
      root.removeEventListener("pointerenter", onEnter);
      root.removeEventListener("pointerleave", onLeave);
      window.removeEventListener("pointermove", onPointerMove);
      root.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("pointerup", onPointerUp);
      root.removeEventListener("focusin", onFocusIn);
      root.removeEventListener("focusout", onFocusOut);
      window.removeEventListener("keydown", onKey);
      root.removeEventListener("wheel", onWheel);
      window.removeEventListener("resize", onResize);
      scenes.forEach((scene) => {
        halt(scene);
        scene.video.pause();
      });
      photos.forEach((photo) => photo.removeEventListener("load", onPhoto));
      publishSlide(0);
    };
  }, []);

  const mac = SLIDES[0].hero;

  return (
    <section
      ref={rootRef}
      className="swipe-hero"
      aria-roledescription="carousel"
      aria-label="Repairs and refurbished tech at My Gadgets Whitton"
    >
      <link
        rel="preload"
        as="image"
        type="image/avif"
        href={`/images/swipe/${mac.src}.avif`}
        imageSrcSet={`/images/swipe/${mac.src}.avif ${mac.w}w, /images/swipe/${mac.src}-sm.avif ${mac.sw}w`}
        imageSizes={SIZES}
        fetchPriority="high"
      />
      <div className="swipe-bgs">
        {SLIDES.map((slide, index) => (
          <div
            key={slide.id}
            className={index === 0 ? "swipe-bg is-on" : "swipe-bg"}
            data-bg={index}
            style={{ ["--c" as string]: slide.bg }}
          />
        ))}
      </div>
      {SLIDES.map((slide, index) => (
        <div
          key={slide.word}
          className={index === 0 ? "swipe-word is-on" : "swipe-word"}
          data-word={index}
          aria-hidden="true"
        >
          {slide.word}
        </div>
      ))}
      <div className="swipe-frame">
        <div className="swipe-copycol">
          <div className="swipe-copies" aria-live="polite">
            {SLIDES.map((slide, index) => (
              <article
                key={slide.id}
                className={index === 0 ? "swipe-copy is-on" : "swipe-copy"}
                data-copy={index}
                aria-hidden={index === 0 ? undefined : true}
              >
                <p className="swipe-kicker" data-fade={index} data-stagger="0">
                  {slide.kicker}
                </p>
                <p className="swipe-title" data-title={index}>
                  <span>{slide.title[0]}</span>
                  <span>{slide.title[1]}</span>
                </p>
                <p className="swipe-service">MacBook, laptop, phone &amp; console repair in Whitton, Twickenham</p>
                <HeroTrust />
                <FactPill fact={slide.facts[0]} className="swipe-pill swipe-mobile-pill" />
                <p className="swipe-lede" data-fade={index} data-stagger="2">
                  {slide.lede}
                </p>
                <div className="swipe-cta" data-fade={index} data-stagger="3">
                  <Link to={slide.primary.href} className="mg-pill mg-pill-solid">
                    {slide.primary.label}
                  </Link>
                  <a href={SITE.landlineHref} className="mg-pill swipe-call">
                    <span className="swipe-call-or">or call </span>
                    <span className="swipe-call-word">Call </span>
                    {SITE.landlineDisplay}
                  </a>
                </div>
              </article>
            ))}
          </div>
          <div className="swipe-controls">
            <button
              type="button"
              className="swipe-arrow"
              aria-label="Previous slide"
              onClick={() => goRef.current(indexRef.current - 1)}
            >
              <svg viewBox="0 0 24 24" fill="none" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M15 5l-7 7 7 7" />
              </svg>
            </button>
            <div className="swipe-dots" role="tablist" aria-label="Choose a highlight">
              {SLIDES.map((slide, index) => (
                <button
                  key={slide.id}
                  type="button"
                  className={index === 0 ? "swipe-dot is-on" : "swipe-dot"}
                  data-dot
                  role="tab"
                  aria-selected={index === 0}
                  aria-label={slide.nav}
                  onClick={() => goRef.current(index)}
                >
                  <i />
                </button>
              ))}
            </div>
            <button
              type="button"
              className="swipe-arrow"
              aria-label="Next slide"
              onClick={() => goRef.current(indexRef.current + 1)}
            >
              <svg viewBox="0 0 24 24" fill="none" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M9 5l7 7-7 7" />
              </svg>
            </button>
            <p className="swipe-count">
              <span data-count>01</span>
              {" / "}
              {String(SLIDES.length).padStart(2, "0")}
            </p>
          </div>
        </div>
        <div className="swipe-stage">
          {SLIDES.map((slide, index) => (
            <div
              key={slide.id}
              className={index === 0 ? "swipe-scene is-on" : "swipe-scene"}
              data-scene={index}
              aria-hidden={index === 0 ? undefined : true}
            >
              <div className="swipe-shadow" data-shadow />
              <div className="swipe-device" data-device>
                <div className="swipe-tilt" data-tilt>
                  <Shot name={slide.hero.src} w={slide.hero.w} h={slide.hero.h} sw={slide.hero.sw} alt={slide.hero.alt} eager={index === 0} />
                  <video
                    className="swipe-clip"
                    data-clip
                    data-webm={`/videos/swipe/${slide.id}.webm`}
                    data-mp4={`/videos/swipe/${slide.id}.mp4`}
                    muted
                    playsInline
                    preload="none"
                    poster={`/images/swipe/${slide.hero.src}.webp`}
                    width={720}
                    height={720}
                    disablePictureInPicture
                    aria-hidden="true"
                  />
                  <canvas className="swipe-matte" data-matte width={720} height={720} aria-hidden="true" />
                  <div
                    className="swipe-glare"
                    data-glare
                    style={{ ["--cut" as string]: `url(/images/swipe/${slide.hero.src}.webp)` }}
                  >
                    <i data-sheen />
                  </div>
                </div>
              </div>
              <FactPill fact={slide.facts[0]} slot="bl" />
              <FactPill fact={slide.facts[1]} slot="tr" />
            </div>
          ))}
        </div>
      </div>
      <footer className="swipe-foot">
        <p>
          <span className="swipe-foot-address">
            {SITE.street}, {SITE.locality} {SITE.postcode}
          </span>
          <span className="swipe-foot-address-short">
            {SITE.street}, {SITE.locality}
          </span>
          <span className="swipe-foot-sep" aria-hidden="true" />
          <span>
            {HERO_HOURS.split(", Sat ")[0]}
            <span className="swipe-foot-hours-sat">
              , Sat {HERO_HOURS.split(", Sat ")[1]?.replace(", Sun Closed", "")}
            </span>
            <span className="swipe-foot-sun">, Sun Closed</span>
          </span>
          <span className="swipe-foot-sep" aria-hidden="true" />
          <a href={SITE.whatsappHref} target="_blank" rel="noopener">
            WhatsApp {SITE.whatsappDisplay}
          </a>
          <span className="swipe-foot-mail">
            <span className="swipe-foot-sep" aria-hidden="true" />
            <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
          </span>
        </p>
      </footer>
      <p className="swipe-sr">
        Swipe sideways, or use the arrow buttons and the left and right arrow keys, to move between MacBook, iPhone, Samsung, console, upgrade and refurbished highlights.
      </p>
    </section>
  );
}

export default memo(SwipeHero);
