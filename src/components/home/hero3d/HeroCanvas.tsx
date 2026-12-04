import { Component, useEffect, useState, type ReactNode, type RefObject } from "react";
import { Canvas, useThree } from "@react-three/fiber";
import { ACESFilmicToneMapping } from "three";
import HeroScene from "./HeroScene";

export interface HeroPointer {
  x: number;
  y: number;
  on: boolean;
}

export interface HeroCanvasProps {
  pointerRef: RefObject<HeroPointer>;
  scrollRef: RefObject<number>;
  onReady: () => void;
  onFail: () => void;
}

function RenderLoop({ running }: { running: boolean }) {
  const set = useThree((state) => state.set);
  useEffect(() => {
    set({ frameloop: running ? "always" : "never" });
  }, [running, set]);
  return null;
}

class CanvasGuard extends Component<{ onFail: () => void; children: ReactNode }, { failed: boolean }> {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  componentDidCatch() {
    this.props.onFail();
  }

  render() {
    return this.state.failed ? null : this.props.children;
  }
}

export default function HeroCanvas({ pointerRef, scrollRef, onReady, onFail }: HeroCanvasProps) {
  const mobile = typeof window !== "undefined" && window.matchMedia("(max-width: 860px)").matches;
  const [running, setRunning] = useState(true);

  useEffect(() => {
    const stage = document.querySelector(".swipe-stage");
    if (!stage) return;
    const seen = new IntersectionObserver(([entry]) => {
      setRunning(entry?.isIntersecting ?? false);
    }, { threshold: 0.08 });
    seen.observe(stage);
    const onVis = () => {
      if (document.visibilityState === "hidden") setRunning(false);
      else if (stage.getBoundingClientRect().bottom > 0 && stage.getBoundingClientRect().top < window.innerHeight) {
        setRunning(true);
      }
    };
    document.addEventListener("visibilitychange", onVis);
    return () => {
      seen.disconnect();
      document.removeEventListener("visibilitychange", onVis);
    };
  }, []);

  return (
    <CanvasGuard onFail={onFail}>
      <Canvas
        className="hero-canvas"
        style={{ position: "absolute", inset: 0 }}
        dpr={mobile ? [1, 1.5] : [1, 2]}
        camera={{ position: [0, 0.22, 1.78], fov: 26, near: 0.01, far: 20 }}
        gl={{
          antialias: true,
          alpha: true,
          powerPreference: "high-performance",
          toneMapping: ACESFilmicToneMapping,
        }}
        onCreated={({ gl }) => {
          gl.setClearColor(0x000000, 0);
          gl.toneMappingExposure = 1.02;
        }}
      >
        <RenderLoop running={running} />
        <HeroScene pointerRef={pointerRef} scrollRef={scrollRef} onReady={onReady} mobile={mobile} />
      </Canvas>
    </CanvasGuard>
  );
}
