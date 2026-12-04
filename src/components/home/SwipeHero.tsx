import { memo, useLayoutEffect, useRef } from "react";
import { Link } from "react-router";
import { SITE } from "@/data/site";
import { SLIDES, type SwipePart } from "./swipe-data";
import { bindSwipeGo, publishSlide } from "./swipe-bus";
import "./swipe-hero.css";

const WIDTHS = [640, 960, 1254] as const;
const SIZES = "(max-width: 860px) 88vw, 52vw";

interface Origin {
  x: number;
  y: number;
}

interface PlacedPart {
  el: HTMLElement;
  spec: SwipePart;
  baseX: number;
  baseY: number;
}

interface PlacedScene {
  scene: HTMLElement;
  bg: HTMLElement;
  device: HTMLElement;
  parts: PlacedPart[];
  deviceX: number;
  deviceY: number;
}

function transform(x: number, y: number, rot = 0, scale = 1) {
  return `translate3d(${x}px, ${y}px, 0) rotate(${rot}deg) scale(${scale})`;
}

function srcSet(name: string, type: "avif" | "webp") {
  return WIDTHS.map((width) => `/images/swipe/${name}-${width}.${type} ${width}w`).join(", ");
}

const PART_SIZES = "(max-width: 860px) 18vw, 11vw";

function partSet(name: string, type: "avif" | "webp") {
  return [240, 480].map((width) => `/images/swipe/${name}-${width}.${type} ${width}w`).join(", ");
}

function hydrateParts(scene: ParentNode) {
  scene.querySelectorAll<HTMLSourceElement>("source[data-srcset]").forEach((source) => {
    if (!source.srcset && source.dataset.srcset) source.srcset = source.dataset.srcset;
  });
  scene.querySelectorAll<HTMLImageElement>("img[data-src]").forEach((img) => {
    if (!img.getAttribute("src") && img.dataset.src) {
      img.src = img.dataset.src;
      if (img.dataset.srcset) img.srcset = img.dataset.srcset;
    }
  });
}

function PartShot({ name, width, height, eager }: { name: string; width: number; height: number; eager?: boolean }) {
  const avif = partSet(name, "avif");
  const webp = partSet(name, "webp");
  return (
    <picture>
      {eager ? (
        <source type="image/avif" srcSet={avif} sizes={PART_SIZES} />
      ) : (
        <source type="image/avif" data-srcset={avif} sizes={PART_SIZES} />
      )}
      <img
        src={eager ? `/images/swipe/${name}-240.webp` : undefined}
        srcSet={eager ? webp : undefined}
        data-src={eager ? undefined : `/images/swipe/${name}-240.webp`}
        data-srcset={eager ? undefined : webp}
        sizes={PART_SIZES}
        alt=""
        width={width}
        height={height}
        decoding="async"
        loading={eager ? "eager" : "lazy"}
      />
    </picture>
  );
}

