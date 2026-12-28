import React from "react";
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
  ReportChartLegend,
  ReportSubmoduleHeader,
  ReportTableFrame,
  SectionTrail,
} from "../../ReportSections";
import {
  chartAxisTick,
  chartColors,
  chartTooltipItemStyle,
  chartTooltipStyle,
  ibcsColors,
} from "./chartStyles";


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
      <div className="report-subsection-header flex flex-col lg:flex-row lg:items-baseline justify-between gap-x-6 gap-y-1.5 sm:gap-y-2">
        <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-1">
          <span className="text-[13.5px] sm:text-[14px] font-semibold text-[#1a365d] tabular-nums">02</span>
          <h4>
            Top 3 站占 Q3 58.87%，体育与代理贡献近三分之二
          </h4>
          <span className="text-[13px] sm:text-[14px] font-medium text-[#52504c]">
            拦截类型与站点分布 · 26 Q2 vs Q3（万元）
          </span>
        </div>
        <SectionTrail nodes={AUDIT_OVERVIEW_NODES} currentIndex={1} />
      </div>

      <div className="report-thesis-rule">
        <p className="text-[15.5px] sm:text-[17px] text-[#141413] leading-[1.72] font-medium">
          {highlightNumbers(
            "拦截集中头部：Q3 前 3 站（4 / 8 / 6+9）占 [[58.87%]]，体育（46.60%）与代理（19.67%）合占近三分之二；Q4 随高峰回落降至约 [[2.48 亿]]。"
          )}
        </p>
      </div>

      {/* 非对称帕累托拆分：左 7 栏全网 10 站拦截排行 + 右 5 栏四大类别与浓度结论 */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        <div className="lg:col-span-7">
          <ReportChartCard
            title="前三站集中 58.87% 拦截，仅 4 站即占 34.82%"
            bodyHeight="h-[290px]"
            legend={
              <ReportChartLegend
                compact
                items={[
                  { label: "Top 3 核心站", color: ibcsColors.actual },
                  { label: "其余站点", color: "#9c968c" },
                ]}
              />
            }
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
                  cursor={{ fill: "rgba(20, 20, 19, 0.04)" }}
                  contentStyle={chartTooltipStyle}
                  itemStyle={chartTooltipItemStyle}
                  formatter={(val: any, _n: any, props: any) => [
                    `${Number(val).toFixed(2)} 万（占 ${props?.payload?.pct ?? ""} · 较 Q2 ${props?.payload?.delta ?? ""} 万）`,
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
                          {row.q3.toLocaleString("en-US", { minimumFractionDigits: 0, maximumFractionDigits: 0 })} 万 ({row.pct})
                        </text>
                      );
                    }}
                  />
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </ReportChartCard>
        </div>

        <div className="lg:col-span-5 bg-transparent border-t border-t-[#141413] border-b border-[#d6d3cc] py-5 flex flex-col justify-between gap-5 tabular-nums">
          <div className="space-y-4">
            <div className="pb-3.5 border-b border-[#ebe8e1]">
              <div className="text-[14px] font-medium text-[#52504c]">Q3 全平台总拦截（Q2 为 27,233.47 万）</div>
              <div className="flex flex-wrap items-baseline gap-2.5 mt-1">
                <strong className="text-3xl sm:text-[32px] font-bold text-[#1a365d] leading-none">
                  29,765.92 万
                </strong>
                <span className="text-[15px] font-semibold text-[#141413]">+9.30%</span>
                <span className="text-[14px] text-[#52504c]">净增 +2,532.45 万</span>
              </div>
              <div className="text-[13.5px] text-[#52504c] mt-1.5">
                Top 3（4 / 8 / 6+9 站）合计 17,523.93 万，集中度达 58.87%
              </div>
            </div>

            <div className="space-y-3">
              <div className="text-[14.5px] font-semibold text-[#141413]">Q3 四大作弊域结构</div>

              <div className="flex w-full h-2.5 overflow-hidden bg-[#eeebe4]">
                <div style={{ width: "46.60%" }} className="bg-[#1a365d]" title="体育类 46.60%" />
                <div style={{ width: "21.25%" }} className="bg-[#141413]" title="其他类 21.25%" />
                <div style={{ width: "19.67%" }} className="bg-[#52504c]" title="代理类 19.67%" />
                <div style={{ width: "12.49%" }} className="bg-[#c7c4bc]" title="红利类 12.49%" />
              </div>

              <div className="divide-y divide-[#d6d3cc] text-[14px]">
                <div className="flex items-baseline justify-between gap-3 py-2.5 first:pt-1">
                  <span className="inline-flex items-center gap-2 text-[#141413] font-semibold">
                    <span className="w-2.5 h-2.5 bg-[#1a365d] shrink-0" />体育类
                  </span>
                  <span className="font-bold text-[#1a365d] whitespace-nowrap">46.60% · 13,870.01 万</span>
                </div>
                <div className="flex items-baseline justify-between gap-3 py-2.5">
                  <span className="inline-flex items-center gap-2 text-[#262523] font-medium">
                    <span className="w-2.5 h-2.5 bg-[#141413] shrink-0" />其他类
                  </span>
                  <span className="font-semibold text-[#141413] whitespace-nowrap">21.25% · 6,323.78 万</span>
                </div>
                <div className="flex items-baseline justify-between gap-3 py-2.5">
                  <span className="inline-flex items-center gap-2 text-[#262523] font-medium">
                    <span className="w-2.5 h-2.5 bg-[#52504c] shrink-0" />代理类
                  </span>
                  <span className="font-semibold text-[#141413] whitespace-nowrap">19.67% · 5,854.86 万</span>
                </div>
                <div className="flex items-baseline justify-between gap-3 py-2.5 last:pb-0">
                  <span className="inline-flex items-center gap-2 text-[#262523] font-medium">
                    <span className="w-2.5 h-2.5 bg-[#c7c4bc] shrink-0" />红利类
                  </span>
                  <span className="font-semibold text-[#141413] whitespace-nowrap">12.49% · 3,717.27 万</span>
                </div>
              </div>
            </div>
          </div>

          <p className="text-[14.5px] text-[#52504c] leading-[1.68]">
            {highlightNumbers("8 站占 Q3 代理拦截 [[36.31%]]，红利类以首存与投注豪礼为主（64%）；Q4 降至 2.48 亿，Top 3 集中度稳在 [[58% 左右]]。")}
          </p>
        </div>
      </div>

      <div className="report-module-stack">
        <ReportSubmoduleHeader
          title="附表 · 各站点拦截类型分布明细（Q2 vs Q3 · 万元）"
          rightContent="明细核对 · 10 站 / 29,765.92 万"
        />
        <div>
          <ReportTableFrame>
          <table className="w-full report-data-table border-collapse whitespace-nowrap text-[14px]">
            <thead>
              <tr className="text-[#141413] font-semibold">
                <th rowSpan={2} className="py-2.5 pl-0 pr-3 text-left">站点</th>
                <th colSpan={2} className="py-2 px-2 text-center">26 Q2 总计</th>
                <th colSpan={2} className="py-2 px-2 text-center text-[#141413]">26 Q3 总计</th>
                <th colSpan={2} className="py-2 px-2 text-center">代理类</th>
                <th colSpan={2} className="py-2 px-2 text-center">体育类</th>
                <th colSpan={2} className="py-2 px-2 text-center">红利类</th>
                <th colSpan={2} className="py-2 px-2 text-center">其他类</th>
              </tr>
              <tr className="text-[#52504c] font-medium text-[13.5px]">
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
                <th className="py-1.5 pl-1.5 pr-0 text-right">占比</th>
              </tr>
            </thead>
            <tbody className="tabular-nums">
              {tableData.map((row, idx) => {
                const isMainSports = row.sports_pct && parseFloat(row.sports_pct) > 30;
                const isMainAgent = row.agent_pct && parseFloat(row.agent_pct) > 30;
                return (
                  <tr key={idx}>
                    <td className="py-2.5 pl-0 pr-3 text-left font-semibold text-[#141413]">{row.site}</td>
                    <td className="py-2.5 px-1.5 text-right text-[#262523]">{row.q2_amt}</td>
                    <td className="py-2.5 pl-1.5 pr-4 text-right text-[#52504c]">{row.q2_pct}</td>
                    <td className="py-2.5 px-1.5 text-right font-semibold text-[#141413]">{row.q3_amt}</td>
                    <td className="py-2.5 pl-1.5 pr-4 text-right font-semibold text-[#141413]">{row.q3_pct}</td>
                    <td className={`py-2.5 px-1.5 text-right ${isMainAgent ? "font-semibold text-[#1a365d]" : "text-[#262523]"}`}>{row.agent_amt}</td>
                    <td className={`py-2.5 pl-1.5 pr-4 text-right ${isMainAgent ? "font-semibold text-[#1a365d]" : "text-[#52504c]"}`}>{row.agent_pct}</td>
                    <td className={`py-2.5 px-1.5 text-right ${isMainSports ? "font-semibold text-[#141413]" : "text-[#262523]"}`}>{row.sports_amt}</td>
                    <td className={`py-2.5 pl-1.5 pr-4 text-right ${isMainSports ? "font-semibold text-[#141413]" : "text-[#52504c]"}`}>{row.sports_pct}</td>
                    <td className="py-2.5 px-1.5 text-right text-[#262523]">{row.bonus_amt}</td>
                    <td className="py-2.5 pl-1.5 pr-4 text-right text-[#52504c]">{row.bonus_pct}</td>
                    <td className="py-2.5 px-1.5 text-right text-[#262523]">{row.other_amt}</td>
                    <td className="py-2.5 pl-1.5 pr-0 text-right text-[#52504c]">{row.other_pct}</td>
                  </tr>
                );
              })}
            </tbody>
            <tfoot className="font-semibold tabular-nums">
              <tr className="bg-transparent">
                <td className="py-2.5 pl-0 pr-3 text-left font-semibold text-[#141413]">合计</td>
                <td className="py-2.5 px-1.5 text-right text-[#262523]">27,233.47</td>
                <td className="py-2.5 pl-1.5 pr-4 text-right text-[#52504c]">100%</td>
                <td className="py-2.5 px-1.5 text-right font-semibold text-[#141413]">29,765.92</td>
                <td className="py-2.5 pl-1.5 pr-4 text-right font-semibold text-[#141413]">100%</td>
                <td className="py-2.5 px-1.5 text-right text-[#262523]">5,854.86</td>
                <td className="py-2.5 pl-1.5 pr-4 text-right text-[#52504c]">100%</td>
                <td className="py-2.5 px-1.5 text-right text-[#141413]">13,870.01</td>
                <td className="py-2.5 pl-1.5 pr-4 text-right text-[#52504c]">100%</td>
                <td className="py-2.5 px-1.5 text-right text-[#262523]">3,717.27</td>
                <td className="py-2.5 pl-1.5 pr-4 text-right text-[#52504c]">100%</td>
                <td className="py-2.5 px-1.5 text-right text-[#262523]">6,323.78</td>
                <td className="py-2.5 pl-1.5 pr-0 text-right text-[#52504c]">100%</td>
              </tr>
              <tr className="bg-transparent font-semibold">
                <td className="py-2.5 pl-0 pr-3 text-left font-semibold text-[#141413]">占总计比</td>
                <td colSpan={2} className="py-2.5 pl-1.5 pr-4 text-right text-[#52504c]">100%</td>
                <td colSpan={2} className="py-2.5 pl-1.5 pr-4 text-right font-semibold text-[#1a365d]">100%</td>
                <td colSpan={2} className="py-2.5 pl-1.5 pr-4 text-right text-[#262523]">19.67%</td>
                <td colSpan={2} className="py-2.5 pl-1.5 pr-4 text-right font-bold text-[#1a365d]">46.60%</td>
                <td colSpan={2} className="py-2.5 pl-1.5 pr-4 text-right text-[#262523]">12.49%</td>
                <td colSpan={2} className="py-2.5 pl-1.5 pr-0 text-right text-[#262523]">21.25%</td>
              </tr>
            </tfoot>
          </table>
          </ReportTableFrame>
        </div>
      </div>
    </div>
  );
};
