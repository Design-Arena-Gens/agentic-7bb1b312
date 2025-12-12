"use client";

import { motion } from "framer-motion";

const stories = [
  {
    quote:
      "Northbridge taught me that innovation happens when we celebrate diverse ideas. In the incubator, my team built a solar water filtration system now piloted in Ghana.",
    name: "Ava Martinez",
    role: "Class of 2024 · Global Scholar"
  },
  {
    quote:
      "I found my voice directing the winter musical and leading our queer-straight alliance. This is a community where you can be true to yourself and lift others up.",
    name: "Levi Chen",
    role: "Upper School Student Leader"
  },
  {
    quote:
      "Faculty here see students as collaborators. Our daughter designed an independent study on marine biology and spent six weeks conducting fieldwork on the coast.",
    name: "Priya & James Holloway",
    role: "Upper School Parents"
  }
];

export function Testimonials() {
  return (
    <section id="stories" className="bg-slate-950 py-24">
      <div className="mx-auto max-w-6xl px-6 sm:px-10">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="max-w-xl"
        >
          <span className="rounded-full border border-white/15 bg-white/5 px-4 py-1 text-xs uppercase tracking-[0.35em] text-brand-200">
            Voices
          </span>
          <h2 className="mt-6 font-display text-3xl text-white sm:text-4xl">
            Stories of belonging and purpose.
          </h2>
        </motion.div>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {stories.map((story, index) => (
            <motion.article
              key={story.name}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="flex h-full flex-col justify-between rounded-3xl border border-white/10 bg-white/5 p-6 shadow-[0_20px_50px_rgba(2,8,22,0.28)]"
            >
              <p className="text-sm leading-relaxed text-white/75">
                “{story.quote}”
              </p>
              <div className="mt-8">
                <p className="font-display text-white">{story.name}</p>
                <p className="text-xs uppercase tracking-[0.2em] text-white/50">
                  {story.role}
                </p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
