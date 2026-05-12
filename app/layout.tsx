import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "FormAI – AI Workout Form Analyzer",
  description: "AI analyzes your workout form from phone videos. Get real-time posture feedback and track improvement over time."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="66cb4c09-1e2e-429d-a9f4-0fb39371ee16"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  );
}
