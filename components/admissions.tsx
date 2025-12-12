"use client";

import { motion } from "framer-motion";
import { CalendarDays, FileText, GraduationCap } from "lucide-react";
import Link from "next/link";

const steps = [
  {
    icon: CalendarDays,
    title: "Visit & Discover",
    description:
      "Join an in-person tour or virtual preview to experience classrooms, meet faculty, and connect with students."
  },
  {
    icon: FileText,
    title: "Apply & Share",
    description:
      "Submit your story, transcripts, and teacher recommendations. We value authenticity over perfection."
  },
  {
    icon: GraduationCap,
    title: "Engage & Enroll",
    description:
      "Attend immersive experience days where prospective students collaborate, innovate, and form new friendships."
  }
];

export function Admissions() {
  return (
    <section
      id="admissions"
      className="relative mx-auto max-w-6xl px-6 py-24 sm:px-10"
    >
      <div className="absolute inset-x-0 top-0 -z-10 h-px bg-gradient-to-r from-transparent via-white/30 to-transparent" />
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.6 }}
        className="max-w-2xl"
      >
        <span className="rounded-full border border-white/15 bg-white/5 px-4 py-1 text-xs uppercase tracking-[0.35em] text-brand-200">
          Admissions
        </span>
        <h2 className="mt-6 font-display text-3xl text-white sm:text-4xl">
          Join a community that champions your future.
        </h2>
        <p className="mt-4 text-sm text-white/65">
          We welcome curious minds from around the world. Our admissions team
          partners with every family to design an experience that celebrates
          your child&apos;s strengths and aspirations.
        </p>
      </motion.div>
      <div className="mt-12 grid gap-6 md:grid-cols-3">
        {steps.map((step, index) => (
          <motion.article
            key={step.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, delay: index * 0.1 }}
            className="rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur"
          >
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-brand-500/90 text-white shadow-glow">
              <step.icon className="h-6 w-6" />
            </div>
            <h3 className="mt-6 font-display text-xl text-white">
              {step.title}
            </h3>
            <p className="mt-3 text-xs text-white/70">{step.description}</p>
          </motion.article>
        ))}
      </div>
      <div className="mt-12 flex flex-col gap-6 rounded-3xl border border-white/10 bg-gradient-to-r from-brand-500/20 via-emerald-400/20 to-transparent p-8 md:flex-row md:items-center md:justify-between">
        <div>
          <h3 className="font-display text-2xl text-white">
            Tuition assistance that meets your family.
          </h3>
          <p className="mt-3 text-sm text-white/70">
            Over 35% of families partner with us through scholarships and
            flexible tuition. Let&apos;s build your bridge to Northbridge.
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <Link
            href="#visit"
            className="rounded-full bg-white px-6 py-3 text-sm font-semibold text-slate-950 shadow-glow transition hover:-translate-y-0.5"
          >
            Plan Your Visit
          </Link>
          <Link
            href="#contact"
            className="rounded-full border border-white/20 px-6 py-3 text-sm text-white transition hover:border-white/40"
          >
            Talk with Admissions
          </Link>
        </div>
      </div>
    </section>
  );
}
