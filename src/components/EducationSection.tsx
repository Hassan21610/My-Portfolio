"use client";

import { motion } from "framer-motion";

const education = [
  {
    checkpoint: "EDU 01",
    institution: "Liverpool John Moores University via Westford University College",
    credential: "BSc (Hons) in Computer Science",
    dates: "2024 - 2027",
    details:
      "Focused on software development, computing fundamentals, problem solving, and building practical technology projects.",
  },
  {
    checkpoint: "EDU 02",
    institution: "Superior College",
    credential: "Grade 12",
    dates: "2021 - 2022",
    details: "Completed higher secondary education before moving into computer science.",
  },
];

const languages = ["English", "German"];

export function EducationSection() {
  return (
    <section id="education" className="relative z-10 px-5 py-20 sm:px-8 lg:px-12">
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6 }}
          className="mb-10 max-w-4xl"
        >
          <p className="hud-line pl-12 font-display text-sm font-bold uppercase tracking-[0.28em] text-lime">Academics</p>
          <h2 className="mt-4 font-display text-4xl font-bold uppercase leading-none text-soft sm:text-5xl">EDUCATION ROUTE</h2>
          <p className="mt-5 max-w-2xl text-lg leading-8 text-muted">
            Academic foundation supporting my work in computer science, AI products, and full-stack development.
          </p>
        </motion.div>

        <div className="grid gap-6 lg:grid-cols-[1.35fr_0.65fr]">
          <div className="relative">
            <div className="absolute bottom-5 left-4 top-5 w-px bg-wine/70 shadow-wine" />
            <div className="grid gap-5">
              {education.map((item, index) => (
                <motion.article
                  key={item.checkpoint}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.5, delay: index * 0.08 }}
                  className="relative pl-12"
                >
                  <span className="absolute left-1.5 top-6 h-5 w-5 rounded-full border border-lime/60 bg-pitch shadow-neon" />
                  <div className="rounded-lg border border-wine/25 bg-graphite/50 p-5 transition hover:border-wine/80 hover:shadow-wine">
                    <div className="mb-3 flex flex-wrap items-center gap-2">
                      <span className="rounded-md border border-wine/40 bg-wine/15 px-3 py-1 font-display text-[10px] font-bold uppercase tracking-[0.2em] text-muted">
                        {item.checkpoint}
                      </span>
                      <span className="rounded-md border border-soft/10 bg-pitch/60 px-3 py-1 font-display text-[10px] font-bold uppercase tracking-[0.2em] text-lime">
                        {item.dates}
                      </span>
                    </div>
                    <h3 className="font-display text-2xl font-bold uppercase leading-none text-soft">{item.institution}</h3>
                    <p className="mt-2 font-semibold text-muted">{item.credential}</p>
                    <p className="mt-4 leading-7 text-muted">{item.details}</p>
                  </div>
                </motion.article>
              ))}
            </div>
          </div>

          <div>
            <div className="mb-4">
              <p className="font-display text-xs font-bold uppercase tracking-[0.26em] text-lime">Signal Check</p>
              <h3 className="mt-2 font-display text-3xl font-bold uppercase text-soft">LANGUAGES</h3>
            </div>
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
              {languages.map((language) => (
                <div key={language} className="rounded-lg border border-wine/25 bg-graphite/50 p-5 transition hover:border-wine/80 hover:shadow-wine">
                  <div className="flex items-center justify-between gap-3">
                    <p className="font-display text-2xl font-bold uppercase text-soft">{language}</p>
                    <span className="h-3 w-3 rounded-full bg-lime shadow-neon" />
                  </div>
                  <p className="mt-2 font-display text-[10px] font-bold uppercase tracking-[0.22em] text-muted">Active Communication</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
