"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Plus } from "lucide-react";
import { ESSENTIAL_SPECS, FAQ_ITEMS } from "@/data/orvia";

export function SpecsAndFaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="relative py-28 sm:py-36 bg-transparent">
      <div className="orvia-hairline mx-auto max-w-6xl mb-24 sm:mb-28" />

      <div className="mx-auto max-w-5xl px-5 sm:px-8 space-y-28 sm:space-y-36">
        {/* Minimalist Hairline Specifications */}
        <div id="specs" className="scroll-mt-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            <div className="lg:col-span-4">
              <p className="font-mono text-[11px] uppercase tracking-[0.34em] text-lavender/80">
                07 {"//"} Specifications
              </p>
              <h2 className="mt-3 font-serif text-3xl sm:text-4xl text-white font-normal">
                In the{" "}
                <span className="italic orvia-lavender-text">details.</span>
              </h2>
            </div>

            <dl className="lg:col-span-8 divide-y divide-white/[0.08] border-t border-b border-white/[0.08]">
              {ESSENTIAL_SPECS.map((row) => (
                <div
                  key={row.label}
                  className="py-5 grid grid-cols-1 sm:grid-cols-12 gap-1 sm:gap-6 items-baseline"
                >
                  <dt className="sm:col-span-4 text-xs uppercase tracking-[0.22em] text-silver/50">
                    {row.label}
                  </dt>
                  <dd className="sm:col-span-8 text-sm sm:text-[15px] text-lavender-mist/90 leading-relaxed">
                    {row.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>

        {/* Minimalist Hairline FAQ */}
        <div id="faq" className="scroll-mt-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            <div className="lg:col-span-4">
              <p className="font-mono text-[11px] uppercase tracking-[0.34em] text-lavender/80">
                08 {"//"} FAQ
              </p>
              <h2 className="mt-3 font-serif text-3xl sm:text-4xl text-white font-normal">
                Common{" "}
                <span className="italic orvia-lavender-text">questions.</span>
              </h2>
            </div>

            <div className="lg:col-span-8 divide-y divide-white/[0.08] border-t border-b border-white/[0.08]">
              {FAQ_ITEMS.map((faq, idx) => {
                const isOpen = openIndex === idx;
                return (
                  <div key={faq.question}>
                    <button
                      type="button"
                      onClick={() => setOpenIndex(isOpen ? null : idx)}
                      aria-expanded={isOpen}
                      className="flex w-full items-center justify-between gap-6 py-6 text-left group"
                    >
                      <span className="text-base sm:text-lg font-normal text-lavender-mist group-hover:text-white transition-colors">
                        {faq.question}
                      </span>
                      <Plus
                        className={`h-4 w-4 shrink-0 text-lavender transition-transform duration-300 ${
                          isOpen ? "rotate-45" : ""
                        }`}
                      />
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{
                            duration: 0.3,
                            ease: [0.22, 1, 0.36, 1],
                          }}
                          className="overflow-hidden"
                        >
                          <p className="pb-6 pr-8 text-sm sm:text-[15px] leading-relaxed text-silver/70">
                            {faq.answer}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
