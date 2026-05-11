"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";

type SectionWrapperProps = {
  id: string;
  eyebrow: string;
  title: string;
  children: ReactNode;
};

export function SectionWrapper({ id, eyebrow, title, children }: SectionWrapperProps) {
  return (
    <section id={id} className="relative z-10 px-5 py-20 sm:px-8 lg:px-12">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.6 }}
        className="mx-auto max-w-7xl"
      >
        <div className="mb-10 max-w-3xl">
          <p className="hud-line pl-12 font-display text-sm font-bold uppercase tracking-[0.28em] text-lime">{eyebrow}</p>
          <h2 className="mt-4 font-display text-4xl font-bold uppercase leading-none text-soft sm:text-5xl">
            {title}
          </h2>
        </div>
        {children}
      </motion.div>
    </section>
  );
}
