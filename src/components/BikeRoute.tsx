"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useEffect, useState } from "react";

const checkpoints = [
  { id: "about", number: "01", label: "About", top: "19%", left: "2.2rem" },
  { id: "projects", number: "02", label: "Projects", top: "34%", left: "2.55rem" },
  { id: "skills", number: "03", label: "Skills", top: "49%", left: "2.3rem" },
  { id: "experience", number: "04", label: "Experience", top: "64%", left: "2.65rem" },
  { id: "education", number: "05", label: "Education", top: "79%", left: "2.35rem" },
  { id: "contact", number: "06", label: "Contact", top: "92%", left: "2.5rem" },
];

export function BikeRoute() {
  const { scrollYProgress } = useScroll();
  const prefersReducedMotion = useReducedMotion();
  const [activeSection, setActiveSection] = useState("about");
  const bikeTop = useTransform(scrollYProgress, [0, 1], ["8vh", "92vh"]);
  const bikeLeft = useTransform(
    scrollYProgress,
    [0, 0.18, 0.36, 0.55, 0.76, 1],
    ["1.8rem", "2.1rem", "1.9rem", "2.2rem", "1.95rem", "2.05rem"],
  );
  const bikeRotate = useTransform(scrollYProgress, [0, 0.18, 0.36, 0.55, 0.76, 1], [-8, 9, -7, 8, -6, 0]);
  const mobileRouteHeight = useTransform(scrollYProgress, [0, 1], ["0vh", "84vh"]);
  const pathProgress = prefersReducedMotion ? 1 : scrollYProgress;

  useEffect(() => {
    const updateActiveSection = () => {
      const viewportFocus = window.innerHeight * 0.42;
      let closest = checkpoints[0].id;
      let closestDistance = Number.POSITIVE_INFINITY;

      checkpoints.forEach((checkpoint) => {
        const element = document.getElementById(checkpoint.id);
        if (!element) {
          return;
        }

        const rect = element.getBoundingClientRect();
        const sectionCenter = rect.top + rect.height * 0.28;
        const distance = Math.abs(sectionCenter - viewportFocus);

        if (distance < closestDistance) {
          closest = checkpoint.id;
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
    <aside
      aria-hidden="true"
      className="pointer-events-none fixed inset-y-0 left-0 z-[3] hidden w-20 md:block lg:w-28"
    >
      <svg className="absolute inset-0 h-full w-full opacity-70" viewBox="0 0 80 100" preserveAspectRatio="none">
        <path
          d="M24 8 C 38 18 22 28 30 39 C 44 53 22 63 30 75 C 39 86 24 90 34 94"
          fill="none"
          stroke="rgb(244 244 245 / 0.08)"
          strokeLinecap="round"
          strokeWidth="0.9"
        />
        <motion.path
          d="M24 8 C 38 18 22 28 30 39 C 44 53 22 63 30 75 C 39 86 24 90 34 94"
          fill="none"
          stroke="#D6A84F"
          strokeLinecap="round"
          strokeWidth="0.8"
          style={{ pathLength: pathProgress }}
          className="drop-shadow-[0_0_8px_rgb(214_168_79_/_0.28)]"
        />
      </svg>

      <div className="absolute inset-y-0 left-0 hidden w-16">
        <div className="absolute bottom-[8vh] left-5 top-[8vh] w-px bg-soft/10" />
        <motion.div
          className="absolute left-5 top-[8vh] w-px origin-top bg-lime shadow-neon"
          style={{ height: prefersReducedMotion ? "84vh" : mobileRouteHeight }}
        />
      </div>

      {checkpoints.map((checkpoint) => (
        <div
          key={checkpoint.id}
          className="pointer-events-auto group absolute hidden items-center gap-2 lg:flex"
          style={{ left: checkpoint.left, top: checkpoint.top }}
        >
          <span
            className={`h-2 w-2 rounded-full border transition ${
              activeSection === checkpoint.id
                ? "border-lime bg-lime shadow-neon"
                : "border-lime/25 bg-wine/70 opacity-55 shadow-wine"
            }`}
          />
          <span className={`rounded-md border bg-pitch/80 px-2 py-1 font-display text-[9px] font-bold uppercase tracking-[0.16em] backdrop-blur-md transition ${
            activeSection === checkpoint.id ? "border-lime/35 text-soft opacity-90" : "border-wine/20 text-muted opacity-55"
          }`}>
            {checkpoint.number}
          </span>
          <span className="absolute left-11 top-1/2 -translate-y-1/2 rounded-md border border-wine/30 bg-pitch/90 px-2.5 py-1 font-display text-[9px] font-bold uppercase tracking-[0.16em] text-muted opacity-0 shadow-wine backdrop-blur-md transition group-hover:opacity-100">
            {checkpoint.label}
          </span>
        </div>
      ))}

      <motion.div
        className="absolute hidden md:block"
        style={{
          left: prefersReducedMotion ? "1.8rem" : bikeLeft,
          top: prefersReducedMotion ? "8vh" : bikeTop,
        }}
      >
        <div className="-translate-x-1/2 -translate-y-1/2">
          <motion.div
            style={{ rotate: prefersReducedMotion ? 0 : bikeRotate }}
            className="relative h-6 w-9 opacity-75 drop-shadow-[0_0_10px_rgb(214_168_79_/_0.22)]"
          >
            <span className="absolute left-[-1.1rem] top-1/2 h-px w-5 -translate-y-1/2 bg-gradient-to-l from-lime/30 to-transparent" />
            <BikeIcon />
          </motion.div>
        </div>
      </motion.div>

      <motion.div
        className="absolute hidden"
        style={{
          left: "1.25rem",
          top: prefersReducedMotion ? "8vh" : bikeTop,
        }}
      >
        <div className="-translate-x-1/2 -translate-y-1/2">
          <motion.div
            style={{ rotate: 90 }}
            className="relative h-7 w-9 drop-shadow-[0_0_14px_rgb(182_255_46_/_0.28)]"
          >
            <span className="absolute left-[-1.35rem] top-1/2 h-px w-7 -translate-y-1/2 bg-gradient-to-l from-lime/45 to-transparent" />
            <BikeIcon />
          </motion.div>
        </div>
      </motion.div>
    </aside>
  );
}

function BikeIcon() {
  return (
    <svg viewBox="0 0 118 70" className="h-full w-full" role="img" aria-label="Scroll route minimal sport motorbike">
      <ellipse className="bike-underglow-pulse" cx="59" cy="58" rx="40" ry="3.5" fill="#D6A84F" opacity="0.5" />
      <g className="bike-engine-vibe">
        <circle cx="24" cy="50" r="13" fill="#111111" stroke="#2A2A2A" strokeWidth="5" />
        <circle cx="24" cy="50" r="7" fill="none" stroke="#A1A1AA" strokeWidth="1.7" opacity="0.72" />
        <circle cx="94" cy="50" r="15" fill="#111111" stroke="#2A2A2A" strokeWidth="5" />
        <circle cx="94" cy="50" r="8" fill="none" stroke="#A1A1AA" strokeWidth="1.7" opacity="0.72" />
        <path d="M27 43 46 30 72 30 95 42 80 47 42 46Z" fill="#F4F4F5" opacity="0.94" />
        <path d="M49 31 61 21 78 22 73 30Z" fill="#1A1A1A" stroke="#A1A1AA" strokeWidth="0.9" />
        <path d="M59 38 80 34 92 42 75 46 45 46Z" fill="#7B1023" opacity="0.92" />
        <path d="M81 31 101 36 112 42 95 43Z" fill="#F4F4F5" opacity="0.86" />
        <path d="M78 31 87 21 101 20" fill="none" stroke="#F4F4F5" strokeLinecap="round" strokeWidth="2" />
        <path d="M39 47h51" stroke="#D6A84F" strokeLinecap="round" strokeWidth="2.4" />
      </g>
    </svg>
  );
}
