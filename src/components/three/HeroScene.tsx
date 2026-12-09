"use client";

import { useEffect, useRef, useState } from "react";
import { hasHardwareWebGL, isLowPowerDevice, whenIdle } from "@/lib/utils";

/**
 * Lazy-loaded GetLayers "Aether Flux" scene.
 * three.js is only downloaded on capable devices; low-power / reduced-motion
 * visitors get a static fallback instead.
 */
export function HeroScene({ className }: { className?: string }) {
  const wrap = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const [mode, setMode] = useState<"pending" | "webgl" | "static">("pending");

  useEffect(() => {
    if (isLowPowerDevice() || !hasHardwareWebGL()) {
      setMode("static");
      return;
    }
    let disposed = false;
    let cleanup = () => {};
    (async () => {
      try {
        await whenIdle(300);
        if (disposed) return;
        const { AetherFlux, AETHER_SITE_TINT } = await import("./aether-flux");
        if (disposed || !canvas.current || !wrap.current) return;
        const w = window.innerWidth;
        const mobile = w < 768;
        const scene = new AetherFlux(
          canvas.current,
          wrap.current,
          {
            ...AETHER_SITE_TINT,
            gridN: mobile ? 14 : w < 1280 ? 20 : 24,
            camDist: mobile ? 8.2 : 10.5,
            mainAlpha: mobile ? 0.75 : 0.9,
            parallax: mobile ? 0.2 : 0.55,
          },
          { maxDpr: mobile ? 1.5 : 1.75 },
        );
        setMode("webgl");
        const io = new IntersectionObserver(([e]) => (e.isIntersecting && !document.hidden ? scene.start() : scene.stop()), { threshold: 0 });
        io.observe(wrap.current);
        const onVis = () => (document.hidden ? scene.stop() : scene.start());
        document.addEventListener("visibilitychange", onVis);
        cleanup = () => {
          io.disconnect();
          document.removeEventListener("visibilitychange", onVis);
          scene.dispose();
        };
      } catch {
        setMode("static");
      }
    })();
    return () => {
      disposed = true;
      cleanup();
    };
  }, []);

  return (
    <div ref={wrap} className={className} aria-hidden>
      <canvas
        ref={canvas}
        className="absolute inset-0 h-full w-full transition-opacity duration-700"
        style={{ opacity: mode === "webgl" ? 1 : 0 }}
      />
      {mode !== "webgl" && <StaticField />}
    </div>
  );
}

/** Lightweight fallback: an isometric field of rods drawn in SVG. */
function StaticField() {
  const rods = [];
  for (let i = 0; i < 13; i++)
    for (let j = 0; j < 13; j++) {
      const x = 200 + (i - j) * 13;
      const y = 120 + (i + j) * 7.5;
      const a = Math.sin(i * 0.7) * Math.cos(j * 0.5) * 60;
      rods.push(
        <line
          key={`${i}-${j}`}
          x1={x}
          y1={y}
          x2={x + Math.cos((a * Math.PI) / 180) * 7}
          y2={y + Math.sin((a * Math.PI) / 180) * 7}
          stroke={(i * 13 + j) % 17 === 0 ? "#537AFF" : "rgba(223,228,240,0.35)"}
          strokeWidth="1.6"
          strokeLinecap="round"
        />,
      );
    }
  return (
    <svg viewBox="0 0 400 400" className="absolute left-1/2 top-1/2 h-[min(80vh,90vw)] w-[min(80vh,90vw)] -translate-x-1/2 -translate-y-1/2 opacity-70">
      {rods}
    </svg>
  );
}
