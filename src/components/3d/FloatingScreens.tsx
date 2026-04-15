"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Html, Float } from "@react-three/drei";
import * as THREE from "three";

/* Floating 3D screen panel — renders HTML content inside the 3D scene */
function ScreenPanel({
  position,
  rotation,
  scale = 1,
  children,
  floatSpeed = 2,
  floatIntensity = 0.3,
  glowColor = "#6366f1",
}: {
  position: [number, number, number];
  rotation?: [number, number, number];
  scale?: number;
  children: React.ReactNode;
  floatSpeed?: number;
  floatIntensity?: number;
  glowColor?: string;
}) {
  const groupRef = useRef<THREE.Group>(null);

  return (
    <Float speed={floatSpeed} floatIntensity={floatIntensity} rotationIntensity={0.1}>
      <group ref={groupRef} position={position} rotation={rotation} scale={scale}>
        {/* Glow plane behind screen */}
        <mesh position={[0, 0, -0.1]}>
          <planeGeometry args={[5.2, 3.6]} />
          <meshBasicMaterial
            color={glowColor}
            transparent
            opacity={0.06}
            side={THREE.DoubleSide}
          />
        </mesh>

        {/* Frame bezel */}
        <mesh position={[0, 0, -0.05]}>
          <boxGeometry args={[5.15, 3.55, 0.06]} />
          <meshStandardMaterial
            color="#1a1a2e"
            roughness={0.4}
            metalness={0.8}
          />
        </mesh>

        {/* HTML content rendered in 3D space */}
        <Html
          transform
          distanceFactor={6}
          position={[0, 0, 0.02]}
          style={{
            width: "800px",
            height: "550px",
            pointerEvents: "none",
            userSelect: "none",
          }}
        >
          {children}
        </Html>
      </group>
    </Float>
  );
}

