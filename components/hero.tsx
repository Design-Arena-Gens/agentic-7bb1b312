"use client";

import { motion } from "framer-motion";
import Link from "next/link";

export function Hero() {
  return (
    <section className="relative isolate overflow-hidden px-6 pt-44 pb-28 sm:px-10">
      <div className="noise" aria-hidden />
      <div className="absolute inset-0 -z-10 bg-radial-glow" />
      <div className="mx-auto flex max-w-6xl flex-col items-center text-center">
        <motion.span
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="rounded-full border border-white/20 bg-white/5 px-4 py-1 text-xs uppercase tracking-[0.35em] text-white/70"
        >
          Discover. Create. Lead.
        </motion.span>
        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="mt-6 max-w-3xl font-display text-4xl font-semibold tracking-tight text-white sm:text-5xl lg:text-6xl"
        >
          A vibrant school where curiosity sparks lifelong learning.
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mt-6 max-w-2xl text-lg text-white/70"
        >
          Northbridge Academy empowers students from kindergarten through Grade
          12 to explore boldly, collaborate sincerely, and lead with empathy.
          Our campus blends hands-on discovery, world-class arts, and a forward
          thinking approach to STEM.
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="mt-10 flex flex-wrap items-center justify-center gap-4"
        >
          <Link
            href="#visit"
            className="inline-flex items-center rounded-full bg-white px-7 py-3 font-semibold text-slate-950 shadow-glow transition hover:-translate-y-0.5"
          >
            Schedule a Campus Tour
          </Link>
          <Link
            href="#academics"
            className="inline-flex items-center rounded-full border border-white/15 px-7 py-3 text-white transition hover:border-white/30 hover:text-brand-100"
          >
            Explore Programs
          </Link>
        </motion.div>
      </div>
      <motion.div
        initial={{ opacity: 0, scale: 0.92 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.9, delay: 0.4 }}
        className="mx-auto mt-20 grid max-w-5xl gap-4 sm:grid-cols-2 lg:grid-cols-4"
      >
        {[
          { label: "Student-Led Clubs", stat: "45+" },
          { label: "Innovation Labs", stat: "3" },
          { label: "Average Class Size", stat: "16" },
          { label: "Global Exchange Partners", stat: "22" }
        ].map((item) => (
          <div
            key={item.label}
            className="rounded-3xl border border-white/10 bg-white/5 p-6 text-left shadow-[0_10px_40px_rgba(15,91,204,0.12)]"
          >
            <span className="text-sm uppercase tracking-[0.25em] text-brand-200">
              {item.label}
            </span>
            <p className="mt-4 font-display text-4xl font-semibold">
              {item.stat}
            </p>
          </div>
        ))}
      </motion.div>
    </section>
  );
}
