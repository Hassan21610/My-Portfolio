"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

type ProjectCardProps = {
  title: string;
  description: string;
  tags: string[];
  metric: string;
  href: string;
  index: number;
};

export function ProjectCard({ title, description, tags, metric, href, index }: ProjectCardProps) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.35 }}
      transition={{ duration: 0.55, delay: index * 0.08 }}
      className="glass-panel group relative overflow-hidden rounded-lg p-6"
    >
      <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-wine via-lime to-transparent opacity-80" />
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="font-display text-xs font-bold uppercase tracking-[0.24em] text-lime">{metric}</p>
          <h3 className="mt-3 font-display text-3xl font-bold uppercase text-soft">{title}</h3>
        </div>
        <a
          href={href}
          target="_blank"
          rel="noreferrer"
          aria-label={`Open ${title} on GitHub`}
          className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-md border border-soft/10 bg-soft/5 text-muted transition group-hover:border-lime/50 group-hover:text-lime"
        >
          <ArrowUpRight size={18} />
        </a>
      </div>
      <p className="mt-5 min-h-36 leading-7 text-muted lg:min-h-44">{description}</p>
      <div className="mt-6 flex flex-wrap gap-2">
        {tags.map((tag) => (
          <span key={tag} className="rounded-md border border-soft/10 bg-pitch/60 px-3 py-1 text-xs text-muted">
            {tag}
          </span>
        ))}
      </div>
    </motion.article>
  );
}
