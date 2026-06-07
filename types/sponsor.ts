export type SponsorTier = "platinum" | "gold" | "silver" | "in-kind";

export type FilterTier = "all" | "platinum" | "gold" | "silver";

export interface Sponsor {
  id: string;
  name: string;
  industry: string;
  tier: SponsorTier;
  amount: number;
}
