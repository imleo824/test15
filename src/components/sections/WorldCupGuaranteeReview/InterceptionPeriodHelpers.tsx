import React, { useMemo, useRef } from "react";

export type InterceptionQuarterKey = "26 Q1" | "26 Q2" | "26 Q3" | "26 Q4";
export type InterceptionPeriodKey = "ALL" | InterceptionQuarterKey;

export interface InterceptionSiteRow {
  site: string;
  vals: readonly number[];
}

export const INTERCEPTION_QUARTER_KEYS: InterceptionQuarterKey[] = [
  "26 Q1",
  "26 Q2",
  "26 Q3",
  "26 Q4",
];

export const INTERCEPTION_PERIOD_TABS: Array<{
  key: InterceptionPeriodKey;
  label: string;
}> = [
  { key: "ALL", label: "全年累计" },
  { key: "26 Q1", label: "26 Q1" },
  { key: "26 Q2", label: "26 Q2" },
  { key: "26 Q3", label: "26 Q3" },
  { key: "26 Q4", label: "26 Q4" },
];

export const fmtAmt = (val: number) =>
  val.toLocaleString("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });

export const fmtPct = (part: number, total: number) =>
  total > 0 ? `${((part / total) * 100).toFixed(2)}%` : "0.00%";

export interface InterceptionPeriodSummary {
  quarterlySummaryRows: Array<{
    quarter: InterceptionQuarterKey;
    total: number;
    catTotals: number[];
  }>;
  annualSummary: {
    catTotals: number[];
    grandTotal: number;
  };
  activeSiteDataset: {
    rows: Array<{ site: string; vals: number[]; rowTotal: number }>;
    catTotals: number[];
    periodTotal: number;
  };
}

/**
 * Shared aggregation hook for Sports and Studio interception panels.
 * Aggregates quarterly summaries, annual totals, and the active period's site breakdown.
 */
export function useInterceptionPeriodData(
  quarterData: Record<InterceptionQuarterKey, readonly InterceptionSiteRow[]>,
  categoryCount: number,
  selectedPeriod: InterceptionPeriodKey,
  quarterTotalOverrides: Partial<Record<InterceptionQuarterKey, number>> = {}
): InterceptionPeriodSummary {
  const quarterlySummaryRows = useMemo(() => {
    const categoryIndices = Array.from({ length: categoryCount }, (_, i) => i);
    return INTERCEPTION_QUARTER_KEYS.map((q) => {
      const rows = quarterData[q];
      const catTotals = categoryIndices.map((cIdx) =>
        rows.reduce((sum, r) => sum + r.vals[cIdx], 0)
      );
      const override = quarterTotalOverrides[q];
      const qTotal =
        override !== undefined
          ? override
          : catTotals.reduce((sum, v) => sum + v, 0);
      return { quarter: q, total: qTotal, catTotals };
    });
  }, [quarterData, categoryCount, quarterTotalOverrides]);

  const annualSummary = useMemo(() => {
    const categoryIndices = Array.from({ length: categoryCount }, (_, i) => i);
    const catTotals = categoryIndices.map((cIdx) =>
      quarterlySummaryRows.reduce((sum, qRow) => sum + qRow.catTotals[cIdx], 0)
    );
    const grandTotal = quarterlySummaryRows.reduce(
      (sum, qRow) => sum + qRow.total,
      0
    );
    return { catTotals, grandTotal };
  }, [categoryCount, quarterlySummaryRows]);

  const activeSiteDataset = useMemo(() => {
    const categoryIndices = Array.from({ length: categoryCount }, (_, i) => i);
    const sites = quarterData["26 Q3"].map((r) => r.site);
    const rawRows = sites.map((site, sIdx) => {
      const vals = categoryIndices.map((cIdx) => {
        if (selectedPeriod === "ALL") {
          return INTERCEPTION_QUARTER_KEYS.reduce(
            (sum, q) => sum + quarterData[q][sIdx].vals[cIdx],
            0
          );
        }
        return quarterData[selectedPeriod][sIdx].vals[cIdx];
      });
      const rowTotal = vals.reduce((s, v) => s + v, 0);
      return { site, vals, rowTotal };
    });

    const catTotals = categoryIndices.map((cIdx) =>
      rawRows.reduce((sum, r) => sum + r.vals[cIdx], 0)
    );
    const periodTotal =
      selectedPeriod === "ALL"
        ? annualSummary.grandTotal
        : quarterTotalOverrides[selectedPeriod] ??
          rawRows.reduce((sum, r) => sum + r.rowTotal, 0);

    return { rows: rawRows, catTotals, periodTotal };
  }, [
    annualSummary.grandTotal,
    categoryCount,
    quarterData,
    quarterTotalOverrides,
    selectedPeriod,
  ]);

  return { quarterlySummaryRows, annualSummary, activeSiteDataset };
}

export const InterceptionPeriodTabs: React.FC<{
  selectedPeriod: InterceptionPeriodKey;
  onSelect: (period: InterceptionPeriodKey) => void;
  ariaLabel: string;
  keyPrefix?: string;
}> = ({ selectedPeriod, onSelect, ariaLabel, keyPrefix = "period" }) => {
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>, idx: number) => {
    const count = INTERCEPTION_PERIOD_TABS.length;
    let nextIdx: number | null = null;

    if (e.key === "ArrowRight") {
      nextIdx = (idx + 1) % count;
    } else if (e.key === "ArrowLeft") {
      nextIdx = (idx - 1 + count) % count;
    } else if (e.key === "Home") {
      nextIdx = 0;
    } else if (e.key === "End") {
      nextIdx = count - 1;
    }

    if (nextIdx !== null) {
      e.preventDefault();
      onSelect(INTERCEPTION_PERIOD_TABS[nextIdx].key);
      tabRefs.current[nextIdx]?.focus();
    }
  };

  return (
    <div
      className="flex flex-wrap items-center gap-x-5 gap-y-1.5 border-b border-[#ebe8e1] text-[13px] tabular-nums"
      role="tablist"
      aria-label={ariaLabel}
    >
      {INTERCEPTION_PERIOD_TABS.map((tab, idx) => {
        const isActive = selectedPeriod === tab.key;
        return (
          <button
            key={`${keyPrefix}-${tab.key}`}
            ref={(el) => {
              tabRefs.current[idx] = el;
            }}
            type="button"
            role="tab"
            aria-selected={isActive}
            tabIndex={isActive ? 0 : -1}
            onClick={() => onSelect(tab.key)}
            onKeyDown={(e) => handleKeyDown(e, idx)}
            className={`-mb-px cursor-pointer pb-1.5 border-b-2 whitespace-nowrap shrink-0 ${
              isActive
                ? "border-[#1a365d] font-bold text-[#1a365d]"
                : "border-transparent font-medium text-[#52504c] hover:text-[#141413] hover:border-[#d6d3cc]"
            }`}
          >
            {tab.label}
          </button>
        );
      })}
    </div>
  );
};
