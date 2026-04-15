import type { Metadata } from "next";
import { Outfit, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Job Tracker 3D — Your Job Search, Supercharged",
  description:
    "The AI-powered Chrome Extension that auto-captures job applications, generates tailored resumes, and keeps your job search organized in one beautiful 3D dashboard.",
  openGraph: {
    title: "Job Tracker 3D — Your Job Search, Supercharged",
    description:
      "Auto-capture jobs from any website. AI-powered resume generation. Beautiful 3D dashboard.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${outfit.variable} ${jetbrains.variable}`}>
      <body>{children}</body>
    </html>
  );
}
