"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const stats = [
  { value: "10K+", label: "Jobs Tracked", icon: "📋" },
  { value: "50+", label: "Job Boards", icon: "🌐" },
  { value: "99%", label: "Uptime", icon: "✅" },
  { value: "4.9★", label: "User Rating", icon: "⭐" },
];

export default function CTA() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section className="relative py-28 px-6 md:px-10">
      <div className="max-w-4xl mx-auto">
        {/* Stats Row */}
        <motion.div
          ref={ref}
          initial={{ y: 30, opacity: 0 }}
          animate={isInView ? { y: 0, opacity: 1 } : {}}
          transition={{ duration: 0.6 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-20"
        >
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ y: 20, opacity: 0 }}
              animate={isInView ? { y: 0, opacity: 1 } : {}}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              className="text-center p-5 rounded-2xl"
              style={{ background: "var(--glass-bg)", border: "1px solid var(--glass-border)" }}
            >
              <span className="text-2xl block mb-2">{stat.icon}</span>
              <div className="text-2xl font-bold mb-1" style={{ color: "var(--text-primary)" }}>{stat.value}</div>
              <div className="text-xs" style={{ color: "var(--text-muted)", fontFamily: "var(--font-mono)", letterSpacing: 0.5 }}>{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>

        {/* CTA Card */}
        <motion.div
          initial={{ y: 40, opacity: 0 }}
          animate={isInView ? { y: 0, opacity: 1 } : {}}
          transition={{ delay: 0.4, duration: 0.7 }}
          className="relative text-center p-12 md:p-16 rounded-3xl overflow-hidden"
          style={{
            background: "linear-gradient(135deg, rgba(99,102,241,0.12), rgba(139,92,246,0.08))",
            border: "1px solid rgba(99,102,241,0.2)",
          }}
        >
          {/* Glow */}
          <div className="absolute inset-0 pointer-events-none" style={{
            background: "radial-gradient(600px circle at 50% 50%, rgba(99,102,241,0.08), transparent 70%)",
          }} />

          <h2 className="relative text-3xl md:text-4xl font-bold tracking-tight mb-4" style={{ color: "var(--text-primary)" }}>
            Ready to supercharge
            <br />
            your job search?
          </h2>
          <p className="relative text-base mb-8 max-w-md mx-auto" style={{ color: "var(--text-secondary)" }}>
            Join thousands of job seekers who track, apply, and land offers faster with AI-powered automation.
          </p>
          <div className="relative flex flex-col sm:flex-row items-center justify-center gap-3">
            <a
              href="/auth/login"
              className="px-8 py-4 rounded-xl text-base font-semibold transition-transform hover:-translate-y-0.5"
              style={{
                background: "linear-gradient(135deg, #6366f1, #8b5cf6)",
                color: "#fff",
                boxShadow: "0 8px 40px rgba(99,102,241,0.4)",
              }}
            >
              Get Started — It&apos;s Free ✨
            </a>
            <a
              href="https://chromewebstore.google.com"
              target="_blank"
              className="px-8 py-4 rounded-xl text-base font-medium transition-all hover:-translate-y-0.5"
              style={{
                background: "var(--glass-bg)",
                color: "var(--text-secondary)",
                border: "1px solid var(--glass-border)",
              }}
            >
              Chrome Web Store →
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
