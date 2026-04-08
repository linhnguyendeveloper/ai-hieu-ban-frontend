"use client";

import Link from "next/link";
import { MessageCircle } from "lucide-react";
import { cn } from "@/lib/utils";
import type { Character } from "@/lib/hooks/use-api";

export function CharacterCard({ character }: { character: Character }) {
  const isFemale = character.gender === "female";

  return (
    <Link href={`/tro-chuyen/${character.id}`} className="block group">
      <div
        className={cn(
          "relative overflow-hidden rounded-2xl border-2 transition-all duration-300",
          "hover:shadow-xl hover:scale-[1.03] hover:-translate-y-1 cursor-pointer",
          isFemale
            ? "border-pink-200/60 dark:border-pink-800/40"
            : "border-blue-200/60 dark:border-blue-800/40"
        )}
      >
        {/* Image container — takes up most of the card */}
        <div className="relative aspect-[3/4] overflow-hidden">
          <img
            src={character.avatarUrl}
            alt={character.name}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
          />

          {/* Gradient overlay at bottom for text readability */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />

          {/* Gender badge — top right */}
          <span
            className={cn(
              "absolute top-3 right-3 px-2.5 py-0.5 rounded-full text-xs font-semibold backdrop-blur-sm",
              isFemale
                ? "bg-pink-500/80 text-white"
                : "bg-blue-500/80 text-white"
            )}
          >
            {isFemale ? "Nữ" : "Nam"}
          </span>

          {/* Character info — overlaid at bottom */}
          <div className="absolute bottom-0 left-0 right-0 p-4">
            <h3 className="text-lg font-bold text-white drop-shadow-md truncate">
              {character.name}
            </h3>
            <p className="text-sm text-white/80 line-clamp-2 mt-1 leading-snug drop-shadow-sm">
              {character.tagline}
            </p>
            <div className="flex items-center gap-1.5 mt-2 text-xs text-white/70">
              <MessageCircle className="h-3.5 w-3.5" />
              <span>{character.chatCount.toLocaleString("vi-VN")} cuộc trò chuyện</span>
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
}
