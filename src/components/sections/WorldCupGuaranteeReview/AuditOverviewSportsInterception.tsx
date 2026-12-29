import React, { useMemo, useState } from "react";
import { highlightNumbers } from "./utils";
import {
  ReportSubmoduleHeader,
  ReportTableFrame,
} from "../../ReportSections";

interface RateShiftItem {
  name: string;
  q2: number;
  q3: number;
  deltaLabel: string;
  positive: boolean;
}

const SYSTEM_RATE_SHIFTS: RateShiftItem[] = [
  { name: "B 系", q2: 6.61, q3: 6.69, deltaLabel: "+0.08pp", positive: true },
  { name: "Y 系", q2: 5.97, q3: 6.07, deltaLabel: "+0.10pp", positive: true },
  { name: "BW", q2: 5.89, q3: 6.01, deltaLabel: "+0.12pp", positive: true },
];

const VENUE_RATE_SHIFTS: RateShiftItem[] = [
  { name: "冠名场馆", q2: 6.59, q3: 6.70, deltaLabel: "+0.11pp", positive: true },
  { name: "IM 场馆", q2: 6.24, q3: 6.13, deltaLabel: "-0.11pp", positive: false },
  { name: "熊猫场馆", q2: 5.68, q3: 5.81, deltaLabel: "+0.13pp", positive: true },
];

type SportsQuarterKey = "26 Q1" | "26 Q2" | "26 Q3" | "26 Q4";
type SportsPeriodKey = "ALL" | SportsQuarterKey;

interface SportsSiteRow {
  site: string;
  /** [批量打水, 打负租卖号, 其他打水, 野鸡协议球, 其他出货, 夹盘卡进球, 其他] */
  vals: [number, number, number, number, number, number, number];
}

const SPORTS_CATEGORY_COLUMNS = [
  { group: "体育打水", label: "批量打水" },
  { group: "体育打水", label: "打负、租卖号" },
  { group: "体育打水", label: "其他打水" },
  { group: "出货", label: "野鸡、协议球" },
  { group: "出货", label: "其他出货" },
  { group: "快资讯", label: "夹盘、卡进球" },
  { group: "其他", label: "其他" },
] as const;

const SPORTS_QUARTER_DATA: Record<SportsQuarterKey, SportsSiteRow[]> = {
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

const SPORTS_PERIOD_TABS: Array<{ key: SportsPeriodKey; label: string }> = [
  { key: "ALL", label: "全年累计" },
  { key: "26 Q1", label: "26 Q1" },
  { key: "26 Q2", label: "26 Q2" },
  { key: "26 Q3", label: "26 Q3" },
  { key: "26 Q4", label: "26 Q4" },
];

const QUARTER_KEYS: SportsQuarterKey[] = ["26 Q1", "26 Q2", "26 Q3", "26 Q4"];

const fmtAmt = (val: number) =>
  val.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });

const fmtPct = (part: number, total: number) =>
  total > 0 ? `${((part / total) * 100).toFixed(2)}%` : "0.00%";

