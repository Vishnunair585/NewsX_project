"use client";

import { useState } from "react";
import {
  Bot,
  BrainCircuit,
  Cloud,
  Cpu,
  Database,
  FlaskConical,
  ShieldCheck,
  TrendingUp,
  type LucideIcon,
} from "lucide-react";
import { cn } from "@/lib/utils";
import type { Category } from "@/types/news";

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  category?: Category;
  /** Optional aspect-ratio class (e.g. "aspect-[16/10]"). */
  aspectClass?: string;
}

/**
 * An <img> wrapper that:
 *  - prevents layout shift with a fixed aspect ratio
 *  - swaps in a graceful fallback if the asset is missing or invalid
 *  - never silently substitutes an unrelated image
 */
export function SafeImage({
  src,
  alt,
  className,
  category = "Technology",
  aspectClass = "aspect-[16/10]",
}: SafeImageProps) {
  const [errored, setErrored] = useState(false);

  return (
    <div
      className={cn(
        "relative w-full overflow-hidden bg-surface-muted",
        aspectClass,
        className,
      )}
    >
      {errored || !src ? (
        <Fallback category={category} alt={alt} />
      ) : (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={src}
          alt={alt}
          loading="lazy"
          decoding="async"
          onError={() => setErrored(true)}
          className="h-full w-full object-cover"
        />
      )}
    </div>
  );
}

function Fallback({ category, alt }: { category: Category; alt: string }) {
  const storyTitle = alt
    .replace(/^(?:AI|Technology) editorial illustration for:\s*/i, "")
    .trim();
  const Icon = thumbnailIcon(category, storyTitle);
  const palettes = [
    { background: "#f0e5dc", accent: "#d94e40", detail: "#edb58e" },
    { background: "#e5eceb", accent: "#39717a", detail: "#9bc5bd" },
    { background: "#f0ecd9", accent: "#a65a3b", detail: "#e2b87e" },
    { background: "#e9e3ee", accent: "#76538d", detail: "#c5a6d4" },
  ];
  const seed = Array.from(alt).reduce(
    (total, character) => total + character.charCodeAt(0),
    0,
  );
  const palette = palettes[seed % palettes.length];

  return (
    <div
      role="img"
      aria-label={`${category} editorial illustration${storyTitle ? ` for ${storyTitle}` : ""}`}
      className="relative flex h-full w-full items-center justify-center overflow-hidden"
      style={{ backgroundColor: palette.background }}
    >
      <svg
        viewBox="0 0 640 360"
        preserveAspectRatio="xMidYMid slice"
        className="absolute inset-0 h-full w-full"
        aria-hidden="true"
      >
        <path
          d={`M0 ${210 + (seed % 70)}C130 ${100 + (seed % 80)} 235 ${290 - (seed % 60)} 365 ${180 + (seed % 50)}S540 ${90 + (seed % 90)} 640 ${145 + (seed % 60)}V360H0Z`}
          fill={palette.detail}
          opacity="0.72"
        />
        <circle
          cx={470 + (seed % 90)}
          cy={70 + (seed % 65)}
          r={70 + (seed % 45)}
          fill={palette.accent}
          opacity="0.14"
        />
        <circle
          cx={120 + (seed % 100)}
          cy={250 - (seed % 80)}
          r={110 + (seed % 35)}
          fill="none"
          stroke={palette.accent}
          strokeWidth="1.5"
          opacity="0.28"
        />
        <path
          d="M0 64H640M0 104H640M0 144H640M0 184H640M0 224H640M0 264H640M0 304H640M80 0V360M160 0V360M240 0V360M320 0V360M400 0V360M480 0V360M560 0V360"
          stroke={palette.accent}
          strokeWidth="1"
          opacity="0.08"
        />
      </svg>
      <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/5 to-white/10" />
      <div
        className="relative mb-8 flex h-24 w-24 items-center justify-center rounded-full border bg-white/70 shadow-card backdrop-blur"
        style={{
          color: palette.accent,
          borderColor: `${palette.accent}55`,
        }}
        aria-hidden="true"
      >
        <Icon className="h-12 w-12" strokeWidth={1.4} />
      </div>
      <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5">
        <span className="mb-2 inline-flex items-center gap-2 rounded-full border border-white/35 bg-white/80 px-2.5 py-1 text-[9px] font-bold uppercase tracking-[0.16em] text-[#1E1D1B] backdrop-blur">
          <Icon className="h-3 w-3" aria-hidden="true" />
          {category} · NewsX
        </span>
        {storyTitle ? (
          <p className="line-clamp-2 max-w-xl font-editorial text-base leading-tight text-white drop-shadow sm:text-lg">
            {storyTitle}
          </p>
        ) : null}
      </div>
    </div>
  );
}

function thumbnailIcon(category: Category, title: string): LucideIcon {
  if (/\b(breach|cyber|hack|security|vulnerabilit|phishing)\b/i.test(title)) {
    return ShieldCheck;
  }
  if (/\b(robot|robotics|driverless|autonomous|self-driving)\b/i.test(title)) {
    return Bot;
  }
  if (/\b(chip|gpu|semiconductor|silicon|processor)\b/i.test(title)) {
    return Cpu;
  }
  if (/\b(cloud|data cent(?:er|re)|outage|server)\b/i.test(title)) {
    return Cloud;
  }
  if (/\b(fund|raises?|valuation|investment|startup|acquisition)\b/i.test(title)) {
    return TrendingUp;
  }
  if (/\b(research|study|scientist|paper|experiment)\b/i.test(title)) {
    return FlaskConical;
  }
  if (/\b(database|data|storage|analytics)\b/i.test(title)) {
    return Database;
  }
  return category === "AI" ? BrainCircuit : Cpu;
}