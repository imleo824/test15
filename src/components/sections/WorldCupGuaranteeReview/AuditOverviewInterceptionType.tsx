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

const CORE_SITES_22 = new Set(["4", "8", "6+9", "BD+XK", "综合"]);

const SITE_PARETO_Q3 = [
  { site: "4 站", q3: 10365.44, pct: "34.82%", delta: "+1,375", top3: true },
  { site: "8 站", q3: 3979.42, pct: "13.37%", delta: "+1,069", top3: true },
  { site: "6+9 站", q3: 3179.07, pct: "10.68%", delta: "+601", top3: true },
  { site: "BD+XK", q3: 2590.76, pct: "8.70%", delta: "-63", top3: false },
  { site: "综合", q3: 2275.93, pct: "7.65%", delta: "-49", top3: false },
  { site: "7 站", q3: 1957.11, pct: "6.58%", delta: "-405", top3: false },
  { site: "3 站", q3: 1827.58, pct: "6.14%", delta: "+28", top3: false },
  { site: "1 站", q3: 1722.59, pct: "5.79%", delta: "-60", top3: false },
  { site: "2 站", q3: 1629.15, pct: "5.47%", delta: "-50", top3: false },
  { site: "5 站", q3: 238.87, pct: "0.80%", delta: "+86", top3: false },
];

