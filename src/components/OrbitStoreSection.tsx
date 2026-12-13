"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

interface StoreSpace {
  id: string;
  index: string;
  title: string;
  caption: string;
  image: string;
  alt: string;
}

const STORE_SPACES: StoreSpace[] = [
  {
    id: "portal",
    index: "01",
    title: "Ring Portal",
    caption: "Step through an illuminated architectural ring into calm light.",
    image: "./assets/store-portal.png",
    alt: "ORVIA Flagship Store illuminated circular ring portal entrance",
  },
  {
    id: "pedestal",
    index: "02",
    title: "Star Pedestal",
    caption: "One titanium ring suspended beneath a single halo of light.",
    image: "./assets/store-pedestal.png",
    alt: "ORVIA Smart Ring floating above an illuminated minimalist glass pedestal",
  },
  {
    id: "loop",
    index: "03",
    title: "Orbit Loop",
    caption: "Experience Health, Tap-to-Pay, and GPS live across sculptural tables.",
    image: "./assets/store-tables.png",
    alt: "ORVIA Store circular illuminated experience tables beneath a halo light",
  },
  {
    id: "sizing",
    index: "04",
    title: "Sizing Bar",
    caption: "Personal fitting and effortless companion setup in minutes.",
    image: "./assets/store-wall.png",
    alt: "ORVIA Store curved backlit ring display wall and minimalist sizing bar",
  },
];

export function OrbitStoreSection() {
  const [activeIdx, setActiveIdx] = useState<number>(0);
  const current = STORE_SPACES[activeIdx] ?? STORE_SPACES[0];

  return (
    <section
      id="store"
      className="relative py-16 sm:py-24 bg-obsidian overflow-hidden"
    >
      <div className="orvia-hairline mx-auto max-w-7xl mb-14 sm:mb-16" />

      <div className="mx-auto max-w-5xl px-6 sm:px-10">
        {/* Quiet Editorial Header */}
        <div className="mb-7 sm:mb-9 flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-2">
            <p className="font-mono text-[11px] uppercase tracking-[0.34em] text-lavender/80">
              06 {"//"} The Orbit Store
            </p>
            <h2 className="font-serif text-3xl sm:text-5xl font-normal tracking-[-0.024em] text-white">
              Step inside the{" "}
              <span className="italic orvia-lavender-text">orbit.</span>
            </h2>
          </div>

          <a
            href="#waitlist"
            className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-[0.22em] text-lavender transition hover:text-white"
          >
            <span>Reserve First-Store Fitting</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>

        {/* Compact Single-Viewport Architectural Stage */}
        <div className="overflow-hidden rounded-[24px] sm:rounded-[28px] border border-white/[0.08] bg-midnight-deep">
          <div className="relative h-[44vh] sm:h-[52vh] min-h-[290px] max-h-[470px] w-full overflow-hidden">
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

            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-obsidian/85 via-obsidian/15 to-transparent"
            />

            <div className="absolute inset-x-0 bottom-0 z-10 p-5 sm:p-8 flex items-end justify-between gap-6">
              <div className="max-w-lg">
                <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-lavender/90">
                  {current.index} {"//"} {current.title}
                </p>
                <p className="mt-1.5 font-serif text-lg sm:text-2xl font-normal text-white">
                  {current.caption}
                </p>
              </div>
            </div>
          </div>

          {/* Razor-Clean 4-Column Hairline Architectural Switcher */}
          <div className="grid grid-cols-2 lg:grid-cols-4 border-t border-white/[0.08] divide-y lg:divide-y-0 divide-x divide-white/[0.06] bg-obsidian/95">
            {STORE_SPACES.map((space, idx) => {
              const isSelected = idx === activeIdx;
              return (
                <button
                  key={space.id}
                  type="button"
                  onClick={() => setActiveIdx(idx)}
                  aria-pressed={isSelected}
                  className={`group relative px-4 sm:px-5 py-3.5 sm:py-4 text-left transition-colors ${
                    isSelected ? "bg-white/[0.04]" : "hover:bg-white/[0.02]"
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="storeActiveRule"
                      transition={{
                        type: "spring",
                        stiffness: 380,
                        damping: 32,
                      }}
                      className="absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-lavender via-white to-copper"
                    />
                  )}
                  <p
                    className={`font-mono text-[10px] tracking-[0.26em] ${
                      isSelected ? "text-lavender" : "text-silver/40"
                    }`}
                  >
                    {space.index}
                  </p>
                  <p
                    className={`mt-1 text-sm font-medium transition-colors ${
                      isSelected
                        ? "text-white"
                        : "text-silver/65 group-hover:text-white"
                    }`}
                  >
                    {space.title}
                  </p>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
