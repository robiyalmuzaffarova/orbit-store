"use client";

import React, { useEffect, useState } from "react";
import { NAV_ITEMS } from "@/data/orvia";

export function SectionRail() {
  const [activeId, setActiveId] = useState<string>("overview");

  useEffect(() => {
    const ids = NAV_ITEMS.map((item) => item.href.replace("#", ""));
    const elements = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: "-30% 0px -45% 0px", threshold: [0.05, 0.2, 0.5] }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <aside
      aria-label="Page sections"
      className="fixed right-5 top-1/2 -translate-y-1/2 z-40 hidden xl:flex flex-col items-center gap-3.5"
    >
      {NAV_ITEMS.map((item) => {
        const id = item.href.replace("#", "");
        const isActive = activeId === id;
        return (
          <a
            key={item.href}
            href={item.href}
            aria-label={item.label}
            title={item.label}
            className="group relative flex h-4 w-4 items-center justify-center"
          >
            <span
              className={`rounded-full transition-all duration-300 ${
                isActive
                  ? "h-2.5 w-2.5 border border-lavender bg-lavender/20 shadow-[0_0_10px_rgba(196,181,253,0.75)]"
                  : "h-1 w-1 bg-white/30 group-hover:bg-white/75"
              }`}
            />
            <span className="pointer-events-none absolute right-6 whitespace-nowrap font-mono text-[9px] uppercase tracking-[0.26em] text-silver/70 opacity-0 translate-x-1 transition-all duration-200 group-hover:opacity-100 group-hover:translate-x-0">
              {item.label}
            </span>
          </a>
        );
      })}
    </aside>
  );
}