function StudioShot({ name, eager }: { name: string; eager?: boolean }) {
  return (
    <picture>
      <source type="image/avif" srcSet={srcSet(name, "avif")} sizes={SIZES} />
      <img
        src={`/images/swipe/${name}-960.webp`}
        srcSet={srcSet(name, "webp")}
        sizes={SIZES}
        alt=""
        width={1254}
        height={1254}
        decoding="async"
        loading={eager ? "eager" : "lazy"}
        fetchPriority={eager ? "high" : "auto"}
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
      const partEls = [...scene.querySelectorAll<HTMLElement>("[data-part]")];
      return {
        scene,
        bg,
        device: scene.querySelector<HTMLElement>("[data-device]")!,
        parts: partEls.map((el, partIndex) => ({
          el,
          spec: slide.parts[partIndex],
          baseX: 0,
          baseY: 0,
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
    let tx = 0;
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
        const maxW = width * (narrow ? 0.88 : 0.48);
        if (boxW > maxW) {
          boxW = maxW;
          boxH = boxW / (hero.w / hero.h);
        }
        const hx = (narrow ? hero.mx : hero.x) * width;
        const hy = (narrow ? hero.my : hero.y) * height;
        scene.deviceX = hx - boxW / 2;
        scene.deviceY = hy - boxH / 2;
        scene.device.style.left = "0px";
        scene.device.style.top = "0px";
        scene.device.style.width = `${boxW}px`;
        scene.parts.forEach((part) => {
          if (narrow && part.spec.desktop) return;
          const partW = ((part.spec.w * width) / 100) * (narrow ? 1.05 : 1);
          const px = (narrow ? part.spec.mx : part.spec.x) * width;
          const py = (narrow ? part.spec.my : part.spec.y) * height;
          part.el.style.left = "0px";
          part.el.style.top = "0px";
          part.el.style.width = `${partW}px`;
          part.baseX = px - partW / 2;
          part.baseY = py - partW * (part.spec.height / part.spec.width) / 2;
        });
      });
      if (!busy) place(scenes[current], performance.now());
    }

    function partPose(part: PlacedPart, now: number) {
      const narrow = mobile();
      const depth = part.spec.depth * (narrow ? 0.4 : 1);
      if (reduced()) return transform(part.baseX, part.baseY, part.spec.rot);
      const bob = Math.sin((now / 1000 / part.spec.bob) * Math.PI * 2 + part.spec.phase) * (narrow ? 7 : 11);
      const spin = Math.sin((now / 1000 / (part.spec.bob * 1.37)) * Math.PI * 2 + part.spec.phase) * part.spec.spin;
      return transform(part.baseX + mx * -42 * depth, part.baseY + bob, part.spec.rot + spin);
    }

    function place(scene: PlacedScene, now: number) {
      const bob = reduced() ? 0 : Math.sin(now / 3400) * 5;
      if (!scene.device.getAnimations().length) {
        scene.device.style.transform = transform(scene.deviceX + mx * -14, scene.deviceY + bob);
      }
      scene.parts.forEach((part) => {
        if (part.el.getAnimations().length) return;
        part.el.style.transform = partPose(part, now);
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
      hydrateParts(scenes[next].scene);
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
        { duration: 980, easing: "cubic-bezier(0.65, 0, 0.35, 1)", fill: "forwards" },
      );
      paintTheme(next);
      publishSlide(next);
      hideCopy(from);
      const easeOut = "cubic-bezier(0.5, 0, 0.75, 0.2)";
      const easeIn = "cubic-bezier(0.16, 1, 0.3, 1)";
      outgoing.device.animate(
        [
          { transform: transform(outgoing.deviceX, outgoing.deviceY), opacity: 1 },
          { transform: transform(outgoing.deviceX - direction * width * 0.28, outgoing.deviceY), opacity: 0 },
        ],
        { duration: 640, easing: easeOut, fill: "forwards" },
      );
      incoming.device.style.opacity = "0";
      incoming.device.animate(
        [
          { transform: transform(incoming.deviceX + direction * width * 0.22, incoming.deviceY, 0, 0.98), opacity: 0 },
          { transform: transform(incoming.deviceX, incoming.deviceY), opacity: 1 },
        ],
        { duration: 900, delay: 280, easing: easeIn, fill: "forwards" },
      );
      const driftOf = (part: PlacedPart, distance: number) => {
        const partW = part.el.offsetWidth || 80;
        const partH = partW * (part.spec.height / part.spec.width);
        const cx = part.baseX + partW / 2 - width * 0.5;
        const cy = part.baseY + partH / 2 - height * 0.4;
        const len = Math.hypot(cx, cy) || 1;
        return { x: (cx / len) * distance, y: (cy / len) * distance * 0.55 };
      };
      outgoing.parts.forEach((part) => {
        const drift = driftOf(part, 70 + part.spec.depth * 46);
        part.el.animate(
          [
            { transform: partPose(part, performance.now()), opacity: 1 },
            {
              transform: transform(part.baseX + drift.x, part.baseY + drift.y, part.spec.rot - direction * 8),
              opacity: 0,
            },
          ],
          { duration: 640, easing: easeOut, fill: "forwards" },
        );
      });
      incoming.parts.forEach((part, partIndex) => {
        const drift = driftOf(part, 54 + part.spec.depth * 28);
        part.el.style.opacity = "0";
        part.el.animate(
          [
            {
              transform: transform(part.baseX + drift.x, part.baseY + drift.y, part.spec.rot + direction * 7, 0.96),
              opacity: 0,
            },
            { transform: transform(part.baseX, part.baseY, part.spec.rot), opacity: 1 },
          ],
          { duration: 860, delay: 200 + partIndex * 100, easing: easeIn, fill: "forwards" },
        );
      });
      later(() => showCopy(next), 260);
      later(() => {
        outgoing.scene.classList.remove("is-on");
        outgoing.bg.classList.remove("is-on");
        outgoing.bg.style.zIndex = "0";
        incoming.bg.style.zIndex = "1";
        incoming.bg.style.clipPath = "none";
        incoming.bg.getAnimations().forEach((animation) => animation.cancel());
        commit(incoming.device, transform(incoming.deviceX, incoming.deviceY));
        incoming.parts.forEach((part) => commit(part.el, transform(part.baseX, part.baseY, part.spec.rot)));
        outgoing.device.style.opacity = "1";
        outgoing.parts.forEach((part) => {
          part.el.style.opacity = "1";
          part.el.style.transform = transform(part.baseX, part.baseY, part.spec.rot);
        });
        current = next;
        show(current);
        busy = false;
        hydrateParts(scenes[(next + 1) % scenes.length].scene);
      }, 1360);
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
          { duration: 760, delay: 30 + lineIndex * 80, easing: "cubic-bezier(0.16, 1, 0.3, 1)", fill: "forwards" },
        );
      });
      fades.forEach((fade, fadeIndex) => {
        fade.getAnimations().forEach((animation) => animation.cancel());
        fade.animate(
          [
            { transform: "translateY(18px)", opacity: 0 },
            { transform: "translateY(0px)", opacity: 1 },
          ],
          { duration: 640, delay: 160 + fadeIndex * 60, easing: "cubic-bezier(0.22, 1, 0.36, 1)", fill: "forwards" },
        );
      });
    }

    function hideCopy(index: number) {
      const { lines, fades } = copyLines(index);
      lines.forEach((line, lineIndex) => {
        line.getAnimations().forEach((animation) => animation.cancel());
        line.animate([{ transform: "translateY(0%)" }, { transform: "translateY(-110%)" }], {
          duration: 420,
          delay: lineIndex * 30,
          easing: "cubic-bezier(0.5, 0, 0.75, 0.2)",
          fill: "forwards",
        });
      });
      fades.forEach((fade, fadeIndex) => {
        fade.animate(
          [
            { transform: "translateY(0px)", opacity: 1 },
            { transform: "translateY(-12px)", opacity: 0 },
          ],
          { duration: 320, delay: fadeIndex * 24, fill: "forwards" },
        );
      });
    }

    function loop(now: number) {
      if (!running) return;
      mx += (tx - mx) * 0.06;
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
          { transform: transform(first.deviceX, first.deviceY + 28, 0, 0.985), opacity: 0 },
          { transform: transform(first.deviceX, first.deviceY), opacity: 1 },
        ],
        { duration: 1000, easing: "cubic-bezier(0.16, 1, 0.3, 1)", fill: "forwards" },
      );
      deviceAnim.finished.then(() => commit(first.device, transform(first.deviceX, first.deviceY))).catch(() => {});
      first.parts.forEach((part, partIndex) => {
        const partAnim = part.el.animate(
          [
            { transform: transform(part.baseX, part.baseY + 22, part.spec.rot + 8, 0.94), opacity: 0 },
            { transform: transform(part.baseX, part.baseY, part.spec.rot), opacity: 1 },
          ],
          { duration: 1000, delay: 120 + partIndex * 110, easing: "cubic-bezier(0.16, 1, 0.3, 1)", fill: "forwards" },
        );
        partAnim.finished.then(() => commit(part.el, transform(part.baseX, part.baseY, part.spec.rot))).catch(() => {});
      });
      showCopy(0);
    }

    goRef.current = go;
    const unbind = bindSwipeGo((index) => go(index));
    hydrateParts(scenes[0].scene);
    show(0);
    layout();
    intro();
    later(() => hydrateParts(scenes[1].scene), 500);
    frame = window.requestAnimationFrame(loop);

    const onPointerMove = (event: PointerEvent) => {
      if (event.pointerType === "touch" || reduced()) return;
      tx = event.clientX / window.innerWidth - 0.5;
    };
    const onOrient = (event: DeviceOrientationEvent) => {
      if (!mobile() || reduced() || event.gamma == null) return;
      tx = Math.max(-0.5, Math.min(0.5, event.gamma / 45));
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
    window.addEventListener("deviceorientation", onOrient);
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
      window.removeEventListener("deviceorientation", onOrient);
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
        type="image/avif"
        href="/images/swipe/hero-macbook-960.avif"
        imageSrcSet={srcSet("hero-macbook", "avif")}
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
      <div className="swipe-stage">
        {SLIDES.map((slide, index) => (
          <div
            key={slide.id}
            className={index === 0 ? "swipe-scene is-on" : "swipe-scene"}
            data-scene={index}
            aria-hidden={index === 0 ? undefined : true}
          >
            <div className="swipe-device" data-device>
              <StudioShot name={slide.hero.src} eager={index === 0} />
            </div>
            {slide.parts.map((item) => (
              <div
                key={`${slide.id}-${item.src}-${item.rot}`}
                className={item.behind ? "swipe-part is-behind" : "swipe-part"}
                data-part
                data-desktop={item.desktop ? "" : undefined}
              >
                <PartShot name={item.src} width={item.width} height={item.height} eager={index === 0} />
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
              <Link to={slide.primary.href} className="mg-pill mg-pill-solid">
                {slide.primary.label}
              </Link>
              <a href={SITE.landlineHref} className="mg-pill mg-pill-ghost">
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
          <svg viewBox="0 0 24 24" fill="none" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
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
          <svg viewBox="0 0 24 24" fill="none" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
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
