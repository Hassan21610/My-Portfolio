"use client";

import { motion } from "framer-motion";
import { ArrowRight, Download, GitBranch, LinkIcon, Mail, MapPin } from "lucide-react";
import { Button } from "@/components/Button";

const contacts = [
  {
    title: "Email",
    label: "hassann21610@gmail.com",
    href: "mailto:hassann21610@gmail.com",
    icon: <Mail size={18} />,
  },
  {
    title: "GitHub",
    label: "github.com/Hassan21610",
    href: "https://github.com/Hassan21610",
    icon: <GitBranch size={18} />,
    external: true,
  },
  {
    title: "LinkedIn",
    label: "Hassan Khan",
    href: "https://www.linkedin.com/in/hassan-khan-36b5a4318",
    icon: <LinkIcon size={18} />,
    external: true,
  },
  {
    title: "Location",
    label: "Sharjah, UAE",
    icon: <MapPin size={18} />,
  },
];

export function ContactSection() {
  return (
    <section id="contact" className="relative z-10 px-5 py-20 sm:px-8 lg:px-12">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.6 }}
        className="mx-auto max-w-7xl"
      >
        <div className="glass-panel relative overflow-hidden rounded-lg p-6 sm:p-8">
          <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-wine via-lime/45 to-transparent" />
          <div className="absolute bottom-0 right-0 h-56 w-56 rounded-full border border-wine/25 blur-[1px]" />

          <div className="relative grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-end">
            <div>
              <p className="hud-line pl-12 font-display text-sm font-bold uppercase tracking-[0.28em] text-lime">End Route</p>
              <h2 className="mt-4 font-display text-4xl font-bold uppercase leading-none text-soft sm:text-5xl">FINAL CHECKPOINT</h2>
              <p className="mt-5 max-w-2xl text-lg leading-8 text-muted">
                Available for internships, junior developer opportunities, freelance web builds, and AI product collaborations.
              </p>
              <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                <Button href="mailto:hassann21610@gmail.com">
                  Start a Conversation <ArrowRight size={18} />
                </Button>
                {/* Place Hassan-Khan-CV.pdf inside the public folder so this link resolves in production. */}
                <Button href="/Hassan-Khan-CV.pdf" variant="secondary">
                  Download CV <Download size={18} />
                </Button>
              </div>
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              {contacts.map((contact) => {
                const content = (
                  <div className="rounded-lg border border-wine/25 bg-graphite/55 p-4 transition hover:border-wine/80 hover:shadow-wine">
                    <div className="mb-3 flex items-center justify-between gap-3">
                      <span className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-lime/20 bg-lime/10 text-lime">
                        {contact.icon}
                      </span>
                      <span className="h-2 w-2 rounded-full bg-lime shadow-neon" />
                    </div>
                    <p className="font-display text-xs font-bold uppercase tracking-[0.22em] text-muted">{contact.title}</p>
                    <p className="mt-2 break-words text-sm font-semibold text-soft">{contact.label}</p>
                  </div>
                );

                return contact.href ? (
                  <a key={contact.title} href={contact.href} target={contact.external ? "_blank" : undefined} rel={contact.external ? "noreferrer" : undefined}>
                    {content}
                  </a>
                ) : (
                  <div key={contact.title}>{content}</div>
                );
              })}
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
