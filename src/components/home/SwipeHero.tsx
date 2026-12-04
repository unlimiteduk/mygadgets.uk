import { memo, useLayoutEffect, useRef } from "react";
import { Link } from "react-router";
import { SITE } from "@/data/site";
import { SLIDES, type SwipePart } from "./swipe-data";
import { bindSwipeGo, publishSlide } from "./swipe-bus";
import "./swipe-hero.css";

const MOBILE_SLOTS = [
  [0.15, 0.13],
  [0.85, 0.14],
  [0.88, 0.38],
  [0.12, 0.41],
  [0.5, 0.465],
  [0.08, 0.27],
];

interface Origin {
  x: number;
  y: number;
}

interface PlacedPart {
  el: HTMLElement;
  spec: SwipePart;
  phase: number;
  baseX: number;
  baseY: number;
  rot: number;
}

interface PlacedScene {
  scene: HTMLElement;
  bg: HTMLElement;
  device: HTMLElement;
  word: HTMLElement;
  parts: PlacedPart[];
  deviceX: number;
  deviceY: number;
}

function transform(x: number, y: number, rot = 0, scale = 1) {
  return `translate3d(${x}px, ${y}px, 0) rotate(${rot}deg) scale(${scale})`;
}

function Cutout({
  name,
  width,
  height,
  eager,
  priority,
}: {
  name: string;
  width: number;
  height: number;
  eager?: boolean;
  priority?: boolean;
}) {
  return (
    <picture>
      <source srcSet={`/images/swipe/${name}.avif`} type="image/avif" />
      <img
        src={`/images/swipe/${name}.webp`}
        alt=""
        width={width}
        height={height}
        decoding="async"
        loading={eager ? "eager" : "lazy"}
        fetchPriority={priority ? "high" : "auto"}
      />
    </picture>
  );
}

