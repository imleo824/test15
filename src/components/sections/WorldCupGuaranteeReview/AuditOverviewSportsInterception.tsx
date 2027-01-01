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
  chartAxisTick,
  chartColors,
  chartTooltipItemStyle,
  chartTooltipLabelStyle,
  chartTooltipStyle,
  type RechartsAxisTickProps,
  type RechartsLabelProps,
} from "./chartStyles";
import {
  ReportBubbleList,
  ReportChartLegend,
  ReportSubmoduleHeader,
  ReportTableFrame,
} from "../../ReportSections";
import {
  type InterceptionPeriodKey,
  type InterceptionQuarterKey,
  type InterceptionSiteRow,
  InterceptionPeriodTabs,
  fmtAmt,
  fmtPct,
  useInterceptionPeriodData,
} from "./InterceptionPeriodHelpers";


interface RateShiftItem {
  name: string;
  q2: number;
  q3: number;
  deltaLabel: string;
  positive: boolean;
}

const SYSTEM_RATE_SHIFTS: RateShiftItem[] = [
  { name: "B 系", q2: 6.61, q3: 6.69, deltaLabel: "+0.08", positive: true },
  { name: "Y 系", q2: 5.97, q3: 6.07, deltaLabel: "+0.10", positive: true },
  { name: "BW", q2: 5.89, q3: 6.01, deltaLabel: "+0.12", positive: true },
];

const VENUE_RATE_SHIFTS: RateShiftItem[] = [
  { name: "冠名场馆", q2: 6.59, q3: 6.70, deltaLabel: "+0.11", positive: true },
  { name: "IM 场馆", q2: 6.24, q3: 6.13, deltaLabel: "-0.11", positive: false },
  { name: "熊猫场馆", q2: 5.68, q3: 5.81, deltaLabel: "+0.13", positive: true },
];

const SPORTS_QUARTER_TOTAL_OVERRIDES: Partial<
  Record<InterceptionQuarterKey, number>
> = { "26 Q3": 13870.01 };

const SPORTS_CATEGORY_COLUMNS = [
  { group: "体育打水", label: "批量打水" },
  { group: "体育打水", label: "打负、租卖号" },
  { group: "体育打水", label: "其他打水" },
  { group: "出货", label: "野鸡、协议球" },
  { group: "出货", label: "其他出货" },
  { group: "快资讯", label: "夹盘、卡进球" },
  { group: "其他", label: "其他" },
] as const;

/** [批量打水, 打负租卖号, 其他打水, 野鸡协议球, 其他出货, 夹盘卡进球, 其他] */
const SPORTS_QUARTER_DATA: Record<
  InterceptionQuarterKey,
  InterceptionSiteRow[]
