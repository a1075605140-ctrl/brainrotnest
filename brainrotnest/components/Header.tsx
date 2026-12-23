"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";

type Locale = "en" | "pt-br";

const EN_NAV_LINKS = [
  { href: "/quiz", label: "Quiz" },
  { href: "/characters", label: "Characters" },
  { href: "/games", label: "Games" },
  { href: "/brainrot-translator", label: "Translator" },
  { href: "/italian-brainrot-name-generator", label: "Name Gen" },
  { href: "/blog", label: "Blog" },
];

const PT_NAV_LINKS = [
  { href: "/pt-br/quiz", label: "Quizzes" },
  { href: "/pt-br/characters", label: "Personagens" },
  { href: "/pt-br/games", label: "Jogos" },
  { href: "/pt-br/blog", label: "Blog" },
  { href: "/brainrot-translator", label: "Tradutor" },
];

const PAIRED_PREFIXES = ["/quiz", "/characters", "/games", "/blog"];

function getCounterpartHref(pathname: string, locale: Locale): string {
  const clean = pathname.length > 1 && pathname.endsWith("/") ? pathname.slice(0, -1) : pathname;
  if (locale === "pt-br") {
    if (clean === "/pt-br") return "/";
    if (clean.startsWith("/pt-br/")) return clean.slice("/pt-br".length) || "/";
    return "/";
  }
  if (clean === "/") return "/pt-br";
  if (PAIRED_PREFIXES.some((prefix) => clean === prefix || clean.startsWith(`${prefix}/`))) {
    return `/pt-br${clean}`;
  }
  return "/pt-br";
}

