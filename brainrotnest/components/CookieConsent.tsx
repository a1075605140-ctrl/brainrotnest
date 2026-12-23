"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

const CONSENT_KEY = "brainrotnest_cookie_consent_v1";

export default function CookieConsent({
  locale = "en",
}: {
  locale?: "en" | "pt-br";
}) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(CONSENT_KEY);
      if (!saved) {
        const timer = window.setTimeout(() => setVisible(true), 600);
        return () => window.clearTimeout(timer);
      }
    } catch {
      // Ignore storage access failures in private browsing modes
    }
  }, []);

  function respond(choice: "accepted" | "essential") {
    try {
      window.localStorage.setItem(CONSENT_KEY, choice);
    } catch {
      // Ignore storage access failures
    }
    setVisible(false);
  }

  if (!visible) return null;

  const isPt = locale === "pt-br";

  return (
    <div
      role="dialog"
      aria-label={isPt ? "Aviso de cookies" : "Cookie consent"}
      className="fixed bottom-4 left-4 right-4 z-[90] max-w-2xl mx-auto rounded-2xl p-4 sm:p-5 shadow-2xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
      style={{
        backgroundColor: "rgba(18,18,34,0.96)",
        border: "1px solid rgba(255,255,255,0.14)",
        backdropFilter: "blur(14px)",
        WebkitBackdropFilter: "blur(14px)",
      }}
    >
      <p className="text-xs sm:text-sm leading-relaxed" style={{ color: "rgba(255,255,255,0.78)" }}>
        {isPt ? (
          <>
            Usamos cookies (incluindo Google Analytics e Google AdSense) para melhorar sua experiência e exibir anúncios relevantes. Consulte nossa{" "}
            <Link href="/privacy-policy" className="underline font-semibold" style={{ color: "#4ade80" }}>
              Política de Privacidade
            </Link>
            .
          </>
        ) : (
          <>
            We use cookies (including Google Analytics and Google AdSense) to improve your experience and serve relevant ads. Read our{" "}
            <Link href="/privacy-policy" className="underline font-semibold" style={{ color: "#4ade80" }}>
              Privacy Policy
            </Link>
            .
          </>
        )}
      </p>
      <div className="flex items-center gap-2 shrink-0 self-end sm:self-center">
        <button
          type="button"
          onClick={() => respond("essential")}
          className="px-3.5 py-2 rounded-xl text-xs font-semibold cursor-pointer transition-opacity hover:opacity-80"
          style={{
            backgroundColor: "rgba(255,255,255,0.06)",
            color: "rgba(255,255,255,0.75)",
            border: "1px solid rgba(255,255,255,0.12)",
          }}
        >
          {isPt ? "Essenciais" : "Essential Only"}
        </button>
        <button
          type="button"
          onClick={() => respond("accepted")}
          className="px-4 py-2 rounded-xl text-xs font-extrabold cursor-pointer transition-opacity hover:opacity-90"
          style={{
            backgroundColor: "#4ade80",
            color: "#052e16",
          }}
        >
          {isPt ? "Aceitar" : "Accept All"}
        </button>
      </div>
    </div>
  );
}
