import Link from "next/link";

const footerLinks = [
  {
    heading: "Explore",
    links: [
      { label: "Lower School", href: "#academics" },
      { label: "Middle School", href: "#academics" },
      { label: "Upper School", href: "#academics" }
    ]
  },
  {
    heading: "Campus Life",
    links: [
      { label: "Athletics", href: "#campus-life" },
      { label: "Creative Arts", href: "#campus-life" },
      { label: "Student Wellbeing", href: "#campus-life" }
    ]
  },
  {
    heading: "Admissions",
    links: [
      { label: "Plan a Visit", href: "#visit" },
      { label: "Tuition & Aid", href: "#admissions" },
      { label: "Request Info", href: "#contact" }
    ]
  }
];

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-slate-950/70">
      <div className="mx-auto max-w-6xl px-6 py-12 sm:px-10">
        <div className="grid gap-10 md:grid-cols-[1.4fr,1fr]">
          <div>
            <div className="flex items-center gap-2">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-brand-500 font-display text-lg font-semibold text-white shadow-glow">
                NA
              </span>
              <span className="font-display text-xl text-white">
                Northbridge Academy
              </span>
            </div>
            <p className="mt-4 max-w-md text-sm text-white/60">
              An independent school in Portland, Oregon nurturing brilliance,
              empathy, and a commitment to shaping a thriving future for all.
            </p>
            <p className="mt-6 text-xs text-white/40">
              © {new Date().getFullYear()} Northbridge Academy. All rights
              reserved.
            </p>
          </div>
          <div className="grid gap-6 sm:grid-cols-3">
            {footerLinks.map((group) => (
              <div key={group.heading}>
                <h3 className="text-sm font-semibold uppercase tracking-[0.3em] text-white/50">
                  {group.heading}
                </h3>
                <ul className="mt-4 space-y-3 text-sm text-white/60">
                  {group.links.map((link) => (
                    <li key={link.label}>
                      <Link
                        href={link.href}
                        className="transition hover:text-white"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