export const AuditOverviewInterceptionType: React.FC = () => {
  const [showDetailTable, setShowDetailTable] = useState(false);
  const [focusCoreSites, setFocusCoreSites] = useState(false);

  const tableData = [
    {
      site: "1",
      q2_amt: "1,782.32",
      q2_pct: "6.54%",
      q3_amt: "1,722.59",
      q3_pct: "5.79%",
      agent_amt: "318.12",
      agent_pct: "5.43%",
      sports_amt: "763.91",
      sports_pct: "5.51%",
      bonus_amt: "276.17",
      bonus_pct: "7.43%",
      other_amt: "364.39",
      other_pct: "5.76%",
    },
    {
      site: "2",
      q2_amt: "1,679.40",
      q2_pct: "6.17%",
      q3_amt: "1,629.15",
      q3_pct: "5.47%",
      agent_amt: "348.46",
      agent_pct: "5.95%",
      sports_amt: "625.66",
      sports_pct: "4.51%",
      bonus_amt: "284.79",
      bonus_pct: "7.66%",
      other_amt: "370.23",
      other_pct: "5.85%",
    },
    {
      site: "3",
      q2_amt: "1,799.35",
      q2_pct: "6.61%",
      q3_amt: "1,827.58",
      q3_pct: "6.14%",
      agent_amt: "329.16",
      agent_pct: "5.62%",
      sports_amt: "746.11",
      sports_pct: "5.38%",
      bonus_amt: "294.88",
      bonus_pct: "7.93%",
      other_amt: "457.43",
      other_pct: "7.23%",
    },
    {
      site: "4",
      q2_amt: "8,990.38",
      q2_pct: "33.01%",
      q3_amt: "10,365.44",
      q3_pct: "34.82%",
      agent_amt: "1,047.37",
      agent_pct: "17.89%",
      sports_amt: "5,261.67",
      sports_pct: "37.94%",
      bonus_amt: "1,430.74",
      bonus_pct: "38.49%",
      other_amt: "2,625.66",
      other_pct: "41.52%",
    },
    {
      site: "5",
      q2_amt: "152.87",
      q2_pct: "0.56%",
      q3_amt: "238.87",
      q3_pct: "0.80%",
      agent_amt: "21.20",
      agent_pct: "0.36%",
      sports_amt: "156.36",
      sports_pct: "1.13%",
      bonus_amt: "28.01",
      bonus_pct: "0.75%",
      other_amt: "33.30",
      other_pct: "0.53%",
    },
    {
      site: "7",
      q2_amt: "2,361.69",
      q2_pct: "8.67%",
      q3_amt: "1,957.11",
      q3_pct: "6.58%",
      agent_amt: "384.31",
      agent_pct: "6.56%",
      sports_amt: "805.66",
      sports_pct: "5.81%",
      bonus_amt: "309.03",
      bonus_pct: "8.31%",
      other_amt: "458.11",
      other_pct: "7.24%",
    },
    {
      site: "8",
      q2_amt: "2,910.27",
      q2_pct: "10.69%",
      q3_amt: "3,979.42",
      q3_pct: "13.37%",
      agent_amt: "2,126.03",
      agent_pct: "36.31%",
      sports_amt: "1,456.00",
      sports_pct: "10.50%",
      bonus_amt: "108.34",
      bonus_pct: "2.91%",
      other_amt: "289.04",
      other_pct: "4.57%",
    },
    {
      site: "6+9",
      q2_amt: "2,577.88",
      q2_pct: "9.47%",
      q3_amt: "3,179.07",
      q3_pct: "10.68%",
      agent_amt: "469.05",
      agent_pct: "8.01%",
      sports_amt: "1,589.15",
      sports_pct: "11.46%",
      bonus_amt: "518.00",
      bonus_pct: "13.94%",
      other_amt: "602.87",
      other_pct: "9.53%",
    },
    {
      site: "BD+XK",
      q2_amt: "2,654.06",
      q2_pct: "9.75%",
      q3_amt: "2,590.76",
      q3_pct: "8.70%",
      agent_amt: "486.69",
      agent_pct: "8.31%",
      sports_amt: "1,289.49",
      sports_pct: "9.30%",
      bonus_amt: "268.38",
      bonus_pct: "7.22%",
      other_amt: "546.20",
      other_pct: "8.64%",
    },
    {
      site: "综合",
      q2_amt: "2,325.26",
      q2_pct: "8.54%",
      q3_amt: "2,275.93",
      q3_pct: "7.65%",
      agent_amt: "324.46",
      agent_pct: "5.54%",
      sports_amt: "1,175.99",
      sports_pct: "8.48%",
      bonus_amt: "198.92",
      bonus_pct: "5.35%",
      other_amt: "576.56",
      other_pct: "9.12%",
    },
  ];

  return (
    <div id="section-audit-interception-type" className="report-module-stack scroll-mt-18">
      <div className="flex flex-col lg:flex-row lg:items-baseline justify-between gap-2 pb-1">
        <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-1">
          <span className="text-[14px] font-bold text-[#1b3b82] tabular-nums">02</span>
          <h4 className="text-[18px] sm:text-[19.5px] font-bold text-[#141413] tracking-tight">
            拦截类型与站点分布
          </h4>
          <span className="text-[14px] font-medium text-[#423e3a]">
            26 Q2 vs Q3 对比 · 万元（29,765.92 万 ≈ 2.98 亿）
          </span>
        </div>
        <SectionTrail nodes={AUDIT_OVERVIEW_NODES} currentIndex={1} />
      </div>

      <div className="report-thesis-rule">
        <p className="text-[16px] sm:text-[17px] text-[#141413] leading-relaxed font-medium">
          {highlightNumbers(
            "[[拦截集中在少数大站]]：Q3 [[前 3 站（4 / 8 / 6+9）占全网 58.87%]]，[[体育类（46.60%）和代理类（19.67%）合占约三分之二]]；Q4 头部管控收紧后降至约 [[2.48 亿]]（12 月暂估）。"
          )}
        </p>
      </div>

      {/* 非对称帕累托拆分：左 7 栏全网 10 站拦截排行 + 右 5 栏四大类别与浓度结论 */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-stretch">
        <div className="lg:col-span-7">
          <ReportChartCard
            title="Q3 各站点拦截金额排行（万元）"
            bodyHeight="h-[290px]"
          >
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={SITE_PARETO_Q3}
                layout="vertical"
                margin={{ top: 4, right: 118, left: 4, bottom: 4 }}
                barSize={15}
              >
                <XAxis type="number" hide domain={[0, 12500]} />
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
                    `${Number(val).toFixed(2)} 万（占 ${props?.payload?.pct ?? ""} · 环比 ${props?.payload?.delta ?? ""} 万）`,
                    "Q3 拦截额",
                  ]}
                />
                <Bar dataKey="q3" isAnimationActive={false}>
                  {SITE_PARETO_Q3.map((entry) => (
                    <Cell key={entry.site} fill={entry.top3 ? chartColors.blue : "#9c968c"} />
                  ))}
                  <LabelList
                    dataKey="q3"
                    position="right"
                    content={({ x, y, width, height, index }: any) => {
                      const row = SITE_PARETO_Q3[index];
                      if (!row) return null;
                      return (
                        <text
                          x={Number(x) + Number(width) + 8}
                          y={Number(y) + Number(height) / 2 + 4}
                          fill={row.top3 ? chartColors.blue : chartColors.ink}
                          fontSize={13.5}
                          fontWeight={row.top3 ? 700 : 500}
                          fontFamily="var(--font-sans, sans-serif)"
                        >
                          {row.q3.toLocaleString("en-US", { minimumFractionDigits: 0, maximumFractionDigits: 0 })}万 ({row.pct})
                        </text>
                      );
                    }}
                  />
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </ReportChartCard>
        </div>

        <div className="lg:col-span-5 bg-[#efece4]/70 p-5 sm:p-6 flex flex-col justify-between gap-5 tabular-nums">
          <div className="space-y-4">
            <div className="pb-3.5 border-b border-[#d9d2c5]/80">
              <div className="text-[14px] font-medium text-[#423e3a]">Q3 全平台总拦截（Q2 为 27,233.47 万）</div>
              <div className="flex flex-wrap items-baseline gap-2.5 mt-1">
                <strong className="text-3xl sm:text-[32px] font-bold text-[#1b3b82] leading-none">
                  29,765.92 万
                </strong>
                <span className="text-[15px] font-semibold text-[#141413]">+9.30%</span>
                <span className="text-[14px] text-[#423e3a]">净增 +2,532.45 万</span>
              </div>
              <div className="text-[13.5px] text-[#423e3a] mt-1.5">
                Top 3（4 / 8 / 6+9 站）合计 17,523.93 万，集中度达 58.87%
              </div>
            </div>

            <div className="space-y-3">
              <div className="text-[14.5px] font-semibold text-[#141413]">Q3 四大作弊域结构</div>

              <div className="flex w-full h-3 overflow-hidden bg-[#d9d2c5]">
                <div style={{ width: "46.60%" }} className="bg-[#1b3b82]" title="体育类 46.60%" />
                <div style={{ width: "21.25%" }} className="bg-[#141413]" title="其他类 21.25%" />
                <div style={{ width: "19.67%" }} className="bg-[#4f4a45]" title="代理类 19.67%" />
                <div style={{ width: "12.49%" }} className="bg-[#bfb7a8]" title="红利类 12.49%" />
              </div>

              <div className="grid grid-cols-2 gap-x-5 gap-y-2.5 text-[14px] pt-1">
                <div className="flex items-baseline justify-between pb-1">
                  <span className="inline-flex items-center gap-1.5 text-[#292524] font-medium">
                    <span className="w-2 h-2 bg-[#1b3b82] shrink-0" />体育类
                  </span>
                  <span className="font-bold text-[#1b3b82]">46.60% · 13,870万</span>
                </div>
                <div className="flex items-baseline justify-between pb-1">
                  <span className="inline-flex items-center gap-1.5 text-[#292524] font-medium">
                    <span className="w-2 h-2 bg-[#141413] shrink-0" />其他类
                  </span>
                  <span className="font-semibold text-[#141413]">21.25% · 6,324万</span>
                </div>
                <div className="flex items-baseline justify-between">
                  <span className="inline-flex items-center gap-1.5 text-[#292524] font-medium">
                    <span className="w-2 h-2 bg-[#4f4a45] shrink-0" />代理类
                  </span>
                  <span className="font-semibold text-[#141413]">19.67% · 5,855万</span>
                </div>
                <div className="flex items-baseline justify-between">
                  <span className="inline-flex items-center gap-1.5 text-[#292524] font-medium">
                    <span className="w-2 h-2 bg-[#bfb7a8] shrink-0" />红利类
                  </span>
                  <span className="font-semibold text-[#141413]">12.49% · 3,717万</span>
                </div>
              </div>
            </div>
          </div>

          <p className="text-[14.5px] text-[#423e3a] leading-relaxed">
            {highlightNumbers("8 站占 Q3 全网代理拦截 36.31%，红利类以场馆首存与投注豪礼为主（64%）；全年 26 Q1 拦截 2.41 亿、Q3 达峰 2.98 亿后，Q4 随[[头部站点管控收紧回落至约 2.48 亿]]（12 月暂估；Top 3 集中度稳定在 58% 左右）。")}
          </p>
        </div>
      </div>

      <div className="report-module-stack pt-2">
        <ReportSubmoduleHeader
          title="各站点拦截类型分布明细（Q2 vs Q3 · 万元）"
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
                {showDetailTable ? "收起明细账本" : "展开明细账本（10 站 · 29,765.92 万）"}
              </button>
            </div>
          }
        />
        <div className={showDetailTable ? "block" : "hidden print:block"}>
          <ReportTableFrame>
          <table className="w-full report-data-table border-collapse whitespace-nowrap text-[14px]">
            <thead>
              <tr className="text-[#141413] font-semibold">
                <th rowSpan={2} className="py-2.5 px-3 text-left">站点</th>
                <th colSpan={2} className="py-2 px-2 text-center">26 Q2 总计</th>
                <th colSpan={2} className="py-2 px-2 text-center text-[#141413]">26 Q3 总计</th>
                <th colSpan={2} className="py-2 px-2 text-center">代理类</th>
                <th colSpan={2} className="py-2 px-2 text-center">体育类</th>
                <th colSpan={2} className="py-2 px-2 text-center">红利类</th>
                <th colSpan={2} className="py-2 px-2 text-center">其他类</th>
              </tr>
              <tr className="text-[#423e3a] font-medium text-[13.5px]">
                <th className="py-1.5 px-1.5 text-right">金额</th>
                <th className="py-1.5 pl-1.5 pr-4 text-right">占比</th>
                <th className="py-1.5 px-1.5 text-right text-[#141413]">金额</th>
                <th className="py-1.5 pl-1.5 pr-4 text-right text-[#141413]">占比</th>
                <th className="py-1.5 px-1.5 text-right">金额</th>
                <th className="py-1.5 pl-1.5 pr-4 text-right">占比</th>
                <th className="py-1.5 px-1.5 text-right">金额</th>
                <th className="py-1.5 pl-1.5 pr-4 text-right">占比</th>
                <th className="py-1.5 px-1.5 text-right">金额</th>
                <th className="py-1.5 pl-1.5 pr-4 text-right">占比</th>
                <th className="py-1.5 px-1.5 text-right">金额</th>
                <th className="py-1.5 pl-1.5 pr-3 text-right">占比</th>
              </tr>
            </thead>
            <tbody className="tabular-nums">
              {tableData.map((row, idx) => {
                const isMainSports = row.sports_pct && parseFloat(row.sports_pct) > 30;
                const isHiddenOnFocus = focusCoreSites && !CORE_SITES_22.has(row.site);
                return (
                  <tr
                    key={idx}
                    className={`${isHiddenOnFocus ? "hidden print:table-row" : ""}`}
                  >
                    <td className="py-2.5 px-3 text-left font-semibold text-[#141413]">{row.site}</td>
                    <td className="py-2.5 px-1.5 text-right text-[#292524]">{row.q2_amt}</td>
                    <td className="py-2.5 pl-1.5 pr-4 text-right text-[#423e3a]">{row.q2_pct}</td>
                    <td className="py-2.5 px-1.5 text-right font-semibold text-[#141413]">{row.q3_amt}</td>
                    <td className="py-2.5 pl-1.5 pr-4 text-right font-semibold text-[#141413]">{row.q3_pct}</td>
                    <td className="py-2.5 px-1.5 text-right text-[#292524]">{row.agent_amt}</td>
                    <td className="py-2.5 pl-1.5 pr-4 text-right text-[#423e3a]">{row.agent_pct}</td>
                    <td className={`py-2.5 px-1.5 text-right ${isMainSports ? "font-semibold text-[#141413]" : "text-[#292524]"}`}>{row.sports_amt}</td>
                    <td className={`py-2.5 pl-1.5 pr-4 text-right ${isMainSports ? "font-semibold text-[#141413]" : "text-[#423e3a]"}`}>{row.sports_pct}</td>
                    <td className="py-2.5 px-1.5 text-right text-[#292524]">{row.bonus_amt}</td>
                    <td className="py-2.5 pl-1.5 pr-4 text-right text-[#423e3a]">{row.bonus_pct}</td>
                    <td className="py-2.5 px-1.5 text-right text-[#292524]">{row.other_amt}</td>
                    <td className="py-2.5 pl-1.5 pr-3 text-right text-[#423e3a]">{row.other_pct}</td>
                  </tr>
                );
              })}
            </tbody>
            <tfoot className="font-semibold tabular-nums">
              <tr className="bg-[#efece4]/65">
                <td className="py-2.5 px-3 text-left font-semibold text-[#141413]">小计</td>
                <td className="py-2.5 px-1.5 text-right text-[#292524]">27,233.47</td>
                <td className="py-2.5 pl-1.5 pr-4 text-right text-[#423e3a]">100%</td>
                <td className="py-2.5 px-1.5 text-right font-semibold text-[#141413]">29,765.92</td>
                <td className="py-2.5 pl-1.5 pr-4 text-right font-semibold text-[#141413]">100%</td>
                <td className="py-2.5 px-1.5 text-right text-[#292524]">5,854.86</td>
                <td className="py-2.5 pl-1.5 pr-4 text-right text-[#423e3a]">100%</td>
                <td className="py-2.5 px-1.5 text-right text-[#141413]">13,870.01</td>
                <td className="py-2.5 pl-1.5 pr-4 text-right text-[#423e3a]">100%</td>
                <td className="py-2.5 px-1.5 text-right text-[#292524]">3,717.27</td>
                <td className="py-2.5 pl-1.5 pr-4 text-right text-[#423e3a]">100%</td>
                <td className="py-2.5 px-1.5 text-right text-[#292524]">6,323.78</td>
                <td className="py-2.5 pl-1.5 pr-3 text-right text-[#423e3a]">100%</td>
              </tr>
              <tr className="bg-[#efece4] font-semibold">
                <td className="py-2.5 px-3 text-left font-semibold text-[#141413]">总计</td>
                <td className="py-2.5 px-1.5 text-right text-[#141413]">27,233.47</td>
                <td className="py-2.5 pl-1.5 pr-4 text-right text-[#423e3a]">100%</td>
                <td className="py-2.5 px-1.5 text-right font-semibold text-[#1b3b82]">29,765.92</td>
                <td className="py-2.5 pl-1.5 pr-4 text-right font-semibold text-[#141413]">100%</td>
                <td colSpan={2} className="py-2.5 pl-1.5 pr-4 text-right text-[#292524]">19.67%</td>
                <td colSpan={2} className="py-2.5 pl-1.5 pr-4 text-right font-bold text-[#1b3b82]">46.60%</td>
                <td colSpan={2} className="py-2.5 pl-1.5 pr-4 text-right text-[#292524]">12.49%</td>
                <td colSpan={2} className="py-2.5 pl-1.5 pr-3 text-right text-[#292524]">21.25%</td>
              </tr>
            </tfoot>
          </table>
          </ReportTableFrame>
        </div>
      </div>
    </div>
  );
};