function SwipeHero() {
  const rootRef = useRef<HTMLElement>(null);
  const indexRef = useRef(0);
  const goRef = useRef<(n: number, dir?: number, origin?: Origin) => void>(() => {});

  useLayoutEffect(() => {
    const rootEl = rootRef.current;
    if (!rootEl) return;
    const root: HTMLElement = rootEl;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const scenes: PlacedScene[] = SLIDES.map((slide, index) => {
      const scene = root.querySelector<HTMLElement>(`[data-scene="${index}"]`)!;
      const bg = root.querySelector<HTMLElement>(`[data-bg="${index}"]`)!;
      return {
        scene,
        bg,
        device: scene.querySelector<HTMLElement>("[data-device]")!,
        word: scene.querySelector<HTMLElement>("[data-word]")!,
        parts: [...scene.querySelectorAll<HTMLElement>("[data-part]")].map((el, partIndex) => ({
          el,
          spec: slide.parts[partIndex],
          phase: partIndex * 0.9,
          baseX: 0,
          baseY: 0,
          rot: slide.parts[partIndex].rot,
        })),
        deviceX: 0,
        deviceY: 0,
      };
    });
    const dots = [...root.querySelectorAll<HTMLButtonElement>("[data-dot]")];
    let current = 0;
    let busy = false;
    const timers: number[] = [];
    const later = (fn: () => void, ms: number) => {
      timers.push(window.setTimeout(fn, ms));
    };
    let frame = 0;
    let running = true;
    let mx = 0;
    let my = 0;
    let tx = 0;
    let ty = 0;
    let seen = false;

    const reduced = () => motion.matches;
    const mobile = () => root.clientWidth <= 860;

    function paintTheme(index: number) {
      const slide = SLIDES[index];
      const html = document.documentElement;
      html.style.setProperty("--swipe-ink", slide.ink);
      html.style.setProperty("--swipe-btxt", slide.btxt);
      html.dataset.swipe = slide.id;
    }

    function show(index: number) {
      scenes.forEach((scene, sceneIndex) => {
        const on = sceneIndex === index;
        scene.scene.classList.toggle("is-on", on);
        scene.bg.classList.toggle("is-on", on);
        scene.scene.toggleAttribute("inert", !on);
        scene.scene.setAttribute("aria-hidden", on ? "false" : "true");
        if (!on) scene.bg.style.clipPath = "circle(0px at 50% 50%)";
        else scene.bg.style.clipPath = "none";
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
      paintTheme(index);
      publishSlide(index);
    }

    function layout() {
      const width = root.clientWidth;
      const height = root.clientHeight;
      if (width < 40 || height < 40) return;
      const narrow = mobile();
      scenes.forEach((scene, index) => {
        const hero = SLIDES[index].hero;
        let boxH = ((narrow ? hero.mh : hero.dh) / 100) * height;
        let boxW = boxH * (hero.w / hero.h);
        const maxW = width * (narrow ? 0.9 : 0.5);
        if (boxW > maxW) {
          boxW = maxW;
          boxH = boxW / (hero.w / hero.h);
        }
        const hx = (narrow ? hero.mx : hero.x) * width;
        const hy = (narrow ? hero.my : hero.y) * height;
        scene.deviceX = hx - boxW / 2;
        scene.deviceY = hy - boxH / 2 + (narrow ? 0 : 6);
        scene.device.style.left = "0px";
        scene.device.style.top = "0px";
        scene.device.style.width = `${boxW}px`;
        scene.parts.forEach((part, partIndex) => {
          const slot = MOBILE_SLOTS[partIndex] ?? [0.5, 0.4];
          const partW = ((part.spec.w * width) / 100) * (narrow ? 1.9 : 1);
          const px = (narrow ? slot[0] : part.spec.x) * width;
          const py = (narrow ? slot[1] : part.spec.y) * height;
          part.el.style.left = "0px";
          part.el.style.top = "0px";
          part.el.style.width = `${partW}px`;
          part.baseX = px - partW / 2;
          part.baseY = py - partW / 3;
          part.rot = part.spec.rot;
        });
      });
      if (!busy) place(scenes[current], 0);
    }

    function place(scene: PlacedScene, now: number) {
      const narrow = mobile();
      const bob = reduced() ? 0 : Math.sin(now / 3200) * 6;
      if (!scene.device.getAnimations().length) {
        scene.device.style.transform = transform(scene.deviceX + mx * -22, scene.deviceY + bob);
      }
      scene.parts.forEach((part, partIndex) => {
        if (part.el.getAnimations().length) return;
        const depth = part.spec.depth * (narrow ? 0.45 : 1);
        const floatY = reduced() ? 0 : Math.sin(now / (2400 + partIndex * 400) + part.phase) * (8 + partIndex * 3) * part.spec.depth;
        const floatR = reduced() ? 0 : Math.sin(now / (2600 + partIndex * 300) + part.phase) * 4 * (partIndex % 2 ? 1 : -1);
        part.el.style.transform = transform(
          part.baseX + mx * -60 * depth,
          part.baseY + floatY,
          part.rot + floatR,
        );
      });
    }

    function commit(el: HTMLElement, value: string) {
      el.getAnimations().forEach((animation) => animation.cancel());
      el.style.transform = value;
      el.style.opacity = "1";
    }

    function go(next: number, dir?: number, origin?: Origin) {
      const count = scenes.length;
      next = (next + count) % count;
      if (busy || next === current) return;
      const direction = dir ?? (next > current ? 1 : -1);
      indexRef.current = next;
      const width = root.clientWidth;
      const height = root.clientHeight;
      if (reduced()) {
        current = next;
        show(current);
        layout();
        return;
      }
      const incomingCopy = root.querySelector<HTMLElement>(`[data-copy="${next}"]`);
      incomingCopy?.classList.add("is-on");
      incomingCopy?.removeAttribute("inert");
      incomingCopy?.setAttribute("aria-hidden", "false");
      busy = true;
      const outgoing = scenes[current];
      const incoming = scenes[next];
      const from = current;
      const ox = origin?.x ?? (direction > 0 ? width * 0.92 : width * 0.08);
      const oy = origin?.y ?? height * 0.55;
      incoming.bg.classList.add("is-on");
      incoming.bg.style.zIndex = "2";
      outgoing.bg.style.zIndex = "1";
      incoming.scene.classList.add("is-on");
      const radius = Math.hypot(width, height) * 1.15;
      incoming.bg.animate(
        [
          { clipPath: `circle(0px at ${ox}px ${oy}px)` },
          { clipPath: `circle(${radius}px at ${ox}px ${oy}px)` },
        ],
        { duration: 1050, easing: "cubic-bezier(0.65, 0, 0.35, 1)", fill: "forwards" },
      );
      paintTheme(next);
      publishSlide(next);
      hideCopy(from);
      const easeOut = "cubic-bezier(0.5, 0, 0.75, 0.2)";
      const easeIn = "cubic-bezier(0.16, 1, 0.3, 1)";
      outgoing.device.animate(
        [
          { transform: transform(outgoing.deviceX, outgoing.deviceY), opacity: 1 },
          { transform: transform(outgoing.deviceX - direction * width * 0.5, outgoing.deviceY, -direction * 10), opacity: 0 },
        ],
        { duration: 700, easing: easeOut, fill: "forwards" },
      );
      outgoing.word.animate(
        [
          { transform: "translate3d(0, -52%, 0)", opacity: 0.07 },
          { transform: `translate3d(${-direction * width * 0.25}px, -52%, 0)`, opacity: 0 },
        ],
        { duration: 600, easing: easeOut, fill: "forwards" },
      );
      outgoing.parts.forEach((part) => {
        part.el.animate(
          [
            { transform: transform(part.baseX, part.baseY, part.rot), opacity: 1 },
            {
              transform: transform(
                part.baseX - direction * width * 0.7 * part.spec.depth,
                part.baseY + (Math.random() * 80 - 40),
                part.rot - direction * 40 * part.spec.depth,
              ),
              opacity: 0,
            },
          ],
          { duration: 700, easing: easeOut, fill: "forwards" },
        );
      });
      incoming.device.style.opacity = "0";
      incoming.device.animate(
        [
          { transform: transform(incoming.deviceX + direction * width * 0.55, incoming.deviceY, direction * 12, 0.92), opacity: 0 },
          { transform: transform(incoming.deviceX, incoming.deviceY), opacity: 1 },
        ],
        { duration: 1000, delay: 350, easing: easeIn, fill: "forwards" },
      );
      incoming.word.animate(
        [
          { transform: `translate3d(${direction * width * 0.18}px, -52%, 0)`, opacity: 0 },
          { transform: "translate3d(0, -52%, 0)", opacity: 0.07 },
        ],
        { duration: 1100, delay: 350, easing: "cubic-bezier(0.22, 1, 0.36, 1)", fill: "forwards" },
      );
      incoming.parts.forEach((part, partIndex) => {
        part.el.animate(
          [
            {
              transform: transform(
                part.baseX + direction * width * 0.85 * part.spec.depth,
                part.baseY + (Math.random() * 120 - 60),
                part.rot + direction * 70,
                0.7,
              ),
              opacity: 0,
            },
            { transform: transform(part.baseX, part.baseY, part.rot), opacity: 1 },
          ],
          { duration: 1150 + partIndex * 60, delay: 390 + partIndex * 50, easing: easeIn, fill: "forwards" },
        );
      });
      later(() => showCopy(next), 300);
      later(() => {
        outgoing.scene.classList.remove("is-on");
        outgoing.bg.classList.remove("is-on");
        outgoing.bg.style.zIndex = "0";
        incoming.bg.style.zIndex = "1";
        incoming.bg.style.clipPath = "none";
        incoming.bg.getAnimations().forEach((animation) => animation.cancel());
        commit(incoming.device, transform(incoming.deviceX, incoming.deviceY));
        commit(incoming.word, "translate3d(0, -52%, 0)");
        incoming.word.style.opacity = "0.07";
        incoming.parts.forEach((part) => commit(part.el, transform(part.baseX, part.baseY, part.rot)));
        outgoing.device.style.opacity = "1";
        outgoing.word.style.opacity = "0.07";
        outgoing.word.style.transform = "translateY(-52%)";
        outgoing.parts.forEach((part) => {
          part.el.style.opacity = "1";
          part.el.style.transform = transform(part.baseX, part.baseY, part.rot);
        });
        current = next;
        show(current);
        busy = false;
      }, 1500);
    }

    function copyLines(index: number) {
      const copy = root.querySelector<HTMLElement>(`[data-copy="${index}"]`);
      if (!copy) return { copy, lines: [], fades: [] };
      return {
        copy,
        lines: [...copy.querySelectorAll<HTMLElement>(".swipe-line > span")],
        fades: [...copy.querySelectorAll<HTMLElement>(".swipe-fade")],
      };
    }

    function showCopy(index: number) {
      const { lines, fades } = copyLines(index);
      if (reduced()) {
        lines.forEach((line) => {
          line.style.transform = "none";
        });
        fades.forEach((fade) => {
          fade.style.opacity = "1";
          fade.style.transform = "none";
        });
        return;
      }
      lines.forEach((line, lineIndex) => {
        line.getAnimations().forEach((animation) => animation.cancel());
        line.animate(
          [{ transform: "translateY(110%)" }, { transform: "translateY(0%)" }],
          { duration: 800, delay: 40 + lineIndex * 90, easing: "cubic-bezier(0.16, 1, 0.3, 1)", fill: "forwards" },
        );
      });
      fades.forEach((fade, fadeIndex) => {
        fade.getAnimations().forEach((animation) => animation.cancel());
        fade.animate(
          [
            { transform: "translateY(26px)", opacity: 0 },
            { transform: "translateY(0px)", opacity: 1 },
          ],
          { duration: 700, delay: 180 + fadeIndex * 70, easing: "cubic-bezier(0.22, 1, 0.36, 1)", fill: "forwards" },
        );
      });
    }

    function hideCopy(index: number) {
      const { lines, fades } = copyLines(index);
      lines.forEach((line, lineIndex) => {
        line.getAnimations().forEach((animation) => animation.cancel());
        line.animate([{ transform: "translateY(0%)" }, { transform: "translateY(-110%)" }], {
          duration: 450,
          delay: lineIndex * 40,
          easing: "cubic-bezier(0.5, 0, 0.75, 0.2)",
          fill: "forwards",
        });
      });
      fades.forEach((fade, fadeIndex) => {
        fade.animate(
          [
            { transform: "translateY(0px)", opacity: 1 },
            { transform: "translateY(-16px)", opacity: 0 },
          ],
          { duration: 350, delay: fadeIndex * 30, fill: "forwards" },
        );
      });
    }

    function loop(now: number) {
      if (!running) return;
      mx += (tx - mx) * 0.06;
      my += (ty - my) * 0.06;
      if (!busy && !reduced() && seen) place(scenes[current], now);
      frame = window.requestAnimationFrame(loop);
    }

    function intro() {
      if (reduced()) {
        showCopy(0);
        return;
      }
      const first = scenes[0];
      const deviceAnim = first.device.animate(
        [
          { transform: transform(first.deviceX, first.deviceY + 80, 0, 0.9), opacity: 0 },
          { transform: transform(first.deviceX, first.deviceY), opacity: 1 },
        ],
        { duration: 1200, easing: "cubic-bezier(0.16, 1, 0.3, 1)", fill: "forwards" },
      );
      deviceAnim.finished.then(() => commit(first.device, transform(first.deviceX, first.deviceY))).catch(() => {});
      first.parts.forEach((part, partIndex) => {
        const partAnim = part.el.animate(
          [
            { transform: transform(part.baseX, part.baseY + 120, part.rot + 40, 0.85), opacity: 0 },
            { transform: transform(part.baseX, part.baseY, part.rot), opacity: 1 },
          ],
          { duration: 1300, delay: 150 + partIndex * 70, easing: "cubic-bezier(0.16, 1, 0.3, 1)", fill: "forwards" },
        );
        partAnim.finished.then(() => commit(part.el, transform(part.baseX, part.baseY, part.rot))).catch(() => {});
      });
      showCopy(0);
    }

    goRef.current = go;
    const unbind = bindSwipeGo((index) => go(index));
    show(0);
    layout();
    intro();
    frame = window.requestAnimationFrame(loop);

    const onPointerMove = (event: PointerEvent) => {
      if (event.pointerType === "touch" || reduced()) return;
      tx = event.clientX / window.innerWidth - 0.5;
      ty = event.clientY / window.innerHeight - 0.5;
    };
    let start: { x: number; y: number; t: number } | null = null;
    const onPointerDown = (event: PointerEvent) => {
      if ((event.target as HTMLElement | null)?.closest("a,button")) return;
      start = { x: event.clientX, y: event.clientY, t: performance.now() };
    };
    const onPointerUp = (event: PointerEvent) => {
      if (!start) return;
      const dx = event.clientX - start.x;
      const dy = event.clientY - start.y;
      const dt = performance.now() - start.t;
      const box = root.getBoundingClientRect();
      const origin = { x: event.clientX - box.left, y: event.clientY - box.top };
      start = null;
      if (Math.abs(dx) > 46 && Math.abs(dx) > Math.abs(dy) * 1.2 && dt < 900) {
        go(current + (dx < 0 ? 1 : -1), dx < 0 ? 1 : -1, origin);
      }
    };
    const onKey = (event: KeyboardEvent) => {
      const tag = (event.target as HTMLElement | null)?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT" || !seen) return;
      if (event.key === "ArrowRight") {
        event.preventDefault();
        go(current + 1, 1);
      } else if (event.key === "ArrowLeft") {
        event.preventDefault();
        go(current - 1, -1);
      } else if (/^[1-6]$/.test(event.key)) {
        go(Number(event.key) - 1);
      }
    };
    let wheeled = 0;
    const onWheel = (event: WheelEvent) => {
      if (Math.abs(event.deltaX) <= Math.abs(event.deltaY)) return;
      if (Math.abs(event.deltaX) < 30 || performance.now() - wheeled < 900) return;
      wheeled = performance.now();
      go(current + (event.deltaX > 0 ? 1 : -1), event.deltaX > 0 ? 1 : -1);
    };
    const onResize = () => layout();
    const visibility = new IntersectionObserver(([entry]) => {
      seen = entry.isIntersecting;
      document.documentElement.dataset.hero = seen ? "open" : "closed";
    }, { threshold: 0.15 });
    visibility.observe(root);
    window.addEventListener("pointermove", onPointerMove);
    root.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("pointerup", onPointerUp);
    window.addEventListener("pointercancel", () => {
      start = null;
    });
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
      window.removeEventListener("pointermove", onPointerMove);
      root.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("pointerup", onPointerUp);
      window.removeEventListener("keydown", onKey);
      root.removeEventListener("wheel", onWheel);
      window.removeEventListener("resize", onResize);
      publishSlide(0);
    };
  }, []);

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
        href="/images/swipe/hero-macbook.avif"
        type="image/avif"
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
      <div className="swipe-grain" aria-hidden="true" />
      <div className="swipe-stage">
        {SLIDES.map((slide, index) => (
          <div
            key={slide.id}
            className={index === 0 ? "swipe-scene is-on" : "swipe-scene"}
            data-scene={index}
            style={{ color: slide.ink }}
            aria-hidden={index === 0 ? undefined : true}
          >
            <div className="swipe-word" data-word aria-hidden="true">
              {slide.word}
            </div>
            <div className="swipe-device" data-device>
              <Cutout
                name={slide.hero.src}
                width={slide.hero.w}
                height={slide.hero.h}
                eager={index === 0}
                priority={index === 0}
              />
            </div>
            {slide.parts.map((item) => (
              <div
                key={`${slide.id}-${item.src}-${item.rot}`}
                className={item.cls ? `swipe-part ${item.cls}` : "swipe-part"}
                data-part
              >
                <Cutout
                  name={item.src}
                  width={item.width}
                  height={item.height}
                  eager={index === 0}
                />
              </div>
            ))}
          </div>
        ))}
      </div>
      <div className="swipe-copies" aria-live="polite">
        {SLIDES.map((slide, index) => (
          <article
            key={slide.id}
            className={index === 0 ? "swipe-copy is-on" : "swipe-copy"}
            data-copy={index}
            style={{ ["--copy-ink" as string]: slide.ink, ["--copy-soft" as string]: slide.soft }}
            aria-hidden={index === 0 ? undefined : true}
          >
            <div className="swipe-kicker swipe-fade">{slide.kicker}</div>
            <p className="swipe-title">
              <span className="swipe-line">
                <span>{slide.title[0]}</span>
              </span>
              <span className="swipe-line">
                <span>{slide.title[1]}</span>
              </span>
            </p>
            <p className="swipe-lede swipe-fade">{slide.lede}</p>
            {slide.chip ? (
              <div className="swipe-chip swipe-fade">
                <i />
                {slide.chip}
              </div>
            ) : null}
            <div className="swipe-cta swipe-fade">
              <Link to={slide.primary.href} className="mg-pill mg-pill-solid" style={{ background: slide.ink, color: slide.btxt }}>
                {slide.primary.label}
              </Link>
              <a href={SITE.landlineHref} className="mg-pill mg-pill-ghost" style={{ color: slide.ink }}>
                Call {SITE.landlineDisplay}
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
          onClick={(event) => {
            const rect = event.currentTarget.getBoundingClientRect();
            const box = rootRef.current?.getBoundingClientRect();
            goRef.current(indexRef.current - 1, -1, box ? { x: rect.left + rect.width / 2 - box.left, y: rect.top + rect.height / 2 - box.top } : undefined);
          }}
        >
          <svg viewBox="0 0 24 24" fill="none" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M15 5l-7 7 7 7" />
          </svg>
        </button>
        <button
          type="button"
          className="swipe-arrow"
          aria-label="Next slide"
          onClick={(event) => {
            const rect = event.currentTarget.getBoundingClientRect();
            const box = rootRef.current?.getBoundingClientRect();
            goRef.current(indexRef.current + 1, 1, box ? { x: rect.left + rect.width / 2 - box.left, y: rect.top + rect.height / 2 - box.top } : undefined);
          }}
        >
          <svg viewBox="0 0 24 24" fill="none" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M9 5l7 7-7 7" />
          </svg>
        </button>
      </div>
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
            onClick={(event) => {
              const rect = event.currentTarget.getBoundingClientRect();
              const box = rootRef.current?.getBoundingClientRect();
              goRef.current(index, undefined, box ? { x: rect.left + rect.width / 2 - box.left, y: rect.top + rect.height / 2 - box.top } : undefined);
            }}
          />
        ))}
      </div>
      <footer className="swipe-foot">
        <div>
          <span className="swipe-foot-tag">{SITE.name}</span>
          <span>
            {SITE.street}, {SITE.locality} {SITE.postcode}
          </span>
          <a href={SITE.landlineHref}>{SITE.landlineDisplay}</a>
        </div>
        <div>
          <a href={SITE.whatsappHref} target="_blank" rel="noopener">
            WhatsApp {SITE.whatsappDisplay}
          </a>
          <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
        </div>
      </footer>
      <p className="swipe-sr">
        Swipe sideways, or use the arrow buttons and the left and right arrow keys, to move between MacBook, iPhone, Samsung, console, upgrade and refurbished highlights.
      </p>
    </section>
  );
}

export default memo(SwipeHero);
