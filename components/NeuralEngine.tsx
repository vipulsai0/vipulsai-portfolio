"use client";

import dynamic from "next/dynamic";
import {
  motion,
  useScroll,
  useTransform,
  useMotionValueEvent,
} from "framer-motion";
import { useRef } from "react";
import { philosophy } from "@/lib/resume";

const ParticleField = dynamic(() => import("./ParticleField"), { ssr: false });

const words = philosophy.split(" ");

export default function NeuralEngine() {
  const ref = useRef<HTMLDivElement>(null);
  const scrollVal = useRef(0);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  // feed a smoothed 0..1 into the WebGL particle shader
  useMotionValueEvent(scrollYProgress, "change", (v) => {
    scrollVal.current = v;
  });

  // background field opacity peaks mid-section
  const fieldOpacity = useTransform(
    scrollYProgress,
    [0, 0.3, 0.7, 1],
    [0, 0.9, 0.9, 0.2]
  );

  // text lights up across the middle of the scroll range
  const { scrollYProgress: textProgress } = useScroll({
    target: ref,
    offset: ["start 0.8", "start 0.15"],
  });

  return (
    <section
      ref={ref}
      id="philosophy"
      className="relative flex min-h-[130vh] items-center justify-center overflow-hidden py-24"
    >
      {/* Particle wave background */}
      <motion.div
        style={{ opacity: fieldOpacity }}
        className="pointer-events-none absolute inset-0 z-0"
      >
        <ParticleField scroll={scrollVal} />
      </motion.div>

      <div className="pointer-events-none absolute inset-0 z-[1] bg-gradient-to-b from-ink-950 via-transparent to-ink-950" />

      {/* Scroll-lit paragraph */}
      <div className="relative z-10 mx-auto max-w-4xl px-6">
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mb-8 text-center text-xs font-medium uppercase tracking-[0.35em] text-neon-cyan"
        >
          The Neural Engine
        </motion.p>

        <p className="flex flex-wrap justify-center gap-x-3 gap-y-2 text-center text-3xl font-bold leading-tight tracking-tight sm:text-4xl md:text-5xl">
          {words.map((word, i) => (
            <Word
              key={i}
              word={word}
              index={i}
              total={words.length}
              progress={textProgress}
            />
          ))}
        </p>
      </div>
    </section>
  );
}

function Word({
  word,
  index,
  total,
  progress,
}: {
  word: string;
  index: number;
  total: number;
  progress: any;
}) {
  const start = index / total;
  const end = start + 1 / total;
  const opacity = useTransform(progress, [start, end], [0.15, 1]);
  const color = useTransform(
    progress,
    [start, end],
    ["rgba(255,255,255,0.15)", "rgba(255,255,255,1)"]
  );
  return (
    <motion.span style={{ opacity, color }} className="inline-block">
      {word}
    </motion.span>
  );
}
