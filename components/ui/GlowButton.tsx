"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";

type Props = {
  children: ReactNode;
  href?: string;
  onClick?: () => void;
  variant?: "solid" | "ghost";
};

export default function GlowButton({
  children,
  href,
  onClick,
  variant = "solid",
}: Props) {
  const base =
    "group relative inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-sm font-semibold tracking-wide transition-all duration-300";

  const solid =
    "text-white bg-gradient-to-r from-neon-purple to-neon-blue shadow-glow hover:shadow-[0_0_60px_-6px_rgba(122,0,255,0.85)]";
  const ghost =
    "text-white/90 glass glow-border rounded-full hover:text-white";

  const content = (
    <motion.span
      whileHover={{ scale: 1.04 }}
      whileTap={{ scale: 0.97 }}
      className={`${base} ${variant === "solid" ? solid : ghost}`}
    >
      {/* Sheen sweep on hover */}
      <span className="pointer-events-none absolute inset-0 overflow-hidden rounded-full">
        <span className="absolute -left-1/3 top-0 h-full w-1/3 -skew-x-12 bg-white/25 opacity-0 blur-md transition-all duration-500 group-hover:left-[120%] group-hover:opacity-100" />
      </span>
      {children}
      <svg
        className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
      >
        <path d="M5 12h14M13 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </motion.span>
  );

  if (href) {
    return (
      <a href={href} className="inline-block">
        {content}
      </a>
    );
  }
  return (
    <button onClick={onClick} className="inline-block">
      {content}
    </button>
  );
}
