"use client";

import { motion } from "framer-motion";

const signalTags = ["CS Student", "AI Builder", "Sales", "SaaS"];

export function HeroCockpit() {
  return (
    <div className="relative min-h-[310px] overflow-hidden rounded-lg border border-soft/10 bg-pitch/60 p-6 sm:min-h-[340px]">
      <div className="absolute inset-0 garage-grid opacity-35" />
      <div className="absolute inset-x-0 bottom-0 h-36 bg-gradient-to-t from-wine/30 to-transparent" />
      <div className="absolute right-8 top-8 h-20 w-20 rounded-full border border-wine/45 shadow-wine" />

      <div className="relative flex h-full min-h-[262px] flex-col justify-between">
        <div>
          <p className="font-display text-xs font-bold uppercase tracking-[0.3em] text-lime">Skills in Motion</p>
          <h2 className="mt-4 max-w-sm font-display text-5xl font-bold uppercase leading-[0.86] text-soft sm:text-6xl">
            Passion
            <span className="block text-wine">For Building</span>
          </h2>
          <p className="mt-5 max-w-md text-base leading-7 text-muted">
            A builder profile wired through computer science, AI products, sales thinking,
            prompt engineering, and practical web systems.
          </p>
        </div>

        <div>
          <div className="mb-6">
            <HeartbeatSignal />
          </div>

          <div className="mb-5 grid grid-cols-2 gap-2 sm:grid-cols-4">
            {signalTags.map((item, index) => (
              <div
                key={item}
                className="rounded-md border border-wine/25 bg-graphite/70 px-2 py-3 text-center font-display text-[10px] font-bold uppercase tracking-[0.12em] text-soft"
              >
                <motion.span
                  animate={{ opacity: [0.58, 1, 0.58] }}
                  transition={{ duration: 2.5, repeat: Infinity, delay: index * 0.25 }}
                >
                  {item}
                </motion.span>
              </div>
            ))}
          </div>
          <div className="flex items-center justify-between border-t border-soft/10 pt-4 font-display text-xs font-bold uppercase tracking-[0.22em] text-muted">
            <span>Signal</span>
            <span className="text-lime">Building Practical AI</span>
          </div>
        </div>
      </div>
    </div>
  );
}

function HeartbeatSignal() {
  return (
    <svg viewBox="0 0 560 150" className="h-auto w-full" role="img" aria-label="Heartbeat signal representing Hassan Khan's builder profile">
      <defs>
        <linearGradient id="pulseFade" x1="0" x2="1" y1="0" y2="0">
          <stop offset="0%" stopColor="#D6A84F" stopOpacity="0" />
          <stop offset="18%" stopColor="#D6A84F" stopOpacity="0.85" />
          <stop offset="78%" stopColor="#D6A84F" stopOpacity="0.95" />
          <stop offset="100%" stopColor="#D6A84F" stopOpacity="0" />
        </linearGradient>
      </defs>

      <path d="M10 82 H102 L126 82 L146 46 L169 115 L194 72 L218 82 H304 L328 82 L350 28 L379 126 L408 72 L432 82 H550" fill="none" stroke="#2A2A2A" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" opacity="0.85" />
      <motion.path
        d="M10 82 H102 L126 82 L146 46 L169 115 L194 72 L218 82 H304 L328 82 L350 28 L379 126 L408 72 L432 82 H550"
        fill="none"
        stroke="url(#pulseFade)"
        strokeWidth="4"
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={{ pathLength: 0.08, pathOffset: 0 }}
        animate={{ pathOffset: [0, 1] }}
        transition={{ duration: 3.1, repeat: Infinity, ease: "linear" }}
        style={{ pathLength: 0.36 }}
        className="drop-shadow-[0_0_12px_rgb(182_255_46_/_0.45)]"
      />
      {[
        [146, 46, "CS"],
        [350, 28, "AI"],
        [408, 72, "WEB"],
      ].map(([cx, cy, label]) => (
        <g key={label}>
          <motion.circle
            cx={cx}
            cy={cy}
            r="7"
            fill="#7B1023"
            stroke="#D6A84F"
            strokeWidth="2"
            animate={{ scale: [1, 1.45, 1], opacity: [0.75, 1, 0.75] }}
            transition={{ duration: 2.2, repeat: Infinity }}
          />
          <text x={Number(cx) + 14} y={Number(cy) + 4} fill="#A1A1AA" fontSize="12" fontWeight="700" letterSpacing="3">
            {label}
          </text>
        </g>
      ))}
    </svg>
  );
}
