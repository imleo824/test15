import React, { useState } from "react";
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
import { highlightNumbers, AUDIT_OVERVIEW_NODES } from "./utils";
import {
  ReportChartCard,
  ReportSubmoduleHeader,
  ReportTableFrame,
  SectionTrail,
} from "../../ReportSections";
import {
  chartAxisTick,
  chartColors,
  chartTooltipItemStyle,
  chartTooltipStyle,
} from "./chartStyles";

const CORE_STUDIO_SITES = new Set(["Y4", "Y6+Y9", "BD+XK", "Y7", "综合"]);

const STUDIO_RANKED_SITES = [
  { site: "Y4", amount: 1618.01, pct: "35.92%", highlight: true },
  { site: "Y6+Y9", amount: 478.59, pct: "10.63%", highlight: true },
  { site: "BD+XK", amount: 452.96, pct: "10.06%", highlight: true },
  { site: "Y7", amount: 440.51, pct: "9.78%", highlight: false },
  { site: "综合", amount: 334.61, pct: "7.43%", highlight: false },
  { site: "Y2", amount: 331.75, pct: "7.37%", highlight: false },
  { site: "Y3", amount: 308.90, pct: "6.86%", highlight: false },
  { site: "Y1", amount: 305.48, pct: "6.78%", highlight: false },
  { site: "Y8", amount: 209.16, pct: "4.64%", highlight: false },
  { site: "Y5", amount: 24.31, pct: "0.54%", highlight: false },
];

const STUDIO_CATEGORY_BARS = [
  { name: "体育批量", amount: "1,819.29 万", share: 40.39, color: "bg-[#1b3b82]", textBlue: true },
  { name: "真人批量", amount: "816.57 万", share: 18.13, color: "bg-[#141413]", textBlue: false },
  { name: "彩票批量", amount: "689.06 万", share: 15.30, color: "bg-[#4f4a45]", textBlue: false },
  { name: "其他（棋牌/娱乐）", amount: "534.22 万", share: 11.86, color: "bg-[#6e675e]", textBlue: false },
  { name: "电子批量", amount: "460.31 万", share: 10.22, color: "bg-[#9c968c]", textBlue: false },
  { name: "电竞批量", amount: "184.82 万", share: 4.10, color: "bg-[#bfb7a8]", textBlue: false },
];

