"use client";

import { motion } from "framer-motion";

const highlights = [
  {
    title: "Innovation Pavilion",
    description:
      "Collaborative studios with AR/VR labs, rapid prototyping, and green tech initiatives led by students."
  },
  {
    title: "Creative Arts Conservatory",
    description:
      "From orchestral performances to digital filmmaking, our arts program fuels expression and confidence."
  },
  {
    title: "Outdoor Leadership Program",
    description:
      "Expeditions and service journeys across four continents reveal the power of teamwork and stewardship."
  }
];

export function CampusLife() {
  return (
    <section
      id="campus-life"
      className="relative overflow-hidden bg-slate-900/40 py-24"
    >
      <div className="absolute inset-0 -z-10 opacity-60">
        <div className="absolute left-14 top-12 h-48 w-48 rounded-full bg-brand-400/20 blur-3xl" />
        <div className="absolute right-20 bottom-10 h-48 w-48 rounded-full bg-emerald-400/20 blur-3xl" />
      </div>
      <div className="mx-auto flex max-w-6xl flex-col gap-14 px-6 sm:px-10 lg:flex-row lg:items-start">
        <div className="max-w-md">
          <motion.h2
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6 }}
            className="font-display text-3xl text-white sm:text-4xl"
          >
            A campus alive with curiosity.
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="mt-4 text-sm text-white/70"
          >
            Our vibrant campus is designed to inspire movement, collaboration,
            and wellbeing. Students shape their journey through over forty-five
            clubs, global partnerships, and purpose-driven experiences.
          </motion.p>
          <motion.ul
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mt-6 space-y-3 text-sm text-white/65"
          >
            {[
              "Student wellness studio with mindfulness coaching",
              "Residency program featuring artists, scientists, and entrepreneurs",
              "Athletics spanning 18 varsity teams and inclusive recreation leagues"
            ].map((fact) => (
              <li key={fact} className="flex items-start gap-3">
                <span className="mt-1 inline-flex h-2.5 w-2.5 rounded-full bg-brand-400" />
                <span>{fact}</span>
              </li>
            ))}
          </motion.ul>
        </div>
        <div className="grid flex-1 gap-6 sm:grid-cols-2">
          {highlights.map((highlight, index) => (
            <motion.article
              key={highlight.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="group relative overflow-hidden rounded-3xl border border-white/10 bg-white/[0.04] p-6 shadow-[0_18px_48px_rgba(20,117,255,0.12)]"
            >
              <div className="absolute inset-0 -z-10 opacity-50 blur-3xl transition duration-500 group-hover:opacity-70">
                <div className="absolute inset-0 bg-gradient-to-br from-brand-500/50 via-emerald-400/40 to-transparent" />
              </div>
              <h3 className="font-display text-xl text-white">{highlight.title}</h3>
              <p className="mt-3 text-sm text-white/70">{highlight.description}</p>
              <div className="mt-8 grid gap-3 text-xs text-white/60">
                <div className="flex items-center gap-3">
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/10 font-semibold text-white/80">
                    {index + 1}
                  </span>
                  <p className="leading-relaxed">
                    Weekly workshops with industry mentors and alumni partners.
                  </p>
                </div>
                <div className="flex items-center gap-3">
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/10 font-semibold text-white/80">
                    ♢
                  </span>
                  <p className="leading-relaxed">
                    Signature showcase each term featuring student-led exhibitions.
                  </p>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
