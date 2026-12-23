import { Fredoka, Nunito } from "next/font/google";
import "@/app/globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import GoogleAnalytics from "@/components/GoogleAnalytics";
import CookieConsent from "@/components/CookieConsent";

const fredokaOne = Fredoka({
  weight: ["400", "600"],
  subsets: ["latin"],
  variable: "--font-fredoka",
});

const nunito = Nunito({
  subsets: ["latin"],
  variable: "--font-nunito",
});

export default function SiteShell({
  locale,
  children,
}: {
  locale: "en" | "pt-br";
  children: React.ReactNode;
}) {
  const gaId = process.env.NEXT_PUBLIC_GA_ID;
  const htmlLang = locale === "pt-br" ? "pt-BR" : "en";

  return (
    <html lang={htmlLang} className={`${fredokaOne.variable} ${nunito.variable}`}>
      {/* eslint-disable-next-line @next/next/no-head-element */}
      <head>
        <script
          async
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-7584380128560013"
          crossOrigin="anonymous"
        />
      </head>
      <body
        className="min-h-screen flex flex-col antialiased"
        style={{
          backgroundColor: "var(--color-bg)",
          color: "var(--color-text)",
          fontFamily: "var(--font-nunito), sans-serif",
        }}
      >
        {gaId && <GoogleAnalytics gaId={gaId} />}
        <Header locale={locale} />
        <main className="flex-1">{children}</main>
        <Footer locale={locale} />
        <CookieConsent locale={locale} />
      </body>
    </html>
  );
}
