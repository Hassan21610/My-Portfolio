"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, GitBranch, X } from "lucide-react";
import { useEffect, useMemo, useState } from "react";

type Project = {
  name: string;
  category: string;
  status: "Built" | "Prototype" | "Concept / Prototype" | "In Progress";
  description: string;
  problem: string;
  built: string;
  features: string[];
  stack: string[];
  github?: string;
  demo?: string;
  filters: string[];
  featured?: boolean;
};

const filters = ["All", "AI SaaS", "Healthcare", "Cybersecurity", "Web"];

const projects: Project[] = [
  {
    name: "ForgeFit AI",
    category: "AI Fitness SaaS",
    status: "Built",
    description:
      "AI-powered fitness web app that turns a webcam into a virtual personal trainer with pose tracking, rep counting, live form feedback, workout analytics, nutrition logging, and body metrics.",
    problem:
      "Most fitness apps track plans and calories, but they do not help users correct movement during webcam-based workouts.",
    built:
      "Built a full-stack AI fitness experience with camera-based pose tracking, workout history, analytics, nutrition logging, and responsive SaaS-style UI.",
    features: [
      "Webcam-based movement tracking",
      "Automatic rep counting",
      "Live form feedback",
      "Workout history and analytics",
      "Nutrition and body metric tracking",
    ],
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Supabase", "MediaPipe", "Recharts", "Zustand", "Framer Motion", "Vercel"],
    github: "https://github.com/Hassan21610/Forge-fit-AI",
    filters: ["AI SaaS", "Web"],
    featured: true,
  },
  {
    name: "ViralFlow AI",
    category: "AI Content SaaS",
    status: "Built",
    description:
      "Full-stack SaaS platform that repurposes long-form content into platform-ready posts, scripts, threads, newsletters, and blogs using AI-powered workflows.",
    problem:
      "Creators and businesses often waste time turning one idea or long-form asset into multiple platform-specific content formats.",
    built:
      "Built a content repurposing SaaS flow with authenticated dashboards, saved projects, brand voice controls, and AI-powered output generation.",
    features: [
      "Project creation dashboard",
      "Platform-specific content generation",
      "LinkedIn, X/Twitter, TikTok, Newsletter, and Blog outputs",
      "Brand voice customization",
      "Saved projects and generated outputs",
    ],
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Clerk", "Supabase", "OpenAI SDK", "Vercel"],
    github: "https://github.com/Hassan21610/Viral-Flow-AI",
    filters: ["AI SaaS", "Web", "Business"],
    featured: true,
  },
  {
    name: "MedWave Control",
    category: "Healthcare Gesture System",
    status: "Prototype",
    description:
      "Gesture-based healthcare interaction system that lets medical professionals control digital workflows using hand gestures instead of touching physical devices.",
    problem:
      "Medical professionals may need to navigate digital workflows while reducing physical contact with shared devices.",
    built:
      "Built a gesture-recognition prototype using computer vision and automation tools to support touchless medical workflow navigation.",
    features: [
      "Touchless hand gesture control",
      "Medical workflow navigation",
      "Gesture recognition logic",
      "Reduced physical contact in clinical environments",
    ],
    stack: ["Python", "MediaPipe", "OpenCV", "PyAutoGUI"],
    github: "https://github.com/Hassan21610/medwave",
    filters: ["Healthcare"],
    featured: true,
  },
  {
    name: "ShadowClone",
    category: "AI Cybersecurity",
    status: "Prototype",
    description:
      "AI continuous identity assurance system for privileged sessions using behavioural biometrics, face presence detection, mouse patterns, keystroke dynamics, and real-time risk scoring.",
    problem:
      "Privileged sessions can become risky when identity is only checked at login instead of continuously during the session.",
    built:
      "Designed a prototype for continuous identity monitoring with behavioural signals, anomaly scoring, and a SOC-style dashboard direction.",
    features: [
      "Continuous identity verification",
      "Behavioural monitoring",
      "Real-time anomaly scoring",
      "SOC-style monitoring dashboard",
    ],
    stack: ["AI Security", "Behavioural Biometrics", "Risk Scoring", "Dashboard UI"],
    github: "https://github.com/Hassan21610/Shadow-clone-",
    filters: ["Cybersecurity", "AI SaaS"],
  },
];

