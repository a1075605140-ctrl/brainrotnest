import type { Metadata } from "next";
import Link from "next/link";
import SiteShell from "@/components/SiteShell";

export const metadata: Metadata = {
  title: "404 — Page Not Found | BrainrotNest",
  description: "The Italian Brainrot page you were looking for does not exist.",
};

export default function GlobalNotFound() {
  return (
    <SiteShell locale="en">
      <div className="max-w-2xl mx-auto px-4 py-24 text-center flex flex-col items-center gap-6">
        <span style={{ fontSize: 72, lineHeight: 1 }}>🐊</span>
        <h1
          className="text-4xl sm:text-5xl font-bold"
          style={{ fontFamily: "var(--font-fredoka), cursive" }}
        >
          404 — Page Not Found
        </h1>
        <p className="text-base sm:text-lg" style={{ color: "var(--color-text-muted)" }}>
          Bombardiro Crocodilo may have accidentally bombed this URL. Head back to explore our characters, quizzes, and free games!
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3 mt-2">
          <Link
            href="/"
            className="px-6 py-3 rounded-xl font-bold text-sm"
            style={{ backgroundColor: "#4ade80", color: "#052e16" }}
          >
            Back to Home →
          </Link>
          <Link
            href="/games"
            className="px-6 py-3 rounded-xl font-bold text-sm"
            style={{
              backgroundColor: "rgba(255,255,255,0.06)",
              border: "1px solid rgba(255,255,255,0.14)",
              color: "var(--color-text)",
            }}
          >
            Play Free Games
          </Link>
        </div>
      </div>
    </SiteShell>
  );
}
