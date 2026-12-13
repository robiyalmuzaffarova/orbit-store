"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Check, Loader2 } from "lucide-react";
import { SpotlightCard } from "./SpotlightCard";

type ParticipationTrack = "early-client" | "beta-tester";

interface FormState {
  fullName: string;
  email: string;
  contactHandle: string;
  track: ParticipationTrack;
  note: string;
  botField: string;
}

const INITIAL_FORM: FormState = {
  fullName: "",
  email: "",
  contactHandle: "",
  track: "early-client",
  note: "",
  botField: "",
};

const TRACKS: { id: ParticipationTrack; label: string; hint: string }[] = [
  {
    id: "early-client",
    label: "Early Client",
    hint: "Priority launch notification & first-store fitting perks.",
  },
  {
    id: "beta-tester",
    label: "Beta Test User",
    hint: "Test ORVIA before release and share feedback directly.",
  },
];

function encodeFormData(data: Record<string, string>): string {
  return Object.keys(data)
    .map(
      (key) => encodeURIComponent(key) + "=" + encodeURIComponent(data[key])
    )
    .join("&");
}

export function WaitlistSection() {
  const [form, setForm] = useState<FormState>(INITIAL_FORM);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const selectedTrack =
    TRACKS.find((t) => t.id === form.track) ?? TRACKS[0];

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setErrorMsg(null);

    if (form.botField.trim().length > 0) {
      setSubmitted(true);
      return;
    }

    if (!form.fullName.trim()) {
      setErrorMsg("Please enter your full name.");
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(form.email.trim())) {
      setErrorMsg("Please enter a valid email address.");
      return;
    }

    setSubmitting(true);

    const trackLabel =
      form.track === "early-client"
        ? "Early Client (Notify me at launch for priority access)"
        : "Beta Test User (Apply to test Orvia early and share feedback)";

    const payload = {
      "form-name": "orvia-waitlist",
      fullName: form.fullName.trim(),
      email: form.email.trim(),
      contactHandle: form.contactHandle.trim(),
      track: trackLabel,
      note: form.note.trim(),
    };

    const formspreeEndpoint =
      process.env.NEXT_PUBLIC_FORMSPREE_ENDPOINT?.trim() || "";

    try {
      if (formspreeEndpoint) {
        const res = await fetch(formspreeEndpoint, {
          method: "POST",
          headers: {
            Accept: "application/json",
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            fullName: payload.fullName,
            email: payload.email,
            contactHandle: payload.contactHandle,
            track: payload.track,
            note: payload.note,
          }),
        });
        if (!res.ok) {
          throw new Error("Formspree request failed");
        }
      } else {
        const res = await fetch("/__forms.html", {
          method: "POST",
          headers: { "Content-Type": "application/x-www-form-urlencoded" },
          body: encodeFormData(payload),
        });
        const isLocalPreview =
          typeof window !== "undefined" &&
          (window.location.hostname === "localhost" ||
            window.location.hostname === "127.0.0.1");
        if (!res.ok && !isLocalPreview && res.status !== 405) {
          throw new Error("Submission failed");
        }
      }

      setSubmitted(true);
    } catch {
      setErrorMsg("Unable to submit right now. Please try again shortly.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      id="waitlist"
      className="relative py-28 sm:py-36 overflow-hidden bg-transparent"
    >
      <div className="orvia-hairline mx-auto max-w-6xl mb-24 sm:mb-28" />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 flex justify-center"
      >
        <div className="h-[460px] w-[760px] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(126,100,224,0.18)_0%,transparent_70%)] blur-3xl" />
      </div>

      <div className="relative z-10 mx-auto max-w-2xl px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7 }}
          className="text-center space-y-4"
        >
          <p className="font-mono text-[11px] uppercase tracking-[0.34em] text-lavender/85">
            09 {"//"} Early Access
          </p>
          <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-normal tracking-[-0.02em] text-white">
            Step into your{" "}
            <span className="italic orvia-lavender-text">orbit.</span>
          </h2>
          <p className="text-sm sm:text-base text-silver/70">
            Reserve priority launch access or apply to test ORVIA early.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.75, delay: 0.08 }}
          className="mt-12"
        >
          <SpotlightCard className="rounded-[32px] border border-white/10 bg-midnight/45 p-6 sm:p-10 backdrop-blur-2xl">
          <AnimatePresence mode="wait">
            {submitted ? (
              <motion.div
                key="confirmed"
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                className="py-12 text-center space-y-5"
              >
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full border border-lavender/40 bg-lavender/15 text-lavender">
                  <Check className="h-6 w-6" />
                </div>
                <div className="space-y-2">
                  <h3 className="font-serif text-3xl text-white">
                    You’re on the list.
                  </h3>
                  <p className="mx-auto max-w-md text-sm text-silver/75 leading-relaxed">
                    We’ve saved your{" "}
                    <span className="text-lavender">{selectedTrack.label}</span>{" "}
                    spot for <span className="text-white">{form.email}</span> —
                    we’ll reach out soon.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setForm(INITIAL_FORM);
                    setSubmitted(false);
                  }}
                  className="pt-2 text-xs text-silver/60 underline underline-offset-4 transition hover:text-white"
                >
                  Register another person
                </button>
              </motion.div>
            ) : (
              <motion.form
                key="form"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                name="orvia-waitlist"
                method="POST"
                data-netlify="true"
                data-netlify-honeypot="bot-field"
                onSubmit={handleSubmit}
                noValidate
                className="space-y-6"
              >
                <input type="hidden" name="form-name" value="orvia-waitlist" />
                <input type="hidden" name="track" value={form.track} />
                <p className="hidden" aria-hidden="true">
                  <label>
                    Bot check:
                    <input
                      name="bot-field"
                      value={form.botField}
                      onChange={(e) =>
                        setForm((prev) => ({
                          ...prev,
                          botField: e.target.value,
                        }))
                      }
                    />
                  </label>
                </p>

                {/* Minimal Segmented Track Switcher */}
                <div className="space-y-2.5">
                  <div className="grid grid-cols-2 gap-1 rounded-full border border-white/10 bg-obsidian/80 p-1">
                    {TRACKS.map((option) => {
                      const isSelected = form.track === option.id;
                      return (
                        <button
                          key={option.id}
                          type="button"
                          onClick={() =>
                            setForm((prev) => ({ ...prev, track: option.id }))
                          }
                          aria-pressed={isSelected}
                          className={`relative rounded-full py-2.5 text-xs sm:text-sm font-medium transition-colors ${
                            isSelected
                              ? "text-obsidian"
                              : "text-silver/70 hover:text-white"
                          }`}
                        >
                          {isSelected && (
                            <motion.span
                              layoutId="waitlistTrackPill"
                              transition={{
                                type: "spring",
                                stiffness: 360,
                                damping: 32,
                              }}
                              className="absolute inset-0 rounded-full bg-lavender-mist"
                            />
                          )}
                          <span className="relative z-10">{option.label}</span>
                        </button>
                      );
                    })}
                  </div>
                  <p className="text-center text-xs text-silver/60">
                    {selectedTrack.hint}
                  </p>
                </div>

                {/* Clean Inputs */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <input
                    id="fullName"
                    name="fullName"
                    type="text"
                    required
                    autoComplete="name"
                    aria-label="Full Name"
                    placeholder="Full name *"
                    value={form.fullName}
                    onChange={(e) =>
                      setForm((prev) => ({
                        ...prev,
                        fullName: e.target.value,
                      }))
                    }
                    className="w-full rounded-2xl border border-white/10 bg-obsidian/70 px-4 py-3.5 text-sm text-white placeholder:text-silver/40 focus:border-lavender/60 focus:outline-none transition"
                  />

                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    autoComplete="email"
                    aria-label="Email Address"
                    placeholder="Email address *"
                    value={form.email}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, email: e.target.value }))
                    }
                    className="w-full rounded-2xl border border-white/10 bg-obsidian/70 px-4 py-3.5 text-sm text-white placeholder:text-silver/40 focus:border-lavender/60 focus:outline-none transition"
                  />
                </div>

                <input
                  id="contactHandle"
                  name="contactHandle"
                  type="text"
                  aria-label="Phone or Telegram Handle"
                  placeholder="Phone or Telegram handle (optional)"
                  value={form.contactHandle}
                  onChange={(e) =>
                    setForm((prev) => ({
                      ...prev,
                      contactHandle: e.target.value,
                    }))
                  }
                  className="w-full rounded-2xl border border-white/10 bg-obsidian/70 px-4 py-3.5 text-sm text-white placeholder:text-silver/40 focus:border-lavender/60 focus:outline-none transition"
                />

                <textarea
                  id="note"
                  name="note"
                  rows={2}
                  aria-label="Optional note"
                  placeholder="What matters most to you — Health, Pay, or GPS? (optional)"
                  value={form.note}
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, note: e.target.value }))
                  }
                  className="w-full resize-none rounded-2xl border border-white/10 bg-obsidian/70 px-4 py-3.5 text-sm text-white placeholder:text-silver/40 focus:border-lavender/60 focus:outline-none transition"
                />

                {errorMsg && (
                  <p role="alert" className="text-xs text-rose-300 text-center">
                    {errorMsg}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={submitting}
                  className="orvia-shimmer relative overflow-hidden group w-full inline-flex items-center justify-center gap-2.5 rounded-full bg-lavender-mist px-8 py-4 text-sm font-medium text-obsidian transition-all duration-300 hover:bg-white disabled:opacity-60 active:scale-[0.99]"
                >
                  {submitting ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      <span>Reserving...</span>
                    </>
                  ) : (
                    <>
                      <span>
                        {form.track === "early-client"
                          ? "Join Early Access"
                          : "Apply as Beta Tester"}
                      </span>
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </>
                  )}
                </button>
              </motion.form>
            )}
          </AnimatePresence>
          </SpotlightCard>
        </motion.div>
      </div>
    </section>
  );
}
