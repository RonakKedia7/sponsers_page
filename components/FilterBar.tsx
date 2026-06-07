"use client";

import gsap from "gsap";
import type { FilterTier } from "@/types/sponsor";

const TIER_OPTIONS: { value: FilterTier; label: string }[] = [
  { value: "all", label: "All" },
  { value: "platinum", label: "Platinum" },
  { value: "gold", label: "Gold" },
  { value: "silver", label: "Silver" },
];

interface FilterBarProps {
  search: string;
  activeTier: FilterTier;
  onSearchChange: (value: string) => void;
  onTierChange: (tier: FilterTier) => void;
}

export default function FilterBar({
  search,
  activeTier,
  onSearchChange,
  onTierChange,
}: FilterBarProps) {
  const handleTierClick = (tier: FilterTier, el: HTMLButtonElement) => {
    gsap.fromTo(el, { scale: 0.96 }, { scale: 1, duration: 0.25, ease: "power2.out" });
    onTierChange(tier);
  };

  return (
    <div className="rounded-chunky border-cartoon border-border bg-surface/80 p-4 shadow-cartoon shadow-border backdrop-blur-sm animate-fade-up [animation-delay:80ms] sm:p-5">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative flex-1 sm:max-w-md">
          <svg
            className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-faint"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2.5}
            aria-hidden
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M21 21l-4.35-4.35M11 18a7 7 0 100-14 7 7 0 000 14z"
            />
          </svg>
          <input
            type="search"
            value={search}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search sponsors by name…"
            className="w-full rounded-card border-cartoon border-border bg-surface-raised py-3 pl-11 pr-4 font-sans text-base text-ink shadow-inset shadow-border-soft placeholder:text-ink-faint transition-all focus:border-accent focus:shadow-cartoon-hover focus:outline-none"
            aria-label="Search sponsors"
          />
        </div>

        <div className="flex flex-wrap gap-2.5" role="group" aria-label="Filter by tier">
          {TIER_OPTIONS.map(({ value, label }) => {
            const isActive = activeTier === value;
            return (
              <button
                key={value}
                type="button"
                onClick={(e) => handleTierClick(value, e.currentTarget)}
                className={`rounded-pill border-cartoon px-4 py-2.5 font-display text-sm font-bold transition-all duration-200 sm:text-base ${
                  isActive
                    ? "border-border bg-accent text-surface shadow-cartoon shadow-border"
                    : "border-border bg-surface-raised text-ink-muted shadow-cartoon shadow-border hover:-translate-y-0.5 hover:bg-surface-hover hover:text-ink hover:shadow-cartoon-hover"
                }`}
                aria-pressed={isActive}
              >
                {label}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
