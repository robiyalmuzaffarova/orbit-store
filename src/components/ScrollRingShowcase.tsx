"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
  useTransform,
} from "framer-motion";
import { ArrowDown, ArrowUpRight, MoveHorizontal } from "lucide-react";
import { ExplodedRing3D } from "./ExplodedRing3D";
import { Magnetic } from "./MagneticButton";

interface BeatInfo {
  index: string;
  label: string;
  scrollTarget: number;
}

const BEATS: BeatInfo[] = [
  { index: "01", label: "Presence", scrollTarget: 0.0 },
  { index: "02", label: "Architecture", scrollTarget: 0.48 },
  { index: "03", label: "Inner Core", scrollTarget: 0.94 },
];

export function ScrollRingShowcase() {
  const trackRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<number>(0);
  const [activeBeat, setActiveBeat] = useState<number>(0);

  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ["start start", "end end"],
  });

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    progressRef.current = latest;
    const nextBeat = latest < 0.28 ? 0 : latest < 0.7 ? 1 : 2;
    setActiveBeat((prev) => (prev === nextBeat ? prev : nextBeat));
  });

  useEffect(() => {
    const initial = scrollYProgress.get();
    progressRef.current = initial;
    setActiveBeat(initial < 0.28 ? 0 : initial < 0.7 ? 1 : 2);
  }, [scrollYProgress]);

  const scrubScaleX = useTransform(scrollYProgress, [0, 1], [0.06, 1]);

  const jumpToBeat = (fraction: number) => {
    const el = trackRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const docTop = window.scrollY + rect.top;
    const scrollable = Math.max(el.offsetHeight - window.innerHeight, 0);
    window.scrollTo({
      top: docTop + scrollable * fraction,
      behavior: "smooth",
    });
  };

  return (
    <section
      id="overview"
      ref={trackRef}
      className="relative h-[340vh] w-full bg-obsidian"
    >
      {/* Anchor for #technology positioned squarely at Beat 02 (~48% scrub progress) */}
      <div
        id="technology"
        aria-hidden="true"
        className="pointer-events-none absolute top-[34%] left-0 h-px w-px"
      />

      {/* Sticky 100svh Cinema Stage */}
      <div className="sticky top-0 h-[100svh] w-full overflow-hidden">
        {/* Subtle studio radial ambient glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_62%_58%_at_58%_50%,rgba(126,100,224,0.16)_0%,rgba(22,16,43,0.22)_46%,transparent_76%)]"
        />

        {/* Whisper-thin architectural framing hairlines */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-20 h-px bg-white/[0.045]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-14 h-px bg-white/[0.045]"
        />

        {/* Full-Viewport Interactive 3D WebGL Canvas */}
        <div className="absolute inset-0 z-10">
          <ExplodedRing3D progressRef={progressRef} />
        </div>

        {/* Mutually Exclusive Chapter Overlays (zero overlapping text between beats) */}
        <AnimatePresence mode="wait">
          {activeBeat === 0 && (
            <motion.div
              key="beat-overview"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -14 }}
              transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
              className="pointer-events-none absolute inset-0 z-20 flex items-start pt-24 sm:pt-28 lg:items-center lg:pt-0"
            >
              <div className="mx-auto w-full max-w-7xl px-6 sm:px-10">
                <div className="max-w-md lg:max-w-lg">
                  <p className="font-mono text-[11px] uppercase tracking-[0.34em] text-lavender/85">
                    001 / 003 &nbsp;·&nbsp; ORVIA Smart Ring
                  </p>

                  <h1 className="mt-5 font-serif text-5xl sm:text-7xl lg:text-[5.25rem] font-normal leading-[0.98] tracking-[-0.028em] text-white">
                    More in{" "}
                    <span className="italic orvia-lavender-text">
                      every move.
                    </span>
                  </h1>

                  <p className="mt-6 max-w-md text-sm sm:text-base font-light leading-relaxed text-silver/75">
                    Biometric health tracking, contactless tap-to-pay, and
                    built-in GPS — engineered inside aerospace titanium.
                  </p>

                  <div className="pointer-events-auto mt-9 flex flex-wrap items-center gap-4">
                    <Magnetic strength={0.16}>
                      <a
                        href="#waitlist"
                        className="orvia-shimmer relative overflow-hidden inline-flex items-center gap-2 rounded-full bg-lavender-mist px-7 py-3.5 text-sm font-medium text-obsidian transition-all duration-300 hover:bg-white active:scale-[0.98]"
                      >
                        <span>Reserve Early Access</span>
                        <ArrowUpRight className="h-4 w-4" />
                      </a>
                    </Magnetic>

                    <button
                      type="button"
                      onClick={() => jumpToBeat(0.48)}
                      className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-obsidian/55 px-6 py-3.5 text-xs font-mono uppercase tracking-[0.2em] text-silver/85 backdrop-blur-md transition hover:border-lavender/45 hover:text-white"
                    >
                      <span>Disassemble</span>
                      <ArrowDown className="h-3.5 w-3.5 text-lavender" />
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {activeBeat === 1 && (
            <motion.div
              key="beat-architecture"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
              className="pointer-events-none absolute inset-0 z-20 flex flex-col justify-between pt-24 pb-20 sm:pt-28 sm:pb-24 px-6 sm:px-10"
            >
              {/* Clean centered top architectural heading */}
              <div className="mx-auto w-full max-w-7xl flex items-start justify-between gap-4">
                <div className="space-y-1.5">
                  <p className="font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.34em] text-lavender/85">
                    002 / 003 &nbsp;·&nbsp; Mechanical Architecture
                  </p>
                  <h2 className="font-serif text-2xl sm:text-4xl font-normal tracking-[-0.02em] text-white">
                    Six concentric{" "}
                    <span className="italic orvia-lavender-text">layers.</span>
                  </h2>
                </div>

                <div className="hidden md:flex items-center gap-2 pt-1 font-mono text-[10px] uppercase tracking-[0.26em] text-silver/50">
                  <MoveHorizontal className="h-3.5 w-3.5 text-lavender/70" />
                  <span>Drag to inspect 360°</span>
                </div>
              </div>

              {/* Left & Right Hairline Leader Callouts with clean vertical spacing */}
              <div className="mx-auto w-full max-w-7xl hidden lg:grid grid-cols-12 items-center gap-6 my-auto">
                {/* Left Column Callouts */}
                <div className="col-span-4 space-y-14 xl:space-y-20">
                  <div className="relative pr-8">
                    <div className="flex items-center gap-2.5">
                      <span className="font-mono text-[10px] text-lavender/85">
                        01
                      </span>
                      <span className="text-sm font-medium tracking-wide text-white">
                        Aerospace Titanium Shell
                      </span>
                    </div>
                    <div className="mt-2 h-px w-full bg-gradient-to-r from-lavender/55 via-white/25 to-transparent" />
                    <p className="mt-2.5 text-xs leading-relaxed text-silver/70 max-w-[260px]">
                      PVD-coated outer armor &amp; torsional structural subframe
                      built for everyday resilience.
                    </p>
                    <span className="absolute right-0 top-[26px] h-1.5 w-1.5 rounded-full bg-lavender shadow-[0_0_12px_#C4B5FD]" />
                  </div>

                  <div className="relative pr-8">
                    <div className="flex items-center gap-2.5">
                      <span className="font-mono text-[10px] text-lavender/85">
                        03
                      </span>
                      <span className="text-sm font-medium tracking-wide text-white">
                        360° Flexible PCB &amp; SoC
                      </span>
                    </div>
                    <div className="mt-2 h-px w-full bg-gradient-to-r from-lavender/55 via-white/25 to-transparent" />
                    <p className="mt-2.5 text-xs leading-relaxed text-silver/70 max-w-[260px]">
                      BLE processor, 360° RF antenna, built-in GPS &amp; 3-axis
                      motion accelerometer.
                    </p>
                    <span className="absolute right-0 top-[26px] h-1.5 w-1.5 rounded-full bg-lavender shadow-[0_0_12px_#C4B5FD]" />
                  </div>
                </div>

                {/* Center clear zone for the floating 3D exploded ring */}
                <div className="col-span-4" />

                {/* Right Column Callouts */}
                <div className="col-span-4 space-y-14 xl:space-y-20 text-right">
                  <div className="relative pl-8">
                    <div className="flex items-center justify-end gap-2.5">
                      <span className="text-sm font-medium tracking-wide text-white">
                        Curved Battery &amp; Inductive Coil
                      </span>
                      <span className="font-mono text-[10px] text-copper">
                        04
                      </span>
                    </div>
                    <div className="mt-2 h-px w-full bg-gradient-to-l from-copper/60 via-white/25 to-transparent" />
                    <p className="mt-2.5 ml-auto text-xs leading-relaxed text-silver/70 max-w-[260px]">
                      Contoured 4–7 day high-density cell paired with
                      contactless copper charging windings.
                    </p>
                    <span className="absolute left-0 top-[26px] h-1.5 w-1.5 rounded-full bg-copper shadow-[0_0_12px_#E59F71]" />
                  </div>

                  <div className="relative pl-8">
                    <div className="flex items-center justify-end gap-2.5">
                      <span className="text-sm font-medium tracking-wide text-white">
                        Optical PPG &amp; Biocompatible Lining
                      </span>
                      <span className="font-mono text-[10px] text-lavender/85">
                        05
                      </span>
                    </div>
                    <div className="mt-2 h-px w-full bg-gradient-to-l from-lavender/55 via-white/25 to-transparent" />
                    <p className="mt-2.5 ml-auto text-xs leading-relaxed text-silver/70 max-w-[260px]">
                      Heart rate, HRV, SpO₂ &amp; NTC skin temperature sealed
                      behind hypoallergenic optical lenses.
                    </p>
                    <span className="absolute left-0 top-[26px] h-1.5 w-1.5 rounded-full bg-lavender shadow-[0_0_12px_#C4B5FD]" />
                  </div>
                </div>
              </div>

              {/* Compact mobile/tablet caption strip for Beat 02 */}
              <div className="lg:hidden mt-auto">
                <div className="grid grid-cols-2 gap-3 rounded-2xl border border-white/10 bg-obsidian/75 p-4 backdrop-blur-xl">
                  <div>
                    <p className="font-mono text-[10px] text-lavender">01–03</p>
                    <p className="text-xs font-medium text-white">
                      Titanium Shell · 360° FPCB
                    </p>
                  </div>
                  <div>
                    <p className="font-mono text-[10px] text-copper">04–06</p>
                    <p className="text-xs font-medium text-white">
                      4–7d Cell · Optical PPG
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {activeBeat === 2 && (
            <motion.div
              key="beat-core"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -14 }}
              transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
              className="pointer-events-none absolute inset-0 z-20 flex items-center"
            >
              <div className="mx-auto w-full max-w-7xl px-6 sm:px-10">
                <div className="max-w-lg border-l border-white/15 pl-6 sm:pl-8 py-2">
                  <p className="font-mono text-[11px] uppercase tracking-[0.34em] text-copper/90">
                    003 / 003 &nbsp;·&nbsp; Inner Core
                  </p>

                  <h2 className="mt-4 font-serif text-4xl sm:text-5xl lg:text-6xl font-normal leading-[1.04] tracking-[-0.024em] text-white">
                    Engineered to{" "}
                    <span className="italic orvia-lavender-text">
                      disappear.
                    </span>
                  </h2>

                  <p className="mt-5 text-sm sm:text-base font-light leading-relaxed text-silver/70 max-w-md">
                    Every millimeter inside ORVIA works quietly in orbit — no
                    screen glare, no bulky casing, just pure titanium craft.
                  </p>

                  {/* Hairline Architectural Spec Grid */}
                  <div className="mt-8 grid grid-cols-3 border-y border-white/12 divide-x divide-white/12">
                    <div className="py-4 pr-4">
                      <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-silver/50">
                        Autonomy
                      </p>
                      <p className="mt-1.5 text-xl sm:text-2xl font-light tracking-tight text-white">
                        4–7 <span className="text-xs text-lavender">DAYS</span>
                      </p>
                    </div>
                    <div className="py-4 px-4">
                      <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-silver/50">
                        Circuitry
                      </p>
                      <p className="mt-1.5 text-xl sm:text-2xl font-light tracking-tight text-white">
                        360° <span className="text-xs text-lavender">FPCB</span>
                      </p>
                    </div>
                    <div className="py-4 pl-4">
                      <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-silver/50">
                        Armor
                      </p>
                      <p className="mt-1.5 text-xl sm:text-2xl font-light tracking-tight text-white">
                        TI<span className="text-xs text-lavender">-PVD</span>
                      </p>
                    </div>
                  </div>

                  <div className="pointer-events-auto mt-7 flex items-center gap-4">
                    <a
                      href="#features"
                      className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.22em] text-lavender transition hover:text-white"
                    >
                      <span>Explore Everyday Rituals</span>
                      <ArrowDown className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Bottom Cinema HUD Bar */}
        <div className="absolute inset-x-0 bottom-0 z-30 h-14 px-6 sm:px-10 flex items-center">
          <div className="mx-auto w-full max-w-7xl flex items-center justify-between gap-4">
            {/* Clickable Chapter Beats */}
            <div className="flex items-center gap-4 sm:gap-6">
              {BEATS.map((beat, idx) => {
                const isActive = activeBeat === idx;
                return (
                  <button
                    key={beat.index}
                    type="button"
                    onClick={() => jumpToBeat(beat.scrollTarget)}
                    className={`group flex items-center gap-2 whitespace-nowrap font-mono text-[10px] uppercase tracking-[0.24em] transition-colors ${
                      isActive
                        ? "text-white"
                        : "text-silver/45 hover:text-silver/85"
                    }`}
                  >
                    <span
                      className={`h-1.5 w-1.5 rounded-full transition-all ${
                        isActive
                          ? "bg-lavender shadow-[0_0_8px_#C4B5FD]"
                          : "bg-white/20 group-hover:bg-white/45"
                      }`}
                    />
                    <span>{beat.index}</span>
                    <span className="hidden sm:inline">{beat.label}</span>
                  </button>
                );
              })}
            </div>

            {/* Center Scrub Progress Bar */}
            <div className="hidden lg:flex items-center gap-3 w-52">
              <span className="font-mono text-[10px] text-silver/45">01</span>
              <div className="relative h-px flex-1 bg-white/15 overflow-hidden">
                <motion.div
                  style={{ scaleX: scrubScaleX }}
                  className="h-full origin-left bg-gradient-to-r from-lavender via-white to-copper"
                />
              </div>
              <span className="font-mono text-[10px] text-silver/45">03</span>
            </div>

            {/* Right Whisper Cue */}
            <span className="whitespace-nowrap font-mono text-[10px] uppercase tracking-[0.26em] text-silver/50">
              Scroll to scrub
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
