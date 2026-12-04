"use client";

import React, { useState } from "react";
import Image from "next/image";
import { Utensils } from "lucide-react";

interface RecipeImageProps {
  src: string;
  alt: string;
  sizes: string;
  className?: string;
  priority?: boolean;
  compact?: boolean;
}

/**
 * Renders a Next.js Image with an automatic warm gradient + dish icon fallback
 * if the underlying file fails to load, preventing broken alt-text icons.
 */
export default function RecipeImage({
  src,
  alt,
  sizes,
  className = "object-cover",
  priority = false,
  compact = false,
}: RecipeImageProps) {
  const [failedSrc, setFailedSrc] = useState<string | null>(null);
  const hasError = failedSrc === src || !src;

  if (hasError) {
    return (
      <div
        className="absolute inset-0 flex flex-col items-center justify-center bg-gradient-to-br from-rose-100 via-orange-50 to-amber-100 dark:from-neutral-800 dark:via-neutral-850 dark:to-rose-950/40 text-rose-500/80 dark:text-orange-400/80 p-3 text-center select-none"
        role="img"
        aria-label={alt}
      >
        <div
          className={`flex items-center justify-center rounded-2xl bg-white/80 dark:bg-neutral-900/70 shadow-xs border border-rose-200/60 dark:border-neutral-700 ${
            compact ? "h-9 w-9" : "h-12 w-12 mb-2"
          }`}
        >
          <Utensils className={compact ? "h-4 w-4" : "h-6 w-6"} />
        </div>
        {!compact && (
          <span className="text-[11px] font-bold text-neutral-600 dark:text-neutral-300 line-clamp-2 max-w-[180px]">
            {alt}
          </span>
        )}
      </div>
    );
  }

  return (
    <Image
      src={src}
      alt={alt}
      fill
      priority={priority}
      sizes={sizes}
      className={className}
      onError={() => setFailedSrc(src)}
    />
  );
}
