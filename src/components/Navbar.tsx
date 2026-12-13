"use client";

import React, { useEffect, useState } from "react";
import {
  AnimatePresence,
  motion,
  useScroll,
  useSpring,
} from "framer-motion";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { NAV_ITEMS } from "@/data/orvia";
import { OrviaLogo } from "./OrviaLogo";
import { Magnetic } from "./MagneticButton";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const { scrollYProgress } = useScroll();
  const progressScale = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-obsidian/80 backdrop-blur-2xl border-b border-white/[0.06]"
          : "bg-transparent"
      }`}
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-10">
        <div className="flex h-16 sm:h-20 items-center justify-between gap-6">
          <a
            href="#overview"
            aria-label="ORVIA Smart Ring Home"
            className="focus:outline-none flex items-center gap-3"
          >
            <OrviaLogo showSubtext={false} size="md" />
          </a>

          <nav
            aria-label="Primary Navigation"
            className="hidden lg:flex items-center gap-8"
          >
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-[12px] font-normal tracking-[0.06em] text-silver/65 transition-colors duration-300 hover:text-white"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex shrink-0 items-center gap-3">
            <Magnetic strength={0.16} className="hidden sm:inline-block">
              <a
                href="#waitlist"
                className="orvia-shimmer relative overflow-hidden inline-flex shrink-0 whitespace-nowrap items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.06] px-5 py-2 text-[12px] font-medium tracking-wide text-white backdrop-blur-md transition-all duration-300 hover:border-lavender/50 hover:bg-lavender-mist hover:text-obsidian active:scale-[0.98]"
              >
                <span>Early Access</span>
                <ArrowUpRight className="h-3.5 w-3.5 shrink-0" />
              </a>
            </Magnetic>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen}
              className="inline-flex lg:hidden items-center justify-center rounded-full border border-white/15 bg-obsidian/60 p-2.5 text-lavender-mist backdrop-blur-md transition hover:border-lavender/40"
            >
              {mobileOpen ? (
                <X className="h-4 w-4" />
              ) : (
                <Menu className="h-4 w-4" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Ultra-thin scroll progress hairline */}
      <motion.div
        style={{ scaleX: progressScale }}
        className="h-[1px] origin-left bg-gradient-to-r from-violet-glow via-lavender to-white/90"
      />

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="lg:hidden overflow-hidden border-b border-white/10 bg-obsidian/95 backdrop-blur-2xl"
          >
            <div className="mx-auto max-w-7xl px-6 py-8 flex flex-col gap-1">
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center justify-between py-3.5 text-base font-light text-lavender-mist/85 transition hover:text-white border-b border-white/[0.06] last:border-b-0"
                >
                  <span>{item.label}</span>
                  <span className="font-mono text-[10px] text-silver/45">
                    {item.index}
                  </span>
                </a>
              ))}
              <a
                href="#waitlist"
                onClick={() => setMobileOpen(false)}
                className="mt-6 inline-flex items-center justify-center gap-2 rounded-full bg-lavender-mist px-6 py-3.5 text-sm font-medium text-obsidian"
              >
                <span>Reserve Early Access</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
