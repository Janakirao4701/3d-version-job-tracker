"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const steps = [
  {
    num: "01",
    title: "Install the Extension",
    desc: "Add Job Tracker to Chrome in one click. It runs silently in the background — zero setup needed.",
    icon: "🧩",
    color: "#6366f1",
  },
  {
    num: "02",
    title: "Browse & Capture",
    desc: "Visit any job posting. Click the extension icon or press Alt+Shift+E — AI extracts the job data instantly.",
    icon: "🧲",
    color: "#8b5cf6",
  },
  {
    num: "03",
    title: "Track & Manage",
    desc: "All your applications sync to a beautiful dashboard. Filter, sort, update statuses, and never miss a follow-up.",
    icon: "📊",
    color: "#06b6d4",
  },
  {
    num: "04",
    title: "AI Superpowers",
    desc: "Generate tailored resumes, write cover letters, prep for interviews — AI Blaze has your back at every step.",
    icon: "⚡",
    color: "#f59e0b",
  },
];

export default function HowItWorks() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="how-it-works" className="relative py-28 px-6 md:px-10">
      <div className="max-w-4xl mx-auto">
        <motion.div
          ref={ref}
          initial={{ y: 30, opacity: 0 }}
          animate={isInView ? { y: 0, opacity: 1 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span
            className="inline-block text-xs font-bold tracking-widest uppercase mb-4 px-3 py-1 rounded-full"
            style={{ color: "var(--accent-3)", background: "rgba(6,182,212,0.08)", border: "1px solid rgba(6,182,212,0.15)", fontFamily: "var(--font-mono)" }}
          >
            How It Works
          </span>
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight" style={{ color: "var(--text-primary)" }}>
            Four simple steps to{" "}
            <span style={{ background: "linear-gradient(135deg, #06b6d4, #8b5cf6)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
              organized bliss
            </span>
          </h2>
        </motion.div>

        <div className="relative">
          {/* Connecting line */}
          <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-px" style={{ background: "var(--border)" }} />

          {steps.map((step, i) => {
            const isLeft = i % 2 === 0;
            return (
              <StepItem key={step.num} step={step} index={i} isLeft={isLeft} />
            );
          })}
        </div>
      </div>
    </section>
  );
}

function StepItem({ step, index, isLeft }: { step: typeof steps[0]; index: number; isLeft: boolean }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <motion.div
      ref={ref}
      initial={{ x: isLeft ? -50 : 50, opacity: 0 }}
      animate={isInView ? { x: 0, opacity: 1 } : {}}
      transition={{ delay: index * 0.15, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className={`relative flex items-center mb-12 md:mb-16 ${isLeft ? "md:flex-row" : "md:flex-row-reverse"}`}
    >
      {/* Content */}
      <div className={`flex-1 ${isLeft ? "md:pr-16 md:text-right" : "md:pl-16"}`}>
        <div className="p-6 rounded-2xl transition-all" style={{ background: "var(--glass-bg)", border: "1px solid var(--glass-border)" }}>
          <div className="flex items-center gap-3 mb-3" style={{ justifyContent: isLeft ? "flex-end" : "flex-start" }}>
            <span className="text-2xl">{step.icon}</span>
            <span className="text-xs font-bold tracking-wider" style={{ color: step.color, fontFamily: "var(--font-mono)" }}>
              STEP {step.num}
            </span>
          </div>
          <h3 className="text-lg font-semibold mb-2" style={{ color: "var(--text-primary)" }}>
            {step.title}
          </h3>
          <p className="text-sm leading-relaxed" style={{ color: "var(--text-secondary)" }}>
            {step.desc}
          </p>
        </div>
      </div>

      {/* Center dot */}
      <div className="hidden md:flex absolute left-1/2 -translate-x-1/2 w-4 h-4 rounded-full z-10" style={{ background: step.color, boxShadow: `0 0 16px ${step.color}60` }} />
    </motion.div>
  );
}
