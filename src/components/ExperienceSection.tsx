"use client";

import { motion } from "framer-motion";

const experiences = [
  {
    checkpoint: "01",
    company: "Future Interns",
    role: "Prompt Engineering Internship",
    type: "Remote",
    extraType: "Internship",
    dates: "March 2026 - April 2026",
    description:
      "Worked on AI-assisted content generation workflows for website copy, marketing scripts, and SEO content structures.",
    bullets: [
      "Created AI-driven systems for generating website copy for local businesses, including homepage content, service pages, CTAs, and business-focused sections.",
      "Developed UGC ad script workflows with hooks, problem-solution structures, and platform-specific variations for Instagram, Facebook, and YouTube Shorts.",
      "Built SEO content generation workflows for keyword-focused blog outlines, articles, and content clusters.",
      "Improved prompt quality by testing outputs, refining instructions, and making content sound more natural and useful.",
    ],
    skills: ["Prompt Engineering", "Website Copy", "UGC Scripts", "SEO Content", "AI Workflows"],
  },
  {
    checkpoint: "02",
    company: "Fine Sports International",
    role: "Sales Manager",
    type: "Part-time Remote",
    extraType: "Part-time",
    dates: "Nov 2024 - Present",
    description:
      "Managed remote sales communication and helped connect customer needs with practical business solutions.",
    bullets: [
      "Managed client communication and supported sales operations remotely.",
      "Analysed customer needs and translated them into practical solutions.",
      "Coordinated between clients and internal teams to support smooth service delivery.",
      "Used customer feedback to improve sales approach and communication.",
      "Built practical skills in negotiation, decision-making, leadership, and problem solving.",
    ],
    skills: ["Sales", "Client Communication", "Team Leadership", "Negotiation", "Problem Solving"],
    current: true,
  },
];

export function ExperienceSection() {
  return (
    <section id="experience" className="relative z-10 px-5 py-20 sm:px-8 lg:px-12">
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6 }}
          className="mb-12 max-w-4xl"
        >
          <p className="hud-line pl-12 font-display text-sm font-bold uppercase tracking-[0.28em] text-lime">Roadmap</p>
          <h2 className="mt-4 font-display text-4xl font-bold uppercase leading-none text-soft sm:text-5xl">CAREER ROAD</h2>
          <p className="mt-5 max-w-2xl text-lg leading-8 text-muted">
            A route of practical experience across prompt engineering, sales, communication, and product thinking.
          </p>
        </motion.div>

        <div className="relative max-w-5xl">
          <div className="absolute bottom-4 left-4 top-4 w-px bg-wine/70 shadow-wine" />

          <div className="grid gap-5">
            {experiences.map((experience, index) => (
              <motion.article
                key={experience.company}
                initial={{ opacity: 0, y: 26 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.58, delay: index * 0.08 }}
                className="relative pl-12"
              >
                <div className="absolute left-0 top-5 z-10 flex h-8 w-8 items-center justify-center rounded-full border border-wine/70 bg-pitch font-display text-[10px] font-bold text-lime shadow-wine transition hover:border-lime/80 hover:shadow-neon">
                  {experience.checkpoint}
                </div>

                <div className="group rounded-lg border border-wine/25 bg-graphite/45 p-4 transition duration-300 hover:border-wine/80 hover:shadow-wine sm:p-5">
                  <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                    <div>
                      <div className="mb-2 flex flex-wrap gap-2">
                        <span className="rounded-md border border-wine/40 bg-wine/15 px-3 py-1 font-display text-[10px] font-bold uppercase tracking-[0.2em] text-muted">
                          {experience.type}
                        </span>
                        <span className="rounded-md border border-soft/10 bg-pitch/60 px-3 py-1 font-display text-[10px] font-bold uppercase tracking-[0.2em] text-muted">
                          {experience.extraType}
                        </span>
                        {experience.current ? (
                          <span className="rounded-md border border-lime/40 bg-lime/10 px-3 py-1 font-display text-[10px] font-bold uppercase tracking-[0.2em] text-lime">
                            Current Route
                          </span>
                        ) : null}
                      </div>
                      <h3 className="font-display text-2xl font-bold uppercase leading-none text-soft">{experience.company}</h3>
                      <p className="mt-1 text-base font-semibold text-muted">{experience.role}</p>
                    </div>
                    <p className="font-display text-xs font-bold uppercase tracking-[0.22em] text-lime">{experience.dates}</p>
                  </div>

                  <p className="mt-4 leading-7 text-muted">{experience.description}</p>

                  <ul className="mt-5 grid gap-3 text-sm leading-6 text-muted lg:grid-cols-3">
                    {experience.bullets.slice(0, 3).map((bullet) => (
                      <li key={bullet} className="flex gap-3">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-wine" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-4 flex flex-wrap gap-2">
                    {experience.skills.map((skill) => (
                      <span key={skill} className="rounded-md border border-soft/10 bg-pitch/65 px-3 py-1.5 text-xs text-muted">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
