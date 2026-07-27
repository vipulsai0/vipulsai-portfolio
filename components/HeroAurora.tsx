"use client";

import { motion } from "framer-motion";

/**
 * HeroAurora
 * ----------
 * A calm, premium hero backdrop — no organic "blob". Layers:
 *  1. Two large aurora gradients that slowly drift & breathe (purple + blue).
 *  2. A soft central glow that gently pulses.
 *  3. Thin conic-gradient "orbital" rings rotating at different speeds.
 *  4. A sparse field of slowly twinkling particles.
 * All motion is slow and easeInOut so it reads as elegant, not busy.
 */

// Deterministic pseudo-random so particle positions are stable between renders.
const particles = Array.from({ length: 26 }).map((_, i) => {
  const a = Math.sin(i * 12.9898) * 43758.5453;
  const b = Math.sin(i * 78.233) * 43758.5453;
  const c = Math.sin(i * 3.14159) * 43758.5453;
  return {
    left: (a - Math.floor(a)) * 100,
    top: (b - Math.floor(b)) * 100,
    size: 1 + (c - Math.floor(c)) * 2,
    delay: (i % 7) * 0.9,
    duration: 4 + (i % 5),
  };
});

function Ring({
  size,
  duration,
  reverse = false,
  gradient,
}: {
  size: number;
  duration: number;
  reverse?: boolean;
  gradient: string;
}) {
  return (
    <motion.div
      aria-hidden
      className="absolute left-1/2 top-1/2 rounded-full"
      style={{
        width: size,
        height: size,
        marginLeft: -size / 2,
        marginTop: -size / 2,
        background: gradient,
        WebkitMask:
          "radial-gradient(farthest-side, transparent calc(100% - 1.5px), #000 calc(100% - 1.5px))",
        mask: "radial-gradient(farthest-side, transparent calc(100% - 1.5px), #000 calc(100% - 1.5px))",
      }}
      animate={{ rotate: reverse ? -360 : 360 }}
      transition={{ duration, repeat: Infinity, ease: "linear" }}
    />
  );
}

export default function HeroAurora() {
  return (
    <div className="absolute inset-0 overflow-hidden">
      {/* Aurora 1 — purple, drifts top-left */}
      <motion.div
        aria-hidden
        className="absolute h-[70vh] w-[70vh] rounded-full"
        style={{
          left: "20%",
          top: "10%",
          background:
            "radial-gradient(circle, rgba(122,0,255,0.32), transparent 62%)",
          filter: "blur(60px)",
        }}
        animate={{ x: [0, 60, -20, 0], y: [0, -40, 30, 0], scale: [1, 1.12, 1] }}
        transition={{ duration: 22, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* Aurora 2 — electric blue/cyan, drifts bottom-right */}
      <motion.div
        aria-hidden
        className="absolute h-[65vh] w-[65vh] rounded-full"
        style={{
          right: "15%",
          bottom: "8%",
          background:
            "radial-gradient(circle, rgba(0,150,255,0.26), transparent 62%)",
          filter: "blur(70px)",
        }}
        animate={{ x: [0, -50, 20, 0], y: [0, 30, -25, 0], scale: [1, 1.15, 1] }}
        transition={{ duration: 26, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* Central soft glow — gentle breathing focal point */}
      <motion.div
        aria-hidden
        className="absolute left-1/2 top-1/2 h-[52vh] w-[52vh] -translate-x-1/2 -translate-y-1/2 rounded-full"
        style={{
          background:
            "radial-gradient(circle, rgba(140,60,255,0.22), rgba(0,120,255,0.08) 45%, transparent 70%)",
          filter: "blur(40px)",
        }}
        animate={{ opacity: [0.6, 1, 0.6], scale: [1, 1.06, 1] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* Orbital rings — the elegant centerpiece */}
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
        <Ring
          size={620}
          duration={60}
          gradient="conic-gradient(from 0deg, transparent 0%, rgba(122,0,255,0.65) 20%, transparent 42%, rgba(0,229,255,0.45) 68%, transparent 90%)"
        />
        <Ring
          size={440}
          duration={42}
          reverse
          gradient="conic-gradient(from 120deg, transparent 0%, rgba(0,200,255,0.5) 25%, transparent 55%, rgba(160,80,255,0.55) 80%, transparent 100%)"
        />
        <Ring
          size={280}
          duration={30}
          gradient="conic-gradient(from 220deg, transparent 0%, rgba(122,0,255,0.7) 30%, transparent 60%, rgba(0,229,255,0.4) 85%, transparent 100%)"
        />
      </div>

      {/* Twinkling particles */}
      <div className="absolute inset-0">
        {particles.map((p, i) => (
          <motion.span
            key={i}
            aria-hidden
            className="absolute rounded-full bg-white"
            style={{
              left: `${p.left}%`,
              top: `${p.top}%`,
              width: p.size,
              height: p.size,
            }}
            animate={{ opacity: [0, 0.8, 0], scale: [0.6, 1, 0.6] }}
            transition={{
              duration: p.duration,
              delay: p.delay,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        ))}
      </div>
    </div>
  );
}
