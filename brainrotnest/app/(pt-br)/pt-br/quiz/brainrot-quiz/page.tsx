import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getQuizBySlugPtBr } from "@/lib/quizData.pt-br";
import QuizGame from "@/app/(en)/quiz/[slug]/QuizGame";
import AdBanner from "@/components/AdBanner";
import { ptBrAlternates } from "@/lib/ptBrAlternates";

const SLUG = "brainrot-quiz";

export async function generateMetadata(): Promise<Metadata> {
  const quiz = getQuizBySlugPtBr(SLUG);
  if (!quiz) return {};
  return {
    title: quiz.seoTitle,
    description: quiz.seoDescription,
    alternates: ptBrAlternates(`quiz/${SLUG}`),
  };
}

export default async function BrainrotQuizPagePtBr() {
  const quiz = getQuizBySlugPtBr(SLUG);
  if (!quiz) notFound();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Quiz",
    name: quiz.title,
    description: quiz.seoDescription,
    educationalUse: "assessment",
    numberOfQuestions: quiz.questions.length,
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <QuizGame quiz={quiz} charactersHref="/pt-br/characters" locale="pt-br" />
      <div className="max-w-4xl mx-auto px-4">
        <AdBanner placement="display" label="Publicidade" />
      </div>
    </>
  );
}
