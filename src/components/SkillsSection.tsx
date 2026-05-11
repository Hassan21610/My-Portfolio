"use client";

import { motion } from "framer-motion";
import { Bot, BriefcaseBusiness, Code2, DatabaseZap } from "lucide-react";
import type { ReactNode } from "react";

const skillCategories = [
  {
    title: "Frontend Engineering",
    description: "Building responsive, clean, and modern user interfaces for web products.",
    icon: <Code2 size={20} />,
    skills: ["HTML", "CSS", "JavaScript", "React", "Next.js", "TypeScript", "Tailwind CSS", "Framer Motion"],
  },
  {
    title: "Backend & Product Systems",
    description: "Creating full-stack product flows with authentication, databases, saved user data, and deployment.",
    icon: <DatabaseZap size={20} />,
    skills: ["Supabase", "PostgreSQL", "Clerk Auth", "Server Actions", "REST APIs", "Vercel", "Git", "GitHub"],
  },
  {
    title: "AI & Automation",
    description: "Building AI workflows, content systems, computer vision features, and automation prototypes.",
    icon: <Bot size={20} />,
    skills: ["OpenAI SDK", "Prompt Engineering", "AI Content Generation", "MediaPipe", "OpenCV", "Computer Vision", "PyAutoGUI"],
  },
  {
    title: "Business & Execution",
    description: "Using business and communication experience to build products that solve practical problems.",
    icon: <BriefcaseBusiness size={20} />,
    skills: ["Sales", "Client Communication", "Team Leadership", "Project Coordination", "Problem Solving", "Business Understanding"],
  },
];

const buildProfile = [
  ["Frontend Build", 85],
  ["AI Systems", 80],
  ["Product Thinking", 85],
  ["Business Communication", 90],
] as const;

export function SkillsSection() {
  return (
    <section id="skills" className="relative z-10 px-5 py-20 sm:px-8 lg:px-12">
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6 }}
          className="mb-10 max-w-4xl"
        >
          <p className="hud-line pl-12 font-display text-sm font-bold uppercase tracking-[0.28em] text-lime">Toolkit</p>
          <h2 className="mt-4 font-display text-4xl font-bold uppercase leading-none text-soft sm:text-5xl">
            GARAGE TOOLS
          </h2>
          <p className="mt-5 max-w-2xl text-lg leading-8 text-muted">
            The technical and business toolkit I use to build AI products, SaaS apps, and web systems.
          </p>
        </motion.div>

        <div className="grid gap-5 lg:grid-cols-2">
          {skillCategories.map((category, index) => (
            <ToolCard key={category.title} {...category} index={index} />
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6, delay: 0.12 }}
          className="glass-panel mt-6 rounded-lg p-5 sm:p-6"
        >
          <div className="flex flex-col gap-2 border-b border-soft/10 pb-5 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="font-display text-xs font-bold uppercase tracking-[0.26em] text-lime">Performance Dashboard</p>
              <h3 className="mt-2 font-display text-3xl font-bold uppercase text-soft">BUILD PROFILE</h3>
            </div>
            <p className="max-w-md text-sm leading-6 text-muted">
              A practical mix of engineering, AI workflow building, product judgment, and communication.
            </p>
          </div>

          <div className="mt-6 grid gap-5 md:grid-cols-2">
            {buildProfile.map(([label, value], index) => (
              <div key={label} className="rounded-lg border border-soft/10 bg-pitch/45 p-4">
                <div className="mb-3 flex items-center justify-between font-display text-xs font-bold uppercase tracking-[0.18em]">
                  <span className="text-soft">{label}</span>
                  <span className="text-lime">{value}%</span>
                </div>
                <div className="h-2 overflow-hidden rounded-full bg-deep">
                  <motion.div
                    className="h-full rounded-full bg-gradient-to-r from-wine via-wine/80 to-lime"
                    initial={{ width: "0%" }}
                    whileInView={{ width: `${value}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.9, delay: index * 0.1, ease: "easeOut" }}
                  />
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function ToolCard({
  title,
  description,
  icon,
  skills,
  index,
}: {
  title: string;
  description: string;
  icon: ReactNode;
  skills: string[];
  index: number;
}) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.55, delay: index * 0.08 }}
      className="glass-panel group relative overflow-hidden rounded-lg p-5 transition duration-300 hover:border-wine/80 hover:shadow-wine sm:p-6"
    >
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-wine via-wine/80 to-lime/40 opacity-90" />
      <div className="flex items-start gap-4">
        <div className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-md border border-lime/20 bg-lime/10 text-lime">
          {icon}
        </div>
        <div>
          <div className="mb-2 flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-lime shadow-neon transition group-hover:scale-125" />
            <p className="font-display text-[10px] font-bold uppercase tracking-[0.22em] text-muted">Tool Bay</p>
          </div>
          <h3 className="font-display text-2xl font-bold uppercase leading-none text-soft">{title}</h3>
          <p className="mt-3 leading-7 text-muted">{description}</p>
        </div>
      </div>

      <div className="mt-6 flex flex-wrap gap-2">
        {skills.map((skill) => (
          <span key={skill} className="rounded-md border border-soft/10 bg-pitch/65 px-3 py-1.5 text-xs text-muted">
            {skill}
          </span>
        ))}
      </div>
    </motion.article>
  );
}
