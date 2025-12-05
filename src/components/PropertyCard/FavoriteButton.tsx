"use client";

import { useState } from "react";
import { Heart } from "lucide-react";
import { cn } from "@/lib/utils";

interface FavoriteButtonProps {
  initialFavorited?: boolean;
  onToggle?: (isFavorited: boolean) => void;
}

export function FavoriteButton({
  initialFavorited = false,
  onToggle,
}: FavoriteButtonProps) {
  const [isFavorited, setIsFavorited] = useState(initialFavorited);

  const handleClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    const newState = !isFavorited;
    setIsFavorited(newState);
    onToggle?.(newState);
  };

  return (
    <button
      onClick={handleClick}
      className="absolute top-3 right-3 z-20 p-2 rounded-full hover:scale-110 transition-transform duration-200"
      aria-label={isFavorited ? "Remove from favorites" : "Add to favorites"}
    >
      <Heart
        className={cn(
          "w-6 h-6 transition-all duration-200",
          isFavorited
            ? "fill-red-500 stroke-red-500"
            : "fill-white/80 stroke-white stroke-2 hover:scale-110"
        )}
      />
    </button>
  );
}