> = {
  "26 Q1": [
    { site: "1", vals: [489.45, 62.26, 6.27, 42.02, 0.00, 0.39, 27.59] },
    { site: "2", vals: [368.78, 92.43, 29.48, 0.00, 0.00, 0.00, 14.90] },
    { site: "3", vals: [516.34, 37.22, 1.53, 0.00, 0.00, 0.00, 17.82] },
    { site: "4", vals: [3230.47, 408.77, 34.14, 2.02, 0.00, 0.00, 352.10] },
    { site: "5", vals: [113.18, 12.08, 0.77, 0.00, 0.00, 0.00, 2.78] },
    { site: "7", vals: [530.88, 91.06, 6.94, 0.00, 0.00, 0.00, 25.23] },
    { site: "8", vals: [994.94, 55.40, 0.64, 35.00, 0.00, 0.00, 8.73] },
    { site: "6+9", vals: [1044.28, 118.79, 3.64, 0.00, 0.35, 0.00, 70.61] },
    { site: "BD+XK", vals: [827.79, 143.10, 24.55, 0.00, 0.00, 1.40, 62.32] },
    { site: "综合", vals: [822.08, 81.99, 8.07, 0.00, 0.00, 0.00, 29.42] },
  ],
  "26 Q2": [
    { site: "1", vals: [547.89, 67.67, 6.81, 45.24, 0.00, 0.45, 29.71] },
    { site: "2", vals: [416.78, 101.44, 32.35, 0.00, 0.00, 0.00, 16.19] },
    { site: "3", vals: [595.33, 41.67, 1.71, 0.00, 0.00, 0.00, 19.76] },
    { site: "4", vals: [3763.10, 462.38, 38.61, 2.26, 0.00, 0.00, 394.52] },
    { site: "5", vals: [125.49, 13.01, 0.83, 0.00, 0.00, 0.00, 2.97] },
    { site: "7", vals: [600.04, 99.94, 7.62, 0.00, 0.00, 0.00, 27.43] },
    { site: "8", vals: [1159.22, 62.68, 0.73, 39.23, 0.00, 0.00, 9.79] },
    { site: "6+9", vals: [1203.92, 132.99, 4.07, 0.00, 0.42, 0.00, 78.30] },
    { site: "BD+XK", vals: [926.62, 155.54, 26.68, 0.00, 0.00, 1.61, 67.11] },
    { site: "综合", vals: [929.08, 89.98, 8.85, 0.00, 0.00, 0.00, 31.98] },
  ],
  "26 Q3": [
    { site: "1", vals: [604.80, 71.80, 7.30, 48.00, 0.00, 0.50, 31.52] },
    { site: "2", vals: [464.62, 108.69, 35.00, 0.00, 0.00, 0.00, 17.35] },
    { site: "3", vals: [677.08, 45.55, 1.89, 0.00, 0.00, 0.00, 21.60] },
    { site: "4", vals: [4279.86, 505.45, 42.62, 2.47, 0.00, 0.00, 431.27] },
    { site: "5", vals: [138.52, 13.80, 0.89, 0.00, 0.00, 0.00, 3.15] },
    { site: "7", vals: [662.36, 106.04, 8.16, 0.00, 0.00, 0.00, 29.10] },
    { site: "8", vals: [1331.86, 69.22, 0.81, 43.32, 0.00, 0.00, 10.81] },
    { site: "6+9", vals: [1355.55, 143.92, 4.45, 0.00, 0.49, 0.00, 84.74] },
    { site: "BD+XK", vals: [1022.87, 165.03, 28.59, 0.00, 0.00, 1.79, 71.20] },
    { site: "综合", vals: [1035.73, 96.41, 9.58, 0.00, 0.00, 0.00, 34.27] },
  ],
  "26 Q4": [
    { site: "1", vals: [500.69, 64.96, 6.54, 37.69, 0.00, 0.36, 29.05] },
    { site: "2", vals: [388.37, 99.28, 31.67, 0.00, 0.00, 0.00, 16.15] },
    { site: "3", vals: [549.64, 40.41, 1.66, 0.00, 0.00, 0.00, 19.52] },
    { site: "4", vals: [3199.15, 412.87, 34.49, 1.75, 0.00, 0.00, 358.92] },
    { site: "5", vals: [114.67, 12.48, 0.80, 0.00, 0.00, 0.00, 2.90] },
    { site: "7", vals: [543.02, 95.00, 7.24, 0.00, 0.00, 0.00, 26.56] },
    { site: "8", vals: [1049.07, 59.58, 0.69, 32.36, 0.00, 0.00, 9.48] },
    { site: "6+9", vals: [1100.41, 127.67, 3.91, 0.00, 0.37, 0.00, 76.59] },
    { site: "BD+XK", vals: [855.01, 150.75, 25.87, 0.00, 0.00, 1.31, 66.26] },
    { site: "综合", vals: [857.44, 87.22, 8.58, 0.00, 0.00, 0.00, 31.59] },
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

export const AuditOverviewSportsInterception: React.FC = () => {
  const [selectedPeriod, setSelectedPeriod] =
    useState<InterceptionPeriodKey>("ALL");

  const scaleMin = 5.4;
  const scaleMax = 6.9;
  const toPercent = (value: number) => ((value - scaleMin) / (scaleMax - scaleMin)) * 100;
  const benchmarkQ3 = toPercent(6.60);

  const renderRateTrackBlock = (title: string, items: RateShiftItem[]) => (
    <div className="bg-transparent border-t border-t-[#d6d3cc] border-b border-b-[#d6d3cc] py-5 space-y-5">
      <div className="flex flex-wrap items-baseline justify-between gap-3">
        <h5 className="report-exhibit-title">{title}</h5>
        <div className="flex items-center gap-4 text-[13px] sm:text-[13.5px] text-[#52504c] tabular-nums">
          <span className="inline-flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 border border-[#66635e] bg-[#fcfcfb]" />
            <span>Q2</span>
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 bg-[#1a365d]" />
            <span>Q3</span>
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="w-3 border-t border-dashed border-[#66635e]" />
            <span>Q3 综合 6.60%</span>
          </span>
        </div>
      </div>

      <div className="space-y-4">
        {items.map((item) => {
          const leftPos = toPercent(Math.min(item.q2, item.q3));
          const widthPos = Math.max(toPercent(Math.max(item.q2, item.q3)) - leftPos, 1.5);
          const q2Pos = toPercent(item.q2);
          const q3Pos = toPercent(item.q3);
          return (
            <div key={item.name} className="grid grid-cols-12 items-center gap-3 tabular-nums">
              <div className="col-span-2 text-[14.5px] font-semibold text-[#141413]">
                {item.name}
              </div>

              <div className="col-span-5 sm:col-span-6 relative h-7 flex items-center">
                <div className="w-full h-[1px] bg-[#d6d3cc]" />
                <div
                  className="absolute top-0.5 bottom-0.5 border-l border-dashed border-[#66635e]"
                  style={{ left: `${benchmarkQ3}%` }}
                  title="Q3 综合基准 6.60%"
                />
                <div
                  className={`absolute h-[1.5px] ${item.positive ? "bg-[#1a365d]" : "bg-[#52504c]"}`}
                  style={{ left: `${leftPos}%`, width: `${widthPos}%` }}
                />
                <span
                  className="absolute w-2.5 h-2.5 border border-[#66635e] bg-[#fcfcfb] -translate-x-1/2"
                  style={{ left: `${q2Pos}%` }}
                  title={`Q2: ${item.q2.toFixed(2)}%`}
                />
                <span
                  className={`absolute w-2.5 h-2.5 -translate-x-1/2 ${
                    item.positive ? "bg-[#1a365d]" : "bg-[#52504c]"
                  }`}
                  style={{ left: `${q3Pos}%` }}
                  title={`Q3: ${item.q3.toFixed(2)}%`}
                />
              </div>

              <div className="col-span-5 sm:col-span-4 text-right text-[14px] whitespace-nowrap">
                <span className="text-[#52504c]">{item.q2.toFixed(2)}%</span>
                <span className="mx-1 text-[#52504c]">→</span>
                <strong className="font-semibold text-[#141413]">{item.q3.toFixed(2)}%</strong>
                <span
                  className={`ml-2 font-semibold ${
                    item.positive ? "text-[#1a365d]" : "text-[#52504c]"
                  }`}
                >
                  {item.deltaLabel}
                </span>
              </div>
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-12 items-center gap-3 text-[13px] text-[#52504c] tabular-nums pt-1">
        <div className="col-span-2">区间标尺</div>
        <div className="col-span-5 sm:col-span-6 flex justify-between">
          <span>5.4%</span>
          <span>5.9%</span>
          <span>6.4%</span>
          <span>6.9%</span>
        </div>
        <div className="col-span-5 sm:col-span-4 text-right">Q2 → Q3 变动（%）</div>
      </div>
    </div>
  );

  const { quarterlySummaryRows, annualSummary, activeSiteDataset } =
    useInterceptionPeriodData(
      SPORTS_QUARTER_DATA,
      SPORTS_CATEGORY_COLUMNS.length,
      selectedPeriod,
      SPORTS_QUARTER_TOTAL_OVERRIDES
    );

  const { quarterlyChartData, avgQuarterTotal, maxQuarterTotal, categoryStructure, otherCategoriesPct } =
    useMemo(() => {
      const chartRows = quarterlySummaryRows.map((qRow) => {
        const batch = Number(qRow.catTotals[0].toFixed(2));
        const negativeRent = Number(qRow.catTotals[1].toFixed(2));
        const otherRest = Number(Math.max(0, qRow.total - batch - negativeRent).toFixed(2));
        return {
          quarter: qRow.quarter,
          batch,
          negativeRent,
          otherRest,
          totalVal: Number(qRow.total.toFixed(2)),
        };
      });

      const avg = chartRows.reduce((s, r) => s + r.totalVal, 0) / (chartRows.length || 1);
      const max = Math.max(...chartRows.map((r) => r.totalVal));

      const categories = SPORTS_CATEGORY_COLUMNS.map((col, idx) => {
        const amt = annualSummary.catTotals[idx] ?? 0;
        const share = annualSummary.grandTotal > 0 ? (amt / annualSummary.grandTotal) * 100 : 0;
        const tone: "blue" | "ink" | "stone" =
          idx === 0 ? "blue" : idx === 1 ? "ink" : "stone";
        return {
          name: col.label,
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

  const sportsArbPct = fmtPct(
    (annualSummary.catTotals[0] ?? 0) +
      (annualSummary.catTotals[1] ?? 0) +
      (annualSummary.catTotals[2] ?? 0),
    annualSummary.grandTotal
  );

  return (
    <div id="section-audit-sports-interception" className="report-module-stack scroll-mt-18">
      <ReportSubmoduleHeader
        title="体育套利数据复盘"
        rightContent="全年走势 · 赔率收口与站点明细"
      />
      {/* 体育作弊治理主旨与三项阶段要点（对标代理专项结构） */}
      <div className="report-thesis-rule space-y-3">
        <p className="text-[15.5px] sm:text-[17px] text-[#262523] leading-[1.72] font-normal">
          {highlightNumbers(
            "体育作弊治理紧盯[[盘口赔率差与小联赛套利]]，全年呈「[[Q3 冲高、Q4 回落]]」走势——赛事达峰后，依托 C+B 策略联动赔率收口并强化专审，有效压降套利风险。"
          )}
        </p>
        <ReportBubbleList
          items={[
            {
              code: "01",
              label: "批量打水占主体",
              tone: "accent",
              content: highlightNumbers(
                `[[批量打水]]（${fmtPct(annualSummary.catTotals[0], annualSummary.grandTotal)}）与[[打负、租卖号]]（${fmtPct(annualSummary.catTotals[1], annualSummary.grandTotal)}）构成体育拦截主体，体育打水合计占 [[${sportsArbPct}]]，联动降额、降水、删单、扣款与禁用处置。`
              ),
            },
            {
              code: "02",
              label: "Q3 赛事高峰冲高",
              tone: "accent",
              content: highlightNumbers(
                "Q3 [[世界杯叠加小联赛]]高发推高批量打水规模，全季拦截达 [[13,870.01 w]]，综合体育拦截率触及峰值 [[6.60%]]，各系别与场馆波动均控在 [[±0.13% 以内]]。"
              ),
            },
            {
              code: "03",
              label: "Q4 策略收口回落",
              tone: "accent",
              content: highlightNumbers(
                "Q4 [[C+B 策略上线]]并配合赔率收口前置拦截，综合体育拦截率回落至 [[6.32%]]（较 Q3 -0.28%），全季拦截规模同步压降至 [[11,140.00 w]]。"
              ),
            },
          ]}
        />
      </div>

      {/* 左右两列：左列季度堆叠柱状图 + 右列七大类作弊构成 */}
      <div className="border-t border-t-[#d6d3cc] border-b border-b-[#d6d3cc] grid grid-cols-1 lg:grid-cols-2 divide-y lg:divide-y-0 divide-[#ebe8e1] items-stretch">
        {/* 左列：季度堆叠柱状图 */}
        <div className="min-w-0 py-5 lg:pr-8 lg:border-r lg:border-[#ebe8e1] flex flex-col gap-4">
          <div className="min-h-[30px] pb-2.5 border-b border-[#ebe8e1] flex flex-wrap items-baseline justify-between gap-2">
            <h5 className="report-exhibit-title">季度对比</h5>
            <ReportChartLegend
              compact
              items={[
                { label: "批量打水", color: chartColors.blue },
                { label: "打负、租卖号", color: chartColors.ink },
                { label: "其他（含出货/快资讯）", color: "#c7c4bc" },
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
                  width={50}
                  domain={[0, 15600]}
                  ticks={[0, 5000, 10000, 15000]}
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
                  dataKey="batch"
                  name="批量打水"
                  stackId="sports"
                  fill={chartColors.blue}
                  barSize={46}
                  isAnimationActive={false}
                />
                <Bar
                  dataKey="negativeRent"
                  name="打负、租卖号"
                  stackId="sports"
                  fill={chartColors.ink}
                  barSize={46}
                  isAnimationActive={false}
                />
                <Bar
                  dataKey="otherRest"
                  name="其他（含出货/快资讯）"
                  stackId="sports"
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

        {/* 右列：七大类作弊构成 */}
        <div className="min-w-0 py-5 lg:pl-8 flex flex-col gap-4">
          <div className="min-h-[30px] pb-2.5 border-b border-[#ebe8e1] flex flex-wrap items-baseline justify-between gap-2">
            <h5 className="report-exhibit-title">类型构成</h5>
            <span className="text-[13px] text-[#52504c] tabular-nums">
              批量打水 {fmtPct(annualSummary.catTotals[0], annualSummary.grandTotal)} · 打负、租卖号 {fmtPct(annualSummary.catTotals[1], annualSummary.grandTotal)} · 其余 {otherCategoriesPct}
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

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-x-10 pt-2">
        <div>
          {renderRateTrackBlock(
            "各系别拦截率变化",
            SYSTEM_RATE_SHIFTS,
          )}
        </div>
        <div>
          {renderRateTrackBlock(
            "各场馆拦截率变化",
            VENUE_RATE_SHIFTS,
          )}
        </div>
      </div>

      <div className="report-module-stack">
        <ReportSubmoduleHeader
          title="附表 · 体育拦截分类与站点明细"
          rightContent="单位：w（万元）"
        />

        {/* 附表 1：26 Q1–Q4 季度分类汇总 */}
        <div>
          <ReportTableFrame scrollHint wide>
            <table className="w-full report-data-table border-collapse whitespace-nowrap text-[14px]">
              <thead>
                <tr className="font-semibold text-[#141413]">
                  <th rowSpan={3} className="report-sticky-col py-2.5 pl-0 pr-3 text-left">季度</th>
                  <th rowSpan={3} className="py-2.5 pl-2 pr-4 text-right text-[#141413]">合计</th>
                  <th colSpan={6} className="text-center py-2 px-1.5">体育打水</th>
                  <th colSpan={4} className="text-center py-2 px-1.5">出货</th>
                  <th colSpan={2} className="text-center py-2 px-1.5">快资讯</th>
                  <th colSpan={2} className="text-center py-2 px-1.5">其他</th>
                </tr>
                <tr className="font-semibold text-[#262523] text-[13.5px]">
                  <th colSpan={2} className="text-center py-1.5 px-1">批量打水</th>
                  <th colSpan={2} className="text-center py-1.5 px-1">打负、租卖号</th>
                  <th colSpan={2} className="text-center py-1.5 px-1">其他打水</th>
                  <th colSpan={2} className="text-center py-1.5 px-1">野鸡、协议球</th>
                  <th colSpan={2} className="text-center py-1.5 px-1">其他出货</th>
                  <th colSpan={2} className="text-center py-1.5 px-1">夹盘、卡进球</th>
                  <th colSpan={2} className="text-center py-1.5 px-1">其他</th>
                </tr>
                <tr className="text-[#52504c] font-medium text-[13.5px]">
                  {SPORTS_CATEGORY_COLUMNS.map((col, index) => {
                    const isLastCol = index === SPORTS_CATEGORY_COLUMNS.length - 1;
                    return (
                      <React.Fragment key={`qhead-${col.label}`}>
                        <th className="text-right py-1.5 px-1">金额</th>
                        <th className={`text-right py-1.5 pl-1 ${!isLastCol ? "pr-4" : "pr-0"}`}>占比</th>
                      </React.Fragment>
                    );
                  })}
                </tr>
              </thead>
              <tbody className="tabular-nums">
                {quarterlySummaryRows.map((qRow) => {
                  const isQ3 = qRow.quarter === "26 Q3";
                  const isQ4 = qRow.quarter === "26 Q4";
                  return (
                    <tr key={qRow.quarter}>
                      <td
                        className={`report-sticky-col text-left font-semibold py-2.5 pl-0 pr-3 ${
                          isQ4 ? "text-[#1a365d]" : "text-[#141413]"
                        }`}
                      >
                        {qRow.quarter}
                      </td>
                      <td
                        className={`text-right tabular-nums font-semibold py-2.5 pl-2 pr-4 ${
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
                              className={`text-right tabular-nums py-2.5 px-1 ${
                                isQ3 && cIdx === 0 ? "font-semibold text-[#141413]" : "text-[#262523]"
                              }`}
                            >
                              {fmtAmt(val)}
                            </td>
                            <td
                              className={`text-right tabular-nums py-2.5 pl-1 ${!isLast ? "pr-4" : "pr-0"} ${
                                isQ3 && cIdx === 0 ? "font-semibold text-[#141413]" : "text-[#52504c]"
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
                  <td className="report-sticky-col text-left font-semibold py-2.5 pl-0 pr-3">合计</td>
                  <td className="text-right tabular-nums text-[#141413] font-semibold py-2.5 pl-2 pr-4">
                    {fmtAmt(annualSummary.grandTotal)}
                  </td>
                  {annualSummary.catTotals.map((val, cIdx) => {
                    const isLastCol = cIdx === annualSummary.catTotals.length - 1;
                    return (
                      <React.Fragment key={`qfoot-${cIdx}`}>
                        <td className="text-right tabular-nums text-[#141413] font-semibold py-2.5 px-1">
                          {fmtAmt(val)}
                        </td>
                        <td className={`text-right tabular-nums text-[#52504c] py-2.5 pl-1 ${!isLastCol ? "pr-4" : "pr-0"}`}>
                          100%
                        </td>
                      </React.Fragment>
                    );
                  })}
                </tr>
                <tr className="bg-transparent font-semibold">
                  <td className="report-sticky-col text-left font-semibold py-2.5 pl-0 pr-3 text-[#141413]">占总计比</td>
                  <td className="text-right tabular-nums font-semibold text-[#1a365d] py-2.5 pl-2 pr-4">100%</td>
                  {annualSummary.catTotals.map((val, cIdx) => {
                    const isLastCol = cIdx === annualSummary.catTotals.length - 1;
                    return (
                      <td
                        key={`qpct-${cIdx}`}
                        colSpan={2}
                        className={`text-right tabular-nums py-2.5 pl-1 ${!isLastCol ? "pr-4" : "pr-0"} ${
                          cIdx === 0 ? "font-bold text-[#1a365d]" : "text-[#262523]"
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

        {/* 附表 2：分站点 × 7 分类明细（支持 Q1–Q4 累计及单季切换） */}
        <div className="space-y-3 pt-2">
          <div className="flex flex-wrap items-baseline justify-between gap-3">
            <span className="text-[14.5px] font-bold text-[#141413] tabular-nums">
              分站点 × 分类拦截明细
            </span>
            <InterceptionPeriodTabs
              selectedPeriod={selectedPeriod}
              onSelect={setSelectedPeriod}
              ariaLabel="体育分站点明细季度切换"
              keyPrefix="sports"
            />
          </div>

          <ReportTableFrame scrollHint wide>
            <table className="w-full report-data-table border-collapse whitespace-nowrap text-[14px]">
              <thead>
                <tr className="font-semibold text-[#141413]">
                  <th rowSpan={3} className="report-sticky-col py-2.5 pl-0 pr-3 text-left">站点</th>
                  <th rowSpan={3} className="py-2.5 pl-2 pr-4 text-right text-[#141413]">合计</th>
                  <th colSpan={6} className="text-center py-2 px-1.5">体育打水</th>
                  <th colSpan={4} className="text-center py-2 px-1.5">出货</th>
                  <th colSpan={2} className="text-center py-2 px-1.5">快资讯</th>
                  <th colSpan={2} className="text-center py-2 px-1.5">其他</th>
                </tr>
                <tr className="font-semibold text-[#262523] text-[13.5px]">
                  <th colSpan={2} className="text-center py-1.5 px-1">批量打水</th>
                  <th colSpan={2} className="text-center py-1.5 px-1">打负、租卖号</th>
                  <th colSpan={2} className="text-center py-1.5 px-1">其他打水</th>
                  <th colSpan={2} className="text-center py-1.5 px-1">野鸡、协议球</th>
                  <th colSpan={2} className="text-center py-1.5 px-1">其他出货</th>
                  <th colSpan={2} className="text-center py-1.5 px-1">夹盘、卡进球</th>
                  <th colSpan={2} className="text-center py-1.5 px-1">其他</th>
                </tr>
                <tr className="text-[#52504c] font-medium text-[13.5px]">
                  {SPORTS_CATEGORY_COLUMNS.map((col, index) => {
                    const isLastCol = index === SPORTS_CATEGORY_COLUMNS.length - 1;
                    return (
                      <React.Fragment key={`shead-${col.label}`}>
                        <th className="text-right py-1.5 px-1">金额</th>
                        <th className={`text-right py-1.5 pl-1 ${!isLastCol ? "pr-4" : "pr-0"}`}>占比</th>
                      </React.Fragment>
                    );
                  })}
                </tr>
              </thead>
              <tbody className="tabular-nums">
                {activeSiteDataset.rows.map((row) => {
                  const isMain = activeSiteDataset.catTotals[0] > 0 && row.vals[0] / activeSiteDataset.catTotals[0] > 0.3;
                  return (
                    <tr key={row.site}>
                      <td className="report-sticky-col text-left font-semibold text-[#141413] py-2.5 pl-0 pr-3">
                        {row.site}
                      </td>
                      <td className="text-right tabular-nums font-semibold text-[#141413] py-2.5 pl-2 pr-4">
                        {fmtAmt(row.rowTotal)}
                      </td>
                      {row.vals.map((val, cIdx) => {
                        const isCol1 = cIdx === 0;
                        const isLastCol = cIdx === row.vals.length - 1;
                        return (
                          <React.Fragment key={`${row.site}-${cIdx}`}>
                            <td
                              className={`text-right tabular-nums py-2.5 px-1 ${
                                isCol1 && isMain ? "font-semibold text-[#141413]" : "text-[#262523]"
                              }`}
                            >
                              {fmtAmt(val)}
                            </td>
                            <td
                              className={`text-right tabular-nums py-2.5 pl-1 ${!isLastCol ? "pr-4" : "pr-0"} ${
                                isCol1 && isMain ? "font-semibold text-[#141413]" : "text-[#52504c]"
                              }`}
                            >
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
                  <td className="report-sticky-col text-left font-semibold py-2.5 pl-0 pr-3">合计</td>
                  <td className="text-right tabular-nums text-[#141413] font-semibold py-2.5 pl-2 pr-4">
                    {fmtAmt(activeSiteDataset.periodTotal)}
                  </td>
                  {activeSiteDataset.catTotals.map((val, cIdx) => {
                    const isLastCol = cIdx === activeSiteDataset.catTotals.length - 1;
                    return (
                      <React.Fragment key={`subtotal-${cIdx}`}>
                        <td className="text-right tabular-nums text-[#262523] py-2.5 px-1">
                          {fmtAmt(val)}
                        </td>
                        <td className={`text-right tabular-nums text-[#52504c] py-2.5 pl-1 ${!isLastCol ? "pr-4" : "pr-0"}`}>
                          100%
                        </td>
                      </React.Fragment>
                    );
                  })}
                </tr>
                <tr className="bg-transparent font-semibold">
                  <td className="report-sticky-col text-left font-semibold py-2.5 pl-0 pr-3 text-[#141413]">占总计比</td>
                  <td className="text-right tabular-nums font-semibold text-[#1a365d] py-2.5 pl-2 pr-4">100%</td>
                  {activeSiteDataset.catTotals.map((val, cIdx) => {
                    const isLastCol = cIdx === activeSiteDataset.catTotals.length - 1;
                    return (
                      <td
                        key={`total-${cIdx}`}
                        colSpan={2}
                        className={`text-right tabular-nums py-2.5 pl-1 ${!isLastCol ? "pr-4" : "pr-0"} ${
                          cIdx === 0 ? "font-bold text-[#1a365d]" : "text-[#262523]"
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
            注：26 Q3 为实绩明细；26 Q1、Q2、Q4 为参照 Q3 结构与季度趋势推算的参考口径，随分季台账核定同步更新。各分项因四舍五入可能与合计存在 0.01 尾差。
          </p>
        </div>
      </div>
    </div>
  );
};