export function ProjectsSection() {
  const [activeFilter, setActiveFilter] = useState("All");
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const visibleProjects = useMemo(
    () => projects.filter((project) => activeFilter === "All" || project.filters.includes(activeFilter)),
    [activeFilter],
  );
  const featuredProjects = visibleProjects.filter((project) => project.featured);
  const compactProjects = visibleProjects.filter((project) => !project.featured);

  return (
    <section id="projects" className="relative z-10 px-5 py-20 sm:px-8 lg:px-12">
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6 }}
          className="mb-10 max-w-4xl"
        >
          <p className="hud-line pl-12 font-display text-sm font-bold uppercase tracking-[0.28em] text-lime">Garage Builds</p>
          <h2 className="mt-4 font-display text-4xl font-bold uppercase leading-none text-soft sm:text-5xl">BUILT MACHINES</h2>
          <p className="mt-5 max-w-2xl text-lg leading-8 text-muted">
            Real projects built with AI, full-stack development, automation, and product thinking.
          </p>
        </motion.div>

        <div className="mb-8 flex flex-wrap gap-2">
          {filters.map((filter) => (
            <button
              key={filter}
              type="button"
              aria-pressed={activeFilter === filter}
              onClick={() => setActiveFilter(filter)}
              className={`rounded-md border px-4 py-2 font-display text-xs font-bold uppercase tracking-[0.18em] transition ${
                activeFilter === filter
                  ? "border-wine/80 bg-wine text-soft shadow-wine"
                  : "border-wine/25 bg-graphite/60 text-muted hover:border-wine/70 hover:text-soft"
              } focus:outline-none focus:ring-2 focus:ring-lime/60 focus:ring-offset-2 focus:ring-offset-pitch`}
            >
              {filter}
            </button>
          ))}
        </div>

        {featuredProjects.length > 0 ? (
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {featuredProjects.map((project, index) => (
              <MachineCard key={project.name} project={project} index={index} variant="featured" onDetails={() => setSelectedProject(project)} />
            ))}
          </div>
        ) : null}

        {compactProjects.length > 0 ? (
          <div className="mt-5 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {compactProjects.map((project, index) => (
              <MachineCard key={project.name} project={project} index={index} variant="compact" onDetails={() => setSelectedProject(project)} />
            ))}
          </div>
        ) : null}
        <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
      </div>
    </section>
  );
}

