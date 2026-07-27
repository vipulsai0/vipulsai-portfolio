"use client";

import { useEffect, useRef } from "react";

/**
 * FluidBackdrop
 * -------------
 * A tiny 2D-canvas generative-art loop: several soft metaball-style blobs drift
 * and blend with additive light, producing an ever-shifting fluid cloud. Used
 * behind the feature bento cards so they never look static. Palette-aware via
 * the `hueA` / `hueB` props.
 */
export default function FluidBackdrop({
  hueA = 275,
  hueB = 190,
  speed = 1,
}: {
  hueA?: number;
  hueB?: number;
  speed?: number;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let raf = 0;
    let w = 0;
    let h = 0;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const blobs = Array.from({ length: 5 }).map((_, i) => ({
      x: Math.random(),
      y: Math.random(),
      r: 0.35 + Math.random() * 0.4,
      dx: (Math.random() - 0.5) * 0.0006 * speed,
      dy: (Math.random() - 0.5) * 0.0006 * speed,
      hue: i % 2 === 0 ? hueA : hueB,
      phase: Math.random() * Math.PI * 2,
    }));

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      w = rect.width;
      h = rect.height;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    let t = 0;
    const render = () => {
      t += 0.01 * speed;
      ctx.clearRect(0, 0, w, h);
      ctx.globalCompositeOperation = "lighter";

      for (const b of blobs) {
        b.x += b.dx;
        b.y += b.dy;
        if (b.x < -0.2 || b.x > 1.2) b.dx *= -1;
        if (b.y < -0.2 || b.y > 1.2) b.dy *= -1;

        const pulse = 0.85 + Math.sin(t + b.phase) * 0.15;
        const cx = b.x * w;
        const cy = b.y * h;
        const rad = b.r * Math.min(w, h) * pulse;

        const grad = ctx.createRadialGradient(cx, cy, 0, cx, cy, rad);
        grad.addColorStop(0, `hsla(${b.hue}, 100%, 60%, 0.55)`);
        grad.addColorStop(0.5, `hsla(${b.hue}, 100%, 55%, 0.18)`);
        grad.addColorStop(1, `hsla(${b.hue}, 100%, 50%, 0)`);
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(cx, cy, rad, 0, Math.PI * 2);
        ctx.fill();
      }
      raf = requestAnimationFrame(render);
    };
    render();

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
    };
  }, [hueA, hueB, speed]);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 h-full w-full opacity-70 blur-[2px]"
    />
  );
}
