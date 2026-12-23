import type { Metadata } from "next";
import SiteShell from "@/components/SiteShell";
import { rootHreflangLanguages } from "@/lib/ptBrAlternates";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.brainrotnest.com"),
  title: {
    default: "BrainrotNest — Italian Brainrot Wiki, Quiz & Games",
    template: "%s | BrainrotNest",
  },
  description:
    "The ultimate Italian Brainrot hub. Take quizzes, explore 21 illustrated characters, and play 8 free browser games featuring Bombardiro Crocodilo, Tralalero Tralala, Tung Tung Sahur and more.",
  keywords: [
    "italian brainrot",
    "brainrot quiz",
    "italian brainrot characters",
    "brainrot games",
    "bombardiro crocodilo",
    "tung tung sahur",
    "brainrot translator",
    "italian brainrot language",
    "brainrot text generator",
    "tralalero tralala",
    "brr brr patapim",
    "italian brainrot name generator",
  ],
  authors: [{ name: "BrainrotNest" }],
  creator: "BrainrotNest",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://www.brainrotnest.com",
    siteName: "BrainrotNest",
    title: "BrainrotNest — Italian Brainrot Wiki, Quiz & Games",
    description: "The ultimate Italian Brainrot hub. Illustrated character wiki, quizzes, and 8 free browser games.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "BrainrotNest — Italian Brainrot Wiki, Quiz & Free Games",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "BrainrotNest — Italian Brainrot Wiki, Quiz & Games",
    description: "The ultimate Italian Brainrot hub. Illustrated wiki, quizzes & 8 free browser games.",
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

export default function EnglishRootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return <SiteShell locale="en">{children}</SiteShell>;
}
