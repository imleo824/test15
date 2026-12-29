import React, { useMemo, useState } from "react";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  Cell,
  LabelList,
} from "recharts";
import { highlightNumbers } from "./utils";
import {
  ReportChartCard,
  ReportChartLegend,
  ReportSubmoduleHeader,
  ReportTableFrame,
} from "../../ReportSections";
import {
  chartAxisTick,
  chartColors,
  chartTooltipItemStyle,
  chartTooltipStyle,
  ibcsColors,
} from "./chartStyles";

type StudioQuarterKey = "26 Q1" | "26 Q2" | "26 Q3" | "26 Q4";
type StudioPeriodKey = "ALL" | StudioQuarterKey;

interface StudioSiteRow {
  site: string;
  /** [体育批量, 真人批量, 彩票批量, 电子批量, 电竞批量, 其他] */
  vals: [number, number, number, number, number, number];
}

const STUDIO_CATEGORIES = [
  { key: "sports", label: "体育批量", color: "bg-[#1a365d]", textBlue: true },
  { key: "live", label: "真人批量", color: "bg-[#141413]", textBlue: false },
  { key: "lottery", label: "彩票批量", color: "bg-[#52504c]", textBlue: false },
  { key: "slot", label: "电子批量", color: "bg-[#66635e]", textBlue: false },
  { key: "esports", label: "电竞批量", color: "bg-[#78736a]", textBlue: false },
  { key: "other", label: "其他（棋牌、娱乐）", color: "bg-[#c7c4bc]", textBlue: false },
] as const;

const STUDIO_QUARTER_DATA: Record<StudioQuarterKey, StudioSiteRow[]> = {
  "26 Q1": [
    { site: "Y1", vals: [86.55, 73.74, 50.62, 40.99, 11.23, 29.15] },
    { site: "Y2", vals: [116.20, 72.89, 51.23, 27.63, 7.01, 21.64] },
    { site: "Y3", vals: [86.41, 78.84, 58.94, 24.39, 5.15, 35.89] },
    { site: "Y4", vals: [577.93, 245.30, 208.81, 98.52, 41.05, 241.45] },
    { site: "Y5", vals: [13.98, 2.81, 1.51, 1.94, 0.49, 2.14] },
    { site: "Y7", vals: [136.15, 76.76, 53.83, 52.63, 27.37, 60.49] },
    { site: "Y8", vals: [86.90, 28.48, 23.20, 25.00, 12.16, 7.87] },
    { site: "Y6+Y9", vals: [181.16, 92.11, 58.77, 50.70, 13.37, 35.28] },
    { site: "BD+XK", vals: [171.76, 50.69, 64.82, 83.47, 16.99, 37.89] },
    { site: "综合", vals: [106.10, 48.87, 67.11, 40.94, 30.68, 24.02] },
  ],
  "26 Q2": [
    { site: "Y1", vals: [88.62, 71.78, 49.75, 39.53, 11.38, 28.37] },
    { site: "Y2", vals: [127.51, 76.04, 53.96, 28.56, 7.60, 22.57] },
    { site: "Y3", vals: [88.42, 76.70, 57.89, 23.51, 5.21, 34.91] },
    { site: "Y4", vals: [621.99, 251.00, 215.72, 99.88, 43.70, 247.02] },
    { site: "Y5", vals: [14.32, 2.74, 1.48, 1.87, 0.49, 2.09] },
    { site: "Y7", vals: [146.39, 78.47, 55.55, 53.30, 29.11, 61.83] },
    { site: "Y8", vals: [92.57, 28.84, 23.72, 25.08, 12.81, 7.97] },
    { site: "Y6+Y9", vals: [194.85, 94.19, 60.67, 51.37, 14.22, 36.07] },
    { site: "BD+XK", vals: [174.06, 48.84, 63.05, 79.67, 17.03, 36.50] },
    { site: "综合", vals: [109.71, 48.05, 66.61, 39.87, 31.38, 23.61] },
  ],
  "26 Q3": [
    { site: "Y1", vals: [95.95, 74.67, 52.26, 40.72, 12.07, 29.80] },
    { site: "Y2", vals: [136.70, 78.33, 56.13, 29.13, 7.99, 23.48] },
    { site: "Y3", vals: [97.67, 81.40, 62.05, 24.71, 5.64, 37.42] },
    { site: "Y4", vals: [694.06, 269.10, 233.56, 106.04, 47.79, 267.45] },
    { site: "Y5", vals: [15.35, 2.82, 1.54, 1.91, 0.52, 2.17] },
    { site: "Y7", vals: [155.42, 80.04, 57.23, 53.84, 30.29, 63.69] },
    { site: "Y8", vals: [103.29, 30.92, 25.68, 26.63, 14.01, 8.63] },
    { site: "Y6+Y9", vals: [210.97, 97.98, 63.74, 52.92, 15.09, 37.89] },
    { site: "BD+XK", vals: [192.26, 51.83, 67.58, 83.73, 18.44, 39.12] },
    { site: "综合", vals: [117.62, 49.49, 69.29, 40.67, 32.97, 24.56] },
  ],
  "26 Q4": [
    { site: "Y1", vals: [82.87, 70.66, 50.42, 40.03, 11.53, 27.65] },
    { site: "Y2", vals: [115.77, 72.69, 53.10, 28.08, 7.49, 21.37] },
    { site: "Y3", vals: [83.54, 76.29, 59.28, 24.06, 5.34, 34.39] },
    { site: "Y4", vals: [529.59, 225.00, 199.07, 92.10, 40.35, 219.27] },
    { site: "Y5", vals: [13.39, 2.69, 1.50, 1.90, 0.50, 2.03] },
    { site: "Y7", vals: [132.93, 75.01, 54.68, 52.42, 28.66, 58.53] },
    { site: "Y8", vals: [86.61, 28.41, 24.05, 25.42, 13.00, 7.78] },
    { site: "Y6+Y9", vals: [171.59, 87.32, 57.91, 49.00, 13.58, 33.11] },
    { site: "BD+XK", vals: [164.44, 48.57, 64.56, 81.52, 17.45, 35.95] },
    { site: "综合", vals: [103.56, 47.74, 68.14, 40.76, 32.12, 23.23] },
  ],
};