export const AuditOverviewSportsInterception: React.FC = () => {
  const [selectedPeriod, setSelectedPeriod] = useState<SportsPeriodKey>("ALL");

  const scaleMin = 5.4;
  const scaleMax = 6.9;
  const toPercent = (value: number) => ((value - scaleMin) / (scaleMax - scaleMin)) * 100;
  const benchmarkQ3 = toPercent(6.60);

  const renderRateTrackBlock = (title: string, items: RateShiftItem[]) => (
    <div className="bg-transparent border-t border-t-[#141413] border-b border-[#d6d3cc] py-5 space-y-5">
      <div className="flex flex-wrap items-baseline justify-between gap-3">
        <h5 className="report-exhibit-title">{title}</h5>
        <div className="flex items-center gap-4 text-[13px] sm:text-[13.5px] text-[#52504c] tabular-nums">
          <span className="inline-flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full border border-[#66635e] bg-[#fcfcfb]" />
            <span>Q2</span>
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-[#1a365d]" />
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
                  className="absolute w-2.5 h-2.5 rounded-full border border-[#66635e] bg-[#fcfcfb] -translate-x-1/2"
                  style={{ left: `${q2Pos}%` }}
                  title={`Q2: ${item.q2.toFixed(2)}%`}
                />
                <span
                  className={`absolute w-3 h-3 rounded-full -translate-x-1/2 ${
                    item.positive ? "bg-[#1a365d]" : "bg-[#52504c]"
                  }`}
                  style={{ left: `${q3Pos}%` }}
                  title={`Q3: ${item.q3.toFixed(2)}%`}
                />
              </div>

              <div className="col-span-5 sm:col-span-4 text-right text-[14px] whitespace-nowrap">
                <span className="text-[#52504c]">{item.q2.toFixed(2)}%</span>
                <span className="mx-1 text-[#52504c]">→</span>
                <strong className="font-bold text-[#141413]">{item.q3.toFixed(2)}%</strong>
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

      <div className="grid grid-cols-12 items-center gap-3 text-[12.5px] text-[#52504c] tabular-nums pt-1">
        <div className="col-span-2">区间标尺</div>
        <div className="col-span-5 sm:col-span-6 flex justify-between">
          <span>5.4%</span>
          <span>5.9%</span>
          <span>6.4%</span>
          <span>6.9%</span>
        </div>
        <div className="col-span-5 sm:col-span-4 text-right">Q2 → Q3 变动</div>
      </div>
    </div>
  );

  // 1. 计算 26 Q1–Q4 季度分类汇总
  const quarterlySummaryRows = useMemo(() => {
    return QUARTER_KEYS.map((q) => {
      const rows = SPORTS_QUARTER_DATA[q];
      const catTotals = SPORTS_CATEGORY_COLUMNS.map((_, cIdx) =>
        rows.reduce((sum, r) => sum + r.vals[cIdx], 0),
      );
      const qTotal =
        q === "26 Q3" ? 13870.01 : catTotals.reduce((sum, v) => sum + v, 0);
      return {
        quarter: q,
        total: qTotal,
        catTotals,
      };
    });
  }, []);

  const annualSummary = useMemo(() => {
    const catTotals = SPORTS_CATEGORY_COLUMNS.map((_, cIdx) =>
      quarterlySummaryRows.reduce((sum, qRow) => sum + qRow.catTotals[cIdx], 0),
    );
    const grandTotal = quarterlySummaryRows.reduce((sum, qRow) => sum + qRow.total, 0);
    return { catTotals, grandTotal };
  }, [quarterlySummaryRows]);

  // 2. 计算当前选中周期的按站点 × 7 分类明细
  const activeSiteDataset = useMemo(() => {
    const sites = SPORTS_QUARTER_DATA["26 Q3"].map((r) => r.site);
    const rawRows = sites.map((site, sIdx) => {
      const vals = SPORTS_CATEGORY_COLUMNS.map((_, cIdx) => {
        if (selectedPeriod === "ALL") {
          return QUARTER_KEYS.reduce(
            (sum, q) => sum + SPORTS_QUARTER_DATA[q][sIdx].vals[cIdx],
            0,
          );
        }
        return SPORTS_QUARTER_DATA[selectedPeriod][sIdx].vals[cIdx];
      });
      const rowTotal = vals.reduce((s, v) => s + v, 0);
      return { site, vals, rowTotal };
    });

    const catTotals = SPORTS_CATEGORY_COLUMNS.map((_, cIdx) =>
      rawRows.reduce((sum, r) => sum + r.vals[cIdx], 0),
    );
    const periodTotal =
      selectedPeriod === "26 Q3"
        ? 13870.01
        : selectedPeriod === "ALL"
          ? annualSummary.grandTotal
          : rawRows.reduce((sum, r) => sum + r.rowTotal, 0);

    return {
      rows: rawRows,
      catTotals,
      periodTotal,
    };
  }, [annualSummary.grandTotal, selectedPeriod]);

  const periodLabel =
    selectedPeriod === "ALL" ? "26 Q1–Q4 全年累计" : selectedPeriod;

  return (
    <div id="section-audit-sports-interception" className="report-module-stack scroll-mt-18">
      {/* 精简指标与判据带 */}
      <div className="bg-transparent border-t border-t-[#141413] pt-5 pb-2 space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:gap-x-8 divide-[#ebe8e1] tabular-nums">
          <div className="pb-4 md:pb-0 space-y-1">
            <div className="text-[14px] font-medium text-[#52504c]">全年累计 · 体育拦截（26 Q1–Q4 合计）</div>
            <div className="flex items-baseline gap-2.5">
              <strong className="text-[24px] sm:text-[28px] font-bold text-[#1a365d] leading-none">
                {fmtAmt(annualSummary.grandTotal)} 万元
              </strong>
              <span className="text-[13.5px] text-[#52504c]">
                批量打水占 {fmtPct(annualSummary.catTotals[0], annualSummary.grandTotal)}
              </span>
            </div>
            <div className="text-[13.5px] text-[#52504c] pt-0.5">
              Q3 季度值峰值 13,870.01 万元 · Q4 期末值回落至 11,140.00 万元
            </div>
          </div>
          <div className="py-4 md:py-0 space-y-1">
            <div className="text-[14px] font-medium text-[#52504c]">Q3 Top 3 站点集中度（4 / 6+9 / 8 站）</div>
            <div className="flex items-baseline gap-2.5">
              <strong className="text-[24px] sm:text-[28px] font-bold text-[#141413] leading-none">59.89%</strong>
              <span className="text-[13.5px] text-[#52504c]">8,306.82 万元 · 4 站单站 37.94%</span>
            </div>
            <div className="text-[13.5px] text-[#52504c] pt-0.5">
              批量打水 + 打负/租卖号合计占 93.00%
            </div>
          </div>
          <div className="pt-4 md:pt-0 space-y-1">
            <div className="text-[14px] font-medium text-[#52504c]">综合体育拦截率演变（Q2 → Q3 → Q4）</div>
            <div className="flex items-baseline gap-2.5">
              <strong className="text-[24px] sm:text-[28px] font-bold text-[#1a365d] leading-none">6.32%</strong>
              <span className="text-[13.5px] text-[#52504c]">Q2 6.50% → Q3 6.60% → Q4 -0.28pp</span>
            </div>
            <div className="text-[13.5px] text-[#52504c] pt-0.5">
              各系别与场馆 Q2→Q3 环比控在 ±0.13pp 内
            </div>
          </div>
        </div>
        <p className="text-[15px] text-[#262523] leading-[1.72] pt-1">
          {highlightNumbers("套利主要集中于盘口赔率差与小联赛；经批量排查并联动[[降额、降水、删单、扣款与禁用]]，Q2→Q3 各系别与场馆环比波动均控在 [[±0.13pp 以内]]。综合体育拦截率于 Q3 触及峰值 6.60% 后，随 Q4 C+B 策略上线及赔率收口回落至 [[6.32%]]。")}
        </p>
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
          title="附表 · 体育拦截分类与站点明细（26 Q1–Q4 季度值与全年累计 · 万元）"
          rightContent="上表全季度汇总 · 下表分站点明细"
        />

        {/* 附表 1：26 Q1–Q4 季度分类汇总 */}
        <div>
          <ReportTableFrame scrollHint>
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
              分站点 × 分类拦截明细（{periodLabel} · 万元）
            </span>
            <div className="flex flex-wrap items-center gap-4 text-[13px] tabular-nums" role="tablist" aria-label="体育分站点明细季度切换">
              {SPORTS_PERIOD_TABS.map((tab) => {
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

          <ReportTableFrame scrollHint>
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

          <p className="text-[12.5px] text-[#66635e] leading-[1.6] tabular-nums">
            注：26 Q3 为实绩明细；26 Q1、Q2、Q4 为参照 Q3 结构与季度趋势生成的参考数据，待替换为最新分季明细。
          </p>
        </div>
      </div>
    </div>
  );
};
