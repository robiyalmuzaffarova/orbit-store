"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

interface PackagingShot {
  id: string;
  index: string;
  title: string;
  caption: string;
  image: string;
  alt: string;
}

const PACKAGING_SHOTS: PackagingShot[] = [
  {
    id: "open",
    index: "01",
    title: "Two-Tier Reveal",
    caption: "Lift the lid for the ring. Pull the ribbon tab for your charging kit.",
    image: "./assets/packaging-box-open.jpg",
    alt: "Open two-tier ORVIA Smart Ring box showing ring in velvet tray and charging drawer",
  },
  {
    id: "closed",
    index: "02",
    title: "Matte Presentation",
    caption: "Deep violet matte board finished with a silver-foil orbit emblem.",
    image: "./assets/packaging-box-closed.jpg",
    alt: "Closed matte deep-violet ORVIA Smart Ring presentation box",
  },
  {
    id: "wrap",
    index: "03",
    title: "Constellation Wrap",
    caption: "Delicate silver-printed celestial wrap tied with satin ribbon.",
    image: "./assets/packaging-wrap.jpg",
    alt: "ORVIA Smart Ring box wrapped in constellation-patterned paper and silver ribbon",
  },
  {
    id: "bag",
    index: "04",
    title: "Orbit Carry Bag",
    caption: "Sculpted flagship carry bag with twisted silver rope handles.",
    image: "./assets/packaging-bag.jpg",
    alt: "ORVIA deep-violet luxury flagship carry bag with silver rope handles",
  },
];

export function UnboxingSection() {
  const [activeIdx, setActiveIdx] = useState<number>(0);
  const current = PACKAGING_SHOTS[activeIdx] ?? PACKAGING_SHOTS[0];

  return (
    <section
      id="unboxing"
      className="relative py-24 sm:py-36 bg-obsidian overflow-hidden"
    >
      <div className="orvia-hairline mx-auto max-w-7xl mb-20 sm:mb-28" />

      <div className="mx-auto max-w-7xl px-6 sm:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left 7 Cols — Large Single-Photo Editorial Stage */}
          <div className="lg:col-span-7">
            <div className="relative overflow-hidden rounded-[28px] border border-white/[0.08] bg-[#0B0816] aspect-[16/11]">
              <AnimatePresence mode="wait">
                <motion.img
                  key={current.id}
                  src={current.image}
                  alt={current.alt}
                  initial={{ opacity: 0, scale: 1.03 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.99 }}
                  transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute inset-0 h-full w-full object-cover"
                />
              </AnimatePresence>

              {/* Soft bottom vignette */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-obsidian/80 via-transparent to-transparent"
              />

              {/* Subtle bottom caption inside stage */}
              <div className="absolute inset-x-0 bottom-0 z-10 p-6 sm:p-8 flex items-end justify-between gap-4">
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.28em] text-lavender/90">
                    {current.index} {"//"} {current.title}
                  </p>
                  <p className="mt-1.5 max-w-md text-xs sm:text-sm font-light text-lavender-mist/90">
                    {current.caption}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right 5 Cols — Minimal Editorial Copy + 2x2 Separate Photo Selector */}
          <div className="lg:col-span-5 space-y-8">
            <div className="space-y-4">
              <p className="font-mono text-[11px] uppercase tracking-[0.34em] text-lavender/80">
                05 {"//"} The Unboxing
              </p>
              <h2 className="font-serif text-4xl sm:text-5xl font-normal leading-[1.06] tracking-[-0.024em] text-white">
                Designed to be{" "}
                <span className="italic orvia-lavender-text">
                  opened slowly.
                </span>
              </h2>
              <p className="max-w-sm text-sm sm:text-base font-light leading-relaxed text-silver/65">
                Plastic-free, tactile, and serene — every touchpoint crafted as
                an extension of the ring itself.
              </p>
            </div>

            {/* 2x2 Separate Photo Thumbnail Selector */}
            <div className="grid grid-cols-2 gap-3">
              {PACKAGING_SHOTS.map((shot, idx) => {
                const isSelected = idx === activeIdx;
                return (
                  <button
                    key={shot.id}
                    type="button"
                    onClick={() => setActiveIdx(idx)}
                    aria-pressed={isSelected}
                    className={`group relative overflow-hidden rounded-2xl border text-left transition-all duration-300 ${
                      isSelected
                        ? "border-lavender/60 ring-1 ring-lavender/25"
                        : "border-white/[0.08] opacity-70 hover:opacity-100 hover:border-white/20"
                    }`}
                  >
                    <div className="relative aspect-[16/10] w-full overflow-hidden bg-midnight-deep">
                      <img
                        src={shot.image}
                        alt={shot.title}
                        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                      <div
                        aria-hidden="true"
                        className="absolute inset-0 bg-gradient-to-t from-obsidian/85 via-obsidian/20 to-transparent"
                      />
                      <div className="absolute inset-x-0 bottom-0 p-3 flex items-center justify-between">
                        <span className="text-[11px] font-medium text-white">
                          {shot.title}
                        </span>
                        <span
                          className={`font-mono text-[9px] ${
                            isSelected ? "text-lavender" : "text-silver/50"
                          }`}
                        >
                          {shot.index}
                        </span>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
