import React, { useMemo, useState } from "react";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  LabelList,
  ReferenceLine,
} from "recharts";
import { highlightNumbers } from "./utils";
import {
  ReportBubbleList,
  ReportChartLegend,
  ReportSubmoduleHeader,
  ReportTableFrame,
} from "../../ReportSections";
import {
  chartAxisTick,
  chartColors,
  chartTooltipItemStyle,
  chartTooltipLabelStyle,
  chartTooltipStyle,
  type RechartsAxisTickProps,
  type RechartsLabelProps,
} from "./chartStyles";

import {
  type InterceptionPeriodKey,
  type InterceptionQuarterKey,
  type InterceptionSiteRow,
  InterceptionPeriodTabs,
  fmtAmt,
  fmtPct,
  useInterceptionPeriodData,
} from "./InterceptionPeriodHelpers";

const STUDIO_QUARTER_TOTAL_OVERRIDES: Partial<
  Record<InterceptionQuarterKey, number>
> = { "26 Q3": 4504.27 };

const STUDIO_CATEGORIES = [
  { key: "sports", label: "体育批量", color: "bg-[#1a365d]", textBlue: true },
  { key: "live", label: "真人批量", color: "bg-[#141413]", textBlue: false },
  { key: "lottery", label: "彩票批量", color: "bg-[#52504c]", textBlue: false },
  { key: "slot", label: "电子批量", color: "bg-[#66635e]", textBlue: false },
  { key: "esports", label: "电竞批量", color: "bg-[#78736a]", textBlue: false },
  { key: "other", label: "其他（棋牌、娱乐）", color: "bg-[#c7c4bc]", textBlue: false },
] as const;

/** [体育批量, 真人批量, 彩票批量, 电子批量, 电竞批量, 其他] */
const STUDIO_QUARTER_DATA: Record<
  InterceptionQuarterKey,
  InterceptionSiteRow[]
> = {
  "26 Q1": [
    { site: "1", vals: [86.55, 73.74, 50.62, 40.99, 11.23, 29.15] },
    { site: "2", vals: [116.20, 72.89, 51.23, 27.63, 7.01, 21.64] },
    { site: "3", vals: [86.41, 78.84, 58.94, 24.39, 5.15, 35.89] },
    { site: "4", vals: [577.93, 245.30, 208.81, 98.52, 41.05, 241.45] },
    { site: "5", vals: [13.98, 2.81, 1.51, 1.94, 0.49, 2.14] },
    { site: "7", vals: [136.15, 76.76, 53.83, 52.63, 27.37, 60.49] },
    { site: "8", vals: [86.90, 28.48, 23.20, 25.00, 12.16, 7.87] },
    { site: "6+9", vals: [181.16, 92.11, 58.77, 50.70, 13.37, 35.28] },
    { site: "BD+XK", vals: [171.76, 50.69, 64.82, 83.47, 16.99, 37.89] },
    { site: "综合", vals: [106.10, 48.87, 67.11, 40.94, 30.68, 24.02] },
  ],
  "26 Q2": [
    { site: "1", vals: [88.62, 71.78, 49.75, 39.53, 11.38, 28.37] },
    { site: "2", vals: [127.51, 76.04, 53.96, 28.56, 7.60, 22.57] },
    { site: "3", vals: [88.42, 76.70, 57.89, 23.51, 5.21, 34.91] },
    { site: "4", vals: [621.99, 251.00, 215.72, 99.88, 43.70, 247.02] },
    { site: "5", vals: [14.32, 2.74, 1.48, 1.87, 0.49, 2.09] },
    { site: "7", vals: [146.39, 78.47, 55.55, 53.30, 29.11, 61.83] },
    { site: "8", vals: [92.57, 28.84, 23.72, 25.08, 12.81, 7.97] },
    { site: "6+9", vals: [194.85, 94.19, 60.67, 51.37, 14.22, 36.07] },
    { site: "BD+XK", vals: [174.06, 48.84, 63.05, 79.67, 17.03, 36.50] },
    { site: "综合", vals: [109.71, 48.05, 66.61, 39.87, 31.38, 23.61] },
  ],
  "26 Q3": [
    { site: "1", vals: [95.95, 74.67, 52.26, 40.72, 12.07, 29.80] },
    { site: "2", vals: [136.70, 78.33, 56.13, 29.13, 7.99, 23.48] },
    { site: "3", vals: [97.67, 81.40, 62.05, 24.71, 5.64, 37.42] },
    { site: "4", vals: [694.06, 269.10, 233.56, 106.04, 47.79, 267.45] },
    { site: "5", vals: [15.35, 2.82, 1.54, 1.91, 0.52, 2.17] },
    { site: "7", vals: [155.42, 80.04, 57.23, 53.84, 30.29, 63.69] },
    { site: "8", vals: [103.29, 30.92, 25.68, 26.63, 14.01, 8.63] },
    { site: "6+9", vals: [210.97, 97.98, 63.74, 52.92, 15.09, 37.89] },
    { site: "BD+XK", vals: [192.26, 51.83, 67.58, 83.73, 18.44, 39.12] },
    { site: "综合", vals: [117.62, 49.49, 69.29, 40.67, 32.97, 24.56] },
  ],
  "26 Q4": [
    { site: "1", vals: [82.87, 70.66, 50.42, 40.03, 11.53, 27.65] },
    { site: "2", vals: [115.77, 72.69, 53.10, 28.08, 7.49, 21.37] },
    { site: "3", vals: [83.54, 76.29, 59.28, 24.06, 5.34, 34.39] },
    { site: "4", vals: [529.59, 225.00, 199.07, 92.10, 40.35, 219.27] },
    { site: "5", vals: [13.39, 2.69, 1.50, 1.90, 0.50, 2.03] },
    { site: "7", vals: [132.93, 75.01, 54.68, 52.42, 28.66, 58.53] },
    { site: "8", vals: [86.61, 28.41, 24.05, 25.42, 13.00, 7.78] },
    { site: "6+9", vals: [171.59, 87.32, 57.91, 49.00, 13.58, 33.11] },
    { site: "BD+XK", vals: [164.44, 48.57, 64.56, 81.52, 17.45, 35.95] },
    { site: "综合", vals: [103.56, 47.74, 68.14, 40.76, 32.12, 23.23] },
  ],
};

