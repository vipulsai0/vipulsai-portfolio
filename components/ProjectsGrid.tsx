"use client";

import { motion } from "framer-motion";
import FluidBackdrop from "./FluidBackdrop";
import SectionHeading from "./ui/SectionHeading";
import { projects } from "@/lib/resume";

const spanClasses: Record<string, string> = {
  large: "md:col-span-2 md:row-span-2",
  small: "md:col-span-1 md:row-span-1",
  split: "md:col-span-2 md:row-span-1",
  wide: "md:col-span-3 md:row-span-1",
};

const cardVariants = {
  hidden: { opacity: 0, y: 40, scale: 0.97 },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.6, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] },
  }),
};

export default function ProjectsGrid() {
  return (
    <section id="projects" className="relative mx-auto max-w-6xl px-6 py-28 md:py-36">
      <SectionHeading
        eyebrow="Projects & Experience"
        title={<span className="text-gradient">Selected Work</span>}
      >
        A bento of things built — from deep learning models and NLP systems to
        certifications and academic foundations.
      </SectionHeading>

      <div className="mt-16 grid auto-rows-[minmax(180px,auto)] grid-cols-1 gap-4 md:grid-cols-3">
        {projects.map((p, i) => (
          <motion.article
            key={p.id}
            custom={i}
            variants={cardVariants}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-60px" }}
            whileHover={{ y: -6 }}
            className={`group glass glow-border relative overflow-hidden rounded-3xl p-6 ${spanClasses[p.span]}`}
          >
            {/* Generative fluid art on the visual cards */}
            {p.id === "species" && (
              <div className="absolute inset-0 -z-0 opacity-40">
                <FluidBackdrop hueA={190} hueB={260} speed={0.8} />
              </div>
            )}
            {p.id === "chatbot" && (
              <div className="absolute inset-0 -z-0 opacity-40">
                <FluidBackdrop hueA={285} hueB={315} speed={0.9} />
              </div>
            )}

            {/* Darkening scrim so text stays readable over the art */}
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />

            <div className="relative z-10 flex h-full flex-col">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h3 className="text-xl font-bold text-white md:text-2xl">
                    {p.title}
                  </h3>
                  <p className="mt-1 text-sm text-neon-cyan/90">{p.subtitle}</p>
                </div>
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-white/15 bg-white/5 text-white/70 transition-all duration-300 group-hover:border-neon-purple group-hover:text-white">
                  <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M7 17L17 7M17 7H8M17 7v9" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </span>
              </div>

              {p.blurb && (
                <p className="mt-4 max-w-md text-sm leading-relaxed text-white/70">
                  {p.blurb}
                </p>
              )}

              {/* Certifications / education list layout */}
              {p.items && (
                <ul className="mt-4 grid gap-2.5 sm:grid-cols-2">
                  {p.items.map((item) => (
                    <li
                      key={item.name}
                      className="rounded-xl border border-white/10 bg-white/[0.03] px-3 py-2.5"
                    >
                      <p className="text-sm font-semibold text-white">
                        {item.name}
                      </p>
                      <p className="mt-0.5 text-xs text-white/50">
                        {item.org} · {item.year}
                      </p>
                    </li>
                  ))}
                </ul>
              )}

              {/* Tag chips pushed to the bottom */}
              {p.tags && p.tags.length > 0 && (
                <div className="mt-auto flex flex-wrap gap-2 pt-5">
                  {p.tags.map((t) => (
                    <span
                      key={t}
                      className="rounded-full border border-white/10 bg-black/30 px-2.5 py-1 text-[11px] font-medium text-white/70 backdrop-blur"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              )}
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
