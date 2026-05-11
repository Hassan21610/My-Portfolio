"use client";

import { motion } from "framer-motion";

export function AnimatedBackground() {
  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      <div className="garage-grid absolute inset-0 opacity-80" />
      <div className="absolute inset-0 opacity-75">
        <TelemetryField />
      </div>
      <div className="absolute inset-0 opacity-60">
        <DynamicPanels />
      </div>
      <motion.div
        className="absolute left-[-20%] top-[28%] h-28 w-[72%] -rotate-12 bg-gradient-to-r from-transparent via-wine/20 to-transparent blur-xl"
        animate={{ x: ["-12%", "46%"], opacity: [0.15, 0.55, 0.15] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute bottom-[24%] right-[-24%] h-20 w-[68%] rotate-12 bg-gradient-to-r from-transparent via-lime/16 to-transparent blur-lg"
        animate={{ x: ["16%", "-42%"], opacity: [0.12, 0.5, 0.12] }}
        transition={{ duration: 7.2, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute left-[-12%] top-[18%] h-72 w-72 rounded-full border border-wine/55 shadow-wine"
        animate={{ rotate: 360 }}
        transition={{ duration: 36, repeat: Infinity, ease: "linear" }}
      />
      <motion.div
        className="absolute bottom-[18%] right-[12%] h-80 w-80 rounded-full border border-wine/30"
        animate={{ rotate: 360, scale: [1, 1.08, 1] }}
        transition={{ rotate: { duration: 54, repeat: Infinity, ease: "linear" }, scale: { duration: 7, repeat: Infinity } }}
      />
      <motion.div
        className="absolute right-[-10%] top-[8%] h-96 w-96 rounded-full border border-lime/15"
        animate={{ rotate: -360 }}
        transition={{ duration: 48, repeat: Infinity, ease: "linear" }}
      />
      <motion.div
        className="absolute bottom-16 left-0 h-px w-1/3 bg-lime/50 shadow-neon"
        animate={{ x: ["-100%", "330%"], opacity: [0, 1, 0] }}
        transition={{ duration: 4.8, repeat: Infinity, ease: "easeInOut" }}
      />
      <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-pitch to-transparent" />
      <div className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-pitch to-transparent" />
    </div>
  );
}

function DynamicPanels() {
  return (
    <div className="absolute inset-0">
      <motion.div
        className="absolute left-[8%] top-[16%] h-36 w-64 -skew-x-12 rounded-lg border border-wine/25 bg-graphite/15 shadow-wine backdrop-blur-[1px]"
        animate={{ y: [0, -18, 0], opacity: [0.18, 0.42, 0.18] }}
        transition={{ duration: 6.5, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute right-[7%] top-[30%] h-48 w-80 skew-x-12 rounded-lg border border-lime/18 bg-pitch/25 backdrop-blur-[1px]"
        animate={{ y: [0, 22, 0], opacity: [0.16, 0.36, 0.16] }}
        transition={{ duration: 7.5, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute bottom-[12%] left-[20%] h-40 w-96 -skew-x-12 rounded-lg border border-wine/20 bg-wine/10 blur-[0.2px]"
        animate={{ x: [0, 28, 0], opacity: [0.12, 0.34, 0.12] }}
        transition={{ duration: 8.2, repeat: Infinity, ease: "easeInOut" }}
      />

      {[
        ["top-[22%]", "left-[2%]", "w-72", "rotate-[18deg]", "bg-wine/18"],
        ["top-[44%]", "right-[4%]", "w-96", "-rotate-[16deg]", "bg-lime/12"],
        ["bottom-[24%]", "left-[38%]", "w-80", "rotate-[10deg]", "bg-wine/16"],
      ].map(([top, side, width, rotate, color], index) => (
        <motion.div
          key={`${top}-${side}`}
          className={`absolute ${top} ${side} ${width} ${rotate} h-px ${color}`}
          animate={{ scaleX: [0.25, 1, 0.25], opacity: [0.12, 0.62, 0.12] }}
          transition={{ duration: 3.8 + index, repeat: Infinity, delay: index * 0.6, ease: "easeInOut" }}
        />
      ))}
    </div>
  );
}

function TelemetryField() {
  return (
    <svg viewBox="0 0 1440 960" className="h-full w-full" preserveAspectRatio="none" aria-hidden="true">
      <defs>
        <linearGradient id="laneGold" x1="0" x2="1" y1="0" y2="0">
          <stop offset="0%" stopColor="#D6A84F" stopOpacity="0" />
          <stop offset="45%" stopColor="#D6A84F" stopOpacity="0.38" />
          <stop offset="100%" stopColor="#D6A84F" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="laneWine" x1="0" x2="1" y1="0" y2="0">
          <stop offset="0%" stopColor="#7B1023" stopOpacity="0" />
          <stop offset="50%" stopColor="#7B1023" stopOpacity="0.55" />
          <stop offset="100%" stopColor="#7B1023" stopOpacity="0" />
        </linearGradient>
      </defs>

      {[
        "M-80 210 C220 110 360 260 620 190 S1060 40 1510 150",
        "M-100 670 C250 560 430 720 720 620 S1110 480 1540 560",
        "M80 980 C320 750 490 820 760 720 S1040 580 1370 690",
      ].map((d, index) => (
        <motion.path
          key={d}
          d={d}
          fill="none"
          stroke={index === 1 ? "url(#laneWine)" : "url(#laneGold)"}
          strokeWidth={index === 1 ? 3 : 2}
          strokeDasharray="18 28"
          animate={{ strokeDashoffset: [0, -92], opacity: [0.18, 0.72, 0.18] }}
          transition={{ duration: 5.4 + index, repeat: Infinity, ease: "linear" }}
        />
      ))}

      {[
        [180, 230],
        [420, 610],
        [812, 222],
        [1096, 704],
        [1230, 390],
      ].map(([cx, cy], index) => (
        <g key={`${cx}-${cy}`}>
          <motion.circle
            cx={cx}
            cy={cy}
            r="34"
            fill="none"
            stroke={index % 2 ? "rgb(123 16 35 / 0.3)" : "rgb(214 168 79 / 0.2)"}
            strokeWidth="1"
            animate={{ scale: [0.7, 1.35, 0.7], opacity: [0.12, 0.5, 0.12] }}
            transition={{ duration: 3.6, repeat: Infinity, delay: index * 0.35 }}
          />
          <motion.circle
            cx={cx}
            cy={cy}
            r="4"
            fill={index % 2 ? "#7B1023" : "#D6A84F"}
            animate={{ opacity: [0.35, 1, 0.35] }}
            transition={{ duration: 2.4, repeat: Infinity, delay: index * 0.2 }}
          />
        </g>
      ))}

      <motion.g
        animate={{ x: [-220, 1480] }}
        transition={{ duration: 9, repeat: Infinity, ease: "linear" }}
        opacity="0.5"
      >
        <path d="M0 350h180" stroke="#D6A84F" strokeWidth="1" />
        <path d="M36 368h90" stroke="#7B1023" strokeWidth="2" />
      </motion.g>

      <motion.g
        animate={{ x: [1460, -260] }}
        transition={{ duration: 11, repeat: Infinity, ease: "linear" }}
        opacity="0.45"
      >
        <path d="M0 760h210" stroke="#7B1023" strokeWidth="2" />
        <path d="M74 736h120" stroke="#D6A84F" strokeWidth="1" />
      </motion.g>
    </svg>
  );
}
