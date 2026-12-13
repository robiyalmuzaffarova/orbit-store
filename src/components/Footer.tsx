import React from "react";
import { NAV_ITEMS } from "@/data/orvia";
import { OrviaLogo } from "./OrviaLogo";

export function Footer() {
  return (
    <footer className="border-t border-white/[0.08] bg-obsidian">
      <div className="mx-auto max-w-6xl px-5 sm:px-8 py-14 sm:py-16">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-8">
          <div className="space-y-2.5">
            <OrviaLogo showSubtext={false} size="sm" />
            <p className="font-serif italic text-base text-silver/65">
              By Auralis Team
            </p>
          </div>

          <nav
            aria-label="Footer Navigation"
            className="flex flex-wrap items-center gap-x-7 gap-y-2 text-xs text-silver/65"
          >
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="transition-colors hover:text-white"
              >
                {item.label}
              </a>
            ))}
            <a
              href="#waitlist"
              className="text-lavender transition-colors hover:text-white"
            >
              Early Access
            </a>
          </nav>
        </div>

        <div className="mt-10 pt-6 border-t border-white/[0.06] flex flex-col sm:flex-row items-center justify-between gap-3 text-[11px] text-silver/40">
          <p>© 2026 ORVIA Smart Ring. All rights reserved.</p>
          <p className="uppercase tracking-[0.28em]">
            Health · Payments · GPS
          </p>
        </div>
      </div>
    </footer>
  );
}
