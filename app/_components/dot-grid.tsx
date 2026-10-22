"use client";

import { useEffect, useRef } from "react";

// Must match the body background in globals.css.
const PITCH = 24;
const LENS_RADIUS = 110;
const GLINT_LIFE = 3600;
const MAX_GLINTS = 6;
// The CSS dots stay put while scrolling; the overlay steps aside until scrolling settles.
const SCROLL_REST = 180;

type Glint = { col: number; row: number; born: number };

/**
 * Draws the moving parts of the dot grid over the static CSS dots: a few dots
 * that slowly brighten and fade, and on mouse devices a soft lens that swells
 * the dots near the pointer.
 */
export function DotGrid() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const finePointer = window.matchMedia("(pointer: fine)").matches;
    const root = document.documentElement;
    const pointer = { x: 0, y: 0, smoothX: 0, smoothY: 0, active: false };
    let glints: Glint[] = [];
    let width = 0;
    let height = 0;
    let ink = "";
    let frame = 0;
    let lastFrame = 0;
    let lastGlint = 0;
    let lastScroll = -Infinity;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = root.clientWidth;
      height = window.innerHeight;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const readColor = () => {
      ink = getComputedStyle(root).getPropertyValue("--ink").trim();
    };

    const dot = (x: number, y: number, radius: number, alpha: number) => {
      ctx.globalAlpha = alpha;
      ctx.beginPath();
      ctx.arc(x, y, radius, 0, Math.PI * 2);
      ctx.fill();
    };

    const draw = (now: number) => {
      frame = requestAnimationFrame(draw);
      // Glints alone are slow enough to draw at ~30fps; the lens gets every frame.
      if (!pointer.active && now - lastFrame < 33) return;
      lastFrame = now;
      ctx.clearRect(0, 0, width, height);
      if (now - lastScroll < SCROLL_REST) return;

      // Dot centres, matching background-position: calc(50% + 12px) 0.
      const originX = width / 2 + PITCH / 2;
      const originY = PITCH / 2 - window.scrollY;
      ctx.fillStyle = ink;

      if (now - lastGlint > 650 && glints.length < MAX_GLINTS) {
        lastGlint = now;
        glints.push({
          col: Math.floor((Math.random() * width - originX) / PITCH),
          row: Math.floor((Math.random() * height - originY) / PITCH),
          born: now,
        });
      }
      glints = glints.filter((glint) => now - glint.born < GLINT_LIFE);
      for (const glint of glints) {
        const life = (now - glint.born) / GLINT_LIFE;
        dot(originX + glint.col * PITCH, originY + glint.row * PITCH, 1.5, Math.sin(Math.PI * life) * 0.45);
      }

      if (pointer.active) {
        pointer.smoothX += (pointer.x - pointer.smoothX) * 0.18;
        pointer.smoothY += (pointer.y - pointer.smoothY) * 0.18;
        const firstCol = Math.floor((pointer.smoothX - LENS_RADIUS - originX) / PITCH);
        const firstRow = Math.floor((pointer.smoothY - LENS_RADIUS - originY) / PITCH);
        const span = Math.ceil((LENS_RADIUS * 2) / PITCH) + 1;
        for (let col = firstCol; col <= firstCol + span; col++) {
          for (let row = firstRow; row <= firstRow + span; row++) {
            const x = originX + col * PITCH;
            const y = originY + row * PITCH;
            const distance = Math.hypot(x - pointer.smoothX, y - pointer.smoothY);
            if (distance >= LENS_RADIUS) continue;
            const strength = (1 - distance / LENS_RADIUS) ** 2;
            dot(x, y, 1 + strength * 1.1, strength * 0.4);
          }
        }
      }
      ctx.globalAlpha = 1;
    };

    const onPointerMove = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      if (!pointer.active) {
        pointer.smoothX = event.clientX;
        pointer.smoothY = event.clientY;
      }
      pointer.x = event.clientX;
      pointer.y = event.clientY;
      pointer.active = true;
    };
    const onPointerLeave = () => {
      pointer.active = false;
    };
    const onScroll = () => {
      lastScroll = performance.now();
    };

    resize();
    readColor();
    frame = requestAnimationFrame(draw);

    const themeObserver = new MutationObserver(readColor);
    themeObserver.observe(root, { attributes: true, attributeFilter: ["data-theme"] });
    const scheme = window.matchMedia("(prefers-color-scheme: dark)");
    scheme.addEventListener("change", readColor);
    window.addEventListener("resize", resize);
    window.addEventListener("scroll", onScroll, { passive: true });
    if (finePointer) {
      window.addEventListener("pointermove", onPointerMove, { passive: true });
      root.addEventListener("pointerleave", onPointerLeave);
    }

    return () => {
      cancelAnimationFrame(frame);
      themeObserver.disconnect();
      scheme.removeEventListener("change", readColor);
      window.removeEventListener("resize", resize);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("pointermove", onPointerMove);
      root.removeEventListener("pointerleave", onPointerLeave);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0"
    />
  );
}