export default function Header({ locale = "en" }: { locale?: Locale }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname() || (locale === "pt-br" ? "/pt-br" : "/");

  const isPt = locale === "pt-br";
  const homeHref = isPt ? "/pt-br" : "/";
  const navLinks = isPt ? PT_NAV_LINKS : EN_NAV_LINKS;
  const switchHref = getCounterpartHref(pathname, locale);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <>
      <header
        className="sticky top-0 z-50 w-full"
        style={{
          backgroundColor: "rgba(14,14,26,0.92)",
          backdropFilter: "blur(12px)",
          WebkitBackdropFilter: "blur(12px)",
          borderBottom: "1px solid rgba(255,255,255,0.08)",
        }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-3">
          {/* Logo */}
          <Link
            href={homeHref}
            className="flex items-center gap-1 select-none shrink-0"
            onClick={() => setMobileOpen(false)}
          >
            <span
              style={{
                fontFamily: "var(--font-fredoka), cursive",
                fontSize: "1.6rem",
                color: "#ffffff",
                letterSpacing: "0.02em",
              }}
            >
              Brainrot
            </span>
            <span
              style={{
                fontFamily: "var(--font-fredoka), cursive",
                fontSize: "1.6rem",
                color: "var(--color-accent-red)",
                letterSpacing: "0.02em",
              }}
            >
              Nest
            </span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-1" aria-label={isPt ? "Navegação principal" : "Main navigation"}>
            {navLinks.map((link) => {
              const isActive =
                pathname === link.href ||
                (link.href !== "/" && link.href !== "/pt-br" && pathname.startsWith(`${link.href}/`));
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className="px-3.5 py-2 rounded-lg text-sm font-semibold transition-all duration-200 hover:text-white hover:bg-white/[0.06]"
                  style={{
                    color: isActive ? "var(--color-text)" : "var(--color-text-muted)",
                    fontFamily: "var(--font-nunito), sans-serif",
                    backgroundColor: isActive ? "rgba(255,255,255,0.07)" : "transparent",
                    border: isActive ? "1px solid rgba(255,255,255,0.14)" : "1px solid transparent",
                  }}
                >
                  {link.label}
                </Link>
              );
            })}

            {/* Language Switcher */}
            <a
              href={switchHref}
              className="ml-2 px-3 py-1.5 rounded-lg text-xs font-bold transition-all duration-200 hover:opacity-90"
              style={{
                backgroundColor: "rgba(255,255,255,0.06)",
                border: "1px solid rgba(255,255,255,0.14)",
                color: "var(--color-text)",
              }}
              title={isPt ? "Switch to English" : "Mudar para Português (BR)"}
            >
              {isPt ? "🇺🇸 EN" : "🇧🇷 PT-BR"}
            </a>
          </nav>

          {/* Mobile right controls */}
          <div className="flex md:hidden items-center gap-2">
            <a
              href={switchHref}
              className="px-2.5 py-1.5 rounded-lg text-xs font-bold"
              style={{
                backgroundColor: "rgba(255,255,255,0.06)",
                border: "1px solid rgba(255,255,255,0.12)",
                color: "var(--color-text)",
              }}
            >
              {isPt ? "🇺🇸 EN" : "🇧🇷 PT"}
            </a>
            <button
              className="flex flex-col justify-center items-center w-10 h-10 gap-1.5 rounded-lg transition-colors"
              onClick={() => setMobileOpen(true)}
              aria-label={isPt ? "Abrir menu" : "Open menu"}
              aria-expanded={mobileOpen}
              style={{
                backgroundColor: "rgba(255,255,255,0.05)",
                border: "1px solid rgba(255,255,255,0.08)",
              }}
            >
              <span className="block w-5 h-0.5 rounded" style={{ backgroundColor: "var(--color-text)" }} />
              <span className="block w-5 h-0.5 rounded" style={{ backgroundColor: "var(--color-text)" }} />
              <span className="block w-4 h-0.5 rounded" style={{ backgroundColor: "var(--color-text)" }} />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Fullscreen Overlay Nav */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-[100] flex flex-col md:hidden"
          style={{
            backgroundColor: "rgba(14,14,26,0.98)",
            backdropFilter: "blur(16px)",
            WebkitBackdropFilter: "blur(16px)",
          }}
        >
          <div className="flex items-center justify-between px-6 h-16">
            <Link
              href={homeHref}
              onClick={() => setMobileOpen(false)}
              className="flex items-center gap-1 select-none"
            >
              <span style={{ fontFamily: "var(--font-fredoka), cursive", fontSize: "1.6rem", color: "#ffffff" }}>
                Brainrot
              </span>
              <span style={{ fontFamily: "var(--font-fredoka), cursive", fontSize: "1.6rem", color: "var(--color-accent-red)" }}>
                Nest
              </span>
            </Link>

            <button
              onClick={() => setMobileOpen(false)}
              aria-label={isPt ? "Fechar menu" : "Close menu"}
              className="flex items-center justify-center w-10 h-10 rounded-lg transition-colors"
              style={{
                backgroundColor: "rgba(255,255,255,0.06)",
                border: "1px solid rgba(255,255,255,0.1)",
                color: "var(--color-text)",
              }}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            </button>
          </div>

          <nav className="flex-1 flex flex-col items-center justify-center gap-3 px-6">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="w-full max-w-xs text-center py-3.5 rounded-2xl text-2xl font-bold transition-all duration-200 active:scale-95"
                style={{
                  fontFamily: "var(--font-fredoka), cursive",
                  color: "var(--color-text)",
                  backgroundColor: "rgba(255,255,255,0.04)",
                  border: "1px solid rgba(255,255,255,0.08)",
                }}
              >
                {link.label}
              </Link>
            ))}
            <a
              href={switchHref}
              onClick={() => setMobileOpen(false)}
              className="mt-2 px-6 py-2.5 rounded-xl text-sm font-bold"
              style={{
                backgroundColor: "rgba(74,222,128,0.12)",
                border: "1px solid rgba(74,222,128,0.3)",
                color: "#4ade80",
              }}
            >
              {isPt ? "🇺🇸 Switch to English" : "🇧🇷 Versão em Português"}
            </a>
          </nav>

          <div className="px-6 pb-8 text-center">
            <p className="text-xs" style={{ color: "var(--color-text-muted)" }}>
              {isPt ? "O Hub Definitivo de Italian Brainrot" : "The Ultimate Italian Brainrot Hub"}
            </p>
          </div>
        </div>
      )}
    </>
  );
}