const renderQuarterAxisTick = ({ x, y, payload }: RechartsAxisTickProps) => {
  const isQ4 = payload?.value === "26 Q4";
  return (
    <g transform={`translate(${x},${y})`}>
      <text
        x={0}
        y={0}
        dy={18}
        textAnchor="middle"
        fill={isQ4 ? "#1a365d" : "#262523"}
        fontSize={13.5}
        fontWeight={isQ4 ? 700 : 600}
        fontFamily="var(--font-sans, sans-serif)"
      >
        {payload?.value}
      </text>
    </g>
  );
};

export const AuditOverviewStudioInterception: React.FC = () => {
  const [selectedPeriod, setSelectedPeriod] =
    useState<InterceptionPeriodKey>("ALL");

  const { quarterlySummaryRows, annualSummary, activeSiteDataset } =
    useInterceptionPeriodData(
      STUDIO_QUARTER_DATA,
      STUDIO_CATEGORIES.length,
      selectedPeriod,
      STUDIO_QUARTER_TOTAL_OVERRIDES
    );

  const {
    quarterlyChartData,
    avgQuarterTotal,
    maxQuarterTotal,
    categoryStructure,
    otherCategoriesPct,
  } = useMemo(() => {
    const chartRows = quarterlySummaryRows.map((qRow) => {
      const sports = Number(qRow.catTotals[0].toFixed(2));
      const live = Number(qRow.catTotals[1].toFixed(2));
      const otherRest = Number(Math.max(0, qRow.total - sports - live).toFixed(2));
      return {
        quarter: qRow.quarter,
        sports,
        live,
        otherRest,
        totalVal: Number(qRow.total.toFixed(2)),
      };
    });

    const avg = chartRows.reduce((s, r) => s + r.totalVal, 0) / (chartRows.length || 1);
    const max = Math.max(...chartRows.map((r) => r.totalVal));

    const categories = STUDIO_CATEGORIES.map((cat, idx) => {
      const amt = annualSummary.catTotals[idx] ?? 0;
      const share = annualSummary.grandTotal > 0 ? (amt / annualSummary.grandTotal) * 100 : 0;
      const tone: "blue" | "ink" | "stone" =
        idx === 0 ? "blue" : idx === 1 ? "ink" : "stone";
      return {
        name: cat.label,
        amount: `${fmtAmt(amt)} w`,
        share,
        tone,
      };
    }).sort((a, b) => b.share - a.share);

    const otherAmt = annualSummary.catTotals
      .slice(2)
      .reduce((sum, val) => sum + val, 0);

    return {
      quarterlyChartData: chartRows,
      avgQuarterTotal: avg,
      maxQuarterTotal: max,
      categoryStructure: categories,
      otherCategoriesPct: fmtPct(otherAmt, annualSummary.grandTotal),
    };
  }, [quarterlySummaryRows, annualSummary]);

  const top3Pct = fmtPct(
    (annualSummary.catTotals[0] ?? 0) +
      (annualSummary.catTotals[1] ?? 0) +
      (annualSummary.catTotals[2] ?? 0),
    annualSummary.grandTotal
  );

  const periodLabel =
    selectedPeriod === "ALL" ? "26 Q1–Q4 全年累计" : selectedPeriod;

  return (
    <div id="section-audit-studio-interception" className="report-module-stack scroll-mt-18">
      <ReportSubmoduleHeader
        title="批量刷子数据复盘"
        rightContent="全年走势 · 季度与站点构成"
      />
      {/* 批量作弊治理主旨与三项阶段要点（对标代理专项与体育专项结构） */}
      <div className="report-thesis-rule space-y-3">
        <p className="text-[15.5px] sm:text-[17px] text-[#262523] leading-[1.72] font-normal">
          {highlightNumbers(
            "批量作弊治理重点关注[[体育与真人集群套利]]，全年呈「[[Q3 冲高、Q4 回落]]」走势——跨站显隐关联上线后，可在提款前自动识别并拦截集群风险。"
          )}
        </p>
        <ReportBubbleList
          items={[
            {
              code: "01",
              label: "体育真人占主体",
              tone: "accent",
              content: highlightNumbers(
                `[[体育批量]]（${fmtPct(annualSummary.catTotals[0], annualSummary.grandTotal)}）与[[真人批量]]（${fmtPct(annualSummary.catTotals[1], annualSummary.grandTotal)}）构成工作室拦截核心，叠加彩票批量前三大类型合占 [[${top3Pct}]]。`
              ),
            },
            {
              code: "02",
              label: "Q3 赛事叠加冲高",
              tone: "accent",
              content: highlightNumbers(
                "Q3 [[世界杯与常规赛事叠加]]推高集群套利规模，全季工作室拦截达 [[4,504.27 w]]，体育批量单季拦截同步冲高至 [[1,819.29 w]]。"
              ),
            },
            {
              code: "03",
              label: "Q4 显隐协同回落",
              tone: "accent",
              content: highlightNumbers(
                "Q4 提款环节[[显性串查 + 隐形归类]]持续生效，跨站同伙与伪装账号新增规模收窄，全季拦截规模回落至 [[3,920.00 w]]（较 Q3 -12.97%）。"
              ),
            },
          ]}
        />
      </div>

      {/* 左右两列：左列季度堆叠柱状图 + 右列六大类作弊构成 */}
      <div className="border-t border-t-[#d6d3cc] border-b border-b-[#d6d3cc] grid grid-cols-1 lg:grid-cols-2 divide-y lg:divide-y-0 divide-[#ebe8e1] items-stretch">
        {/* 左列：季度堆叠柱状图 */}
        <div className="min-w-0 py-5 lg:pr-8 lg:border-r lg:border-[#ebe8e1] flex flex-col gap-4">
          <div className="min-h-[30px] pb-2.5 border-b border-[#ebe8e1] flex flex-wrap items-baseline justify-between gap-2">
            <h5 className="report-exhibit-title">季度对比</h5>
            <ReportChartLegend
              compact
              items={[
                { label: "体育批量", color: chartColors.blue },
                { label: "真人批量", color: chartColors.ink },
                { label: "彩票/电子/电竞等", color: "#c7c4bc" },
              ]}
            />
          </div>

          <div className="w-full h-[296px] lg:h-[312px] min-w-0">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={quarterlyChartData}
                margin={{ top: 28, right: 12, left: 0, bottom: 4 }}
                barCategoryGap="28%"
              >
                <CartesianGrid strokeDasharray="3 3" stroke={chartColors.grid} vertical={false} />
                <XAxis
                  dataKey="quarter"
                  height={28}
                  tick={renderQuarterAxisTick}
                  axisLine={{ stroke: chartColors.ink, strokeWidth: 1 }}
                  tickLine={false}
                />
                <YAxis
                  tick={{ ...chartAxisTick, fontSize: 13 }}
                  axisLine={false}
                  tickLine={false}
                  width={48}
                  domain={[0, 5200]}
                  ticks={[0, 1500, 3000, 4500]}
                  tickFormatter={(v) => `${v}`}
                />
                <Tooltip
                  cursor={{ fill: "rgba(20, 20, 19, 0.04)" }}
                  contentStyle={chartTooltipStyle}
                  labelStyle={chartTooltipLabelStyle}
                  itemStyle={chartTooltipItemStyle}
                  formatter={(val, name) => [`${fmtAmt(Number(val ?? 0))} w`, String(name ?? "")]}
                  labelFormatter={(label) => label}
                />
                <ReferenceLine
                  y={avgQuarterTotal}
                  stroke="#52504c"
                  strokeDasharray="4 3"
                  strokeWidth={1}
                  label={{
                    value: `季均 ${avgQuarterTotal.toLocaleString("en-US", { minimumFractionDigits: 1, maximumFractionDigits: 1 })}`,
                    position: "insideTopRight",
                    fill: "#52504c",
                    fontSize: 13,
                    fontWeight: 600,
                  }}
                />
                <Bar
                  dataKey="sports"
                  name="体育批量"
                  stackId="studio"
                  fill={chartColors.blue}
                  barSize={46}
                  isAnimationActive={false}
                />
                <Bar
                  dataKey="live"
                  name="真人批量"
                  stackId="studio"
                  fill={chartColors.ink}
                  barSize={46}
                  isAnimationActive={false}
                />
                <Bar
                  dataKey="otherRest"
                  name="彩票/电子/电竞等"
                  stackId="studio"
                  fill="#c7c4bc"
                  barSize={46}
                  isAnimationActive={false}
                >
                  <LabelList
                    dataKey="totalVal"
                    position="top"
                    content={({ x, y, width, value, index }: RechartsLabelProps) => {
                      const num = Number(value);
                      const isMax = num === maxQuarterTotal;
                      const isQ4 = index === quarterlyChartData.length - 1;
                      return (
                        <text
                          x={Number(x) + Number(width) / 2}
                          y={Number(y) - 8}
                          textAnchor="middle"
                          fill={isMax ? "#141413" : isQ4 ? "#1a365d" : chartColors.ink}
                          fontSize={isMax || isQ4 ? 13 : 12.5}
                          fontWeight={isMax || isQ4 ? 700 : 600}
                          fontFamily="var(--font-sans, sans-serif)"
                        >
                          {num.toLocaleString("zh-CN", { minimumFractionDigits: 1, maximumFractionDigits: 1 })} w
                        </text>
                      );
                    }}
                  />
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* 右列：六大类作弊构成 */}
        <div className="min-w-0 py-5 lg:pl-8 flex flex-col gap-4">
          <div className="min-h-[30px] pb-2.5 border-b border-[#ebe8e1] flex flex-wrap items-baseline justify-between gap-2">
            <h5 className="report-exhibit-title">类型构成</h5>
            <span className="text-[13px] text-[#52504c] tabular-nums">
              体育批量 {fmtPct(annualSummary.catTotals[0], annualSummary.grandTotal)} · 真人批量 {fmtPct(annualSummary.catTotals[1], annualSummary.grandTotal)} · 其余 {otherCategoriesPct}
            </span>
          </div>

          <div className="lg:h-[312px] flex flex-col justify-between gap-3.5 lg:gap-0 py-0.5 tabular-nums">
            {categoryStructure.map((cat) => {
              const barColor =
                cat.tone === "blue"
                  ? "bg-[#1a365d]"
                  : cat.tone === "ink"
                    ? "bg-[#141413]"
                    : "bg-[#c7c4bc]";
              return (
                <div key={cat.name} className="space-y-1.5">
                  <div className="flex items-baseline justify-between gap-2 text-[14px]">
                    <span className="font-semibold text-[#141413]">{cat.name}</span>
                    <span className="whitespace-nowrap">
                      <strong className="text-[#141413] font-semibold">{cat.amount}</strong>
                      <span
                        className={`ml-2 inline-block w-[56px] text-right font-semibold ${
                          cat.tone === "blue" ? "text-[#1a365d]" : "text-[#52504c]"
                        }`}
                      >
                        {cat.share.toFixed(2)}%
                      </span>
                    </span>
                  </div>
                  <div className="h-2 w-full bg-[#eeebe4]">
                    <div
                      className={`h-full ${barColor}`}
                      style={{ width: `${Math.max(cat.share, 1.5)}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* 附表 1：26 Q1–Q4 季度汇总对比 */}
      <div className="report-module-stack">
        <ReportSubmoduleHeader
          title="附表 · 工作室拦截季度汇总与站点分类明细"
          rightContent="单位：w（万元）"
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
                  <td className="pl-2 pr-4 py-2.5 text-right font-semibold text-[#1a365d]">100%</td>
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
              分站点 × 分类拦截明细
            </span>
            <InterceptionPeriodTabs
              selectedPeriod={selectedPeriod}
              onSelect={setSelectedPeriod}
              ariaLabel="工作室分站点明细季度切换"
              keyPrefix="studio-table"
            />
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
                  const isSiteY4 = row.site === "4";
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

          <p className="text-[13px] text-[#66635e] leading-[1.6] tabular-nums">
            注：26 Q3 为实绩明细；26 Q1、Q2、Q4 为参照 Q3 结构与季度趋势（Q1–Q2 季均约 4,140 w，Q4 降至约 3,920 w）推算的参考口径，随分季台账核定同步更新。各分项因四舍五入可能与合计存在 0.01 尾差。
          </p>
        </div>
      </div>
    </div>
  );
};
