"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { formatINR } from "@/lib/format";

interface StatCardProps {
  total: number;
  visibleCount: number;
  totalCount: number;
}

export default function StatCard({ total, visibleCount, totalCount }: StatCardProps) {
  const valueRef = useRef<HTMLSpanElement>(null);
  const prevTotal = useRef(0);
  const isReady = useRef(false);

  useEffect(() => {
    if (!valueRef.current) return;

    if (!isReady.current) {
      if (totalCount === 0) {
        valueRef.current.textContent = formatINR(0);
        prevTotal.current = 0;
        return;
      }
      isReady.current = true;
      valueRef.current.textContent = formatINR(total);
      prevTotal.current = total;
      return;
    }

    if (prevTotal.current === total) return;

    const obj = { val: prevTotal.current };
    gsap.to(obj, {
      val: total,
      duration: 0.4,
      ease: "power2.out",
      onUpdate: () => {
        if (valueRef.current) {
          valueRef.current.textContent = formatINR(Math.round(obj.val));
        }
      },
    });
    prevTotal.current = total;
  }, [total, totalCount]);

  return (
    <div className="relative overflow-hidden rounded-chunky border-cartoon border-border bg-surface-raised p-6 shadow-cartoon-lg shadow-border animate-fade-up sm:p-8">
      <div className="pointer-events-none absolute -left-6 -top-6 h-28 w-28 rounded-full bg-classic-mustard/15" />
      <div className="pointer-events-none absolute -bottom-8 -right-8 h-32 w-32 rounded-full bg-accent/8" />

      <div
        className="pointer-events-none absolute right-6 top-6 flex h-12 w-12 animate-bob items-center justify-center rounded-full border-cartoon border-border bg-classic-mustard shadow-cartoon shadow-border"
        aria-hidden
      >
        <span className="font-display text-lg font-bold text-ink">₹</span>
      </div>

      <p className="relative font-display text-label uppercase text-classic-navy">
        Total Funds Secured
      </p>
      <p className="relative mt-3 font-display text-display-lg text-accent sm:text-4xl">
        <span ref={valueRef}>{formatINR(total)}</span>
      </p>
      <p className="relative mt-3 font-sans text-base text-ink-muted">
        Showing{" "}
        <span className="font-display font-bold text-ink">{visibleCount}</span> of{" "}
        <span className="font-display font-bold text-ink">{totalCount}</span> sponsors
      </p>
    </div>
  );
}
