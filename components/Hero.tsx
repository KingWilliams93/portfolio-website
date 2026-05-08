"use client";

import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section
      id="top"
      className="relative grain min-h-[100svh] w-full overflow-hidden flex items-end"
    >
      {/* Placeholder cinematic background. Swap with hero video/image later. */}
      <div
        aria-hidden
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(120% 80% at 70% 20%, #3D332B 0%, #1F1A15 45%, #100D0A 100%)",
        }}
      />
      {/* Soft glow */}
      <div
        aria-hidden
        className="absolute inset-0 opacity-60"
        style={{
          background:
            "radial-gradient(60% 50% at 20% 90%, rgba(168,92,68,0.18) 0%, transparent 70%)",
        }}
      />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-6 pb-20 md:px-10 md:pb-28">
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="mb-6 text-[12px] uppercase tracking-[0.32em] text-cream/70"
        >
          Photo & Video Production — Est. for Brands That Care
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
          className="font-serif text-cream text-[clamp(3rem,9vw,8.5rem)] leading-[0.95] tracking-tightest"
        >
          Stories told with<br />
          <span className="italic font-light">intention.</span>
        </motion.h1>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1], delay: 0.35 }}
          className="mt-10 flex flex-col md:flex-row md:items-end md:justify-between gap-8"
        >
          <p className="max-w-md text-cream/75 text-base md:text-lg leading-relaxed">
            KyFi Creative is a two-person production team — Kyle and Fiona —
            making elevated photo and video for hospitality, tourism, and luxury
            brands. Small footprint. Considered output.
          </p>

          <a
            href="#inquiry"
            className="group inline-flex items-center gap-3 self-start md:self-auto"
          >
            <span className="text-cream text-[13px] uppercase tracking-[0.2em] border-b border-cream/40 pb-1 group-hover:border-cream transition-colors">
              Start a project
            </span>
            <span className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-cream/30 text-cream group-hover:bg-cream group-hover:text-espresso transition-colors">
              <svg
                width="14"
                height="14"
                viewBox="0 0 14 14"
                fill="none"
                aria-hidden
              >
                <path
                  d="M2 7h10M8 3l4 4-4 4"
                  stroke="currentColor"
                  strokeWidth="1.2"
                  strokeLinecap="square"
                />
              </svg>
            </span>
          </a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.2, delay: 0.9 }}
          className="absolute bottom-6 right-6 md:bottom-10 md:right-10 hidden sm:flex items-center gap-3 text-cream/50 text-[11px] uppercase tracking-[0.28em]"
        >
          <span className="block h-px w-8 bg-cream/40" />
          Scroll
        </motion.div>
      </div>
    </section>
  );
}
