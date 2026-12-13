"use client";

import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { EDITORIAL_PILLARS, type EditorialPillar } from "@/data/orvia";

function CinematicPillarFrame({
  pillar,
  isReversed,
}: {
  pillar: EditorialPillar;
  isReversed: boolean;
}) {
  const frameRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: frameRef,
    offset: ["start end", "end start"],
  });

  const imgScale = useTransform(scrollYProgress, [0, 0.5, 1], [1.08, 1.01, 1.06]);
  const imgY = useTransform(scrollYProgress, [0, 1], [-24, 24]);

  return (
    <motion.article
      ref={frameRef}
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.05 }}
      transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
      className="relative overflow-hidden rounded-[28px] sm:rounded-[34px] border border-white/[0.08] bg-midnight-deep min-h-[460px] sm:min-h-[560px] lg:min-h-[620px] flex items-end"
    >
      {/* Full-Bleed Parallax Visual */}
      <motion.img
        src={pillar.image}
        alt={pillar.imageAlt}
        style={{ scale: imgScale, y: imgY }}
        className={`absolute inset-0 h-full w-full object-cover ${pillar.imagePosition}`}
      />

      {/* Cinematic Directional Vignette (Reference 1 Horology Lighting) */}
      <div
        aria-hidden="true"
        className={`absolute inset-0 ${
          isReversed
            ? "bg-gradient-to-t from-obsidian via-obsidian/55 to-obsidian/15 lg:bg-gradient-to-l lg:from-obsidian/92 lg:via-obsidian/45 lg:to-transparent"
            : "bg-gradient-to-t from-obsidian via-obsidian/55 to-obsidian/15 lg:bg-gradient-to-r lg:from-obsidian/92 lg:via-obsidian/45 lg:to-transparent"
        }`}
      />

      {/* Top Subtle Technical Corner Index */}
      <div className="absolute inset-x-0 top-0 z-20 flex items-center justify-between px-6 sm:px-10 pt-6 sm:pt-8">
        <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-white/65">
          {pillar.index} {"//"} {pillar.eyebrow}
        </span>
        <span className="hidden sm:inline-flex items-baseline gap-2 border-l border-white/20 pl-3">
          <span className="font-mono text-sm text-white">
            {pillar.metricValue}
          </span>
          <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-silver/65">
            {pillar.metricLabel}
          </span>
        </span>
      </div>

      {/* Minimalist Corner Editorial Copy */}
      <div
        className={`relative z-20 w-full px-6 sm:px-10 lg:px-14 pb-8 sm:pb-12 pt-24 flex ${
          isReversed ? "lg:justify-end" : "justify-start"
        }`}
      >
        <div className="max-w-lg space-y-4">
          <h3 className="font-serif text-3xl sm:text-5xl lg:text-[3.4rem] font-normal leading-[1.04] tracking-[-0.022em] text-white">
            {pillar.headline}{" "}
            <span className="italic orvia-lavender-text">
              {pillar.italicWord}
            </span>
          </h3>
          <p className="max-w-md text-sm sm:text-base font-light leading-relaxed text-silver/80">
            {pillar.caption}
          </p>
        </div>
      </div>
    </motion.article>
  );
}

export function EditorialPillarsSection() {
  return (
    <section
      id="features"
      className="relative py-24 sm:py-36 bg-obsidian overflow-hidden"
    >
      <div className="orvia-hairline mx-auto max-w-7xl mb-20 sm:mb-24" />

      <div className="mx-auto max-w-7xl px-6 sm:px-10">
        {/* Quiet Section Intro */}
        <div className="mb-14 sm:mb-20 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-3">
            <p className="font-mono text-[11px] uppercase tracking-[0.34em] text-lavender/80">
              03 {"//"} Everyday Essentials
            </p>
            <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-normal tracking-[-0.024em] text-white">
              Your day,{" "}
              <span className="italic orvia-lavender-text">simplified.</span>
            </h2>
          </div>

          <p className="max-w-xs text-sm font-light leading-relaxed text-silver/60">
            Three daily rituals — unified in a ring you never feel the need to
            take off.
          </p>
        </div>

        {/* Full-Bleed Editorial Cinema Stack */}
        <div className="space-y-8 sm:space-y-10">
          {EDITORIAL_PILLARS.map((pillar, idx) => (
            <CinematicPillarFrame
              key={pillar.id}
              pillar={pillar}
              isReversed={idx === 1}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