/* ── Dashboard Mockup Content ── */
function DashboardContent() {
  return (
    <div
      style={{
        width: 800,
        height: 550,
        background: "#f4f4f5",
        fontFamily: "'Outfit', sans-serif",
        display: "flex",
        overflow: "hidden",
        borderRadius: 12,
        border: "1px solid rgba(255,255,255,0.1)",
      }}
    >
      {/* Sidebar */}
      <div
        style={{
          width: 180,
          background: "#0c0c0f",
          padding: "16px 12px",
          display: "flex",
          flexDirection: "column",
          gap: 4,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 8, padding: "0 4px 14px", borderBottom: "1px solid rgba(255,255,255,0.06)" }}>
          <div style={{ width: 28, height: 28, borderRadius: 8, background: "linear-gradient(135deg,#6366f1,#8b5cf6)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 14 }}>✨</div>
          <span style={{ color: "#fafafa", fontSize: 13, fontWeight: 600 }}>Job Tracker</span>
        </div>
        <div style={{ marginTop: 12 }}>
          <div style={{ fontSize: 9, color: "#3f3f46", fontWeight: 700, letterSpacing: 1, padding: "8px 8px 6px", fontFamily: "monospace" }}>MAIN</div>
          {[{ icon: "📊", label: "Dashboard", active: true }, { icon: "📋", label: "Applications" }, { icon: "⚡", label: "Ai-Blaze" }, { icon: "🔍", label: "Job Search" }].map(
            (item) => (
              <div
                key={item.label}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 10,
                  padding: "8px 10px",
                  borderRadius: 8,
                  fontSize: 12,
                  color: item.active ? "#e0e7ff" : "#71717a",
                  background: item.active ? "rgba(99,102,241,0.1)" : "transparent",
                  fontWeight: item.active ? 600 : 400,
                  borderLeft: item.active ? "3px solid #6366f1" : "3px solid transparent",
                  marginBottom: 2,
                }}
              >
                <span>{item.icon}</span> {item.label}
              </div>
            )
          )}
        </div>
      </div>

      {/* Main Content */}
      <div style={{ flex: 1, padding: 16, display: "flex", flexDirection: "column", gap: 12 }}>
        {/* Topbar */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", paddingBottom: 10, borderBottom: "1px solid #e4e4e7" }}>
          <span style={{ fontSize: 16, fontWeight: 600, color: "#18181b" }}>Dashboard</span>
          <span style={{ fontSize: 10, fontWeight: 700, color: "#6366f1", background: "rgba(99,102,241,0.08)", padding: "4px 12px", borderRadius: 100, fontFamily: "monospace", border: "1px solid rgba(99,102,241,0.2)" }}>47 apps</span>
        </div>

        {/* Stat Cards */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 10 }}>
          {[
            { label: "TOTAL", value: "47", color: "#6366f1" },
            { label: "INTERVIEWS", value: "12", color: "#10b981" },
            { label: "OFFERS", value: "5", color: "#f59e0b" },
            { label: "RESPONSE", value: "26%", color: "#3b82f6" },
          ].map((stat) => (
            <div key={stat.label} style={{ background: "#fff", borderRadius: 12, padding: "14px 12px", border: "1px solid #e4e4e7" }}>
              <div style={{ fontSize: 8, fontWeight: 700, color: "#a1a1aa", letterSpacing: 0.8, fontFamily: "monospace", marginBottom: 8 }}>{stat.label}</div>
              <div style={{ fontSize: 26, fontWeight: 700, color: stat.color, lineHeight: 1 }}>{stat.value}</div>
            </div>
          ))}
        </div>

        {/* Table */}
        <div style={{ flex: 1, background: "#fff", borderRadius: 12, border: "1px solid #e4e4e7", overflow: "hidden" }}>
          <div style={{ padding: "10px 14px", borderBottom: "1px solid #f4f4f5", fontSize: 13, fontWeight: 600, color: "#18181b" }}>Recent Applications</div>
          <div style={{ display: "grid", gridTemplateColumns: "2fr 2fr 1fr 1fr", padding: "8px 14px", background: "#fafafa", fontSize: 8, fontWeight: 700, color: "#a1a1aa", letterSpacing: 0.5, fontFamily: "monospace" }}>
            <span>COMPANY</span><span>POSITION</span><span>STATUS</span><span>DATE</span>
          </div>
          {[
            { company: "Google", title: "Frontend Engineer", status: "Interview", statusColor: "#10b981", date: "Apr 9" },
            { company: "Microsoft", title: "SDE II", status: "Applied", statusColor: "#6366f1", date: "Apr 8" },
            { company: "Stripe", title: "Full Stack Dev", status: "Offer", statusColor: "#059669", date: "Apr 7" },
            { company: "Netflix", title: "Sr React Dev", status: "Applied", statusColor: "#6366f1", date: "Apr 6" },
            { company: "Meta", title: "Product Engineer", status: "Rejected", statusColor: "#ef4444", date: "Apr 5" },
          ].map((row) => (
            <div key={row.company} style={{ display: "grid", gridTemplateColumns: "2fr 2fr 1fr 1fr", padding: "10px 14px", borderTop: "1px solid #f4f4f5", fontSize: 11, color: "#3f3f46" }}>
              <span style={{ color: "#18181b", fontWeight: 500 }}>{row.company}</span>
              <span>{row.title}</span>
              <span><span style={{ background: row.statusColor + "18", color: row.statusColor, padding: "2px 8px", borderRadius: 100, fontSize: 9, fontWeight: 700 }}>{row.status}</span></span>
              <span style={{ color: "#a1a1aa" }}>{row.date}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ── Extension Popup Mockup ── */
function ExtensionContent() {
  return (
    <div
      style={{
        width: 340,
        height: 480,
        background: "#0a0a1a",
        fontFamily: "'Outfit', sans-serif",
        borderRadius: 14,
        overflow: "hidden",
        border: "1px solid rgba(255,255,255,0.08)",
      }}
    >
      <div style={{ padding: "14px 16px", background: "linear-gradient(135deg,rgba(99,102,241,0.2),rgba(139,92,246,0.1))", borderBottom: "1px solid rgba(255,255,255,0.06)", display: "flex", alignItems: "center", gap: 10 }}>
        <div style={{ width: 24, height: 24, borderRadius: 6, background: "linear-gradient(135deg,#6366f1,#8b5cf6)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 12 }}>✨</div>
        <span style={{ color: "#f0f0ff", fontSize: 14, fontWeight: 600 }}>Job Tracker</span>
      </div>
      <div style={{ padding: 18 }}>
        {[
          { label: "JOB TITLE", value: "Senior React Developer", special: false },
          { label: "COMPANY", value: "Netflix", special: false },
          { label: "LOCATION", value: "Los Gatos, CA", special: false },
          { label: "MATCH SCORE", value: "Highly Eligible (92%)", special: true },
        ].map((field) => (
          <div key={field.label} style={{ marginBottom: 16 }}>
            <div style={{ fontSize: 9, color: "#5a5a7a", fontWeight: 700, letterSpacing: 0.5, marginBottom: 6, fontFamily: "monospace" }}>{field.label}</div>
            <div style={{
              background: field.special ? "rgba(16,185,129,0.05)" : "#050510",
              border: `1px solid ${field.special ? "rgba(16,185,129,0.3)" : "rgba(255,255,255,0.06)"}`,
              borderRadius: 8,
              padding: "10px 12px",
              fontSize: 13,
              color: field.special ? "#34d399" : "#f0f0ff",
              fontWeight: field.special ? 600 : 400,
            }}>{field.value}</div>
          </div>
        ))}
        <button style={{
          width: "100%",
          padding: "12px",
          borderRadius: 8,
          background: "linear-gradient(135deg,#6366f1,#8b5cf6)",
          border: "none",
          color: "#fff",
          fontFamily: "'Outfit',sans-serif",
          fontWeight: 600,
          fontSize: 14,
          marginTop: 8,
          cursor: "pointer",
        }}>Capture Application ✨</button>
      </div>
    </div>
  );
}

/* ── Main Floating Screens Component ── */
export default function FloatingScreens() {
  return (
    <>
      {/* Dashboard — Left */}
      <ScreenPanel
        position={[-3.5, 0.5, -2]}
        rotation={[0, 0.25, 0]}
        glowColor="#6366f1"
        floatSpeed={1.5}
        floatIntensity={0.2}
      >
        <DashboardContent />
      </ScreenPanel>

      {/* Extension — Right front */}
      <ScreenPanel
        position={[3.5, 0.8, 0]}
        rotation={[0, -0.3, 0]}
        scale={0.7}
        glowColor="#8b5cf6"
        floatSpeed={2}
        floatIntensity={0.35}
      >
        <ExtensionContent />
      </ScreenPanel>
    </>
  );
}
