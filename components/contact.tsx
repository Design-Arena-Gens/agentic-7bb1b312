"use client";

import { motion } from "framer-motion";
import { Mail, MapPin, Phone } from "lucide-react";

export function Contact() {
  return (
    <section id="contact" className="bg-slate-950/75 py-24">
      <div className="mx-auto max-w-6xl px-6 sm:px-10">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="grid gap-10 lg:grid-cols-[1.2fr,1fr]"
        >
          <div>
            <span className="rounded-full border border-white/15 bg-white/5 px-4 py-1 text-xs uppercase tracking-[0.35em] text-brand-200">
              Connect
            </span>
            <h2 className="mt-6 font-display text-3xl text-white sm:text-4xl">
              Let&apos;s chart your path forward together.
            </h2>
            <p className="mt-4 text-sm text-white/65">
              Reach out to our admissions counselors, request program guides, or
              talk with current students who share your passions. We&apos;re
              here to help every step of the journey.
            </p>
            <div className="mt-6 grid gap-4 text-sm text-white/75">
              <div className="flex items-center gap-3">
                <MapPin className="h-5 w-5 text-brand-200" />
                <span>1200 Ridgeview Avenue, Portland, OR</span>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="h-5 w-5 text-brand-200" />
                <span>+1 (503) 555-0198</span>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="h-5 w-5 text-brand-200" />
                <span>hello@northbridgeacademy.org</span>
              </div>
            </div>
          </div>
          <div className="overflow-hidden rounded-3xl border border-white/10 bg-white/5">
            <iframe
              title="Northbridge Academy map"
              className="h-72 w-full"
              src="https://www.openstreetmap.org/export/embed.html?bbox=-122.681944%2C45.5155%2C-122.675%2C45.5208&amp;marker=45.518%2C-122.6789"
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
            <div className="border-t border-white/10 px-6 py-4 text-xs text-white/50">
              View on{" "}
              <a
                href="https://www.openstreetmap.org"
                target="_blank"
                rel="noreferrer"
                className="text-brand-200 hover:underline"
              >
                OpenStreetMap
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
