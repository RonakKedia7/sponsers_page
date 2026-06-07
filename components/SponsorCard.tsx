"use client";

import { useRef } from "react";
import gsap from "gsap";
import { formatCompactINR } from "@/lib/format";
import type { Sponsor } from "@/types/sponsor";

const TIER_STYLES: Record<Sponsor["tier"], { badge: string; stripe: string }> = {
  platinum: {
    badge: "bg-tier-platinum/30 text-classic-navy border-border",
    stripe: "bg-tier-platinum",
  },
  gold: {
    badge: "bg-tier-gold/35 text-ink border-border",
    stripe: "bg-tier-gold",
  },
  silver: {
    badge: "bg-tier-silver/35 text-ink border-border",
    stripe: "bg-tier-silver",
  },
  "in-kind": {
    badge: "bg-tier-in-kind/30 text-classic-forest border-border",
    stripe: "bg-tier-in-kind",
  },
};

interface SponsorCardProps {
  sponsor: Sponsor;
  index: number;
}

export default function SponsorCard({ sponsor, index }: SponsorCardProps) {
  const cardRef = useRef<HTMLElement>(null);
  const styles = TIER_STYLES[sponsor.tier];
  const delay = Math.min(index * 35, 280);

  const handleMouseEnter = () => {
    if (!cardRef.current) return;
    gsap.to(cardRef.current, { y: -5, scale: 1.015, duration: 0.2, ease: "power2.out" });
  };

  const handleMouseLeave = () => {
    if (!cardRef.current) return;
    gsap.to(cardRef.current, { y: 0, scale: 1, duration: 0.2, ease: "power2.out" });
  };

  return (
    <article
      ref={cardRef}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      className="group relative flex flex-col overflow-hidden rounded-chunky border-cartoon border-border bg-surface-raised shadow-cartoon shadow-border transition-shadow duration-200 hover:shadow-cartoon-hover animate-card-in"
      style={{ animationDelay: `${delay}ms` }}
    >
      <div className={`h-2.5 w-full ${styles.stripe}`} />
      <div className="flex flex-1 flex-col p-5">
        <div className="mb-3 flex items-start justify-between gap-3">
          <h3 className="font-display text-lg font-bold leading-snug text-ink">
            {sponsor.name}
          </h3>
          <span
            className={`shrink-0 rounded-pill border-2 px-3 py-1 font-display text-label uppercase ${styles.badge}`}
          >
            {sponsor.tier}
          </span>
        </div>

        <p className="font-sans text-base text-ink-muted">{sponsor.industry}</p>
        <div className="mt-auto flex items-end justify-between pt-4">
          <p className="font-display text-xl font-bold text-accent">
            {formatCompactINR(sponsor.amount)}
          </p>
          <span className="font-display text-label uppercase text-ink-faint">INR</span>
        </div>
      </div>
    </article>
  );
}
