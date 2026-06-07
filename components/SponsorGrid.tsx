"use client";

import type { FilterTier, Sponsor } from "@/types/sponsor";
import SponsorCard from "./SponsorCard";

interface SponsorGridProps {
  sponsors: Sponsor[];
  search: string;
  activeTier: FilterTier;
  isLoading: boolean;
}

function SkeletonCard() {
  return (
    <div className="rounded-chunky border-cartoon border-border-soft bg-surface-raised p-5 shadow-cartoon shadow-border-soft">
      <div className="mb-4 h-5 w-3/4 animate-shimmer rounded-lg bg-gradient-to-r from-surface via-surface-hover to-surface bg-[length:200%_100%]" />
      <div className="mb-2 h-4 w-1/2 animate-shimmer rounded-lg bg-gradient-to-r from-surface via-surface-hover to-surface bg-[length:200%_100%]" />
      <div className="mt-6 h-6 w-1/3 animate-shimmer rounded-lg bg-gradient-to-r from-surface via-surface-hover to-surface bg-[length:200%_100%]" />
    </div>
  );
}

function EmptyState({ title, description }: { title: string; description: string }) {
  return (
    <div className="col-span-full flex flex-col items-center justify-center rounded-chunky border-cartoon border-dashed border-border bg-surface px-6 py-14 text-center shadow-cartoon shadow-border animate-fade-up">
      <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full border-cartoon border-border bg-surface-hover">
        <svg
          className="h-6 w-6 text-ink-faint"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={2}
          aria-hidden
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M21 21l-4.35-4.35M11 18a7 7 0 100-14 7 7 0 000 14z"
          />
        </svg>
      </div>
      <h3 className="font-display text-xl font-bold text-ink">{title}</h3>
      <p className="mt-2 max-w-sm font-sans text-base text-ink-muted">{description}</p>
    </div>
  );
}

export default function SponsorGrid({
  sponsors,
  search,
  activeTier,
  isLoading,
}: SponsorGridProps) {
  if (isLoading) {
    return (
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 6 }).map((_, i) => (
          <SkeletonCard key={i} />
        ))}
      </div>
    );
  }

  if (sponsors.length === 0) {
    if (search.trim()) {
      return (
        <div className="grid grid-cols-1">
          <EmptyState
            title="No matches found"
            description={`No sponsors match "${search}". Try a different name or clear your search.`}
          />
        </div>
      );
    }

    if (activeTier !== "all") {
      const tierLabel = activeTier.charAt(0).toUpperCase() + activeTier.slice(1);
      return (
        <div className="grid grid-cols-1">
          <EmptyState
            title={`No ${tierLabel} sponsors`}
            description={`There are no sponsors in the ${tierLabel} tier. Select another tier or view all sponsors.`}
          />
        </div>
      );
    }

    return (
      <div className="grid grid-cols-1">
        <EmptyState
          title="No sponsors yet"
          description="Sponsor data hasn't been loaded. Check back soon."
        />
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {sponsors.map((sponsor, index) => (
        <SponsorCard key={sponsor.id} sponsor={sponsor} index={index} />
      ))}
    </div>
  );
}
