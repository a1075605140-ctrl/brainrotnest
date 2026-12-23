import type { Metadata } from "next";
import SiteShell from "@/components/SiteShell";
import { rootHreflangLanguages } from "@/lib/ptBrAlternates";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.brainrotnest.com"),
  title: {
    default: "BrainrotNest — Wiki, Quizzes e Jogos de Italian Brainrot",
    template: "%s | BrainrotNest",
  },
  description:
    "O hub definitivo de Italian Brainrot em português. Explore 21 personagens ilustrados, faça quizzes e jogue 8 jogos grátis no navegador sem baixar nada.",
  keywords: [
    "italian brainrot",
    "brainrot quiz",
    "personagens italian brainrot",
    "jogos brainrot",
    "bombardiro crocodilo",
    "tung tung sahur",
    "tralalero tralala",
    "brr brr patapim",
    "steal a brainrot",
  ],
  authors: [{ name: "BrainrotNest" }],
  creator: "BrainrotNest",
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: "https://www.brainrotnest.com/pt-br",
    siteName: "BrainrotNest",
    title: "BrainrotNest — Wiki, Quizzes e Jogos de Italian Brainrot",
    description: "Explore 21 personagens ilustrados, faça quizzes e jogue 8 jogos grátis de Italian Brainrot.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "BrainrotNest — Wiki, Quizzes e Jogos de Italian Brainrot",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "BrainrotNest — Wiki, Quizzes e Jogos de Italian Brainrot",
    description: "Wiki ilustrada, quizzes e 8 jogos grátis de Italian Brainrot no navegador.",
    images: ["/og-image.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  verification: {
    google: "T8qJj2youiP9Iw8txhcSzKegVNE9oXgbpDMJMrv45iA",
    other: {
      "msvalidate.01": "7C8FE91AE01A883BB72254216E39F7FB",
    },
  },
  alternates: {
    languages: rootHreflangLanguages,
  },
};

export default function PtBrRootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return <SiteShell locale="pt-br">{children}</SiteShell>;
}
