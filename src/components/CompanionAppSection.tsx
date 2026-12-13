"use client";

import React, { useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useScroll,
  useTransform,
} from "framer-motion";
import {
  Compass,
  CreditCard,
  Lock,
  LockOpen,
  Radio,
  Wifi,
} from "lucide-react";
import { FourPointStar, OrviaOrbitMark } from "./OrviaLogo";

type AppView = "orbit" | "health" | "pay" | "gps";

interface AppTab {
  id: AppView;
  index: string;
  label: string;
  dockLabel: string;
  caption: string;
}

const APP_TABS: AppTab[] = [
  {
    id: "orbit",
    index: "01",
    label: "Daily Orbit",
    dockLabel: "Orbit",
    caption:
      "Readiness, resting vitals, and ring battery distilled into a single calm glance.",
  },
  {
    id: "health",
    index: "02",
    label: "Biometrics",
    dockLabel: "Health",
    caption:
      "Overnight resting heart rate curves, HRV balance, SpO₂, and NTC skin temperature.",
  },
  {
    id: "pay",
    index: "03",
    label: "Touch Pay",
    dockLabel: "Pay",
    caption:
      "Manage your linked payment credential, instant ring lock, and tap history.",
  },
  {
    id: "gps",
    index: "04",
    label: "Orbit GPS",
    dockLabel: "GPS",
    caption:
      "Phone-free routes, split pace, and elevation synced automatically when you return.",
  },
];

