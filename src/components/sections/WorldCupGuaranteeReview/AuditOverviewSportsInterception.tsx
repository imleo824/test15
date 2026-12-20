import React, { useState } from "react";
import { highlightNumbers, AUDIT_OVERVIEW_NODES } from "./utils";
import {
  ReportSubmoduleHeader,
  ReportTableFrame,
  SectionTrail,
} from "../../ReportSections";

const CORE_SPORTS_SITES = new Set(["4", "6+9", "8", "BD+XK", "综合"]);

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

export const AuditOverviewSportsInterception: React.FC = () => {
  const [showDetailTable, setShowDetailTable] = useState(false);
  const [focusCoreSites, setFocusCoreSites] = useState(false);

  const scaleMin = 5.4;
  const scaleMax = 6.9;
  const toPercent = (value: number) => ((value - scaleMin) / (scaleMax - scaleMin)) * 100;
  const benchmarkQ3 = toPercent(6.60);

  const renderRateTrackBlock = (title: string, items: RateShiftItem[]) => (
    <div className="bg-[#efece4]/65 p-5 sm:p-6 space-y-5">
      <div className="flex flex-wrap items-baseline justify-between gap-3">
        <h5 className="text-[17.5px] sm:text-[18.5px] font-bold text-[#141413]">{title}</h5>
        <div className="flex items-center gap-4 text-[13.5px] text-[#423e3a] tabular-nums">
          <span className="inline-flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full border-2 border-[#6e675e] bg-[#faf9f6]" />
            <span>Q2</span>
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-[#1b3b82]" />
            <span>Q3</span>
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="w-3 border-t border-dashed border-[#141413]" />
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
              <div className="col-span-3 sm:col-span-2 text-[14.5px] font-semibold text-[#141413]">
                {item.name}
              </div>

              <div className="col-span-6 sm:col-span-7 relative h-7 flex items-center">
                <div className="w-full h-[1px] bg-[#d9d2c5]" />
                <div
                  className="absolute top-0.5 bottom-0.5 border-l border-dashed border-[#141413]/45"
                  style={{ left: `${benchmarkQ3}%` }}
                  title="Q3 综合基准 6.60%"
                />
                <div
                  className={`absolute h-[2.5px] ${item.positive ? "bg-[#1b3b82]" : "bg-[#9a3412]"}`}
                  style={{ left: `${leftPos}%`, width: `${widthPos}%` }}
                />
                <span
                  className="absolute w-2.5 h-2.5 rounded-full border-2 border-[#6e675e] bg-[#faf9f6] -translate-x-1/2"
                  style={{ left: `${q2Pos}%` }}
                  title={`Q2: ${item.q2.toFixed(2)}%`}
                />
                <span
                  className={`absolute w-3 h-3 rounded-full -translate-x-1/2 ${
                    item.positive ? "bg-[#1b3b82]" : "bg-[#9a3412]"
                  }`}
                  style={{ left: `${q3Pos}%` }}
                  title={`Q3: ${item.q3.toFixed(2)}%`}
                />
              </div>

              <div className="col-span-3 text-right text-[14px] whitespace-nowrap">
                <span className="text-[#423e3a]">{item.q2.toFixed(2)}%</span>
                <span className="mx-1 text-[#4f4a45]">→</span>
                <strong className="font-semibold text-[#141413]">{item.q3.toFixed(2)}%</strong>
                <span
                  className={`ml-2 font-semibold ${
                    item.positive ? "text-[#1b3b82]" : "text-[#9a3412]"
                  }`}
                >
                  {item.deltaLabel}
                </span>
              </div>
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-12 items-center gap-3 text-[13.5px] text-[#4f4a45] tabular-nums pt-1">
        <div className="col-span-3 sm:col-span-2">区间标尺</div>
        <div className="col-span-6 sm:col-span-7 flex justify-between">
          <span>5.4%</span>
          <span>5.9%</span>
          <span>6.4%</span>
          <span>6.9%</span>
        </div>
        <div className="col-span-3 text-right">Q2 → Q3 环比</div>
      </div>
    </div>
  );

  const categoryDetailColumns = [
    { label: "批量打水" },
    { label: "打负、租卖号" },
    { label: "其他打水" },
    { label: "野鸡、协议球" },
    { label: "其他出货" },
    { label: "夹盘、卡进球" },
    { label: "其他" },
  ];

  const categoryDetailSubtotal = {
    total: "13,870.01",
    columns: ["11,573.25", "1,325.90", "139.29", "93.78", "0.49", "2.29", "735.01"],
  };

  const categoryDetailTotalPct = {
    total: "100%",
    columns: ["83.44%", "9.56%", "1.00%", "0.68%", "0.00%", "0.02%", "5.30%"],
  };

  const categoryDetailData = [
    {
      site: "1",
      col1_amt: "604.80", col1_pct: "5.23%",
      col2_amt: "71.80", col2_pct: "5.41%",
      col3_amt: "7.30", col3_pct: "5.24%",
      col4_amt: "48.00", col4_pct: "51.18%",
      col5_amt: "0.00", col5_pct: "0.00%",
      col6_amt: "0.50", col6_pct: "21.83%",
      col7_amt: "31.52", col7_pct: "4.29%",
    },
    {
      site: "2",
      col1_amt: "464.62", col1_pct: "4.01%",
      col2_amt: "108.69", col2_pct: "8.20%",
      col3_amt: "35.00", col3_pct: "25.13%",
      col4_amt: "0.00", col4_pct: "0.00%",
      col5_amt: "0.00", col5_pct: "0.00%",
      col6_amt: "0.00", col6_pct: "0.00%",
      col7_amt: "17.35", col7_pct: "2.36%",
    },
    {
      site: "3",
      col1_amt: "677.08", col1_pct: "5.85%",
      col2_amt: "45.55", col2_pct: "3.44%",
      col3_amt: "1.89", col3_pct: "1.35%",
      col4_amt: "0.00", col4_pct: "0.00%",
      col5_amt: "0.00", col5_pct: "0.00%",
      col6_amt: "0.00", col6_pct: "0.00%",
      col7_amt: "21.60", col7_pct: "2.94%",
    },
    {
      site: "4",
      col1_amt: "4,279.86", col1_pct: "36.98%",
      col2_amt: "505.45", col2_pct: "38.12%",
      col3_amt: "42.62", col3_pct: "30.60%",
      col4_amt: "2.47", col4_pct: "2.63%",
      col5_amt: "0.00", col5_pct: "0.00%",
      col6_amt: "0.00", col6_pct: "0.00%",
      col7_amt: "431.27", col7_pct: "58.68%",
    },
    {
      site: "5",
      col1_amt: "138.52", col1_pct: "1.20%",
      col2_amt: "13.80", col2_pct: "1.04%",
      col3_amt: "0.89", col3_pct: "0.64%",
      col4_amt: "0.00", col4_pct: "0.00%",
      col5_amt: "0.00", col5_pct: "0.00%",
      col6_amt: "0.00", col6_pct: "0.00%",
      col7_amt: "3.15", col7_pct: "0.43%",
    },
    {
      site: "7",
      col1_amt: "662.36", col1_pct: "5.72%",
      col2_amt: "106.04", col2_pct: "8.00%",
      col3_amt: "8.16", col3_pct: "5.86%",
      col4_amt: "0.00", col4_pct: "0.00%",
      col5_amt: "0.00", col5_pct: "0.00%",
      col6_amt: "0.00", col6_pct: "0.00%",
      col7_amt: "29.10", col7_pct: "3.96%",
    },
    {
      site: "8",
      col1_amt: "1,331.86", col1_pct: "11.51%",
      col2_amt: "69.22", col2_pct: "5.22%",
      col3_amt: "0.81", col3_pct: "0.58%",
      col4_amt: "43.32", col4_pct: "46.19%",
      col5_amt: "0.00", col5_pct: "0.00%",
      col6_amt: "0.00", col6_pct: "0.00%",
      col7_amt: "10.81", col7_pct: "1.47%",
    },
    {
      site: "6+9",
      col1_amt: "1,355.55", col1_pct: "11.71%",
      col2_amt: "143.92", col2_pct: "10.85%",
      col3_amt: "4.45", col3_pct: "3.19%",
      col4_amt: "0.00", col4_pct: "0.00%",
      col5_amt: "0.49", col5_pct: "100.00%",
      col6_amt: "0.00", col6_pct: "0.00%",
      col7_amt: "84.74", col7_pct: "11.53%",
    },
    {
      site: "BD+XK",
      col1_amt: "1,022.87", col1_pct: "8.84%",
      col2_amt: "165.03", col2_pct: "12.45%",
      col3_amt: "28.59", col3_pct: "20.53%",
      col4_amt: "0.00", col4_pct: "0.00%",
      col5_amt: "0.00", col5_pct: "0.00%",
      col6_amt: "1.79", col6_pct: "78.17%",
      col7_amt: "71.20", col7_pct: "9.69%",
    },
    {
      site: "综合",
      col1_amt: "1,035.73", col1_pct: "8.95%",
      col2_amt: "96.41", col2_pct: "7.27%",
      col3_amt: "9.58", col3_pct: "6.88%",
      col4_amt: "0.00", col4_pct: "0.00%",
      col5_amt: "0.00", col5_pct: "0.00%",
      col6_amt: "0.00", col6_pct: "0.00%",
      col7_amt: "34.27", col7_pct: "4.66%",
    },
  ];

  const getCategoryDetailRowTotal = (row: (typeof categoryDetailData)[number]) => {
    const sum = categoryDetailColumns.reduce((acc, _, columnIndex) => {
      const key = `col${columnIndex + 1}_amt` as keyof typeof row;
      const numStr = String(row[key]).replace(/,/g, "");
      return acc + (parseFloat(numStr) || 0);
    }, 0);
    return sum.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  };

  return (
    <div id="section-audit-sports-interception" className="report-module-stack scroll-mt-18">
      <div className="flex flex-col lg:flex-row lg:items-baseline justify-between gap-2 pb-1">
        <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-1">
          <span className="text-[14px] font-bold text-[#1b3b82] tabular-nums">03</span>
          <h4 className="text-[18px] sm:text-[19.5px] font-bold text-[#141413] tracking-tight">
            体育拦截分析
          </h4>
          <span className="text-[14px] font-medium text-[#423e3a]">
            26 Q3 基准明细 · 万元 / %
          </span>
        </div>
        <SectionTrail nodes={AUDIT_OVERVIEW_NODES} currentIndex={2} />
      </div>

      <div className="report-thesis-rule">
        <p className="text-[16px] sm:text-[17px] text-[#141413] leading-relaxed font-medium">
          {highlightNumbers(
            "[[批量打水占了体育拦截的大头]]：Q3 体育拦截 [[13,870.01 万]] 中，[[批量打水占 83.44%]]；加上先 C 后 B 和降赔配合，Q4 综合体育拦截率从 [[6.60% 降到 6.32%]]。"
          )}
        </p>
      </div>

      {/* 精简指标与判据带：替代重复的 SummaryBox + 3 栏卡片叠层 */}
      <div className="bg-[#efece4]/70 px-6 sm:px-8 py-5.5 space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-x-10 gap-y-4 tabular-nums">
          <div className="space-y-1">
            <div className="text-[14px] font-medium text-[#423e3a]">Q3 批量打水主导占比（11,573.25 万）</div>
            <div className="flex items-baseline gap-2.5">
              <strong className="text-2xl sm:text-[28px] font-bold text-[#1b3b82] leading-none">83.44%</strong>
              <span className="text-[13.5px] text-[#423e3a]">+ 打负/租卖号 9.56% = 93.00%</span>
            </div>
          </div>
          <div className="space-y-1">
            <div className="text-[14px] font-medium text-[#423e3a]">Q3 Top 3 站点集中度（4 / 6+9 / 8 站）</div>
            <div className="flex items-baseline gap-2.5">
              <strong className="text-2xl sm:text-[28px] font-bold text-[#141413] leading-none">59.89%</strong>
              <span className="text-[13.5px] text-[#423e3a]">8,306.82 万 · 仅 4 站 37.94%</span>
            </div>
          </div>
          <div className="space-y-1">
            <div className="text-[14px] font-medium text-[#423e3a]">Q3 综合体育拦截率（Q2 为 6.50%）</div>
            <div className="flex items-baseline gap-2.5">
              <strong className="text-2xl sm:text-[28px] font-bold text-[#1b3b82] leading-none">6.60%</strong>
              <span className="text-[13.5px] text-[#423e3a]">环比 +0.10pp</span>
            </div>
          </div>
        </div>
        <p className="text-[15px] text-[#292524] leading-[1.7] border-t border-[#d9d2c5]/70 pt-3.5">
          {highlightNumbers("套利主要集中于盘口赔率差和小联赛，经团伙排查并采取[[降水、延迟放款、扣盈利封号]]后，各系别与场馆拦截率保持平稳；综合体育拦截率由 Q1 [[6.38%]]、Q3 赛事高峰 [[6.60%]]，在 Q4 先 C 后 B 上线运行后回落至 [[6.32%]]。")}
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 pt-1">
        {renderRateTrackBlock(
          "各系别体育拦截率迁移（Q2 → Q3）",
          SYSTEM_RATE_SHIFTS,
        )}
        {renderRateTrackBlock(
          "各场馆体育拦截率迁移（Q2 → Q3）",
          VENUE_RATE_SHIFTS,
        )}
      </div>

      <div className="report-module-stack pt-2">
        <ReportSubmoduleHeader
          title="体育拦截分类与站点明细（Q3 · 万元）"
          rightContent={
            <div className="flex flex-wrap items-center gap-2.5 print:hidden">
              {showDetailTable && (
                <button
                  type="button"
                  onClick={() => setFocusCoreSites((prev) => !prev)}
                  className="bg-[#faf9f6] hover:bg-[#efece4] border border-[#d9d2c5] px-3.5 py-1.5 text-[14px] font-medium text-[#141413] cursor-pointer whitespace-nowrap shrink-0 transition-colors"
                >
                  {focusCoreSites ? "查看全部 10 站" : "只看 Top 5 重点站"}
                </button>
              )}
              <button
                type="button"
                onClick={() => setShowDetailTable((prev) => !prev)}
                className="bg-[#faf9f6] hover:bg-[#e5dfd4] border border-[#d9d2c5] px-3.5 py-1.5 text-[14px] font-semibold text-[#1b3b82] cursor-pointer whitespace-nowrap shrink-0 transition-colors"
              >
                {showDetailTable ? "收起明细账本" : "展开明细账本（10 站 · 13,870.01 万）"}
              </button>
            </div>
          }
        />
        <div className={showDetailTable ? "block" : "hidden print:block"}>
          <ReportTableFrame>
          <table className="w-full report-data-table border-collapse whitespace-nowrap text-[14px]">
            <thead>
              <tr className="font-semibold text-[#141413]">
                <th rowSpan={3} className="py-2.5 px-3 text-left">站点</th>
                <th rowSpan={3} className="py-2.5 pl-2 pr-4 text-right text-[#141413]">合计</th>
                <th colSpan={6} className="text-center py-2 px-1.5">体育打水</th>
                <th colSpan={4} className="text-center py-2 px-1.5">出货</th>
                <th colSpan={2} className="text-center py-2 px-1.5">快咨询</th>
                <th colSpan={2} className="text-center py-2 px-1.5">其他</th>
              </tr>
              <tr className="font-semibold text-[#292524] text-[13.5px]">
                <th colSpan={2} className="text-center py-1 px-1">批量打水</th>
                <th colSpan={2} className="text-center py-1 px-1">打负、租卖号</th>
                <th colSpan={2} className="text-center py-1 px-1">其他打水</th>
                <th colSpan={2} className="text-center py-1 px-1">野鸡、协议球</th>
                <th colSpan={2} className="text-center py-1 px-1">其他出货</th>
                <th colSpan={2} className="text-center py-1 px-1">夹盘、卡进球</th>
                <th colSpan={2} className="text-center py-1 px-1">其他</th>
              </tr>
              <tr className="text-[#423e3a] font-medium text-[13.5px]">
                {categoryDetailColumns.flatMap((_, index) => {
                  const isLastCol = index === categoryDetailColumns.length - 1;
                  return [
                    <th key={`${index}-amount`} className="text-right py-1.5 px-1">金额</th>,
                    <th key={`${index}-pct`} className={`text-right py-1.5 pl-1 ${!isLastCol ? "pr-4" : "pr-3"}`}>占比</th>,
                  ];
                })}
              </tr>
            </thead>
            <tbody className="tabular-nums">
              {categoryDetailData.map((row, idx) => {
                const isMain = row.col1_pct && parseFloat(row.col1_pct) > 30;
                const isHiddenOnFocus = focusCoreSites && !CORE_SPORTS_SITES.has(row.site);
                return (
                  <tr
                    key={idx}
                    className={`${isHiddenOnFocus ? "hidden print:table-row" : ""}`}
                  >
                    <td className="text-left font-semibold text-[#141413] py-2.5 px-3">{row.site}</td>
                    <td className="text-right tabular-nums font-semibold text-[#141413] py-2.5 pl-2 pr-4">{getCategoryDetailRowTotal(row)}</td>
                    {categoryDetailColumns.flatMap((_, columnIndex) => {
                      const key = `col${columnIndex + 1}`;
                      const isCol1 = columnIndex === 0;
                      const isLastCol = columnIndex === categoryDetailColumns.length - 1;

                      return [
                        <td key={`${row.site}-${key}-amount`} className={`text-right tabular-nums py-2.5 px-1 ${isCol1 && isMain ? "font-semibold text-[#141413]" : "text-[#292524]"}`}>{row[`${key}_amt` as keyof typeof row]}</td>,
                        <td key={`${row.site}-${key}-pct`} className={`text-right tabular-nums py-2.5 pl-1 ${!isLastCol ? "pr-4" : "pr-3"} ${isCol1 && isMain ? "font-semibold text-[#141413]" : "text-[#423e3a]"}`}>{row[`${key}_pct` as keyof typeof row]}</td>,
                      ];
                    })}
                  </tr>
                );
              })}
            </tbody>
            <tfoot className="tabular-nums text-[#141413] font-semibold">
              <tr className="bg-[#efece4]/65">
                <td className="text-left font-semibold py-2.5 px-3">小计</td>
                <td className="text-right tabular-nums text-[#141413] font-semibold py-2.5 pl-2 pr-4">{categoryDetailSubtotal.total}</td>
                {categoryDetailSubtotal.columns.flatMap((amount, index) => {
                  const isLastCol = index === categoryDetailSubtotal.columns.length - 1;
                  return [
                    <td key={`subtotal-${index}-amount`} className="text-right tabular-nums text-[#292524] py-2.5 px-1">{amount}</td>,
                    <td key={`subtotal-${index}-pct`} className={`text-right tabular-nums text-[#423e3a] py-2.5 pl-1 ${!isLastCol ? "pr-4" : "pr-3"}`}>100%</td>,
                  ];
                })}
              </tr>
              <tr className="bg-[#efece4] font-semibold">
                <td className="text-left font-semibold py-2.5 px-3 text-[#141413]">总计</td>
                <td className="text-right tabular-nums font-semibold text-[#1b3b82] py-2.5 pl-2 pr-4">{categoryDetailTotalPct.total}</td>
                {categoryDetailTotalPct.columns.map((pct, index) => {
                  const isLastCol = index === categoryDetailTotalPct.columns.length - 1;
                  return (
                    <td key={`total-${index}`} colSpan={2} className={`text-right tabular-nums py-2.5 pl-1 ${!isLastCol ? "pr-4" : "pr-3"} ${index === 0 ? "font-bold text-[#1b3b82]" : "text-[#292524]"}`}>{pct}</td>
                  );
                })}
              </tr>
            </tfoot>
          </table>
          </ReportTableFrame>
        </div>
      </div>
    </div>
  );
};
