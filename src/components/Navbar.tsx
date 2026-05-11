"use client";

import { Download, Menu, X } from "lucide-react";
import { useEffect, useState } from "react";

const navItems = [
  ["About", "#about"],
  ["Projects", "#projects"],
  ["Skills", "#skills"],
  ["Experience", "#experience"],
  ["Education", "#education"],
  ["Contact", "#contact"],
];

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    const sectionIds = ["home", ...navItems.map(([, href]) => href.replace("#", ""))];

    const updateActiveSection = () => {
      const focusLine = window.innerHeight * 0.32;
      let closest = "home";
      let closestDistance = Number.POSITIVE_INFINITY;

      sectionIds.forEach((id) => {
        const element = document.getElementById(id);
        if (!element) {
          return;
        }

        const rect = element.getBoundingClientRect();
        const distance = Math.abs(rect.top - focusLine);

        if (distance < closestDistance) {
          closest = id;
          closestDistance = distance;
        }
      });

      setActiveSection(closest);
    };

    updateActiveSection();
    window.addEventListener("scroll", updateActiveSection, { passive: true });
    window.addEventListener("resize", updateActiveSection);

    return () => {
      window.removeEventListener("scroll", updateActiveSection);
      window.removeEventListener("resize", updateActiveSection);
    };
  }, []);

  return (
    <header className="sticky inset-x-0 top-0 z-50 border-b border-wine/25 bg-pitch/78 px-5 backdrop-blur-xl sm:px-8 lg:px-12">
      <nav className="mx-auto flex h-20 max-w-7xl items-center justify-between">
        <a href="#home" className="font-display text-xl font-bold uppercase tracking-[0.18em] text-soft focus:outline-none focus:ring-2 focus:ring-lime/60 focus:ring-offset-2 focus:ring-offset-pitch">
          HK<span className="text-lime">.</span>
        </a>
        <div className="hidden items-center gap-5 lg:flex">
          {navItems.map(([label, href]) => (
            <a
              key={label}
              href={href}
              aria-current={activeSection === href.replace("#", "") ? "page" : undefined}
              className={`text-sm font-medium transition focus:outline-none focus:ring-2 focus:ring-lime/60 focus:ring-offset-2 focus:ring-offset-pitch ${
                activeSection === href.replace("#", "") ? "text-lime" : "text-muted hover:text-lime"
              }`}
            >
              {label}
            </a>
          ))}
          {/* Place Hassan-Khan-CV.pdf inside the public folder so this link resolves in production. */}
          <a
            href="/Hassan-Khan-CV.pdf"
            className="inline-flex items-center gap-2 rounded-md border border-wine/40 bg-wine/15 px-3 py-2 font-display text-xs font-bold uppercase tracking-[0.18em] text-soft transition hover:border-lime/60 hover:text-lime focus:outline-none focus:ring-2 focus:ring-lime/60 focus:ring-offset-2 focus:ring-offset-pitch"
          >
            Download CV <Download size={14} />
          </a>
        </div>
        <button
          type="button"
          aria-label={open ? "Close navigation" : "Open navigation"}
          onClick={() => setOpen((value) => !value)}
          className="inline-flex h-11 w-11 items-center justify-center rounded-md border border-soft/10 bg-soft/5 text-soft focus:outline-none focus:ring-2 focus:ring-lime/60 focus:ring-offset-2 focus:ring-offset-pitch lg:hidden"
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </nav>
      {open ? (
        <div className="border-t border-soft/10 py-4 lg:hidden">
          <div className="mx-auto flex max-w-7xl flex-col gap-2">
            {navItems.map(([label, href]) => (
              <a
                key={label}
                href={href}
                aria-current={activeSection === href.replace("#", "") ? "page" : undefined}
                onClick={() => setOpen(false)}
                className={`rounded-md px-3 py-3 text-sm font-medium transition hover:bg-soft/5 hover:text-lime focus:outline-none focus:ring-2 focus:ring-lime/60 focus:ring-offset-2 focus:ring-offset-pitch ${
                  activeSection === href.replace("#", "") ? "text-lime" : "text-muted"
                }`}
              >
                {label}
              </a>
            ))}
            <a
              href="/Hassan-Khan-CV.pdf"
              onClick={() => setOpen(false)}
              className="rounded-md px-3 py-3 text-sm font-medium text-muted transition hover:bg-soft/5 hover:text-lime"
            >
              Download CV
            </a>
          </div>
        </div>
      ) : null}
    </header>
  );
}
