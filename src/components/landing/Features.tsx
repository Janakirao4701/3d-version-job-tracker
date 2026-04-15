"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";

const features = [
  {
    icon: "🧲",
    title: "Auto-Capture",
    description: "One-click extraction from LinkedIn, Indeed, Glassdoor, Naukri, and 10+ job boards. AI identifies company, title, and JD automatically.",
    span: "col-span-1 md:col-span-2",
    accent: "#6366f1",
  },
  {
    icon: "🤖",
    title: "AI Blaze Chat",
    description: "Your personal AI career assistant. Generate cover letters, prep for interviews, check ATS scores — powered by Gemini.",
    span: "col-span-1",
    accent: "#8b5cf6",
  },
  {
    icon: "📄",
    title: "Resume Engine",
    description: "Generate tailored resumes for each application. Export to DOCX with a single click.",
    span: "col-span-1",
    accent: "#06b6d4",
  },
  {
    icon: "📊",
    title: "Smart Dashboard",
    description: "Kanban board, filterable table, stat cards, and follow-up reminders — all in a beautiful dual-theme interface.",
    span: "col-span-1 md:col-span-2",
    accent: "#f59e0b",
  },
  {
    icon: "🔍",
    title: "Job Search",
    description: "Browse and discover new opportunities without leaving the dashboard. Real-time job aggregation across multiple sources.",
    span: "col-span-1",
    accent: "#10b981",
  },
  {
    icon: "☁️",
    title: "Cloud Sync",
    description: "Supabase-powered sync across all your devices. Your data is always up-to-date, secure, and private with Row Level Security.",
    span: "col-span-1",
    accent: "#ec4899",
  },
  {
    icon: "🌗",
    title: "Dark & Light Mode",
    description: "Seamlessly switch between themes. Designed for extended sessions with zero eye strain.",
    span: "col-span-1",
    accent: "#a855f7",
  },
];

function FeatureCard({
  icon, title, description, accent, span, index,
}: {
  icon: string; title: string; description: string; accent: string; span: string; index: number;
}) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <motion.div
      ref={ref}
      initial={{ y: 40, opacity: 0 }}
      animate={isInView ? { y: 0, opacity: 1 } : {}}
      transition={{ delay: index * 0.1, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className={`${span} p-6 rounded-2xl group transition-all duration-300 hover:-translate-y-1`}
      style={{
        background: "var(--glass-bg)",
        border: "1px solid var(--glass-border)",
        cursor: "default",
      }}
      onMouseEnter={(e) => {
        (e.currentTarget as HTMLDivElement).style.borderColor = accent + "40";
        (e.currentTarget as HTMLDivElement).style.boxShadow = `0 8px 40px ${accent}15`;
      }}
      onMouseLeave={(e) => {
        (e.currentTarget as HTMLDivElement).style.borderColor = "var(--glass-border)";
        (e.currentTarget as HTMLDivElement).style.boxShadow = "none";
      }}
    >
      <div
        className="w-10 h-10 rounded-xl flex items-center justify-center text-lg mb-4"
        style={{ background: accent + "18" }}
      >
        {icon}
      </div>
      <h3 className="text-base font-semibold mb-2" style={{ color: "var(--text-primary)" }}>
        {title}
      </h3>
      <p className="text-sm leading-relaxed" style={{ color: "var(--text-secondary)" }}>
        {description}
      </p>
    </motion.div>
  );
}

export default function Features() {
  const headingRef = useRef(null);
  const headingInView = useInView(headingRef, { once: true, margin: "-80px" });

  return (
    <section id="features" className="relative py-28 px-6 md:px-10">
      <div className="max-w-5xl mx-auto">
        {/* Heading */}
        <motion.div
          ref={headingRef}
          initial={{ y: 30, opacity: 0 }}
          animate={headingInView ? { y: 0, opacity: 1 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span
            className="inline-block text-xs font-bold tracking-widest uppercase mb-4 px-3 py-1 rounded-full"
            style={{ color: "var(--accent-1)", background: "rgba(99,102,241,0.08)", border: "1px solid rgba(99,102,241,0.15)", fontFamily: "var(--font-mono)" }}
          >
            Features
          </span>
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4" style={{ color: "var(--text-primary)" }}>
            Everything you need to{" "}
            <span style={{ background: "linear-gradient(135deg, #6366f1, #06b6d4)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
              land the job
            </span>
          </h2>
          <p className="text-base max-w-md mx-auto" style={{ color: "var(--text-secondary)" }}>
            A complete toolkit for modern job seekers, powered by AI and designed for speed.
          </p>
        </motion.div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {features.map((feature, i) => (
            <FeatureCard key={feature.title} {...feature} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
