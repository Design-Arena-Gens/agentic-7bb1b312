"use client";

import { motion } from "framer-motion";

const programs = [
  {
    title: "Early Years (K-4)",
    description:
      "Inquiry-driven classrooms that nurture curiosity, foundational literacy, and joyful exploration through project-based learning.",
    highlights: ["Forest classrooms", "STEAM discovery labs", "Daily creative arts"]
  },
  {
    title: "Middle School (5-8)",
    description:
      "Interdisciplinary curriculum blending humanities, science, and design thinking with mentorship focused on social-emotional growth.",
    highlights: ["Robotics league", "Writers workshop", "Leadership expeditions"]
  },
  {
    title: "Upper School (9-12)",
    description:
      "University-inspired pathways with AP and IB options, studio arts, entrepreneurship incubator, and global service learning.",
    highlights: ["Innovation studio", "Startup incubator", "Global Scholar diploma"]
  }
];

export function Programs() {
  return (
    <section
      id="academics"
      className="relative mx-auto max-w-6xl px-6 py-24 sm:px-10"
    >
      <div className="absolute inset-x-0 top-0 -z-10 h-1 grad-bar opacity-50" />
      <div className="flex flex-col gap-14 lg:flex-row lg:items-start lg:justify-between">
        <div className="max-w-xl">
          <motion.h2
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6 }}
            className="font-display text-3xl font-semibold text-white sm:text-4xl"
          >
            Academics that grow with every learner.
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="mt-4 text-base text-white/65"
          >
            Each program is crafted to align with developmental milestones, with
            signature experiences that help students see themselves as creators,
            thinkers, and compassionate leaders.
          </motion.p>
        </div>
        <div className="grid gap-6 lg:w-[55%]">
          {programs.map((program, index) => (
            <motion.article
              key={program.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="rounded-3xl border border-white/10 bg-slate-900/60 p-8 shadow-[0_18px_60px_rgba(6,39,102,0.2)]"
            >
              <h3 className="font-display text-2xl text-white">{program.title}</h3>
              <p className="mt-3 text-sm text-white/65">{program.description}</p>
              <ul className="mt-5 flex flex-wrap gap-2 text-xs font-medium text-brand-100/90">
                {program.highlights.map((item) => (
                  <li
                    key={item}
                    className="rounded-full border border-brand-400/30 bg-brand-400/10 px-3 py-1"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
