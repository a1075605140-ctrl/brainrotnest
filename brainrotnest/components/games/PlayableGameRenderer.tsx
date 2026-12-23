"use client";

import dynamic from "next/dynamic";

const loadingFallback = () => (
  <div
    className="w-full rounded-2xl flex items-center justify-center animate-pulse"
    style={{
      minHeight: 420,
      backgroundColor: "rgba(255,255,255,0.03)",
      border: "1px solid rgba(74,222,128,0.18)",
      color: "rgba(255,255,255,0.5)",
    }}
  >
    Loading game...
  </div>
);

const BrainrotClickerGame = dynamic(() => import("./BrainrotClickerGame"), { ssr: false, loading: loadingFallback });
const StealBrainrotGame = dynamic(() => import("./StealBrainrotGame"), { ssr: false, loading: loadingFallback });
const BrainrotMergeGame = dynamic(() => import("./BrainrotMergeGame"), { ssr: false, loading: loadingFallback });
const BrainrotMemoryGame = dynamic(() => import("./BrainrotMemoryGame"), { ssr: false, loading: loadingFallback });
const BrainrotCraftGame = dynamic(() => import("./BrainrotCraftGame"), { ssr: false, loading: loadingFallback });
const BrainrotIdleGame = dynamic(() => import("./BrainrotIdleGame"), { ssr: false, loading: loadingFallback });
const BrainrotTowerGame = dynamic(() => import("./BrainrotTowerGame"), { ssr: false, loading: loadingFallback });
const BrainrotQuizGame = dynamic(() => import("./BrainrotQuizGame"), { ssr: false, loading: loadingFallback });

export default function PlayableGameRenderer({ slug }: { slug: string }) {
  switch (slug) {
    case "brainrot-clicker":
      return (
        <div
          className="w-full rounded-2xl overflow-hidden"
          style={{
            height: "clamp(540px, 78vh, 760px)",
            border: "1px solid rgba(74,222,128,0.2)",
          }}
        >
          <BrainrotClickerGame />
        </div>
      );
    case "steal-a-brainrot-online":
      return <StealBrainrotGame />;
    case "brainrot-merge":
      return <BrainrotMergeGame />;
    case "brainrot-puzzle":
      return <BrainrotMemoryGame />;
    case "brainrot-craft":
      return <BrainrotCraftGame />;
    case "brainrot-idle":
      return <BrainrotIdleGame />;
    case "brainrot-tower":
      return <BrainrotTowerGame />;
    case "brainrot-quiz-game":
      return <BrainrotQuizGame />;
    default:
      return null;
  }
}
