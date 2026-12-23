import Link from "next/link";

const EN_MAIN_LINKS = [
  { href: "/quiz", label: "Quiz" },
  { href: "/characters", label: "Characters" },
  { href: "/games", label: "Games" },
  { href: "/brainrot-translator", label: "Translator" },
  { href: "/italian-brainrot-name-generator", label: "Name Generator" },
  { href: "/blog", label: "Blog" },
];

const PT_MAIN_LINKS = [
  { href: "/pt-br/quiz", label: "Quizzes" },
  { href: "/pt-br/characters", label: "Personagens" },
  { href: "/pt-br/games", label: "Jogos" },
  { href: "/pt-br/blog", label: "Blog" },
  { href: "/brainrot-translator", label: "Tradutor" },
  { href: "/italian-brainrot-name-generator", label: "Gerador de Nomes" },
];

const EN_LEGAL_LINKS = [
  { href: "/about", label: "About" },
  { href: "/privacy-policy", label: "Privacy Policy" },
  { href: "/contact", label: "Contact" },
];

const PT_LEGAL_LINKS = [
  { href: "/about", label: "Sobre" },
  { href: "/privacy-policy", label: "Política de Privacidade" },
  { href: "/contact", label: "Contato" },
];

export default function Footer({ locale = "en" }: { locale?: "en" | "pt-br" }) {
  const isPt = locale === "pt-br";
  const mainLinks = isPt ? PT_MAIN_LINKS : EN_MAIN_LINKS;
  const legalLinks = isPt ? PT_LEGAL_LINKS : EN_LEGAL_LINKS;

  return (
    <footer
      className="w-full py-8 mt-auto"
      style={{ borderTop: "1px solid var(--color-border)" }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col items-center gap-4">
        {/* Main nav links */}
        <nav className="flex flex-wrap items-center justify-center gap-6" aria-label={isPt ? "Links principais" : "Footer links"}>
          {mainLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm transition-colors duration-200 hover:text-white"
              style={{ color: "rgba(255,255,255,0.45)" }}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Legal & language links */}
        <nav className="flex flex-wrap items-center justify-center gap-4" aria-label={isPt ? "Links legais" : "Legal links"}>
          {legalLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-xs transition-colors duration-200 hover:text-white"
              style={{ color: "rgba(255,255,255,0.32)" }}
            >
              {link.label}
            </Link>
          ))}
          <span style={{ color: "rgba(255,255,255,0.18)" }}>·</span>
          <a
            href={isPt ? "/" : "/pt-br"}
            className="text-xs transition-colors duration-200 hover:text-white"
            style={{ color: "rgba(74,222,128,0.75)" }}
          >
            {isPt ? "🇺🇸 English Version" : "🇧🇷 Português (Brasil)"}
          </a>
        </nav>

        <p className="text-xs sm:text-sm text-center" style={{ color: "rgba(255,255,255,0.28)" }}>
          © 2026 BrainrotNest. {isPt ? "Todos os direitos reservados." : "All rights reserved."}
        </p>
      </div>
    </footer>
  );
}