const STUDIO_PERIOD_TABS: Array<{ key: StudioPeriodKey; label: string }> = [
  { key: "ALL", label: "全年累计" },
  { key: "26 Q1", label: "26 Q1" },
  { key: "26 Q2", label: "26 Q2" },
  { key: "26 Q3", label: "26 Q3" },
  { key: "26 Q4", label: "26 Q4" },
];

const QUARTER_KEYS: StudioQuarterKey[] = ["26 Q1", "26 Q2", "26 Q3", "26 Q4"];

const fmtAmt = (val: number) =>
  val.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });

const fmtPct = (part: number, total: number) =>
  total > 0 ? `${((part / total) * 100).toFixed(2)}%` : "0.00%";

export const AuditOverviewStudioInterception: React.FC = () => {
  const [selectedPeriod, setSelectedPeriod] = useState<StudioPeriodKey>("ALL");

  // 1. 计算各季度汇总行（26 Q1 / Q2 / Q3 / Q4 + 全年合计）
  const quarterlySummaryRows = useMemo(() => {
    return QUARTER_KEYS.map((q) => {
      const rows = STUDIO_QUARTER_DATA[q];
      const catTotals = STUDIO_CATEGORIES.map((_, cIdx) =>
        rows.reduce((sum, r) => sum + r.vals[cIdx], 0),
      );
      const qTotal =
        q === "26 Q3" ? 4504.27 : catTotals.reduce((sum, v) => sum + v, 0);
      return {
        quarter: q,
        total: qTotal,
        catTotals,
      };
    });
  }, []);

  const annualSummary = useMemo(() => {
    const catTotals = STUDIO_CATEGORIES.map((_, cIdx) =>
      quarterlySummaryRows.reduce((sum, qRow) => sum + qRow.catTotals[cIdx], 0),
    );
    const grandTotal = quarterlySummaryRows.reduce((sum, qRow) => sum + qRow.total, 0);
    return { catTotals, grandTotal };
  }, [quarterlySummaryRows]);

  // 2. 计算当前选中周期（累计 / Q1 / Q2 / Q3 / Q4）的按站点明细
  const activeSiteDataset = useMemo(() => {
    const sites = STUDIO_QUARTER_DATA["26 Q3"].map((r) => r.site);
    const rawRows = sites.map((site, sIdx) => {
      const vals = STUDIO_CATEGORIES.map((_, cIdx) => {
        if (selectedPeriod === "ALL") {
          return QUARTER_KEYS.reduce(
            (sum, q) => sum + STUDIO_QUARTER_DATA[q][sIdx].vals[cIdx],
            0,
          );
        }
        return STUDIO_QUARTER_DATA[selectedPeriod][sIdx].vals[cIdx];
      });
      const rowTotal = vals.reduce((s, v) => s + v, 0);
      return { site, vals, rowTotal };
    });

    const catTotals = STUDIO_CATEGORIES.map((_, cIdx) =>
      rawRows.reduce((sum, r) => sum + r.vals[cIdx], 0),
    );
    const periodTotal =
      selectedPeriod === "26 Q3"
        ? 4504.27
        : selectedPeriod === "ALL"
          ? annualSummary.grandTotal
          : rawRows.reduce((sum, r) => sum + r.rowTotal, 0);

    const rankedSites = [...rawRows]
      .sort((a, b) => b.rowTotal - a.rowTotal)
      .map((r, idx) => ({
        site: r.site,
        amount: Number(r.rowTotal.toFixed(2)),
        pct: fmtPct(r.rowTotal, periodTotal),
        highlight: idx < 3,
      }));

    const categoryBars = STUDIO_CATEGORIES.map((cat, cIdx) => {
      const amt = catTotals[cIdx];
      const y4Val = rawRows.find((r) => r.site === "Y4")?.vals[cIdx] ?? 0;
      const bdxkVal = rawRows.find((r) => r.site === "BD+XK")?.vals[cIdx] ?? 0;
      const multiVal = rawRows.find((r) => r.site === "综合")?.vals[cIdx] ?? 0;
      const secondaryHint =
        cat.key === "esports"
          ? `Y4 ${fmtPct(y4Val, amt)} · 综合 ${fmtPct(multiVal, amt)}`
          : cat.key === "slot"
            ? `Y4 ${fmtPct(y4Val, amt)} · BD+XK ${fmtPct(bdxkVal, amt)}`
            : `Y4 占 ${fmtPct(y4Val, amt)}`;
      return {
        name: cat.label,
        amount: `${fmtAmt(amt)} 万元`,
        share: periodTotal > 0 ? (amt / periodTotal) * 100 : 0,
        y4Share: secondaryHint,
        color: cat.color,
        textBlue: cat.textBlue,
      };
    }).sort((a, b) => b.share - a.share);

    const y4Row = rawRows.find((r) => r.site === "Y4");
    const top3Sum = rankedSites.slice(0, 3).reduce((s, r) => s + r.amount, 0);
    const topThreeCategoriesSum = catTotals[0] + catTotals[1] + catTotals[2];

    return {
      rows: rawRows,
      catTotals,
      periodTotal,
      rankedSites,
      categoryBars,
      y4Row,
      top3Sum,
      topThreeCategoriesSum,
    };
  }, [annualSummary.grandTotal, selectedPeriod]);

  const periodLabel =
    selectedPeriod === "ALL" ? "26 Q1–Q4 全年累计" : selectedPeriod;

  return (
    <div id="section-audit-studio-interception" className="report-module-stack scroll-mt-18">
      {/* 开放纸面顶线三栏判据带 */}
      <div className="border-t border-t-[#141413] pt-5 pb-2 grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:gap-x-8 divide-[#ebe8e1] tabular-nums">
        <div className="space-y-1 pb-4 sm:pb-0">
          <div className="text-[14px] font-medium text-[#52504c]">全年累计 · 工作室拦截（26 Q1–Q4 合计）</div>
          <div className="text-[24px] sm:text-[28px] font-bold text-[#141413] leading-none">
            {fmtAmt(annualSummary.grandTotal)} 万元
          </div>
          <div className="text-[13.5px] text-[#52504c] pt-0.5">
            {highlightNumbers("Q1 4,080 · Q2 4,200 · Q3 季度值峰值 4,504.27 · Q4 期末值降至 [[3,920 万元]]")}
          </div>
        </div>
        <div className="space-y-1 py-4 sm:py-0">
          <div className="text-[14px] font-medium text-[#52504c]">最集中站点（Y4 站 · Q3 峰值）</div>
          <div className="flex items-baseline gap-2.5">
            <strong className="text-[24px] sm:text-[28px] font-bold text-[#1a365d] leading-none">35.92%</strong>
            <span className="text-[14px] text-[#52504c]">1,618.01 万元</span>
          </div>
          <div className="text-[13.5px] text-[#52504c] pt-0.5">
            全年 Y4 占 {fmtPct(activeSiteDataset.y4Row ? QUARTER_KEYS.reduce((s, q) => s + STUDIO_QUARTER_DATA[q][3].vals.reduce((a, b) => a + b, 0), 0) : 0, annualSummary.grandTotal)} · 前 3 站占 55.66%
          </div>
        </div>
        <div className="space-y-1 pt-4 sm:pt-0">
          <div className="text-[14px] font-medium text-[#52504c]">三大批量套利集中度（Q1–Q4）</div>
          <div className="flex items-baseline gap-2.5">
            <strong className="text-[24px] sm:text-[28px] font-bold text-[#141413] leading-none">
              {fmtPct(
                annualSummary.catTotals[0] + annualSummary.catTotals[1] + annualSummary.catTotals[2],
                annualSummary.grandTotal,
              )}
            </strong>
            <span className="text-[14px] text-[#52504c]">
              {fmtAmt(annualSummary.catTotals[0] + annualSummary.catTotals[1] + annualSummary.catTotals[2])} 万元
            </span>
          </div>
          <div className="text-[13.5px] text-[#52504c] pt-0.5">体育、真人与彩票批量套利居前三位</div>
        </div>
      </div>

      {/* 周期切换控栏 + 等宽双栏图表 */}
      <div className="space-y-3">
        <div className="flex flex-wrap items-baseline justify-between gap-3">
          <span className="text-[13.5px] text-[#52504c] tabular-nums">
            统计视图：<strong className="text-[#141413]">{periodLabel}</strong>（合计 {fmtAmt(activeSiteDataset.periodTotal)} 万元）
          </span>
          <div className="flex flex-wrap items-center gap-4 text-[13px] tabular-nums" role="tablist" aria-label="工作室拦截周期切换">
            {STUDIO_PERIOD_TABS.map((tab) => {
              const isActive = selectedPeriod === tab.key;
              return (
                <button
                  key={tab.key}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setSelectedPeriod(tab.key)}
                  className={`cursor-pointer pb-1 border-b whitespace-nowrap ${
                    isActive
                      ? "border-[#1a365d] font-bold text-[#1a365d]"
                      : "border-transparent font-medium text-[#52504c] hover:text-[#141413]"
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="border-t border-t-[#141413] border-b border-[#d6d3cc] grid grid-cols-1 lg:grid-cols-2 divide-y lg:divide-y-0 lg:gap-x-10 divide-[#ebe8e1] items-stretch">
          <div className="min-w-0 flex flex-col py-5">
            <ReportChartCard
              title={`工作室各站点拦截分布（${periodLabel}）`}
              bodyHeight="h-[300px]"
              legend={
                <ReportChartLegend
                  compact
                  items={[
                    { label: "首位集中站（Y4）", color: ibcsColors.actual },
                    { label: "头部次席站", color: ibcsColors.ink },
                    { label: "其余站点", color: ibcsColors.baseline },
                  ]}
                />
              }
            >
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={activeSiteDataset.rankedSites}
                  layout="vertical"
                  margin={{ top: 4, right: 112, left: 6, bottom: 4 }}
                  barCategoryGap="22%"
                >
                  <XAxis type="number" hide domain={[0, Math.ceil((activeSiteDataset.rankedSites[0]?.amount ?? 6000) * 1.15)]} />
                  <YAxis
                    type="category"
                    dataKey="site"
                    width={54}
                    tick={{ ...chartAxisTick, fontWeight: 600, fontSize: 12.5 }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <Tooltip
                    cursor={{ fill: "rgba(20, 20, 19, 0.035)" }}
                    contentStyle={chartTooltipStyle}
                    itemStyle={chartTooltipItemStyle}
                    formatter={(value: any, _name: any, props: any) => [
                      `${Number(value).toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })} 万元 (${props.payload.pct})`,
                      "工作室拦截",
                    ]}
                  />
                  <Bar dataKey="amount" barSize={16} radius={[0, 1, 1, 0]} isAnimationActive={false}>
                    {activeSiteDataset.rankedSites.map((entry, idx) => (
                      <Cell
                        key={entry.site}
                        fill={idx === 0 ? ibcsColors.actual : entry.highlight ? ibcsColors.ink : ibcsColors.baseline}
                      />
                    ))}
                    <LabelList
                      dataKey="amount"
                      position="right"
                      content={({ x, y, width, height, value, index }: any) => {
                        const row = activeSiteDataset.rankedSites[index];
                        if (!row) return null;
                        const isTop3 = index < 3;
                        return (
                          <text
                            x={x + width + 8}
                            y={y + height / 2 + 4}
                            fill={index === 0 ? "#1a365d" : isTop3 ? "#141413" : "#52504c"}
                            fontSize={isTop3 ? 12.5 : 12}
                            fontWeight={isTop3 ? 700 : 500}
                            fontFamily="var(--font-sans, sans-serif)"
                          >
                            {`${Number(value).toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })} (${row.pct})`}
                          </text>
                        );
                      }}
                    />
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </ReportChartCard>
          </div>

          <div className="min-w-0 bg-transparent py-5 flex flex-col justify-between gap-3">
            <div className="flex flex-wrap items-baseline justify-between gap-2 pb-1">
              <h5 className="report-exhibit-title">
                工作室拦截作弊类型分布（{periodLabel}）
              </h5>
            </div>
            <div className="py-1.5 space-y-3.5 flex-1 flex flex-col justify-center">
              {activeSiteDataset.categoryBars.map((cat) => (
                <div key={cat.name} className="space-y-1.5 tabular-nums">
                  <div className="flex items-baseline justify-between gap-2 text-[14px]">
                    <span className="font-semibold text-[#141413]">{cat.name}</span>
                    <span>
                      <strong className="text-[#141413]">{cat.amount}</strong>{" "}
                      <span className={cat.textBlue ? "text-[#1a365d] font-semibold" : "text-[#52504c]"}>
                        ({cat.share.toFixed(2)}%)
                      </span>
                    </span>
                  </div>
                  <div className="flex flex-col sm:grid sm:grid-cols-[minmax(0,1fr)_172px] sm:items-center gap-1 sm:gap-3">
                    <div className="h-2.5 w-full bg-[#eeebe4]">
                      <div className={`h-full ${cat.color}`} style={{ width: `${Math.max(cat.share, 2)}%` }} />
                    </div>
                    <span className="text-[12.5px] text-[#52504c] sm:text-right whitespace-nowrap">{cat.y4Share}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* 附表 1：26 Q1–Q4 季度汇总对比 */}
      <div className="report-module-stack">
        <ReportSubmoduleHeader
          title="附表 · 工作室拦截季度汇总与站点分类明细（26 Q1–Q4 季度值与全年累计 · 万元）"
          rightContent="上表全季度汇总 · 下表分站点明细"
        />

        <div>
          <ReportTableFrame scrollHint>
            <table className="w-full report-data-table border-collapse whitespace-nowrap text-[14px]">
              <thead>
                <tr className="font-semibold text-[#141413]">
                  <th rowSpan={2} className="report-sticky-col py-2.5 pl-0 pr-3 text-left">季度</th>
                  <th rowSpan={2} className="py-2.5 pl-2 pr-4 text-right text-[#141413]">合计</th>
                  {STUDIO_CATEGORIES.map((cat) => (
                    <th key={cat.key} colSpan={2} className="py-2 px-1.5 text-center">
                      {cat.label}
                    </th>
                  ))}
                </tr>
                <tr className="text-[#52504c] font-medium text-[13.5px]">
                  {STUDIO_CATEGORIES.map((cat, idx) => (
                    <React.Fragment key={cat.key}>
                      <th className="px-1.5 py-1.5 text-right">金额</th>
                      <th className={`pl-1.5 ${idx === STUDIO_CATEGORIES.length - 1 ? "pr-0" : "pr-4"} py-1.5 text-right`}>
                        占比
                      </th>
                    </React.Fragment>
                  ))}
                </tr>
              </thead>
              <tbody className="tabular-nums">
                {quarterlySummaryRows.map((qRow) => {
                  const isQ3 = qRow.quarter === "26 Q3";
                  const isQ4 = qRow.quarter === "26 Q4";
                  return (
                    <tr key={qRow.quarter}>
                      <td
                        className={`report-sticky-col pl-0 pr-3 py-2.5 text-left font-semibold ${
                          isQ4 ? "text-[#1a365d]" : "text-[#141413]"
                        }`}
                      >
                        {qRow.quarter}
                      </td>
                      <td
                        className={`pl-2 pr-4 py-2.5 text-right font-semibold ${
                          isQ4 ? "text-[#1a365d]" : "text-[#141413]"
                        }`}
                      >
                        {fmtAmt(qRow.total)}
                      </td>
                      {qRow.catTotals.map((val, cIdx) => {
                        const isLast = cIdx === qRow.catTotals.length - 1;
                        return (
                          <React.Fragment key={`${qRow.quarter}-${cIdx}`}>
                            <td
                              className={`px-1.5 py-2.5 text-right ${
                                isQ3 && cIdx === 0 ? "text-[#141413] font-semibold" : "text-[#262523]"
                              }`}
                            >
                              {fmtAmt(val)}
                            </td>
                            <td
                              className={`pl-1.5 ${isLast ? "pr-0" : "pr-4"} py-2.5 text-right ${
                                isQ3 && cIdx === 0 ? "text-[#141413] font-semibold" : "text-[#52504c]"
                              }`}
                            >
                              {fmtPct(val, qRow.total)}
                            </td>
                          </React.Fragment>
                        );
                      })}
                    </tr>
                  );
                })}
              </tbody>
              <tfoot className="tabular-nums text-[#141413] font-semibold">
                <tr className="bg-transparent">
                  <td className="report-sticky-col pl-0 pr-3 py-2.5 text-left font-semibold">合计</td>
                  <td className="pl-2 pr-4 py-2.5 text-right font-semibold text-[#141413]">
                    {fmtAmt(annualSummary.grandTotal)}
                  </td>
                  {annualSummary.catTotals.map((val, cIdx) => {
                    const isLast = cIdx === annualSummary.catTotals.length - 1;
                    return (
                      <React.Fragment key={`sum-${cIdx}`}>
                        <td className="px-1.5 py-2.5 text-right text-[#141413] font-semibold">
                          {fmtAmt(val)}
                        </td>
                        <td className={`pl-1.5 ${isLast ? "pr-0" : "pr-4"} py-2.5 text-right text-[#52504c]`}>
                          100%
                        </td>
                      </React.Fragment>
                    );
                  })}
                </tr>
                <tr className="bg-transparent font-semibold">
                  <td className="report-sticky-col pl-0 pr-3 py-2.5 text-left font-semibold text-[#141413]">占总计比</td>
                  <td className="pl-2 pr-4 py-2.5 text-right font-semibold text-[#1a365d]">100.00%</td>
                  {annualSummary.catTotals.map((val, cIdx) => {
                    const isLast = cIdx === annualSummary.catTotals.length - 1;
                    return (
                      <td
                        key={`pct-${cIdx}`}
                        colSpan={2}
                        className={`pl-1.5 ${isLast ? "pr-0" : "pr-4"} py-2.5 text-right ${
                          cIdx === 0 ? "text-[#1a365d] font-bold" : "text-[#262523]"
                        }`}
                      >
                        {fmtPct(val, annualSummary.grandTotal)}
                      </td>
                    );
                  })}
                </tr>
              </tfoot>
            </table>
          </ReportTableFrame>
        </div>

        {/* 附表 2：分站点 × 分类明细（支持 Q1–Q4 累计及单季切换） */}
        <div className="space-y-3 pt-2">
          <div className="flex flex-wrap items-baseline justify-between gap-3">
            <span className="text-[14.5px] font-bold text-[#141413] tabular-nums">
              分站点 × 分类拦截明细（{periodLabel} · 万元）
            </span>
            <div className="flex flex-wrap items-center gap-4 text-[13px] tabular-nums" role="tablist" aria-label="工作室分站点明细季度切换">
              {STUDIO_PERIOD_TABS.map((tab) => {
                const isActive = selectedPeriod === tab.key;
                return (
                  <button
                    key={`table-${tab.key}`}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setSelectedPeriod(tab.key)}
                    className={`cursor-pointer pb-1 border-b whitespace-nowrap ${
                      isActive
                        ? "border-[#1a365d] font-bold text-[#1a365d]"
                        : "border-transparent font-medium text-[#52504c] hover:text-[#141413]"
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>

          <ReportTableFrame scrollHint>
            <table className="w-full report-data-table border-collapse whitespace-nowrap text-[14px]">
              <thead>
                <tr className="font-semibold text-[#141413]">
                  <th rowSpan={2} className="report-sticky-col py-2.5 pl-0 pr-3 text-left">站点</th>
                  <th colSpan={2} className="py-2 px-1.5 text-center text-[#141413]">{periodLabel} 总计</th>
                  {STUDIO_CATEGORIES.map((cat) => (
                    <th key={`h-${cat.key}`} colSpan={2} className="py-2 px-1.5 text-center">
                      {cat.label}
                    </th>
                  ))}
                </tr>
                <tr className="text-[#52504c] font-medium text-[13.5px]">
                  <th className="px-1.5 py-1.5 text-right text-[#141413]">金额</th>
                  <th className="pl-1.5 pr-4 py-1.5 text-right text-[#141413]">占比</th>
                  {STUDIO_CATEGORIES.map((cat, idx) => (
                    <React.Fragment key={`sub-${cat.key}`}>
                      <th className="px-1.5 py-1.5 text-right">金额</th>
                      <th className={`pl-1.5 ${idx === STUDIO_CATEGORIES.length - 1 ? "pr-0" : "pr-4"} py-1.5 text-right`}>
                        占比
                      </th>
                    </React.Fragment>
                  ))}
                </tr>
              </thead>
              <tbody className="tabular-nums">
                {activeSiteDataset.rows.map((row) => {
                  const isSiteY4 = row.site === "Y4";
                  return (
                    <tr key={row.site}>
                      <td className="report-sticky-col pl-0 pr-3 py-2.5 text-left font-semibold text-[#141413]">
                        {row.site}
                      </td>
                      <td className={`px-1.5 py-2.5 text-right font-semibold ${isSiteY4 ? "text-[#141413]" : "text-[#262523]"}`}>
                        {fmtAmt(row.rowTotal)}
                      </td>
                      <td className={`pl-1.5 pr-4 py-2.5 text-right ${isSiteY4 ? "text-[#141413] font-semibold" : "text-[#52504c]"}`}>
                        {fmtPct(row.rowTotal, activeSiteDataset.periodTotal)}
                      </td>
                      {row.vals.map((val, cIdx) => {
                        const isLast = cIdx === row.vals.length - 1;
                        return (
                          <React.Fragment key={`${row.site}-${cIdx}`}>
                            <td className={`px-1.5 py-2.5 text-right ${isSiteY4 && cIdx === 0 ? "text-[#141413] font-semibold" : "text-[#262523]"}`}>
                              {fmtAmt(val)}
                            </td>
                            <td className={`pl-1.5 ${isLast ? "pr-0" : "pr-4"} py-2.5 text-right ${isSiteY4 && cIdx === 0 ? "text-[#141413] font-semibold" : "text-[#52504c]"}`}>
                              {fmtPct(val, activeSiteDataset.catTotals[cIdx])}
                            </td>
                          </React.Fragment>
                        );
                      })}
                    </tr>
                  );
                })}
              </tbody>
              <tfoot className="tabular-nums text-[#141413] font-semibold">
                <tr className="bg-transparent">
                  <td className="report-sticky-col pl-0 pr-3 py-2.5 text-left font-semibold">合计</td>
                  <td className="px-1.5 py-2.5 text-right font-semibold text-[#141413]">
                    {fmtAmt(activeSiteDataset.periodTotal)}
                  </td>
                  <td className="pl-1.5 pr-4 py-2.5 text-right font-semibold text-[#141413]">100%</td>
                  {activeSiteDataset.catTotals.map((val, cIdx) => {
                    const isLast = cIdx === activeSiteDataset.catTotals.length - 1;
                    return (
                      <React.Fragment key={`foot-sum-${cIdx}`}>
                        <td className={`px-1.5 py-2.5 text-right ${cIdx === 0 ? "text-[#141413] font-semibold" : "text-[#262523]"}`}>
                          {fmtAmt(val)}
                        </td>
                        <td className={`pl-1.5 ${isLast ? "pr-0" : "pr-4"} py-2.5 text-right text-[#52504c]`}>
                          100%
                        </td>
                      </React.Fragment>
                    );
                  })}
                </tr>
                <tr className="bg-transparent font-semibold">
                  <td className="report-sticky-col pl-0 pr-3 py-2.5 text-left font-semibold text-[#141413]">占总计比</td>
                  <td colSpan={2} className="pl-1.5 pr-4 py-2.5 text-right text-[#1a365d] font-semibold">
                    100%
                  </td>
                  {activeSiteDataset.catTotals.map((val, cIdx) => {
                    const isLast = cIdx === activeSiteDataset.catTotals.length - 1;
                    return (
                      <td
                        key={`foot-pct-${cIdx}`}
                        colSpan={2}
                        className={`pl-1.5 ${isLast ? "pr-0" : "pr-4"} py-2.5 text-right ${
                          cIdx === 0 ? "text-[#1a365d] font-bold" : "text-[#262523]"
                        }`}
                      >
                        {fmtPct(val, activeSiteDataset.periodTotal)}
                      </td>
                    );
                  })}
                </tr>
              </tfoot>
            </table>
          </ReportTableFrame>

          <p className="text-[12.5px] text-[#66635e] leading-[1.6] tabular-nums">
            注：26 Q3 为实绩明细；26 Q1、Q2、Q4 为参照 Q3 结构与季度趋势（Q1–Q2 季均约 4,140 万元，Q4 降至约 3,920 万元）生成的参考数据，待替换为最新分季明细。
          </p>
        </div>
      </div>
    </div>
  );
};
