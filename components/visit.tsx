"use client";

import { motion } from "framer-motion";

export function Visit() {
  return (
    <section
      id="visit"
      className="mx-auto max-w-5xl px-6 pb-24 pt-16 sm:px-10 lg:pt-24"
    >
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.7 }}
        className="overflow-hidden rounded-4xl border border-white/10 bg-gradient-to-br from-white/10 via-white/5 to-transparent px-6 py-10 shadow-[0_30px_80px_rgba(2,8,22,0.45)] sm:px-10"
      >
        <div className="grid gap-10 md:grid-cols-[1.4fr,1fr] md:items-center">
          <div>
            <span className="rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs uppercase tracking-[0.35em] text-brand-200">
              Visit
            </span>
            <h2 className="mt-6 font-display text-3xl text-white sm:text-4xl">
              Walk our halls. Feel the energy. Imagine your future here.
            </h2>
            <p className="mt-4 text-sm text-white/70">
              Campus tours, shadow days, and virtual sessions are available
              weekly. We offer translation support and student ambassador
              meetups tailored to your interests.
            </p>
          </div>
          <form className="rounded-3xl border border-white/10 bg-slate-950/70 p-6 text-sm text-white/80">
            <div className="grid gap-4">
              <label className="grid gap-2">
                <span>Parent or Guardian Name</span>
                <input
                  type="text"
                  name="guardian"
                  placeholder="Jordan Lee"
                  className="rounded-2xl border border-white/15 bg-white/5 px-4 py-2 text-white outline-none transition focus:border-brand-400/70"
                />
              </label>
              <label className="grid gap-2">
                <span>Email Address</span>
                <input
                  type="email"
                  name="email"
                  placeholder="you@example.com"
                  className="rounded-2xl border border-white/15 bg-white/5 px-4 py-2 text-white outline-none transition focus:border-brand-400/70"
                />
              </label>
              <label className="grid gap-2">
                <span>Preferred Visit Date</span>
                <input
                  type="date"
                  name="date"
                  className="rounded-2xl border border-white/15 bg-white/5 px-4 py-2 text-white outline-none transition focus:border-brand-400/70"
                />
              </label>
              <label className="grid gap-2">
                <span>Student Grade Level</span>
                <select
                  name="grade"
                  className="rounded-2xl border border-white/15 bg-white/5 px-4 py-2 text-white outline-none transition focus:border-brand-400/70"
                >
                  <option value="k-4" className="bg-slate-900 text-white">
                    Kindergarten - Grade 4
                  </option>
                  <option value="5-8" className="bg-slate-900 text-white">
                    Grades 5 - 8
                  </option>
                  <option value="9-12" className="bg-slate-900 text-white">
                    Grades 9 - 12
                  </option>
                </select>
              </label>
              <label className="grid gap-2">
                <span>Interests & Questions</span>
                <textarea
                  name="notes"
                  rows={3}
                  placeholder="Tell us what you're excited to explore."
                  className="rounded-2xl border border-white/15 bg-white/5 px-4 py-2 text-white outline-none transition focus:border-brand-400/70"
                />
              </label>
            </div>
            <button
              type="submit"
              className="mt-6 w-full rounded-full bg-white px-6 py-3 text-sm font-semibold text-slate-950 shadow-glow transition hover:-translate-y-0.5"
            >
              Request a Visit
            </button>
            <p className="mt-4 text-xs text-white/50">
              A member of our admissions team will follow up within two
              business days.
            </p>
          </form>
        </div>
      </motion.div>
    </section>
  );
}
