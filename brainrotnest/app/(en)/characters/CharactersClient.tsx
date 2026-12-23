"use client"

import { useState } from "react"
import Link from "next/link"
import { useSearchParams } from "next/navigation"
import type { Character } from "@/lib/charactersData"
import CharacterAvatar from "@/components/CharacterAvatar"

export default function CharactersClient({ characters }: { characters: Character[] }) {
  const searchParams = useSearchParams()
  const initialQuery = searchParams.get("q") ?? ""
  const [query, setQuery] = useState(initialQuery)

  const filtered = characters.filter((c) => {
    const q = query.trim().toLowerCase()
    if (!q) return true
    return (
      c.name.toLowerCase().includes(q) ||
      c.tagline.toLowerCase().includes(q) ||
      c.personality.some((p) => p.toLowerCase().includes(q))
    )
  })

  return (
    <>
      {/* Search bar */}
      <div className="mb-10">
        <input
          type="text"
          placeholder="🔍  Search characters..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="w-full max-w-lg rounded-2xl px-5 py-3 text-base outline-none transition-all duration-200"
          style={{
            backgroundColor: "rgba(255,255,255,0.06)",
            border: "1px solid rgba(255,255,255,0.12)",
            color: "var(--color-text)",
            fontFamily: "var(--font-nunito), sans-serif",
          }}
        />
      </div>

      {/* Characters grid */}
      {filtered.length === 0 ? (
        <p className="text-center py-16 text-lg" style={{ color: "var(--color-text-muted)" }}>
          No characters found for &ldquo;{query}&rdquo;
        </p>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
          {filtered.map((char) => (
            <CharacterCard key={char.slug} char={char} />
          ))}
        </div>
      )}
    </>
  )
}

function CharacterCard({ char }: { char: Character }) {
  return (
    <Link
      href={`/characters/${char.slug}`}
      className="card-surface rounded-2xl p-4 sm:p-5 flex flex-col gap-3 group"
    >
      <div className="w-full">
        <CharacterAvatar
          slug={char.slug}
          name={char.name}
          emoji={char.emoji}
          size={220}
          className="w-full aspect-square h-auto transition-transform duration-300 group-hover:scale-[1.03]"
        />
      </div>

      <h2
        className="text-lg leading-tight flex items-center gap-1.5"
        style={{ fontFamily: "var(--font-fredoka), cursive" }}
      >
        <span>{char.name}</span>
      </h2>

      <p className="text-xs leading-snug" style={{ color: "var(--color-text-muted)" }}>
        {char.tagline}
      </p>

      <div className="flex flex-wrap gap-1 mt-auto">
        {char.personality.slice(0, 3).map((tag) => (
          <span
            key={tag}
            className="text-xs px-2 py-0.5 rounded-full"
            style={{
              backgroundColor: "rgba(167,139,250,0.18)",
              color: "#c4b5fd",
            }}
          >
            {tag}
          </span>
        ))}
      </div>
    </Link>
  )
}
