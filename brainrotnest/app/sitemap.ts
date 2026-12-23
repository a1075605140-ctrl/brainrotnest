import type { MetadataRoute } from "next";
import { blogPosts } from "@/lib/blogData";
import { getAllCharacterSlugs } from "@/lib/charactersData";
import { getAllGameSlugs } from "@/lib/gamesData";
import { getAllQuizSlugs } from "@/lib/quizData";

const BASE_URL = "https://www.brainrotnest.com";
const SITE_UPDATED = new Date("2026-12-23T00:00:00.000Z");

/** Build reciprocal hreflang alternates for a paired en/pt-br URL. */
function hreflangPair(enUrl: string, ptUrl: string) {
  return {
    alternates: {
      languages: {
        en: enUrl,
        "pt-BR": ptUrl,
        "x-default": enUrl,
      },
    },
  };
}

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutesWithPtBr: MetadataRoute.Sitemap = [
    {
      url: BASE_URL,
      lastModified: SITE_UPDATED,
      changeFrequency: "weekly",
      priority: 1.0,
      ...hreflangPair(BASE_URL, `${BASE_URL}/pt-br`),
    },
    {
      url: `${BASE_URL}/quiz`,
      lastModified: SITE_UPDATED,
      changeFrequency: "weekly",
      priority: 0.9,
      ...hreflangPair(`${BASE_URL}/quiz`, `${BASE_URL}/pt-br/quiz`),
    },
    {
      url: `${BASE_URL}/characters`,
      lastModified: SITE_UPDATED,
      changeFrequency: "weekly",
      priority: 0.9,
      ...hreflangPair(`${BASE_URL}/characters`, `${BASE_URL}/pt-br/characters`),
    },
    {
      url: `${BASE_URL}/games`,
      lastModified: SITE_UPDATED,
      changeFrequency: "weekly",
      priority: 0.9,
      ...hreflangPair(`${BASE_URL}/games`, `${BASE_URL}/pt-br/games`),
    },
    {
      url: `${BASE_URL}/blog`,
      lastModified: SITE_UPDATED,
      changeFrequency: "weekly",
      priority: 0.9,
      ...hreflangPair(`${BASE_URL}/blog`, `${BASE_URL}/pt-br/blog`),
    },
  ];

  const staticRoutesEnOnly: MetadataRoute.Sitemap = [
    {
      url: `${BASE_URL}/about`,
      lastModified: SITE_UPDATED,
      changeFrequency: "monthly",
      priority: 0.5,
    },
    {
      url: `${BASE_URL}/privacy-policy`,
      lastModified: SITE_UPDATED,
      changeFrequency: "monthly",
      priority: 0.3,
    },
    {
      url: `${BASE_URL}/contact`,
      lastModified: SITE_UPDATED,
      changeFrequency: "monthly",
      priority: 0.3,
    },
    {
      url: `${BASE_URL}/italian-brainrot-name-generator`,
      lastModified: SITE_UPDATED,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${BASE_URL}/brainrot-translator`,
      lastModified: SITE_UPDATED,
      changeFrequency: "monthly",
      priority: 0.9,
    },
  ];

  const quizRoutes: MetadataRoute.Sitemap = getAllQuizSlugs().map((slug) => ({
    url: `${BASE_URL}/quiz/${slug}`,
    lastModified: SITE_UPDATED,
    changeFrequency: "monthly",
    priority: 0.8,
    ...hreflangPair(`${BASE_URL}/quiz/${slug}`, `${BASE_URL}/pt-br/quiz/${slug}`),
  }));

  const characterRoutes: MetadataRoute.Sitemap = getAllCharacterSlugs().map((slug) => ({
    url: `${BASE_URL}/characters/${slug}`,
    lastModified: SITE_UPDATED,
    changeFrequency: "monthly",
    priority: 0.8,
    ...hreflangPair(`${BASE_URL}/characters/${slug}`, `${BASE_URL}/pt-br/characters/${slug}`),
  }));

  const gameRoutes: MetadataRoute.Sitemap = getAllGameSlugs().map((slug) => ({
    url: `${BASE_URL}/games/${slug}`,
    lastModified: SITE_UPDATED,
    changeFrequency: "monthly",
    priority: 0.8,
    ...hreflangPair(`${BASE_URL}/games/${slug}`, `${BASE_URL}/pt-br/games/${slug}`),
  }));

  const blogRoutes: MetadataRoute.Sitemap = blogPosts.map((post) => ({
    url: `${BASE_URL}/blog/${post.slug}`,
    lastModified: new Date(`${post.publishDate}T00:00:00.000Z`),
    changeFrequency: "monthly",
    priority: 0.8,
    ...hreflangPair(`${BASE_URL}/blog/${post.slug}`, `${BASE_URL}/pt-br/blog/${post.slug}`),
  }));

  const englishEntries: MetadataRoute.Sitemap = [
    ...staticRoutesWithPtBr,
    ...staticRoutesEnOnly,
    ...quizRoutes,
    ...characterRoutes,
    ...gameRoutes,
    ...blogRoutes,
  ];

  const ptBrEntries: MetadataRoute.Sitemap = [
    ...staticRoutesWithPtBr,
    ...quizRoutes,
    ...characterRoutes,
    ...gameRoutes,
    ...blogRoutes,
  ].map((entry) => {
    const pathname = new URL(entry.url).pathname;
    const normalized =
      pathname.length > 1 && pathname.endsWith("/")
        ? pathname.slice(0, -1)
        : pathname;
    const ptPath = normalized === "/" ? "/pt-br" : `/pt-br${normalized}`;
    const ptUrl = `${BASE_URL}${ptPath}`;
    const enUrl = entry.url;
    return {
      url: ptUrl,
      lastModified: entry.lastModified,
      changeFrequency: entry.changeFrequency,
      priority: entry.priority,
      ...hreflangPair(enUrl, ptUrl),
    };
  });

  return [...englishEntries, ...ptBrEntries];
}
