"use client";

import { motion } from "framer-motion";
import { profile } from "@/lib/resume";

export default function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-white/10 px-6 py-20">
      <div className="pointer-events-none absolute left-1/2 top-0 h-64 w-[80vw] -translate-x-1/2 rounded-full bg-neon-purple/20 blur-[120px]" />

      <div className="relative z-10 mx-auto max-w-4xl text-center">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-3xl font-bold tracking-tight text-white sm:text-5xl"
        >
          Let&apos;s build something <span className="text-gradient-neon">limitless.</span>
        </motion.h2>

        <p className="mx-auto mt-5 max-w-md text-white/50">
          Open to full stack roles and collaborations. Reach out any time.
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <a
            href={`mailto:${profile.email}`}
            className="rounded-full bg-gradient-to-r from-neon-purple to-neon-blue px-6 py-3 text-sm font-semibold text-white shadow-glow transition-transform hover:scale-105"
          >
            {profile.email}
          </a>
          <a
            href={profile.links.github}
            target="_blank"
            rel="noreferrer"
            className="rounded-full glass px-6 py-3 text-sm font-medium text-white/80 transition-colors hover:text-white"
          >
            GitHub
          </a>
          <a
            href={profile.links.linkedin}
            target="_blank"
            rel="noreferrer"
            className="rounded-full glass px-6 py-3 text-sm font-medium text-white/80 transition-colors hover:text-white"
          >
            LinkedIn
          </a>
        </div>

        <p className="mt-14 text-xs text-white/30">
          © {profile.name} · {profile.location} · {profile.phone}
        </p>
      </div>
    </footer>
  );
}