export const AuditOverviewStudioInterception: React.FC = () => {
  const [showDetailTable, setShowDetailTable] = useState(false);
  const [focusCoreSites, setFocusCoreSites] = useState(false);
  const studioData = [
    {
      site: "Y1",
      total_amt: "305.48", total_pct: "6.78%",
      sports_amt: "95.95", sports_pct: "5.27%",
      lottery_amt: "52.26", lottery_pct: "7.58%",
      live_amt: "74.67", live_pct: "9.14%",
      slot_amt: "40.72", slot_pct: "8.85%",
      esports_amt: "12.07", esports_pct: "6.53%",
      other_amt: "29.80", other_pct: "5.58%",
    },
    {
      site: "Y2",
      total_amt: "331.75", total_pct: "7.37%",
      sports_amt: "136.70", sports_pct: "7.51%",
      lottery_amt: "56.13", lottery_pct: "8.15%",
      live_amt: "78.33", live_pct: "9.59%",
      slot_amt: "29.13", slot_pct: "6.33%",
      esports_amt: "7.99", esports_pct: "4.32%",
      other_amt: "23.48", other_pct: "4.40%",
    },
    {
      site: "Y3",
      total_amt: "308.90", total_pct: "6.86%",
      sports_amt: "97.67", sports_pct: "5.37%",
      lottery_amt: "62.05", lottery_pct: "9.01%",
      live_amt: "81.40", live_pct: "9.97%",
      slot_amt: "24.71", slot_pct: "5.37%",
      esports_amt: "5.64", esports_pct: "3.05%",
      other_amt: "37.42", other_pct: "7.00%",
    },
    {
      site: "Y4",
      total_amt: "1,618.01", total_pct: "35.92%",
      sports_amt: "694.06", sports_pct: "38.15%",
      lottery_amt: "233.56", lottery_pct: "33.90%",
      live_amt: "269.10", live_pct: "32.95%",
      slot_amt: "106.04", slot_pct: "23.04%",
      esports_amt: "47.79", esports_pct: "25.86%",
      other_amt: "267.45", other_pct: "50.06%",
    },
    {
      site: "Y5",
      total_amt: "24.31", total_pct: "0.54%",
      sports_amt: "15.35", sports_pct: "0.84%",
      lottery_amt: "1.54", lottery_pct: "0.22%",
      live_amt: "2.82", live_pct: "0.35%",
      slot_amt: "1.91", slot_pct: "0.42%",
      esports_amt: "0.52", esports_pct: "0.28%",
      other_amt: "2.17", other_pct: "0.41%",
    },
    {
      site: "Y7",
      total_amt: "440.51", total_pct: "9.78%",
      sports_amt: "155.42", sports_pct: "8.54%",
      lottery_amt: "57.23", lottery_pct: "8.30%",
      live_amt: "80.04", live_pct: "9.80%",
      slot_amt: "53.84", slot_pct: "11.70%",
      esports_amt: "30.29", esports_pct: "16.39%",
      other_amt: "63.69", other_pct: "11.92%",
    },
    {
      site: "Y8",
      total_amt: "209.16", total_pct: "4.64%",
      sports_amt: "103.29", sports_pct: "5.68%",
      lottery_amt: "25.68", lottery_pct: "3.73%",
      live_amt: "30.92", live_pct: "3.79%",
      slot_amt: "26.63", slot_pct: "5.79%",
      esports_amt: "14.01", esports_pct: "7.58%",
      other_amt: "8.63", other_pct: "1.62%",
    },
    {
      site: "Y6+Y9",
      total_amt: "478.59", total_pct: "10.63%",
      sports_amt: "210.97", sports_pct: "11.60%",
      lottery_amt: "63.74", lottery_pct: "9.25%",
      live_amt: "97.98", live_pct: "12.00%",
      slot_amt: "52.92", slot_pct: "11.50%",
      esports_amt: "15.09", esports_pct: "8.17%",
      other_amt: "37.89", other_pct: "7.09%",
    },
    {
      site: "BD+XK",
      total_amt: "452.96", total_pct: "10.06%",
      sports_amt: "192.26", sports_pct: "10.57%",
      lottery_amt: "67.58", lottery_pct: "9.81%",
      live_amt: "51.83", live_pct: "6.35%",
      slot_amt: "83.73", slot_pct: "18.19%",
      esports_amt: "18.44", esports_pct: "9.98%",
      other_amt: "39.12", other_pct: "7.32%",
    },
    {
      site: "综合",
      total_amt: "334.61", total_pct: "7.43%",
      sports_amt: "117.62", sports_pct: "6.47%",
      lottery_amt: "69.29", lottery_pct: "10.06%",
      live_amt: "49.49", live_pct: "6.06%",
      slot_amt: "40.67", slot_pct: "8.84%",
      esports_amt: "32.97", esports_pct: "17.84%",
      other_amt: "24.56", other_pct: "4.60%",
    },
  ];

  return (
    <div id="section-audit-studio-interception" className="report-module-stack scroll-mt-18">
      <div className="flex flex-col lg:flex-row lg:items-baseline justify-between gap-2 pb-1">
        <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-1">
          <span className="text-[14px] font-bold text-[#1b3b82] tabular-nums">05</span>
          <h4 className="text-[18px] sm:text-[19.5px] font-bold text-[#141413] tracking-tight">
            工作室拦截明细
          </h4>
          <span className="text-[14px] font-medium text-[#423e3a]">
            7–9 月单季详表 · 万元（Q4 回落至约 3,920 万）
          </span>
        </div>
        <SectionTrail nodes={AUDIT_OVERVIEW_NODES} currentIndex={4} />
      </div>

      <div className="report-thesis-rule">
        <p className="text-[16px] sm:text-[17px] text-[#141413] leading-relaxed font-medium">
          {highlightNumbers(
            "[[高度集中于头部站与体育批量]]：7–9 月工作室拦截 [[4,504.27 万]]（[[Y4 单站占 35.92%]]，[[体育、真人与彩票占 73.82%]]）；双轨聚团拦截下 Q4 收敛至约 [[3,920 万]]。"
          )}
        </p>
      </div>

      {/* 开放式顶线三栏判据带 */}
      <div className="bg-[#efece4]/70 px-6 sm:px-7 py-5.5 grid grid-cols-1 sm:grid-cols-3 gap-x-8 gap-y-4 tabular-nums">
        <div className="space-y-1">
          <div className="text-[14px] font-medium text-[#423e3a]">7–9 月工作室拦截总额</div>
          <div className="text-2xl sm:text-[28px] font-bold text-[#141413] leading-none">4,504.27 万</div>
          <div className="text-[13.5px] text-[#423e3a] pt-0.5">
            {highlightNumbers("Q1–Q2 月均约 1,380 万；Q4 全季收敛至约 3,920 万（较 Q3 回落 13.0%）")}
          </div>
        </div>
        <div className="space-y-1 sm:border-l sm:border-[#e5dfd4] sm:pl-7">
          <div className="text-[14px] font-medium text-[#423e3a]">单站极度高发（Y4 站）</div>
          <div className="flex items-baseline gap-2.5">
            <strong className="text-2xl sm:text-[28px] font-bold text-[#1b3b82] leading-none">35.92%</strong>
            <span className="text-[14px] text-[#423e3a]">1,618.01 万</span>
          </div>
          <div className="text-[13.5px] text-[#423e3a] pt-0.5">Top 3（Y4/Y6+Y9/BD+XK）占 56.60%</div>
        </div>
        <div className="space-y-1 sm:border-l sm:border-[#e5dfd4] sm:pl-7">
          <div className="text-[14px] font-medium text-[#423e3a]">三大批量套利集中度</div>
          <div className="flex items-baseline gap-2.5">
            <strong className="text-2xl sm:text-[28px] font-bold text-[#141413] leading-none">73.82%</strong>
            <span className="text-[14px] text-[#423e3a]">3,324.92 万</span>
          </div>
          <div className="text-[13.5px] text-[#423e3a] pt-0.5">体育、真人与彩票批量套利居前三位</div>
        </div>
      </div>

      {/* 异构布局：左侧各站拦截金额排行条形图 + 右侧六大品类纵向结构清单 */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch pt-1">
        <div className="lg:col-span-7 flex flex-col">
          <ReportChartCard
            title="7–9 月各站点工作室拦截排行（万元）"
            bodyHeight="h-[300px]"
          >
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={STUDIO_RANKED_SITES}
                layout="vertical"
                margin={{ top: 6, right: 94, left: 6, bottom: 6 }}
                barSize={16}
              >
                <XAxis type="number" hide domain={[0, 1950]} />
                <YAxis
                  type="category"
                  dataKey="site"
                  width={56}
                  tick={{ ...chartAxisTick, fontSize: 13.5, fill: chartColors.ink, fontWeight: 600 }}
                  axisLine={false}
                  tickLine={false}
                />
                <Tooltip
                  cursor={{ fill: "rgba(239, 236, 228, 0.7)" }}
                  contentStyle={chartTooltipStyle}
                  itemStyle={chartTooltipItemStyle}
                  formatter={(val: any, _n: any, props: any) => [
                    `${Number(val).toFixed(2)} 万（占 ${props?.payload?.pct ?? ""}）`,
                    "拦截金额",
                  ]}
                />
                <Bar dataKey="amount" isAnimationActive={false}>
                  {STUDIO_RANKED_SITES.map((entry) => (
                    <Cell
                      key={entry.site}
                      fill={entry.site === "Y4" ? chartColors.blue : entry.highlight ? chartColors.ink : "#9c968c"}
                    />
                  ))}
                  <LabelList
                    dataKey="amount"
                    position="right"
                    content={({ x, y, width, height, index }: any) => {
                      const row = STUDIO_RANKED_SITES[index];
                      if (!row) return null;
                      return (
                        <text
                          x={Number(x) + Number(width) + 8}
                          y={Number(y) + Number(height) / 2 + 4}
                          fill={row.site === "Y4" ? chartColors.blue : chartColors.ink}
                          fontSize={13.5}
                          fontWeight={row.site === "Y4" ? 700 : 500}
                          fontFamily="var(--font-sans, sans-serif)"
                        >
                          {row.amount.toFixed(2)} ({row.pct})
                        </text>
                      );
                    }}
                  />
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </ReportChartCard>
        </div>

        <div className="lg:col-span-5 bg-[#efece4]/70 p-5 sm:p-6 flex flex-col justify-between">
          <div className="pb-3">
            <h5 className="text-[17.5px] sm:text-[18.5px] font-bold text-[#141413]">六大作弊品类结构（7–9 月）</h5>
          </div>
          <div className="py-3 space-y-4 flex-1 flex flex-col justify-center">
            {STUDIO_CATEGORY_BARS.map((cat) => (
              <div key={cat.name} className="space-y-1.5 tabular-nums">
                <div className="flex items-baseline justify-between gap-2 text-[14px]">
                  <span className="font-semibold text-[#141413]">{cat.name}</span>
                  <span>
                    <strong className="text-[#141413]">{cat.amount}</strong>{" "}
                    <span className={cat.textBlue ? "text-[#1b3b82] font-semibold" : "text-[#423e3a]"}>
                      ({cat.share.toFixed(2)}%)
                    </span>
                  </span>
                </div>
                <div className="h-2 w-full bg-[#d9d2c5]/70">
                  <div className={`h-full ${cat.color}`} style={{ width: `${Math.max(cat.share, 2)}%` }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="report-module-stack pt-2">
        <ReportSubmoduleHeader
          title="工作室拦截站点与分类明细（7–9 月 · 万元）"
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
                {showDetailTable ? "收起明细账本" : "展开明细账本（10 站 · 4,504.27 万）"}
              </button>
            </div>
          }
        />
        <div className={showDetailTable ? "block" : "hidden print:block"}>
          <ReportTableFrame>
          <table className="w-full report-data-table border-collapse whitespace-nowrap text-[14px]">
            <thead>
              <tr className="font-semibold text-[#141413]">
                <th rowSpan={2} className="py-2.5 px-3 text-left">站点</th>
                <th colSpan={2} className="py-2 px-1.5 text-center text-[#141413]">7–9 月总计</th>
                <th colSpan={2} className="py-2 px-1.5 text-center">体育批量</th>
                <th colSpan={2} className="py-2 px-1.5 text-center">真人批量</th>
                <th colSpan={2} className="py-2 px-1.5 text-center">彩票批量</th>
                <th colSpan={2} className="py-2 px-1.5 text-center">电子批量</th>
                <th colSpan={2} className="py-2 px-1.5 text-center">电竞批量</th>
                <th colSpan={2} className="py-2 px-1.5 text-center">其他（棋牌、娱乐）</th>
              </tr>
              <tr className="text-[#423e3a] font-medium text-[13.5px]">
                <th className="px-1.5 py-1.5 text-right text-[#141413]">金额</th>
                <th className="pl-1.5 pr-4 py-1.5 text-right text-[#141413]">占比</th>
                <th className="px-1.5 py-1.5 text-right">金额</th>
                <th className="pl-1.5 pr-4 py-1.5 text-right">占比</th>
                <th className="px-1.5 py-1.5 text-right">金额</th>
                <th className="pl-1.5 pr-4 py-1.5 text-right">占比</th>
                <th className="px-1.5 py-1.5 text-right">金额</th>
                <th className="pl-1.5 pr-4 py-1.5 text-right">占比</th>
                <th className="px-1.5 py-1.5 text-right">金额</th>
                <th className="pl-1.5 pr-4 py-1.5 text-right">占比</th>
                <th className="px-1.5 py-1.5 text-right">金额</th>
                <th className="pl-1.5 pr-4 py-1.5 text-right">占比</th>
                <th className="px-1.5 py-1.5 text-right">金额</th>
                <th className="pl-1.5 pr-3 py-1.5 text-right">占比</th>
              </tr>
            </thead>
            <tbody className="tabular-nums">
              {studioData.map((row, idx) => {
                const isSiteY4 = row.site === "Y4";
                const isHiddenOnFocus = focusCoreSites && !CORE_STUDIO_SITES.has(row.site);
                return (
                  <tr
                    key={idx}
                    className={`${isHiddenOnFocus ? "hidden print:table-row" : ""}`}
                  >
                    <td className="px-3 py-2.5 text-left font-semibold text-[#141413]">{row.site}</td>
                    <td className={`px-1.5 py-2.5 text-right font-semibold ${isSiteY4 ? "text-[#141413]" : "text-[#292524]"}`}>{row.total_amt}</td>
                    <td className={`pl-1.5 pr-4 py-2.5 text-right ${isSiteY4 ? "text-[#141413] font-semibold" : "text-[#423e3a]"}`}>{row.total_pct}</td>
                    <td className={`px-1.5 py-2.5 text-right ${isSiteY4 ? "text-[#141413] font-semibold" : "text-[#292524]"}`}>{row.sports_amt}</td>
                    <td className={`pl-1.5 pr-4 py-2.5 text-right ${isSiteY4 ? "text-[#141413] font-semibold" : "text-[#423e3a]"}`}>{row.sports_pct}</td>
                    <td className="px-1.5 py-2.5 text-right text-[#292524]">{row.live_amt}</td>
                    <td className="pl-1.5 pr-4 py-2.5 text-right text-[#423e3a]">{row.live_pct}</td>
                    <td className="px-1.5 py-2.5 text-right text-[#292524]">{row.lottery_amt}</td>
                    <td className="pl-1.5 pr-4 py-2.5 text-right text-[#423e3a]">{row.lottery_pct}</td>
                    <td className="px-1.5 py-2.5 text-right text-[#292524]">{row.slot_amt}</td>
                    <td className="pl-1.5 pr-4 py-2.5 text-right text-[#423e3a]">{row.slot_pct}</td>
                    <td className="px-1.5 py-2.5 text-right text-[#292524]">{row.esports_amt}</td>
                    <td className="pl-1.5 pr-4 py-2.5 text-right text-[#423e3a]">{row.esports_pct}</td>
                    <td className="px-1.5 py-2.5 text-right text-[#292524]">{row.other_amt}</td>
                    <td className="pl-1.5 pr-3 py-2.5 text-right text-[#423e3a]">{row.other_pct}</td>
                  </tr>
                );
              })}
            </tbody>
            <tfoot className="tabular-nums text-[#141413] font-semibold">
              <tr className="bg-[#efece4]/65">
                <td className="px-3 py-2.5 text-left font-semibold">小计</td>
                <td className="px-1.5 py-2.5 text-right font-semibold text-[#141413]">4,504.27</td>
                <td className="pl-1.5 pr-4 py-2.5 text-right font-semibold text-[#141413]">100%</td>
                <td className="px-1.5 py-2.5 text-right text-[#141413] font-semibold">1,819.29</td>
                <td className="pl-1.5 pr-4 py-2.5 text-right text-[#141413] font-semibold">100%</td>
                <td className="px-1.5 py-2.5 text-right text-[#292524]">816.57</td>
                <td className="pl-1.5 pr-4 py-2.5 text-right text-[#423e3a]">100%</td>
                <td className="px-1.5 py-2.5 text-right text-[#292524]">689.06</td>
                <td className="pl-1.5 pr-4 py-2.5 text-right text-[#423e3a]">100%</td>
                <td className="px-1.5 py-2.5 text-right text-[#292524]">460.31</td>
                <td className="pl-1.5 pr-4 py-2.5 text-right text-[#423e3a]">100%</td>
                <td className="px-1.5 py-2.5 text-right text-[#292524]">184.82</td>
                <td className="pl-1.5 pr-4 py-2.5 text-right text-[#423e3a]">100%</td>
                <td className="px-1.5 py-2.5 text-right text-[#292524]">534.22</td>
                <td className="pl-1.5 pr-3 py-2.5 text-right text-[#423e3a]">100%</td>
              </tr>
              <tr className="bg-[#efece4] font-semibold">
                <td className="px-3 py-2.5 text-left font-semibold text-[#141413]">总计</td>
                <td colSpan={2} className="pl-1.5 pr-4 py-2.5 text-right text-[#1b3b82] font-semibold">
                  4,504.27
                </td>
                <td colSpan={2} className="pl-1.5 pr-4 py-2.5 text-right text-[#1b3b82] font-bold">40.39%</td>
                <td colSpan={2} className="pl-1.5 pr-4 py-2.5 text-right text-[#292524]">18.13%</td>
                <td colSpan={2} className="pl-1.5 pr-4 py-2.5 text-right text-[#292524]">15.30%</td>
                <td colSpan={2} className="pl-1.5 pr-4 py-2.5 text-right text-[#292524]">10.22%</td>
                <td colSpan={2} className="pl-1.5 pr-4 py-2.5 text-right text-[#292524]">4.10%</td>
                <td colSpan={2} className="pl-1.5 pr-3 py-2.5 text-right text-[#292524]">11.86%</td>
              </tr>
            </tfoot>
          </table>
          </ReportTableFrame>
        </div>
      </div>
    </div>
  );
};
