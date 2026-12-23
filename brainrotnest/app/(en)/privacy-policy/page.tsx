import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "Read BrainrotNest's Privacy Policy to understand how we collect, use, and protect your information, including Google Analytics and Google AdSense cookies.",
};

const sections = [
  {
    title: "1. Information We Collect",
    content:
      "BrainrotNest does not require user registration or accounts. We collect anonymous, aggregated usage analytics (pages visited, session duration, device type, browser, and country/region) through Google Analytics. Local game progress and high scores are stored strictly in your browser's localStorage and never leave your device.",
  },
  {
    title: "2. Google AdSense & Third-Party Advertising",
    content:
      "We use Google AdSense to display advertisements on BrainrotNest. Third-party vendors, including Google, use cookies (such as the DoubleClick/AdSense cookie) to serve ads based on a user's prior visits to this website or other websites on the internet. Google's use of advertising cookies enables it and its partners to serve ads to users based on their visit to BrainrotNest and/or other sites across the web.",
  },
  {
    title: "3. Opting Out of Personalized Advertising",
    content:
      "You may opt out of personalized advertising at any time by visiting Google's Ad Settings (https://adssettings.google.com) or by visiting www.aboutads.info/choices. You can also manage or disable cookies through your browser settings, or choose 'Essential Only' on our cookie banner.",
  },
  {
    title: "4. Google Analytics",
    content:
      "We use Google Analytics 4 to measure website traffic and improve game and wiki quality. Google Analytics sets cookies to help analyze how visitors interact with pages. You can opt out of Google Analytics tracking via the Google Analytics Opt-out Browser Add-on.",
  },
  {
    title: "5. GDPR, CCPA & LGPD Privacy Rights",
    content:
      "Visitors from the European Economic Area (EEA), United Kingdom, California, and Brazil (LGPD) have the right to know what personal data is processed, request deletion, and opt out of personalized advertising cookies. Because BrainrotNest does not collect personal profiles or store user accounts, any inquiry regarding data or cookie preferences can be directed to contact@brainrotnest.com.",
  },
  {
    title: "6. Children's Privacy (COPPA)",
    content:
      "BrainrotNest does not knowingly collect personally identifiable information from children under the age of 13. If you believe a child has submitted personal information via email, please contact us immediately so we can remove it.",
  },
  {
    title: "7. Changes to This Policy & Contact",
    content:
      "We may update this Privacy Policy periodically to reflect legal, operational, or advertising policy changes. Any questions about privacy, advertising, or copyright can be sent to contact@brainrotnest.com or through our Contact page.",
  },
];

export default function PrivacyPolicyPage() {
  return (
    <div
      className="min-h-screen py-16 px-4 sm:px-6 lg:px-8"
      style={{ backgroundColor: "var(--color-bg)" }}
    >
      <div className="max-w-3xl mx-auto">
        <div className="mb-12">
          <h1
            className="text-4xl sm:text-5xl font-bold mb-4"
            style={{
              fontFamily: "var(--font-fredoka), cursive",
              color: "var(--color-text)",
            }}
          >
            Privacy <span style={{ color: "#4ade80" }}>Policy</span>
          </h1>
          <p className="text-sm" style={{ color: "var(--color-text-muted)" }}>
            Last updated: December 23, 2026
          </p>
        </div>

        <div
          className="mb-10"
          style={{ borderTop: "1px solid var(--color-border)" }}
        />

        <div className="flex flex-col gap-8">
          {sections.map((section, index) => (
            <section key={index}>
              <h2
                className="text-xl font-bold mb-3"
                style={{
                  fontFamily: "var(--font-fredoka), cursive",
                  color: "var(--color-text)",
                }}
              >
                {section.title}
              </h2>
              <p
                className="text-base leading-relaxed"
                style={{ color: "var(--color-text-muted)" }}
              >
                {section.content}
              </p>
            </section>
          ))}
        </div>

        <div
          className="mt-12 rounded-2xl p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
          style={{
            backgroundColor: "rgba(255,255,255,0.04)",
            border: "1px solid rgba(255,255,255,0.08)",
          }}
        >
          <div>
            <p className="font-semibold mb-1" style={{ color: "var(--color-text)" }}>
              Have questions about this policy?
            </p>
            <p className="text-sm" style={{ color: "var(--color-text-muted)" }}>
              Email contact@brainrotnest.com or use our contact page.
            </p>
          </div>
          <Link
            href="/contact"
            className="shrink-0 px-5 py-2.5 rounded-xl text-sm font-bold transition-opacity duration-200 hover:opacity-80"
            style={{
              backgroundColor: "#4ade80",
              color: "#052e16",
            }}
          >
            Contact Us
          </Link>
        </div>

        <div className="mt-8">
          <Link
            href="/"
            className="text-sm transition-colors duration-200 hover:opacity-80"
            style={{ color: "#4ade80" }}
          >
            ← Back to Home
          </Link>
        </div>
      </div>
    </div>
  );
}
