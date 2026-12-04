import { memo, useLayoutEffect, useRef } from "react";
import { Link } from "react-router";
import { SITE } from "@/data/site";
import { SLIDES, type SwipeIcon } from "./swipe-data";
import { bindSwipeGo, publishSlide } from "./swipe-bus";
import "./swipe-hero.css";

const WIDTHS = [640, 960, 1254] as const;
const SIZES = "(max-width: 860px) 88vw, 52vw";
const MAX_TILT = 6;

interface PlacedCard {
  el: HTMLElement;
  depth: number;
  bob: number;
  phase: number;
  desktop: boolean;
  baseX: number;
  baseY: number;
}

interface PlacedScene {
  scene: HTMLElement;
  bg: HTMLElement;
  device: HTMLElement;
  tilt: HTMLElement;
  glare: HTMLElement;
  word: HTMLElement;
  cards: PlacedCard[];
  deviceX: number;
  deviceY: number;
}

function srcSet(name: string, type: "avif" | "webp") {
  return WIDTHS.map((width) => `/images/swipe/${name}-${width}.${type} ${width}w`).join(", ");
}

function clamp(value: number, min: number, max: number) {
  return Math.max(min, Math.min(max, value));
}

function CardIcon({ name }: { name: SwipeIcon }) {
  const props = {
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.7,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true as const,
  };
  if (name === "shield") {
    return (
      <svg {...props}>
        <circle cx="12" cy="12" r="8" />
        <path d="m8.6 12.2 2.2 2.2 4.6-5" />
      </svg>
    );
  }
  if (name === "pin") {
    return (
      <svg {...props}>
        <path d="M12 21s6-5.2 6-10a6 6 0 1 0-12 0c0 4.8 6 10 6 10z" />
        <circle cx="12" cy="11" r="2" />
      </svg>
    );
  }
  if (name === "star") {
    return (
      <svg {...props}>
        <path d="m12 3.6 2.1 4.6 5 .6-3.7 3.4.9 5-4.3-2.4-4.3 2.4.9-5L4.9 8.8l5-.6L12 3.6z" />
      </svg>
    );
  }
  if (name === "laptop") {
    return (
      <svg {...props}>
        <rect x="4" y="5" width="16" height="10" rx="1.4" />
        <path d="M3 18.5h18" />
      </svg>
    );
  }
  if (name === "clock") {
    return (
      <svg {...props}>
        <circle cx="12" cy="12" r="8" />
        <path d="M12 8v4.5l2.5 1.5" />
      </svg>
    );
  }
  if (name === "post") {
    return (
      <svg {...props}>
        <path d="M4 8h16v10H4z" />
        <path d="m4 8 8 6 8-6" />
      </svg>
    );
  }
  return (
    <svg {...props}>
      <path d="M7 3.5h7l3.5 3.5V20.5H7z" />
      <path d="M14 3.5V7h3.5" />
      <path d="M9.5 12.5h5" />
      <path d="M9.5 15.5h3.2" />
    </svg>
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
  const goRef = useRef<(n: number, dir?: number) => void>(() => {});

  useLayoutEffect(() => {
    const rootEl = rootRef.current;
    if (!rootEl) return;
    const root: HTMLElement = rootEl;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const scenes: PlacedScene[] = SLIDES.map((slide, index) => {
      const scene = root.querySelector<HTMLElement>(`[data-scene="${index}"]`)!;
      const bg = root.querySelector<HTMLElement>(`[data-bg="${index}"]`)!;
      const cardEls = [...scene.querySelectorAll<HTMLElement>("[data-card]")];
      return {
        scene,
        bg,
        device: scene.querySelector<HTMLElement>("[data-device]")!,
        tilt: scene.querySelector<HTMLElement>("[data-tilt]")!,
        glare: scene.querySelector<HTMLElement>("[data-glare]")!,
        word: scene.querySelector<HTMLElement>("[data-word]")!,
        cards: cardEls.map((el, cardIndex) => ({
          el,
          depth: slide.cards[cardIndex].depth,
          bob: slide.cards[cardIndex].bob,
          phase: slide.cards[cardIndex].phase,
          desktop: Boolean(slide.cards[cardIndex].desktop),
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
    let seen = false;
    let tiltX = 0;
    let tiltY = 0;
    let velX = 0;
    let velY = 0;
    let targetX = 0;
    let targetY = 0;
    let lastInput = 0;
    let beta0: number | null = null;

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
        scene.bg.style.opacity = "";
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
        scene.device.style.left = `${scene.deviceX}px`;
        scene.device.style.top = `${scene.deviceY}px`;
        scene.device.style.width = `${boxW}px`;
        scene.device.style.transform = "none";
        scene.cards.forEach((card, cardIndex) => {
          const spec = SLIDES[index].cards[cardIndex];
          if (narrow && spec.desktop) return;
          const ax = (narrow ? spec.mx : spec.x) * width;
          const ay = (narrow ? spec.my : spec.y) * height;
          const w = card.el.offsetWidth || 140;
          const h = card.el.offsetHeight || 36;
          card.baseX = ax - w / 2;
          card.baseY = ay - h / 2;
          card.el.style.left = "0px";
          card.el.style.top = "0px";
        });
      });
      if (!busy) place(scenes[current], performance.now());
    }

    function tiltTransform(x: number, y: number, drift: number, scale: number) {
      return `rotateX(${x.toFixed(3)}deg) rotateY(${y.toFixed(3)}deg) translate3d(0, ${drift.toFixed(2)}px, 0) scale(${scale.toFixed(4)})`;
    }

    function place(scene: PlacedScene, now: number) {
      if (scene.tilt.getAnimations().length) return;
      const quiet = reduced();
      const idle = quiet ? 0 : clamp(1 - Math.hypot(tiltX, tiltY) / 3.5, 0, 1);
      const breath = quiet ? 1 : 1 + Math.sin(now / 3200) * 0.012 * idle;
      const drift = quiet ? 0 : Math.sin(now / 4800) * 6 * idle;
      scene.tilt.style.transform = tiltTransform(quiet ? 0 : tiltX, quiet ? 0 : tiltY, drift, breath);
      scene.tilt.style.filter = "none";
      if (!quiet) {
        scene.glare.style.transform = `translate3d(${(-tiltY * 10).toFixed(2)}px, ${(tiltX * 8).toFixed(2)}px, 0)`;
      } else {
        scene.glare.style.transform = "translate3d(0, 0, 0)";
      }
      scene.cards.forEach((card) => {
        if (card.el.getAnimations().length) return;
        const float = quiet ? 0 : Math.sin((now / 1000 / card.bob) * Math.PI * 2 + card.phase) * (mobile() ? 4 : 7);
        const shiftX = quiet ? 0 : tiltY * card.depth * 3.2;
        const shiftY = quiet ? 0 : tiltX * card.depth * 2.1 + float;
        card.el.style.transform = `translate3d(${(card.baseX + shiftX).toFixed(2)}px, ${(card.baseY + shiftY).toFixed(2)}px, 0)`;
        card.el.style.opacity = "1";
      });
    }

    function settleTilt(el: HTMLElement) {
      el.getAnimations().forEach((animation) => animation.cancel());
      el.style.filter = "none";
      el.style.opacity = "1";
    }

    function go(next: number, dir?: number) {
      const count = scenes.length;
      next = (next + count) % count;
      if (busy || next === current) return;
      const direction = dir ?? (next > current ? 1 : -1);
      indexRef.current = next;
      const width = root.clientWidth;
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
      incoming.bg.classList.add("is-on");
      incoming.bg.style.opacity = "0";
      incoming.bg.animate([{ opacity: 0 }, { opacity: 1 }], {
        duration: 720,
        easing: "cubic-bezier(0.4, 0, 0.2, 1)",
        fill: "forwards",
      });
      incoming.scene.classList.add("is-on");
      paintTheme(next);
      publishSlide(next);
      hideCopy(from);
      const easeOut = "cubic-bezier(0.5, 0, 0.75, 0.2)";
      const easeIn = "cubic-bezier(0.16, 1, 0.3, 1)";
      const travel = Math.min(width * 0.08, 90);
      outgoing.word.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 260, easing: "ease", fill: "forwards" });
      incoming.word.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 520, delay: 160, easing: "ease", fill: "forwards" });
      outgoing.tilt.animate(
        [
          { transform: outgoing.tilt.style.transform || "none", filter: "blur(0px)", opacity: 1 },
          {
            transform: `translate3d(${-direction * travel}px, 0, 0) scale(0.96) rotateY(${-direction * 4}deg)`,
            filter: "blur(7px)",
            opacity: 0,
          },
        ],
        { duration: 560, easing: easeOut, fill: "forwards" },
      );
      incoming.tilt.style.opacity = "0";
      incoming.tilt.animate(
        [
          {
            transform: `translate3d(${direction * travel}px, 0, 0) scale(1.045) rotateY(${direction * 4}deg)`,
            filter: "blur(6px)",
            opacity: 0,
          },
          { transform: "translate3d(0, 0, 0) scale(1) rotateY(0deg)", filter: "blur(0px)", opacity: 1 },
        ],
        { duration: 820, delay: 140, easing: easeIn, fill: "forwards" },
      );
      outgoing.cards.forEach((card) => {
        card.el.animate(
          [
            { transform: card.el.style.transform || "none", opacity: 1 },
            { transform: `translate3d(${card.baseX - direction * 36}px, ${card.baseY - 10}px, 0)`, opacity: 0 },
          ],
          { duration: 420, easing: easeOut, fill: "forwards" },
        );
      });
      incoming.cards.forEach((card, cardIndex) => {
        card.el.style.opacity = "0";
        card.el.animate(
          [
            { transform: `translate3d(${card.baseX + direction * 28}px, ${card.baseY + 16}px, 0)`, opacity: 0 },
            { transform: `translate3d(${card.baseX}px, ${card.baseY}px, 0)`, opacity: 1 },
          ],
          { duration: 700, delay: 180 + cardIndex * 110, easing: easeIn, fill: "forwards" },
        );
      });
      later(() => showCopy(next), 180);
      later(() => {
        outgoing.scene.classList.remove("is-on");
        outgoing.bg.classList.remove("is-on");
        incoming.bg.getAnimations().forEach((animation) => animation.cancel());
        incoming.bg.style.opacity = "";
        outgoing.bg.style.opacity = "";
        settleTilt(incoming.tilt);
        settleTilt(outgoing.tilt);
        incoming.word.getAnimations().forEach((animation) => animation.cancel());
        outgoing.word.getAnimations().forEach((animation) => animation.cancel());
        incoming.word.style.opacity = "";
        outgoing.word.style.opacity = "";
        outgoing.tilt.style.opacity = "1";
        incoming.cards.forEach((card) => {
          card.el.getAnimations().forEach((animation) => animation.cancel());
          card.el.style.opacity = "1";
        });
        outgoing.cards.forEach((card) => {
          card.el.getAnimations().forEach((animation) => animation.cancel());
          card.el.style.opacity = "1";
        });
        current = next;
        show(current);
        busy = false;
        layout();
      }, 1080);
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
        line.animate([{ transform: "translateY(110%)" }, { transform: "translateY(0%)" }], {
          duration: 760,
          delay: 30 + lineIndex * 80,
          easing: "cubic-bezier(0.16, 1, 0.3, 1)",
          fill: "forwards",
        });
      });
      fades.forEach((fade, fadeIndex) => {
        fade.getAnimations().forEach((animation) => animation.cancel());
        fade.animate(
          [
            { transform: "translateY(18px)", opacity: 0 },
            { transform: "translateY(0px)", opacity: 1 },
          ],
          { duration: 640, delay: 200 + fadeIndex * 70, easing: "cubic-bezier(0.22, 1, 0.36, 1)", fill: "forwards" },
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
      if (!reduced() && seen && !busy) {
        if (now - lastInput > 700) {
          targetX = 0;
          targetY = 0;
        }
        velX = velX * 0.72 + (targetX - tiltX) * 0.085;
        velY = velY * 0.72 + (targetY - tiltY) * 0.085;
        tiltX = clamp(tiltX + velX, -MAX_TILT, MAX_TILT);
        tiltY = clamp(tiltY + velY, -MAX_TILT, MAX_TILT);
        place(scenes[current], now);
      }
      frame = window.requestAnimationFrame(loop);
    }

    function intro() {
      if (reduced()) {
        showCopy(0);
        return;
      }
      const first = scenes[0];
      const anim = first.tilt.animate(
        [
          { transform: "translate3d(0, 24px, 0) scale(0.985)", opacity: 0 },
          { transform: "translate3d(0, 0, 0) scale(1)", opacity: 1 },
        ],
        { duration: 1000, easing: "cubic-bezier(0.16, 1, 0.3, 1)", fill: "forwards" },
      );
      anim.finished.then(() => settleTilt(first.tilt)).catch(() => {});
      first.cards.forEach((card, cardIndex) => {
        const cardAnim = card.el.animate(
          [
            { transform: `translate3d(${card.baseX}px, ${card.baseY + 14}px, 0)`, opacity: 0 },
            { transform: `translate3d(${card.baseX}px, ${card.baseY}px, 0)`, opacity: 1 },
          ],
          { duration: 800, delay: 180 + cardIndex * 120, easing: "cubic-bezier(0.16, 1, 0.3, 1)", fill: "forwards" },
        );
        cardAnim.finished.then(() => {
          card.el.getAnimations().forEach((animation) => animation.cancel());
          card.el.style.opacity = "1";
        }).catch(() => {});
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
      if (event.pointerType === "touch" || reduced() || !seen) return;
      const box = root.getBoundingClientRect();
      const nx = (event.clientX - box.left) / box.width - 0.5;
      const ny = (event.clientY - box.top) / box.height - 0.5;
      targetY = clamp(nx * 14, -MAX_TILT, MAX_TILT);
      targetX = clamp(-ny * 12, -MAX_TILT, MAX_TILT);
      lastInput = performance.now();
    };
    const onOrient = (event: DeviceOrientationEvent) => {
      if (!mobile() || reduced() || !seen) return;
      if (event.beta == null && event.gamma == null) return;
      if (beta0 == null && event.beta != null) beta0 = event.beta;
      const gamma = event.gamma ?? 0;
      const beta = (event.beta ?? beta0 ?? 0) - (beta0 ?? 0);
      targetY = clamp(gamma / 18, -1, 1) * MAX_TILT;
      targetX = clamp(beta / 22, -1, 1) * MAX_TILT;
      lastInput = performance.now();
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
      start = null;
      if (Math.abs(dx) > 46 && Math.abs(dx) > Math.abs(dy) * 1.2 && dt < 900) {
        go(current + (dx < 0 ? 1 : -1), dx < 0 ? 1 : -1);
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
    const visibility = new IntersectionObserver(
      ([entry]) => {
        seen = entry.isIntersecting;
        document.documentElement.dataset.hero = seen ? "open" : "closed";
      },
      { threshold: 0.15 },
    );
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
            <div className="swipe-word" data-word aria-hidden="true">
              <div className="swipe-word-track">
                {Array.from({ length: 8 }, (_, copy) => (
                  <span key={copy}>{slide.word}</span>
                ))}
              </div>
            </div>
            <div className="swipe-device" data-device>
              <div className="swipe-tilt" data-tilt>
                <StudioShot name={slide.hero.src} eager={index === 0} />
                <div className="swipe-glare" data-glare />
              </div>
            </div>
            {slide.cards.map((item) => (
              <p
                key={`${slide.id}-${item.text}`}
                className="swipe-card"
                data-card
                data-desktop={item.desktop ? "" : undefined}
              >
                <CardIcon name={item.icon} />
                <span>{item.text}</span>
              </p>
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
          onClick={() => goRef.current(indexRef.current - 1, -1)}
        >
          <svg viewBox="0 0 24 24" fill="none" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M15 5l-7 7 7 7" />
          </svg>
        </button>
        <button
          type="button"
          className="swipe-arrow"
          aria-label="Next slide"
          onClick={() => goRef.current(indexRef.current + 1, 1)}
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
            onClick={() => goRef.current(index)}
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