function MachineCard({
  project,
  index,
  variant,
  onDetails,
}: {
  project: Project;
  index: number;
  variant: "featured" | "compact";
  onDetails: () => void;
}) {
  const isFeatured = variant === "featured";

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 26 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.5, delay: index * 0.06 }}
      className={`glass-panel group relative overflow-hidden rounded-lg p-5 transition duration-300 hover:border-wine/80 hover:shadow-wine ${
        isFeatured ? "min-h-[620px] sm:p-6" : "min-h-[500px]"
      }`}
    >
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-wine via-wine/80 to-lime/50 opacity-90" />
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="font-display text-xs font-bold uppercase tracking-[0.24em] text-lime">{project.category}</p>
          <h3 className={`${isFeatured ? "text-3xl" : "text-2xl"} mt-3 font-display font-bold uppercase leading-none text-soft`}>
            {project.name}
          </h3>
        </div>
        <span className="inline-flex shrink-0 items-center gap-2 rounded-md border border-soft/10 bg-pitch/70 px-3 py-2 font-display text-[10px] font-bold uppercase tracking-[0.18em] text-muted">
          <span className="h-2 w-2 rounded-full bg-lime shadow-neon transition group-hover:scale-125" />
          {project.status}
        </span>
      </div>

      <p className={`${isFeatured ? "min-h-36" : "min-h-28"} mt-5 leading-7 text-muted`}>{project.description}</p>

      <div className="mt-5 rounded-lg border border-soft/10 bg-pitch/45 p-4">
        <p className="mb-3 font-display text-xs font-bold uppercase tracking-[0.22em] text-soft">Key Features</p>
        <ul className="space-y-2 text-sm leading-6 text-muted">
          {project.features.map((feature) => (
            <li key={feature} className="flex gap-2">
              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-wine" />
              <span>{feature}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-5 flex flex-wrap gap-2">
        {project.stack.map((tag) => (
          <span key={tag} className="rounded-md border border-soft/10 bg-pitch/60 px-3 py-1 text-xs text-muted">
            {tag}
          </span>
        ))}
      </div>

      <div className="mt-6 flex flex-wrap gap-3">
        {project.github ? (
          <a
            href={project.github}
            target="_blank"
            rel="noreferrer"
            className="inline-flex min-h-11 items-center justify-center gap-2 rounded-md border border-soft/10 bg-soft/5 px-4 font-display text-xs font-bold uppercase tracking-[0.18em] text-soft transition hover:border-lime/60 hover:text-lime focus:outline-none focus:ring-2 focus:ring-lime/60 focus:ring-offset-2 focus:ring-offset-pitch"
          >
            GitHub <GitBranch size={15} />
          </a>
        ) : null}
        <button
          type="button"
          onClick={onDetails}
          className="inline-flex min-h-11 items-center justify-center gap-2 rounded-md border border-wine/40 bg-wine/15 px-4 font-display text-xs font-bold uppercase tracking-[0.18em] text-soft transition hover:border-lime/60 hover:text-lime focus:outline-none focus:ring-2 focus:ring-lime/60 focus:ring-offset-2 focus:ring-offset-pitch"
        >
          View Details <ArrowUpRight size={15} />
        </button>
        {project.demo ? (
          <a
            href={project.demo}
            target="_blank"
            rel="noreferrer"
            className="inline-flex min-h-11 items-center justify-center gap-2 rounded-md bg-lime px-4 font-display text-xs font-bold uppercase tracking-[0.18em] text-pitch transition hover:bg-soft focus:outline-none focus:ring-2 focus:ring-lime/60 focus:ring-offset-2 focus:ring-offset-pitch"
          >
            Live Demo <ArrowUpRight size={15} />
          </a>
        ) : null}
      </div>
    </motion.article>
  );
}

function ProjectModal({ project, onClose }: { project: Project | null; onClose: () => void }) {
  useEffect(() => {
    if (!project) {
      return;
    }

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [onClose, project]);

  return (
    <AnimatePresence>
      {project ? (
        <motion.div
          className="fixed inset-0 z-[80] flex items-center justify-center bg-pitch/80 px-4 backdrop-blur-md"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.div
            className="glass-panel max-h-[88vh] w-full max-w-3xl overflow-y-auto rounded-lg p-5 sm:p-6"
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
            initial={{ opacity: 0, y: 24, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 18, scale: 0.98 }}
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-soft/10 pb-5">
              <div>
                <p className="font-display text-xs font-bold uppercase tracking-[0.24em] text-lime">{project.category}</p>
                <h3 id="project-modal-title" className="mt-3 font-display text-4xl font-bold uppercase leading-none text-soft">{project.name}</h3>
              </div>
              <button
                type="button"
                aria-label="Close project details"
                onClick={onClose}
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-md border border-soft/10 bg-soft/5 text-muted transition hover:border-wine/70 hover:text-soft focus:outline-none focus:ring-2 focus:ring-lime/60 focus:ring-offset-2 focus:ring-offset-pitch"
              >
                <X size={18} />
              </button>
            </div>

            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              <DetailBlock title="Problem it solves">{project.problem}</DetailBlock>
              <DetailBlock title="What I built">{project.built}</DetailBlock>
            </div>

            <div className="mt-5 rounded-lg border border-soft/10 bg-pitch/45 p-4">
              <p className="mb-3 font-display text-xs font-bold uppercase tracking-[0.22em] text-soft">Key Features</p>
              <ul className="grid gap-2 text-sm leading-6 text-muted sm:grid-cols-2">
                {project.features.map((feature) => (
                  <li key={feature} className="flex gap-2">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-wine" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-5 flex flex-wrap gap-2">
              {project.stack.map((tag) => (
                <span key={tag} className="rounded-md border border-soft/10 bg-pitch/60 px-3 py-1 text-xs text-muted">
                  {tag}
                </span>
              ))}
            </div>

            <div className="mt-6 flex flex-wrap gap-3">
              {project.github ? (
                <a
                  href={project.github}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-11 items-center justify-center gap-2 rounded-md border border-soft/10 bg-soft/5 px-4 font-display text-xs font-bold uppercase tracking-[0.18em] text-soft transition hover:border-lime/60 hover:text-lime focus:outline-none focus:ring-2 focus:ring-lime/60 focus:ring-offset-2 focus:ring-offset-pitch"
                >
                  GitHub <GitBranch size={15} />
                </a>
              ) : null}
              {project.demo ? (
                <a
                  href={project.demo}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-11 items-center justify-center gap-2 rounded-md bg-lime px-4 font-display text-xs font-bold uppercase tracking-[0.18em] text-pitch transition hover:bg-soft focus:outline-none focus:ring-2 focus:ring-lime/60 focus:ring-offset-2 focus:ring-offset-pitch"
                >
                  Live Demo <ArrowUpRight size={15} />
                </a>
              ) : null}
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}

function DetailBlock({ title, children }: { title: string; children: string }) {
  return (
    <div className="rounded-lg border border-wine/25 bg-graphite/45 p-4">
      <p className="font-display text-xs font-bold uppercase tracking-[0.22em] text-lime">{title}</p>
      <p className="mt-3 leading-7 text-muted">{children}</p>
    </div>
  );
}