export function CompanionAppSection() {
  const [view, setView] = useState<AppView>("orbit");
  const [payArmed, setPayArmed] = useState<boolean>(true);
  const sectionRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });
  const phoneY = useTransform(scrollYProgress, [0, 1], [28, -28]);

  return (
    <section
      id="app"
      ref={sectionRef}
      className="relative py-24 sm:py-36 overflow-hidden bg-obsidian"
    >
      <div className="orvia-hairline mx-auto max-w-7xl mb-20 sm:mb-28" />

      <div className="mx-auto max-w-7xl px-6 sm:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-12 items-center">
          {/* Left Column — Serene Editorial Copy & Hairline Interactive Index */}
          <div className="lg:col-span-6 space-y-10">
            <div className="space-y-4">
              <p className="font-mono text-[11px] uppercase tracking-[0.34em] text-lavender/80">
                04 {"//"} Companion App
              </p>
              <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-normal leading-[1.04] tracking-[-0.024em] text-white">
                One ring,{" "}
                <span className="italic orvia-lavender-text">
                  one quiet app.
                </span>
              </h2>
              <p className="max-w-md text-sm sm:text-base font-light text-silver/70 leading-relaxed">
                Biometrics, contactless payments, and phone-free GPS routes —
                unified inside one calm obsidian interface with zero noise.
              </p>
            </div>

            {/* Minimalist Hairline Chapter Switcher */}
            <div className="border-t border-white/[0.08]">
              {APP_TABS.map((tab) => {
                const isSelected = tab.id === view;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setView(tab.id)}
                    aria-pressed={isSelected}
                    className="group relative w-full text-left py-5 border-b border-white/[0.08] transition-colors"
                  >
                    {isSelected && (
                      <motion.span
                        layoutId="appActiveRule"
                        transition={{
                          type: "spring",
                          stiffness: 360,
                          damping: 32,
                        }}
                        className="absolute left-0 top-0 bottom-0 w-[2px] bg-gradient-to-b from-lavender via-white to-copper"
                      />
                    )}
                    <div
                      className={`flex items-center justify-between transition-all duration-300 ${
                        isSelected ? "pl-5" : "pl-0 group-hover:pl-2"
                      }`}
                    >
                      <div className="flex items-baseline gap-4">
                        <span
                          className={`font-mono text-[10px] tracking-[0.26em] transition-colors ${
                            isSelected ? "text-lavender" : "text-silver/35"
                          }`}
                        >
                          {tab.index}
                        </span>
                        <span
                          className={`font-serif text-2xl sm:text-[1.7rem] tracking-[-0.015em] transition-colors ${
                            isSelected
                              ? "text-white"
                              : "text-silver/45 group-hover:text-silver/80"
                          }`}
                        >
                          {tab.label}
                        </span>
                      </div>

                      <span
                        className={`h-1.5 w-1.5 rounded-full transition-all duration-300 ${
                          isSelected
                            ? "bg-lavender shadow-[0_0_10px_#C4B5FD]"
                            : "bg-white/15 group-hover:bg-white/40"
                        }`}
                      />
                    </div>

                    <AnimatePresence initial={false}>
                      {isSelected && (
                        <motion.p
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{
                            duration: 0.28,
                            ease: [0.22, 1, 0.36, 1],
                          }}
                          className="overflow-hidden pl-12 pr-6 pt-2 text-xs sm:text-sm font-light leading-relaxed text-silver/70"
                        >
                          {tab.caption}
                        </motion.p>
                      )}
                    </AnimatePresence>
                  </button>
                );
              })}
            </div>

            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 font-mono text-[10px] uppercase tracking-[0.24em] text-silver/45">
              <span>iOS &amp; Android</span>
              <span className="text-white/15">·</span>
              <span>QR Setup in Minutes</span>
              <span className="text-white/15">·</span>
              <span>Encrypted Sync</span>
            </div>
          </div>

          {/* Right Column — Sculpted Dark-Titanium Phone Hardware Mockup */}
          <motion.div
            style={{ y: phoneY }}
            className="lg:col-span-6 flex justify-center lg:justify-end"
          >
            <div className="relative w-full max-w-[356px]">
              {/* Subtle studio rim glow behind device */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-12 rounded-full bg-[radial-gradient(circle,rgba(126,100,224,0.2)_0%,rgba(196,181,253,0.06)_45%,transparent_72%)] blur-3xl"
              />

              {/* Hardware Side Buttons */}
              <div
                aria-hidden="true"
                className="absolute -left-[2.5px] top-28 h-8 w-[2.5px] rounded-l bg-white/20"
              />
              <div
                aria-hidden="true"
                className="absolute -left-[2.5px] top-40 h-12 w-[2.5px] rounded-l bg-white/20"
              />
              <div
                aria-hidden="true"
                className="absolute -right-[2.5px] top-36 h-16 w-[2.5px] rounded-r bg-white/20"
              />

              {/* Aerospace Titanium Bezel Chassis */}
              <div className="relative rounded-[50px] p-[1.5px] bg-gradient-to-b from-white/28 via-white/10 to-white/18 shadow-[0_48px_110px_-20px_rgba(0,0,0,0.95)]">
                <div className="relative rounded-[48.5px] bg-[#05040A] p-[10px]">
                  {/* Glass Screen Viewport */}
                  <div className="relative h-[620px] rounded-[39px] border border-white/[0.06] bg-[radial-gradient(ellipse_110%_55%_at_50%_0%,rgba(46,32,92,0.45)_0%,#090613_46%,#06040C_100%)] overflow-hidden flex flex-col justify-between">
                    {/* Subtle Top Glass Specular Glare */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-white/[0.03] to-transparent"
                    />

                    {/* iOS Status Bar + Dynamic Island */}
                    <div className="relative z-20 px-6 pt-3.5 pb-2 flex items-center justify-between">
                      <span className="font-mono text-[11px] font-medium tracking-tight text-white/85">
                        9:41
                      </span>
                      <div className="h-[22px] w-[86px] rounded-full bg-black border border-white/[0.07] flex items-center justify-end pr-2.5">
                        <span className="h-2 w-2 rounded-full bg-[#19142B] ring-1 ring-white/10" />
                      </div>
                      <div className="flex items-center gap-1.5 text-white/80">
                        <Wifi className="h-3 w-3" />
                        <span className="inline-flex h-2.5 w-5 items-center rounded-[3px] border border-white/45 p-[1.5px]">
                          <span className="h-full w-4/5 rounded-[1px] bg-white" />
                        </span>
                      </div>
                    </div>

                    {/* App Header Bar (Ring Hardware Status) */}
                    <div className="relative z-20 px-6 pt-1 pb-2 flex items-center justify-between border-b border-white/[0.06]">
                      <div className="flex items-center gap-2">
                        <OrviaOrbitMark className="h-3.5 w-5" />
                        <span className="text-[10px] font-light uppercase tracking-[0.34em] text-white/90">
                          ORVIΛ
                        </span>
                      </div>
                      <div className="flex items-center gap-2 font-mono text-[9px] tracking-[0.14em] text-silver/65">
                        <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 shadow-[0_0_8px_#34D399]" />
                        <span>88% · 5d</span>
                      </div>
                    </div>

                    {/* Active Screen Canvas */}
                    <div className="relative z-10 flex-1 px-5 py-4 overflow-hidden flex flex-col justify-between">
                      <AnimatePresence mode="wait">
                        {/* ================================================= */}
                        {/* SCREEN 01 — DAILY ORBIT                           */}
                        {/* ================================================= */}
                        {view === "orbit" && (
                          <motion.div
                            key="screen-orbit"
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -10 }}
                            transition={{
                              duration: 0.28,
                              ease: [0.22, 1, 0.36, 1],
                            }}
                            className="flex h-full flex-col justify-between"
                          >
                            <div className="flex items-baseline justify-between">
                              <div>
                                <p className="font-mono text-[9px] uppercase tracking-[0.26em] text-silver/50">
                                  Today · Optimal
                                </p>
                                <h3 className="mt-0.5 font-serif text-[1.45rem] leading-tight text-white">
                                  In{" "}
                                  <span className="italic text-lavender">
                                    balance.
                                  </span>
                                </h3>
                              </div>
                              <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-lavender/80">
                                R1 · Live
                              </span>
                            </div>

                            {/* Precision Dual-Arc Readiness Ring */}
                            <div className="relative mx-auto my-2 flex h-[176px] w-[176px] items-center justify-center">
                              <svg
                                viewBox="0 0 180 180"
                                className="h-full w-full -rotate-90"
                              >
                                <defs>
                                  <linearGradient
                                    id="orbitReadinessGrad"
                                    x1="0%"
                                    y1="0%"
                                    x2="100%"
                                    y2="100%"
                                  >
                                    <stop offset="0%" stopColor="#F5F3FC" />
                                    <stop offset="55%" stopColor="#C4B5FD" />
                                    <stop offset="100%" stopColor="#7E64E0" />
                                  </linearGradient>
                                  <linearGradient
                                    id="orbitSleepGrad"
                                    x1="0%"
                                    y1="0%"
                                    x2="100%"
                                    y2="100%"
                                  >
                                    <stop offset="0%" stopColor="#E59F71" />
                                    <stop offset="100%" stopColor="#C4B5FD" />
                                  </linearGradient>
                                </defs>
                                {/* Outer Track */}
                                <circle
                                  cx="90"
                                  cy="90"
                                  r="76"
                                  fill="none"
                                  stroke="rgba(255,255,255,0.06)"
                                  strokeWidth="4.5"
                                />
                                {/* Outer Readiness Arc (92%) */}
                                <motion.circle
                                  cx="90"
                                  cy="90"
                                  r="76"
                                  fill="none"
                                  stroke="url(#orbitReadinessGrad)"
                                  strokeWidth="4.5"
                                  strokeLinecap="round"
                                  strokeDasharray={2 * Math.PI * 76}
                                  initial={{
                                    strokeDashoffset: 2 * Math.PI * 76,
                                  }}
                                  animate={{
                                    strokeDashoffset:
                                      2 * Math.PI * 76 * (1 - 0.92),
                                  }}
                                  transition={{
                                    duration: 1.15,
                                    ease: [0.22, 1, 0.36, 1],
                                  }}
                                />
                                {/* Inner Track */}
                                <circle
                                  cx="90"
                                  cy="90"
                                  r="61"
                                  fill="none"
                                  stroke="rgba(255,255,255,0.05)"
                                  strokeWidth="2.5"
                                />
                                {/* Inner Recovery Arc (86%) */}
                                <motion.circle
                                  cx="90"
                                  cy="90"
                                  r="61"
                                  fill="none"
                                  stroke="url(#orbitSleepGrad)"
                                  strokeWidth="2.5"
                                  strokeLinecap="round"
                                  strokeDasharray={2 * Math.PI * 61}
                                  initial={{
                                    strokeDashoffset: 2 * Math.PI * 61,
                                  }}
                                  animate={{
                                    strokeDashoffset:
                                      2 * Math.PI * 61 * (1 - 0.86),
                                  }}
                                  transition={{
                                    duration: 1.25,
                                    delay: 0.1,
                                    ease: [0.22, 1, 0.36, 1],
                                  }}
                                />
                              </svg>

                              <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                                <span className="font-serif text-[2.85rem] font-light leading-none tracking-tight text-white">
                                  92
                                </span>
                                <span className="mt-1.5 font-mono text-[8.5px] uppercase tracking-[0.28em] text-lavender/85">
                                  Readiness
                                </span>
                                <span className="mt-1 font-mono text-[8.5px] text-silver/50">
                                  Sleep 8h 14m
                                </span>
                              </div>
                            </div>

                            {/* Hairline 3-Vital Telemetry Strip */}
                            <div className="grid grid-cols-3 border-y border-white/[0.08] divide-x divide-white/[0.08] py-3 text-center">
                              <div>
                                <p className="font-mono text-[8.5px] uppercase tracking-[0.2em] text-silver/45">
                                  RHR
                                </p>
                                <p className="mt-1 text-sm font-medium text-white">
                                  56{" "}
                                  <span className="font-mono text-[9px] font-normal text-silver/50">
                                    bpm
                                  </span>
                                </p>
                              </div>
                              <div>
                                <p className="font-mono text-[8.5px] uppercase tracking-[0.2em] text-silver/45">
                                  HRV
                                </p>
                                <p className="mt-1 text-sm font-medium text-white">
                                  74{" "}
                                  <span className="font-mono text-[9px] font-normal text-silver/50">
                                    ms
                                  </span>
                                </p>
                              </div>
                              <div>
                                <p className="font-mono text-[8.5px] uppercase tracking-[0.2em] text-silver/45">
                                  SpO₂
                                </p>
                                <p className="mt-1 text-sm font-medium text-white">
                                  99
                                  <span className="font-mono text-[9px] font-normal text-silver/50">
                                    %
                                  </span>
                                </p>
                              </div>
                            </div>

                            {/* Quick Hairline Status Links */}
                            <div className="space-y-1.5 pt-1">
                              <button
                                type="button"
                                onClick={() => setView("pay")}
                                className="flex w-full items-center justify-between py-2 px-1 text-left transition hover:text-white border-b border-white/[0.06]"
                              >
                                <span className="flex items-center gap-2.5 text-xs text-silver/85">
                                  <CreditCard className="h-3.5 w-3.5 text-lavender" />
                                  Touch Pay · •••• 4829
                                </span>
                                <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-emerald-300/90">
                                  {payArmed ? "Armed" : "Locked"}
                                </span>
                              </button>
                              <button
                                type="button"
                                onClick={() => setView("gps")}
                                className="flex w-full items-center justify-between py-2 px-1 text-left transition hover:text-white"
                              >
                                <span className="flex items-center gap-2.5 text-xs text-silver/85">
                                  <Compass className="h-3.5 w-3.5 text-copper" />
                                  Morning Coast Run
                                </span>
                                <span className="font-mono text-[9px] tracking-[0.14em] text-silver/65">
                                  6.42 km
                                </span>
                              </button>
                            </div>
                          </motion.div>
                        )}

                        {/* ================================================= */}
                        {/* SCREEN 02 — BIOMETRICS (REAL OVERNIGHT CURVE)     */}
                        {/* ================================================= */}
                        {view === "health" && (
                          <motion.div
                            key="screen-health"
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -10 }}
                            transition={{
                              duration: 0.28,
                              ease: [0.22, 1, 0.36, 1],
                            }}
                            className="flex h-full flex-col justify-between"
                          >
                            <div className="flex items-baseline justify-between">
                              <div>
                                <p className="font-mono text-[9px] uppercase tracking-[0.26em] text-lavender/85">
                                  Optical PPG · Thermal
                                </p>
                                <h3 className="mt-0.5 font-serif text-[1.45rem] leading-tight text-white">
                                  Resting{" "}
                                  <span className="italic text-lavender">
                                    recovery.
                                  </span>
                                </h3>
                              </div>
                              <div className="text-right">
                                <p className="text-base font-light text-white leading-none">
                                  54{" "}
                                  <span className="font-mono text-[9px] text-silver/50">
                                    min
                                  </span>
                                </p>
                                <p className="mt-0.5 font-mono text-[8px] uppercase tracking-[0.2em] text-emerald-300/85">
                                  Lowest 03:40
                                </p>
                              </div>
                            </div>

                            {/* Authentic Overnight Resting Heart Rate Hammock Curve */}
                            <div className="relative my-2 rounded-2xl border border-white/[0.07] bg-white/[0.02] p-3.5">
                              <div className="flex items-center justify-between font-mono text-[8.5px] uppercase tracking-[0.2em] text-silver/45 mb-2">
                                <span>Overnight HR Curve</span>
                                <span className="text-lavender/80">
                                  54 – 68 bpm
                                </span>
                              </div>

                              <svg
                                viewBox="0 0 260 112"
                                fill="none"
                                className="h-[112px] w-full"
                              >
                                <defs>
                                  <linearGradient
                                    id="hrAreaGrad"
                                    x1="0"
                                    y1="0"
                                    x2="0"
                                    y2="1"
                                  >
                                    <stop
                                      offset="0%"
                                      stopColor="#C4B5FD"
                                      stopOpacity="0.28"
                                    />
                                    <stop
                                      offset="100%"
                                      stopColor="#C4B5FD"
                                      stopOpacity="0"
                                    />
                                  </linearGradient>
                                </defs>

                                {/* Subtle horizontal hairline guides */}
                                <line
                                  x1="0"
                                  y1="22"
                                  x2="260"
                                  y2="22"
                                  stroke="rgba(255,255,255,0.06)"
                                  strokeDasharray="2 4"
                                />
                                <line
                                  x1="0"
                                  y1="56"
                                  x2="260"
                                  y2="56"
                                  stroke="rgba(255,255,255,0.06)"
                                  strokeDasharray="2 4"
                                />
                                <line
                                  x1="0"
                                  y1="90"
                                  x2="260"
                                  y2="90"
                                  stroke="rgba(255,255,255,0.06)"
                                  strokeDasharray="2 4"
                                />

                                {/* Smooth area fill */}
                                <path
                                  d="M0 34 C28 42, 46 68, 76 74 C104 80, 126 86, 152 84 C178 82, 202 64, 224 48 C240 37, 250 32, 260 28 L260 108 L0 108 Z"
                                  fill="url(#hrAreaGrad)"
                                />

                                {/* Animated smooth physiological resting curve */}
                                <motion.path
                                  d="M0 34 C28 42, 46 68, 76 74 C104 80, 126 86, 152 84 C178 82, 202 64, 224 48 C240 37, 250 32, 260 28"
                                  stroke="#C4B5FD"
                                  strokeWidth="2"
                                  strokeLinecap="round"
                                  initial={{ pathLength: 0 }}
                                  animate={{ pathLength: 1 }}
                                  transition={{
                                    duration: 1.1,
                                    ease: [0.22, 1, 0.36, 1],
                                  }}
                                />

                                {/* Lowest resting HR marker dot */}
                                <circle
                                  cx="146"
                                  cy="84.5"
                                  r="6"
                                  fill="#34D399"
                                  fillOpacity="0.2"
                                />
                                <circle
                                  cx="146"
                                  cy="84.5"
                                  r="2.8"
                                  fill="#6EE7B7"
                                />
                              </svg>

                              <div className="mt-1 flex justify-between font-mono text-[8px] text-silver/40">
                                <span>23:00</span>
                                <span>01:30</span>
                                <span>03:40</span>
                                <span>06:00</span>
                                <span>07:15</span>
                              </div>
                            </div>

                            {/* 2x2 Architectural Hairline Metric Grid */}
                            <div className="grid grid-cols-2 border-t border-white/[0.08]">
                              <div className="py-3 pr-3 border-b border-r border-white/[0.08]">
                                <p className="font-mono text-[8.5px] uppercase tracking-[0.2em] text-silver/45">
                                  HRV Balance
                                </p>
                                <div className="mt-1 flex items-baseline justify-between">
                                  <span className="text-lg font-light text-white">
                                    74{" "}
                                    <span className="font-mono text-[9px] text-silver/50">
                                      ms
                                    </span>
                                  </span>
                                  <span className="font-mono text-[9px] text-emerald-300/90">
                                    +6 ms
                                  </span>
                                </div>
                              </div>

                              <div className="py-3 pl-3.5 border-b border-white/[0.08]">
                                <p className="font-mono text-[8.5px] uppercase tracking-[0.2em] text-silver/45">
                                  Blood Oxygen
                                </p>
                                <div className="mt-1 flex items-baseline justify-between">
                                  <span className="text-lg font-light text-white">
                                    99
                                    <span className="font-mono text-[9px] text-silver/50">
                                      %
                                    </span>
                                  </span>
                                  <span className="font-mono text-[9px] text-lavender/80">
                                    Steady
                                  </span>
                                </div>
                              </div>

                              <div className="py-3 pr-3 border-r border-white/[0.08]">
                                <p className="font-mono text-[8.5px] uppercase tracking-[0.2em] text-silver/45">
                                  Skin Temp
                                </p>
                                <div className="mt-1 flex items-baseline justify-between">
                                  <span className="text-lg font-light text-white">
                                    +0.1
                                    <span className="font-mono text-[9px] text-silver/50">
                                      °C
                                    </span>
                                  </span>
                                  <span className="font-mono text-[9px] text-silver/55">
                                    Baseline
                                  </span>
                                </div>
                              </div>

                              <div className="py-3 pl-3.5">
                                <p className="font-mono text-[8.5px] uppercase tracking-[0.2em] text-silver/45">
                                  Deep Sleep
                                </p>
                                <div className="mt-1 flex items-baseline justify-between">
                                  <span className="text-lg font-light text-white">
                                    2h 18m
                                  </span>
                                  <span className="font-mono text-[9px] text-copper">
                                    28%
                                  </span>
                                </div>
                              </div>
                            </div>
                          </motion.div>
                        )}

                        {/* ================================================= */}
                        {/* SCREEN 03 — TOUCH PAY (INTERACTIVE RING LOCK)     */}
                        {/* ================================================= */}
                        {view === "pay" && (
                          <motion.div
                            key="screen-pay"
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -10 }}
                            transition={{
                              duration: 0.28,
                              ease: [0.22, 1, 0.36, 1],
                            }}
                            className="flex h-full flex-col justify-between"
                          >
                            <div className="flex items-baseline justify-between">
                              <div>
                                <p className="font-mono text-[9px] uppercase tracking-[0.26em] text-lavender/85">
                                  Contactless NFC
                                </p>
                                <h3 className="mt-0.5 font-serif text-[1.45rem] leading-tight text-white">
                                  Touch{" "}
                                  <span className="italic text-lavender">
                                    Pay.
                                  </span>
                                </h3>
                              </div>
                              <span
                                className={`font-mono text-[9px] uppercase tracking-[0.2em] ${
                                  payArmed
                                    ? "text-emerald-300"
                                    : "text-silver/45"
                                }`}
                              >
                                {payArmed ? "Ring Armed" : "Paused"}
                              </span>
                            </div>

                            {/* Sculpted Obsidian-Titanium Virtual Credential */}
                            <div
                              className={`relative overflow-hidden rounded-2xl border p-4 transition-all duration-300 ${
                                payArmed
                                  ? "border-lavender/35 bg-gradient-to-br from-[#231942] via-[#130D24] to-[#08060F]"
                                  : "border-white/10 bg-[#0D0A16] opacity-65"
                              }`}
                            >
                              <div
                                aria-hidden="true"
                                className="pointer-events-none absolute -right-8 -top-8 h-32 w-32 rounded-full bg-[radial-gradient(circle,rgba(196,181,253,0.22)_0%,transparent_70%)]"
                              />
                              <div className="flex items-center justify-between">
                                <span className="font-mono text-[9px] uppercase tracking-[0.28em] text-lavender/90">
                                  ORVIA Pay Pass
                                </span>
                                <FourPointStar className="h-3.5 w-3.5 text-white/85" />
                              </div>

                              <div className="mt-7 flex items-end justify-between">
                                <div>
                                  <p className="font-mono text-xs tracking-[0.24em] text-white/90">
                                    •••• &nbsp;•••• &nbsp;4829
                                  </p>
                                  <p className="mt-1 font-mono text-[8.5px] uppercase tracking-[0.2em] text-silver/50">
                                    Tokenized · On-Ring Secure Element
                                  </p>
                                </div>
                                <Radio
                                  className={`h-4 w-4 ${
                                    payArmed
                                      ? "text-lavender"
                                      : "text-silver/30"
                                  }`}
                                />
                              </div>
                            </div>

                            {/* Interactive One-Tap Ring Pay Toggle */}
                            <button
                              type="button"
                              onClick={() => setPayArmed((prev) => !prev)}
                              className="flex w-full items-center justify-between rounded-xl border border-white/[0.09] bg-white/[0.03] px-3.5 py-2.5 text-left transition hover:border-lavender/40"
                            >
                              <span className="flex items-center gap-2.5 text-xs text-white">
                                {payArmed ? (
                                  <LockOpen className="h-3.5 w-3.5 text-lavender" />
                                ) : (
                                  <Lock className="h-3.5 w-3.5 text-silver/50" />
                                )}
                                <span>
                                  {payArmed
                                    ? "Tap Ring to Pay Enabled"
                                    : "Ring Payments Locked"}
                                </span>
                              </span>
                              <span
                                className={`relative inline-flex h-4 w-7 items-center rounded-full transition-colors ${
                                  payArmed ? "bg-lavender" : "bg-white/15"
                                }`}
                              >
                                <span
                                  className={`h-3 w-3 rounded-full bg-obsidian transition-transform ${
                                    payArmed
                                      ? "translate-x-3.5"
                                      : "translate-x-0.5"
                                  }`}
                                />
                              </span>
                            </button>

                            {/* Minimalist Recent Taps Hairline List */}
                            <div className="space-y-1">
                              <p className="font-mono text-[8.5px] uppercase tracking-[0.24em] text-silver/45 pb-1">
                                Recent Ring Taps
                              </p>
                              <div className="divide-y divide-white/[0.07] border-t border-white/[0.07]">
                                <div className="flex items-center justify-between py-2.5">
                                  <div>
                                    <p className="text-xs text-white">
                                      Espresso Atelier
                                    </p>
                                    <p className="font-mono text-[8.5px] text-silver/45">
                                      Today · 08:42 · Ring Tap
                                    </p>
                                  </div>
                                  <span className="font-mono text-xs text-lavender-mist">
                                    $5.50
                                  </span>
                                </div>
                                <div className="flex items-center justify-between py-2.5">
                                  <div>
                                    <p className="text-xs text-white">
                                      City Metro Gate
                                    </p>
                                    <p className="font-mono text-[8.5px] text-silver/45">
                                      Today · 08:19 · Ring Tap
                                    </p>
                                  </div>
                                  <span className="font-mono text-xs text-lavender-mist">
                                    $2.90
                                  </span>
                                </div>
                              </div>
                            </div>
                          </motion.div>
                        )}

                        {/* ================================================= */}
                        {/* SCREEN 04 — ORBIT GPS (VECTOR ROUTE TRACE)        */}
                        {/* ================================================= */}
                        {view === "gps" && (
                          <motion.div
                            key="screen-gps"
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -10 }}
                            transition={{
                              duration: 0.28,
                              ease: [0.22, 1, 0.36, 1],
                            }}
                            className="flex h-full flex-col justify-between"
                          >
                            <div className="flex items-baseline justify-between">
                              <div>
                                <p className="font-mono text-[9px] uppercase tracking-[0.26em] text-copper">
                                  Built-in GPS · Phone-Free
                                </p>
                                <h3 className="mt-0.5 font-serif text-[1.45rem] leading-tight text-white">
                                  Coastal{" "}
                                  <span className="italic text-lavender">
                                    Loop.
                                  </span>
                                </h3>
                              </div>
                              <span className="font-mono text-[9px] uppercase tracking-[0.18em] text-silver/55">
                                06:34 AM
                              </span>
                            </div>

                            {/* Minimal Dark Topographic Route Canvas */}
                            <div className="relative my-2 h-[200px] overflow-hidden rounded-2xl border border-white/[0.08] bg-[#07050F]">
                              <svg
                                viewBox="0 0 280 200"
                                fill="none"
                                className="h-full w-full"
                              >
                                <defs>
                                  <linearGradient
                                    id="gpsRouteGrad"
                                    x1="0%"
                                    y1="100%"
                                    x2="100%"
                                    y2="0%"
                                  >
                                    <stop offset="0%" stopColor="#E59F71" />
                                    <stop offset="55%" stopColor="#C4B5FD" />
                                    <stop offset="100%" stopColor="#FFFFFF" />
                                  </linearGradient>
                                </defs>

                                {/* Subtle architectural contour / street grid */}
                                <path
                                  d="M-10 42 Q80 28 160 58 T300 44"
                                  stroke="rgba(255,255,255,0.045)"
                                  strokeWidth="1"
                                />
                                <path
                                  d="M-10 105 Q95 85 180 120 T300 102"
                                  stroke="rgba(255,255,255,0.045)"
                                  strokeWidth="1"
                                />
                                <path
                                  d="M-10 162 Q100 144 190 172 T300 156"
                                  stroke="rgba(255,255,255,0.045)"
                                  strokeWidth="1"
                                />
                                <line
                                  x1="72"
                                  y1="0"
                                  x2="52"
                                  y2="200"
                                  stroke="rgba(255,255,255,0.035)"
                                />
                                <line
                                  x1="158"
                                  y1="0"
                                  x2="140"
                                  y2="200"
                                  stroke="rgba(255,255,255,0.035)"
                                />
                                <line
                                  x1="232"
                                  y1="0"
                                  x2="218"
                                  y2="200"
                                  stroke="rgba(255,255,255,0.035)"
                                />

                                {/* Soft outer glow trail */}
                                <path
                                  d="M36 164 C56 138, 72 126, 98 118 C126 109, 128 74, 158 64 C188 54, 212 68, 238 40"
                                  stroke="#C4B5FD"
                                  strokeOpacity="0.24"
                                  strokeWidth="7"
                                  strokeLinecap="round"
                                />

                                {/* Animated GPS Route Trace */}
                                <motion.path
                                  d="M36 164 C56 138, 72 126, 98 118 C126 109, 128 74, 158 64 C188 54, 212 68, 238 40"
                                  stroke="url(#gpsRouteGrad)"
                                  strokeWidth="2.4"
                                  strokeLinecap="round"
                                  initial={{ pathLength: 0 }}
                                  animate={{ pathLength: 1 }}
                                  transition={{
                                    duration: 1.25,
                                    ease: [0.22, 1, 0.36, 1],
                                  }}
                                />

                                {/* Start Point */}
                                <circle
                                  cx="36"
                                  cy="164"
                                  r="3.5"
                                  fill="#E59F71"
                                />
                                {/* Live End Beacon */}
                                <circle
                                  cx="238"
                                  cy="40"
                                  r="8"
                                  fill="#C4B5FD"
                                  fillOpacity="0.22"
                                />
                                <circle
                                  cx="238"
                                  cy="40"
                                  r="3.5"
                                  fill="#FFFFFF"
                                />
                              </svg>

                              <div className="absolute bottom-2.5 left-3 right-3 flex items-center justify-between font-mono text-[8.5px] uppercase tracking-[0.2em] text-silver/60">
                                <span>37.8199° N · 122.4783° W</span>
                                <span className="text-lavender">Synced</span>
                              </div>
                            </div>

                            {/* Run Telemetry Hairline Bar */}
                            <div className="grid grid-cols-3 border-y border-white/[0.08] divide-x divide-white/[0.08] py-3 text-center">
                              <div>
                                <p className="font-mono text-[8.5px] uppercase tracking-[0.2em] text-silver/45">
                                  Distance
                                </p>
                                <p className="mt-1 text-sm font-medium text-white">
                                  6.42{" "}
                                  <span className="font-mono text-[9px] font-normal text-silver/50">
                                    km
                                  </span>
                                </p>
                              </div>
                              <div>
                                <p className="font-mono text-[8.5px] uppercase tracking-[0.2em] text-silver/45">
                                  Avg Pace
                                </p>
                                <p className="mt-1 text-sm font-medium text-white">
                                  4&apos;48&quot;
                                </p>
                              </div>
                              <div>
                                <p className="font-mono text-[8.5px] uppercase tracking-[0.2em] text-silver/45">
                                  Duration
                                </p>
                                <p className="mt-1 text-sm font-medium text-white">
                                  30:51
                                </p>
                              </div>
                            </div>

                            <p className="text-center font-mono text-[9px] uppercase tracking-[0.2em] text-silver/50">
                              Recorded directly on ORVIA · Zero phone carried
                            </p>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>

                    {/* Sleek Frosted Floating Bottom Navigation Dock */}
                    <div className="relative z-20 px-4 pb-4 pt-2">
                      <div className="grid grid-cols-4 gap-1 rounded-full border border-white/[0.09] bg-[#0B0816]/90 p-1 backdrop-blur-xl">
                        {APP_TABS.map((tab) => {
                          const isActive = view === tab.id;
                          return (
                            <button
                              key={tab.id}
                              type="button"
                              onClick={() => setView(tab.id)}
                              className={`relative rounded-full py-2 text-[10px] font-medium transition-colors ${
                                isActive
                                  ? "text-obsidian"
                                  : "text-silver/55 hover:text-white"
                              }`}
                            >
                              {isActive && (
                                <motion.span
                                  layoutId="appDockPill"
                                  transition={{
                                    type: "spring",
                                    stiffness: 380,
                                    damping: 32,
                                  }}
                                  className="absolute inset-0 rounded-full bg-lavender-mist"
                                />
                              )}
                              <span className="relative z-10">
                                {tab.dockLabel}
                              </span>
                            </button>
                          );
                        })}
                      </div>

                      {/* iOS Home Indicator */}
                      <div className="mx-auto mt-3 h-[3.5px] w-28 rounded-full bg-white/25" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
