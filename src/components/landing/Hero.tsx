"use client";

import dynamic from "next/dynamic";
import { motion } from "framer-motion";

const HeroScene = dynamic(() => import("@/components/3d/HeroScene"), {
  ssr: false,
  loading: () => (
    <div className="absolute inset-0 flex items-center justify-center">
      <div className="w-10 h-10 rounded-xl animate-pulse" style={{ background: "linear-gradient(135deg,#6366f1,#8b5cf6)", boxShadow: "0 0 40px rgba(99,102,241,0.4)" }} />
    </div>
  ),
});

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* 3D Scene Background */}
      <HeroScene />

      {/* Overlay Content */}
      <div className="relative z-10 text-center max-w-3xl mx-auto px-6 pointer-events-none" style={{ marginTop: "-5vh" }}>
        {/* Badge */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.6 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full mb-6"
          style={{
            background: "var(--glass-bg)",
            border: "1px solid var(--glass-border)",
          }}
        >
          <span className="w-2 h-2 rounded-full" style={{ background: "var(--success)", animation: "pulse-dot 2s infinite" }} />
          <span className="text-xs font-medium" style={{ color: "var(--text-secondary)", fontFamily: "var(--font-mono)" }}>
            AI-Powered Chrome Extension
          </span>
        </motion.div>

        {/* Title */}
        <motion.h1
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="text-5xl md:text-7xl font-bold tracking-tight leading-[1.05] mb-6"
        >
          <span style={{ color: "var(--text-primary)" }}>Your Job Search,</span>
          <br />
          <span
            style={{
              background: "linear-gradient(135deg, #c7d2fe 0%, #06b6d4 40%, #8b5cf6 80%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
          >
            Supercharged.
          </span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.7, duration: 0.6 }}
          className="text-base md:text-lg max-w-lg mx-auto mb-10 leading-relaxed"
          style={{ color: "var(--text-secondary)" }}
        >
          Auto-capture jobs from any website. AI-powered resumes.
          Track every application in one beautiful 3D dashboard.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.9, duration: 0.6 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-3 pointer-events-auto"
        >
          <a
            href="/auth/login"
            className="px-7 py-3.5 rounded-xl text-sm font-semibold transition-transform hover:-translate-y-0.5"
            style={{
              background: "linear-gradient(135deg, #6366f1, #8b5cf6)",
              color: "#fff",
              boxShadow: "0 6px 30px rgba(99,102,241,0.4)",
            }}
          >
            Get Started Free →
          </a>
          <a
            href="#features"
            className="px-7 py-3.5 rounded-xl text-sm font-medium transition-all hover:-translate-y-0.5"
            style={{
              background: "var(--glass-bg)",
              color: "var(--text-secondary)",
              border: "1px solid var(--glass-border)",
            }}
          >
            See Features ↓
          </a>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 z-10"
      >
        <span className="text-[10px] tracking-widest uppercase" style={{ color: "var(--text-muted)", fontFamily: "var(--font-mono)" }}>
          Scroll to explore
        </span>
        <div className="w-5 h-8 rounded-full flex justify-center pt-1.5" style={{ border: "1.5px solid var(--glass-border)" }}>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="w-1 h-1 rounded-full"
            style={{ background: "var(--accent-1)" }}
          />
        </div>
      </motion.div>
    </section>
  );
}
