"use client";

import { useEffect, useMemo, useState } from "react";
import sponsorsData from "@/data/sponsors.json";
import type { FilterTier, Sponsor } from "@/types/sponsor";
import StatCard from "./StatCard";
import FilterBar from "./FilterBar";
import SponsorGrid from "./SponsorGrid";

export default function SponsorDashboard() {
  const [sponsors, setSponsors] = useState<Sponsor[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [search, setSearch] = useState("");
  const [activeTier, setActiveTier] = useState<FilterTier>("all");

  useEffect(() => {
    let cancelled = false;

    async function loadSponsors() {
      try {
        const response = await fetch("/sponsors.json");
        if (!response.ok) throw new Error(`Failed to load sponsors (${response.status})`);
        const data: Sponsor[] = await response.json();
        if (!cancelled) setSponsors(data);
      } catch {
        if (!cancelled) setSponsors(sponsorsData as Sponsor[]);
      } finally {
        if (!cancelled) setIsLoading(false);
      }
    }

    loadSponsors();
    return () => {
      cancelled = true;
    };
  }, []);

  const filteredSponsors = useMemo(() => {
    const query = search.trim().toLowerCase();

    return sponsors.filter((sponsor) => {
      const matchesSearch = !query || sponsor.name.toLowerCase().includes(query);
      const matchesTier = activeTier === "all" || sponsor.tier === activeTier;
      return matchesSearch && matchesTier;
    });
  }, [sponsors, search, activeTier]);

  const totalFunds = useMemo(
    () => filteredSponsors.reduce((sum, s) => sum + s.amount, 0),
    [filteredSponsors]
  );

  if (error) {
    return (
      <div className="flex flex-col items-center justify-center rounded-chunky border-cartoon border-danger bg-surface-raised px-6 py-16 text-center shadow-cartoon-lg shadow-danger">
        <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full border-cartoon border-danger bg-danger/10">
          <svg
            className="h-7 w-7 text-danger"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
            aria-hidden
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M12 9v3.75m9-.75a9 9 0 11-18 0 9 9 0 0118 0zm-9 3.75h.008v.008H12v-.008z"
            />
          </svg>
        </div>
        <h2 className="font-display text-xl font-bold text-ink">Unable to load sponsors</h2>
        <p className="mt-2 max-w-md font-sans text-base text-ink-muted">{error}</p>
        <button
          type="button"
          onClick={() => window.location.reload()}
          className="mt-6 rounded-pill border-cartoon border-border bg-classic-mustard px-6 py-3 font-display text-base font-bold text-ink shadow-cartoon shadow-border transition-transform hover:-translate-y-1 hover:shadow-cartoon-hover active:translate-y-0"
        >
          Try Again
        </button>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-7">
      <section aria-label="Budget overview">
        <StatCard
          total={totalFunds}
          visibleCount={filteredSponsors.length}
          totalCount={sponsors.length}
        />
      </section>

      <section aria-label="Sponsor directory" className="flex flex-col gap-5">
        <div className="animate-fade-up [animation-delay:60ms]">
          <div className="flex items-center gap-3">
            <h2 className="font-display text-display-sm text-classic-navy sm:text-3xl">
              Sponsor Directory
            </h2>
            <span className="hidden h-px flex-1 bg-border-soft sm:block" aria-hidden />
          </div>
          <p className="mt-1.5 font-sans text-base text-ink-muted">
            Search and filter to explore our hackathon partners
          </p>
        </div>

        <FilterBar
          search={search}
          activeTier={activeTier}
          onSearchChange={setSearch}
          onTierChange={setActiveTier}
        />

        <SponsorGrid
          sponsors={filteredSponsors}
          search={search}
          activeTier={activeTier}
          isLoading={isLoading}
        />
      </section>
    </div>
  );
}
