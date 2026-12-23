"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";

const ADSENSE_CLIENT = "ca-pub-7584380128560013";

export type AdPlacement = "display" | "in-article" | "game-footer" | "sidebar";

const DEFAULT_SLOTS: Record<AdPlacement, string> = {
  display: "7642500800",
  "in-article": "4028202194",
  "game-footer": "7450929112",
  sidebar: "7642500800",
};

const ENV_SLOTS: Record<AdPlacement, string | undefined> = {
  display: process.env.NEXT_PUBLIC_ADSENSE_SLOT_DISPLAY,
  "in-article": process.env.NEXT_PUBLIC_ADSENSE_SLOT_IN_ARTICLE,
  "game-footer": process.env.NEXT_PUBLIC_ADSENSE_SLOT_GAME_FOOTER,
  sidebar: process.env.NEXT_PUBLIC_ADSENSE_SLOT_SIDEBAR,
};

declare global {
  interface Window {
    adsbygoogle?: Record<string, unknown>[];
  }
}

interface AdBannerProps {
  placement?: AdPlacement;
  slot?: string;
  label?: string;
  className?: string;
}

/**
 * Policy-compliant responsive Google AdSense container wired to verified
 * BrainrotNest AdSense ad units (overridable via NEXT_PUBLIC_ADSENSE_SLOT_*).
 * Automatically collapses via CSS when Google returns data-ad-status="unfilled".
 */
export default function AdBanner({
  placement = "display",
  slot,
  label = "Advertisement",
  className = "",
}: AdBannerProps) {
  const pathname = usePathname();
  const slotId = (slot ?? ENV_SLOTS[placement] ?? DEFAULT_SLOTS[placement] ?? "").trim();
  const pushedKeyRef = useRef<string | null>(null);

  const isInArticle = placement === "in-article";

  useEffect(() => {
    if (!slotId) return;
    const key = `${pathname}:${slotId}`;
    if (pushedKeyRef.current === key) return;
    pushedKeyRef.current = key;

    try {
      (window.adsbygoogle = window.adsbygoogle || []).push({});
    } catch {
      // Ignore AdSense push errors (e.g. ad blockers or duplicate mount)
    }
  }, [pathname, slotId]);

  if (!slotId) return null;

  return (
    <aside
      aria-label={label}
      className={`ad-slot-wrapper w-full my-8 flex flex-col items-center ${className}`}
    >
      <span
        className="text-[10px] uppercase tracking-widest mb-1.5 select-none"
        style={{ color: "rgba(255,255,255,0.28)" }}
      >
        {label}
      </span>
      <div
        key={`${pathname}-${slotId}`}
        className="w-full overflow-hidden rounded-xl flex items-center justify-center"
      >
        <ins
          className="adsbygoogle"
          style={{
            display: "block",
            width: "100%",
            textAlign: isInArticle ? "center" : undefined,
          }}
          data-ad-client={ADSENSE_CLIENT}
          data-ad-slot={slotId}
          data-ad-layout={isInArticle ? "in-article" : undefined}
          data-ad-format={isInArticle ? "fluid" : "auto"}
          data-full-width-responsive={isInArticle ? undefined : "true"}
        />
      </div>
    </aside>
  );
}
