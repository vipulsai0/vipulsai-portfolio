"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useEffect, useRef } from "react";
import SectionHeading from "./ui/SectionHeading";
import { skills, skillPillars } from "@/lib/resume";

const accentMap: Record<string, string> = {
  purple: "from-neon-purple/30 to-transparent text-neon-violet",
  cyan: "from-neon-cyan/25 to-transparent text-neon-cyan",
  violet: "from-neon-violet/30 to-transparent text-neon-violet",
};

function TiltCard() {
  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let tilt: any;
    let cancelled = false;
    // vanilla-tilt is a browser-only lib → import on mount
    import("vanilla-tilt").then((mod) => {
      if (cancelled || !cardRef.current) return;
      tilt = mod.default;
      tilt.init(cardRef.current, {
        max: 14,
        speed: 500,
        glare: true,
        "max-glare": 0.25,
        perspective: 1000,
        scale: 1.02,
        gyroscope: true,
      });
    });
    return () => {
      cancelled = true;
      // @ts-ignore vanillaTilt attaches instance to the node
      cardRef.current?.vanillaTilt?.destroy?.();
    };
  }, []);

  return (
    <div className="relative" style={{ transformStyle: "preserve-3d" }}>
      {/* Glowing purple aura behind the card */}
      <div className="absolute -inset-6 -z-10 rounded-[2rem] bg-gradient-to-br from-neon-purple/40 via-neon-blue/20 to-transparent blur-3xl" />

      <div
        ref={cardRef}
        className="glass glow-border relative overflow-hidden rounded-[1.75rem] p-8 md:p-10"
        style={{ transformStyle: "preserve-3d" }}
      >
        {/* Header row, floated toward viewer */}
        <div
          className="flex items-center justify-between"
          style={{ transform: "translateZ(60px)" }}
        >
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-neon-cyan">
              Architecture &amp; Design
            </p>
            <h3 className="mt-2 text-2xl font-bold text-white md:text-3xl">
              Full Stack Engineering
            </h3>
          </div>
          <div className="grid h-14 w-14 place-items-center rounded-2xl bg-gradient-to-br from-neon-purple to-neon-blue shadow-glow">
            <svg viewBox="0 0 24 24" className="h-7 w-7 text-white" fill="none" stroke="currentColor" strokeWidth="1.8">
              <path d="M8 3H5a2 2 0 0 0-2 2v3M16 3h3a2 2 0 0 1 2 2v3M8 21H5a2 2 0 0 1-2-2v-3M16 21h3a2 2 0 0 0 2-2v-3" strokeLinecap="round" />
              <circle cx="12" cy="12" r="3" />
            </svg>
          </div>
        </div>

        {/* Pillars */}
        <div
          className="mt-8 grid gap-4 sm:grid-cols-3"
          style={{ transform: "translateZ(40px)" }}
        >
          {skillPillars.map((p) => (
            <div
              key={p.title}
              className={`rounded-2xl border border-white/10 bg-gradient-to-b ${accentMap[p.accent]} p-4`}
            >
              <p className="text-sm font-semibold text-white">{p.title}</p>
              <p className="mt-2 text-xs leading-relaxed text-white/55">
                {p.body}
              </p>
            </div>
          ))}
        </div>

        {/* Skill chips */}
        <div
          className="mt-8 flex flex-wrap gap-2"
          style={{ transform: "translateZ(30px)" }}
        >
          {[
            ...skills.languages,
            ...skills.web,
            ...skills.frameworks,
            ...skills.databases,
          ].map((s) => (
            <span
              key={s}
              className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 text-xs font-medium text-white/70 transition-colors hover:border-neon-purple/50 hover:text-white"
            >
              {s}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function SkillsCard() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  // The whole card assembly rotates/rises into view as you scroll
  const rotateX = useTransform(scrollYProgress, [0, 0.5, 1], [22, 0, -12]);
  const y = useTransform(scrollYProgress, [0, 0.5], [90, 0]);
  const opacity = useTransform(scrollYProgress, [0, 0.35], [0, 1]);

  return (
    <section
      ref={ref}
      id="skills"
      className="relative mx-auto max-w-6xl px-6 py-28 md:py-36"
    >
      <SectionHeading eyebrow="Skills & Expertise" title={<span className="text-gradient">Architecture &amp; Design</span>}>
        Expertise in Java, full stack web application development, and seamless
        frontend / backend integration.
      </SectionHeading>

      <motion.div
        style={{ rotateX, y, opacity, perspective: 1200 }}
        className="mx-auto mt-16 max-w-3xl [transform-style:preserve-3d]"
      >
        <TiltCard />
      </motion.div>
    </section>
  );
}
