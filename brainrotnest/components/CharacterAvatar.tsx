import Image from "next/image";
import { getCharacterImage } from "@/lib/characterImages";

interface CharacterAvatarProps {
  slug: string;
  name: string;
  emoji: string;
  size?: number;
  className?: string;
  priority?: boolean;
}

export default function CharacterAvatar({
  slug,
  name,
  emoji,
  size = 96,
  className = "",
  priority = false,
}: CharacterAvatarProps) {
  const src = getCharacterImage(slug);

  if (!src) {
    return (
      <span
        className={`inline-flex items-center justify-center rounded-2xl select-none ${className}`}
        style={{
          width: size,
          height: size,
          fontSize: Math.round(size * 0.56),
          backgroundColor: "rgba(255,255,255,0.05)",
          border: "1px solid rgba(255,255,255,0.1)",
        }}
        role="img"
        aria-label={name}
      >
        {emoji}
      </span>
    );
  }

  return (
    <div
      className={`relative overflow-hidden rounded-2xl shrink-0 ${className}`}
      style={{
        width: size,
        height: size,
        backgroundColor: "rgba(14,14,26,0.9)",
        border: "1px solid rgba(255,255,255,0.14)",
        boxShadow: "0 8px 24px rgba(0,0,0,0.35)",
      }}
    >
      <Image
        src={src}
        alt={`${name} — Italian Brainrot character illustration`}
        width={size}
        height={size}
        sizes={`${size}px`}
        priority={priority}
        className="w-full h-full object-cover"
      />
    </div>
  );
}
