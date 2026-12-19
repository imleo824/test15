import React, { useState } from "react";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Cell,
  LabelList,
} from "recharts";
import { highlightNumbers, AUDIT_OVERVIEW_NODES } from "./utils";
import {
  chartAxisTick,
  chartColors,
  chartTooltipItemStyle,
  chartTooltipStyle,
} from "./chartStyles";
import {
  ReportChartCard,
  ReportChartLegend,
  ReportSubmoduleHeader,
  ReportTableFrame,
  SectionTrail,
} from "../../ReportSections";

const VIP_CLIFF_SERIES = [
  { level: "VIP 6", people: 254, pct: "51.84%", highlight: true },
  { level: "VIP 7", people: 173, pct: "35.31%", highlight: true },
  { level: "VIP 8", people: 49, pct: "10.00%", highlight: false },
  { level: "VIP 9", people: 12, pct: "2.45%", highlight: false },
  { level: "VIP 10", people: 2, pct: "0.41%", highlight: false },
];

const VIP_CHEAT_CATEGORIES = [
  { name: "体育", amount: "2,093.12 万", people: 233, perCapita: "8.98 万/人", share: 53.38, tone: "blue" as const },
  { name: "彩金", amount: "668.02 万", people: 106, perCapita: "6.30 万/人", share: 17.04, tone: "blue" as const },
  { name: "电竞", amount: "652.43 万", people: 85, perCapita: "7.68 万/人", share: 16.64, tone: "ink" as const },
  { name: "代理刷子", amount: "399.26 万", people: 46, perCapita: "8.68 万/人", share: 10.18, tone: "stone" as const },
  { name: "软件", amount: "108.58 万", people: 20, perCapita: "5.43 万/人", share: 2.77, tone: "stone" as const },
];

export const AuditOverviewHighVipDetail: React.FC = () => {
  const [showDetailTable, setShowDetailTable] = useState(false);
  const vipDetailData = [
    {
      vip_level: "VIP 6",
      total_people: 254,
      vip_people_pct: "51.84%",
      sports_people: 123, sports_amt: "742.40", sports_pct: "35.47%",
      esports_people: 34, esports_amt: "117.79", esports_pct: "18.05%",
      agent_people: 18, agent_amt: "146.05", agent_pct: "36.58%",
      bonus_people: 70, bonus_amt: "349.03", bonus_pct: "52.25%",
      software_people: 9, software_amt: "19.75", software_pct: "18.19%",
    },
    {
      vip_level: "VIP 7",
      total_people: 173,
      vip_people_pct: "35.31%",
      sports_people: 85, sports_amt: "959.31", sports_pct: "45.83%",
      esports_people: 33, esports_amt: "156.32", esports_pct: "23.96%",
      agent_people: 17, agent_amt: "125.24", agent_pct: "31.37%",
      bonus_people: 28, bonus_amt: "237.46", bonus_pct: "35.55%",
      software_people: 10, software_amt: "88.16", software_pct: "81.20%",
    },
    {
      vip_level: "VIP 8",
      total_people: 49,
      vip_people_pct: "10.00%",
      sports_people: 17, sports_amt: "266.83", sports_pct: "12.75%",
      esports_people: 13, esports_amt: "307.47", esports_pct: "47.13%",
      agent_people: 10, agent_amt: "113.40", agent_pct: "28.40%",
      bonus_people: 8, bonus_amt: "81.53", bonus_pct: "12.20%",
      software_people: 1, software_amt: "0.66", software_pct: "0.61%",
    },
    {
      vip_level: "VIP 9",
      total_people: 12,
      vip_people_pct: "2.45%",
      sports_people: 7, sports_amt: "122.57", sports_pct: "5.86%",
      esports_people: 5, esports_amt: "70.85", esports_pct: "10.86%",
      agent_people: 0, agent_amt: "0.00", agent_pct: "0.00%",
      bonus_people: 0, bonus_amt: "0.00", bonus_pct: "0.00%",
      software_people: 0, software_amt: "0.00", software_pct: "0.00%",
    },
    {
      vip_level: "VIP 10",
      total_people: 2,
      vip_people_pct: "0.41%",
      sports_people: 1, sports_amt: "2.00", sports_pct: "0.10%",
      esports_people: 0, esports_amt: "0.00", esports_pct: "0.00%",
      agent_people: 1, agent_amt: "14.57", agent_pct: "3.65%",
      bonus_people: 0, bonus_amt: "0.00", bonus_pct: "0.00%",
      software_people: 0, software_amt: "0.00", software_pct: "0.00%",
    },
  ];

  return (
    <div id="section-audit-high-vip-detail" className="report-module-stack scroll-mt-18">
      <div className="flex flex-col lg:flex-row lg:items-baseline justify-between gap-2 pb-1">
        <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-1">
          <span className="text-[14px] font-bold text-[#1b3b82] tabular-nums">06</span>
          <h4 className="text-[18px] sm:text-[19.5px] font-bold text-[#141413] tracking-tight">
            高等级会员拦截
          </h4>
          <span className="text-[14px] font-medium text-[#423e3a]">
            2026 全年 VIP 6–10 口径 · 人 / 万元
          </span>
        </div>
        <SectionTrail nodes={AUDIT_OVERVIEW_NODES} currentIndex={5} />
      </div>

      <div className="report-thesis-rule">
        <p className="text-[16px] sm:text-[17px] text-[#141413] leading-relaxed font-medium">
          {highlightNumbers(
            "[[高 V 套利呈断崖分布]]：全年 VIP 6–10 累计禁用 [[490 人]]（涉案 [[3,921.41 万]]），其中 [[VIP 6+7 占比达 87.14%]]；建立观察超 [[7 天 / 15 天]]升级复核红线，严防久拖放损。"
          )}
        </p>
      </div>

      {/* 开放式社论三栏指标带 + 高V 升级裁决红线 */}
      <div className="bg-[#efece4]/70 px-6 sm:px-7 py-5.5 space-y-4 tabular-nums">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-x-8 gap-y-5">
          <div className="space-y-1.5">
            <div className="text-[14px] font-medium text-[#423e3a]">VIP 6–10 累计禁用（2026 全年口径）</div>
            <div className="text-3xl sm:text-[32px] font-bold text-[#1b3b82] tracking-tight leading-none">
              490 人
            </div>
            <div className="text-[13.5px] text-[#423e3a] pt-0.5">
              总涉案 3,921.41 万 · 人均 8.00 万
            </div>
          </div>

          <div className="space-y-1.5 sm:border-l sm:border-[#e5dfd4] sm:pl-7">
            <div className="text-[14px] font-medium text-[#423e3a]">断崖集中区间（V6 + V7）</div>
            <div className="flex items-baseline gap-3">
              <strong className="text-2xl sm:text-[28px] font-bold text-[#141413] leading-none">87.14%</strong>
              <span className="text-[14px] text-[#423e3a]">合计 427 人</span>
            </div>
            <div className="text-[13.5px] text-[#423e3a] pt-0.5">VIP 6（254 人）· VIP 7（173 人）</div>
          </div>

          <div className="space-y-1.5 sm:border-l sm:border-[#e5dfd4] sm:pl-7">
            <div className="text-[14px] font-medium text-[#423e3a]">主因类型（体育 + 彩金）</div>
            <div className="flex items-baseline gap-3">
              <strong className="text-2xl sm:text-[28px] font-bold text-[#141413] leading-none">70.41%</strong>
              <span className="text-[14px] text-[#423e3a]">2,761.14 万</span>
            </div>
            <div className="text-[13.5px] text-[#423e3a] pt-0.5">VIP 8 电竞单类高企 307.47 万</div>
          </div>
        </div>

        {/* 高 V 分级复核升级红线 */}
        <div className="border-t border-[#e5dfd4] pt-3.5 flex flex-wrap items-center justify-between gap-x-8 gap-y-2 text-[14.5px] text-[#292524]">
          <div className="font-semibold text-[#141413]">高 V 隐蔽作弊升级复核线：</div>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-1.5">
            <span>
              观察超 <strong className="text-[#1b3b82]">7 天</strong> ➔ 交组长加密复核
            </span>
            <span className="text-[#bfb7a8]">|</span>
            <span>
              观察超 <strong className="text-[#9a3412]">15 天</strong> ➔ 升级主管最终裁决
            </span>
          </div>
        </div>
      </div>

      {/* 左右对照：VIP 6-10 断崖柱图 + 五大作弊类型横向结构 */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-8 items-stretch">
        <div className="xl:col-span-7">
          <ReportChartCard
            title="VIP 6–VIP 10 禁用人数断崖分布"
            bodyHeight="h-[250px]"
            legend={
              <ReportChartLegend
                items={[
                  { label: "高集中区间（V6–V7）", color: chartColors.blue },
                  { label: "长尾极高等级（V8–V10）", color: "#9c968c" },
                ]}
              />
            }
          >
            <div className="h-full w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={VIP_CLIFF_SERIES}
                  margin={{ top: 28, right: 16, left: 4, bottom: 8 }}
                  barCategoryGap="30%"
                >
                  <CartesianGrid strokeDasharray="3 3" stroke={chartColors.grid} vertical={false} />
                  <XAxis
                    dataKey="level"
                    tick={{ ...chartAxisTick, fontSize: 13.5 }}
                    axisLine={{ stroke: chartColors.line }}
                    tickLine={false}
                  />
                  <YAxis
                    tick={{ ...chartAxisTick, fontSize: 13 }}
                    axisLine={false}
                    tickLine={false}
                    width={38}
                    domain={[0, 300]}
                  />
                  <Tooltip
                    cursor={{ fill: "rgba(239, 236, 228, 0.7)" }}
                    contentStyle={chartTooltipStyle}
                    itemStyle={chartTooltipItemStyle}
                    formatter={(val: any, _name: any, props: any) => [
                      `${val} 人（占 ${props?.payload?.pct ?? ""}）`,
                      "禁用人数",
                    ]}
                  />
                  <Bar dataKey="people" name="禁用人数" isAnimationActive={false}>
                    {VIP_CLIFF_SERIES.map((entry) => (
                      <Cell
                        key={entry.level}
                        fill={entry.highlight ? chartColors.blue : "#9c968c"}
                      />
                    ))}
                    <LabelList
                      dataKey="people"
                      position="top"
                      content={({ x, y, width, index }: any) => {
                        const row = VIP_CLIFF_SERIES[index];
                        if (!row) return null;
                        return (
                          <text
                            x={Number(x) + Number(width) / 2}
                            y={Number(y) - 7}
                            textAnchor="middle"
                            fill={row.highlight ? chartColors.blue : chartColors.ink}
                            fontSize={13.5}
                            fontWeight={row.highlight ? 700 : 600}
                            fontFamily="var(--font-sans, sans-serif)"
                          >
                            {row.people}人 ({row.pct})
                          </text>
                        );
                      }}
                    />
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </ReportChartCard>
        </div>

        <div className="xl:col-span-5 bg-[#efece4]/70 px-6 py-5.5 flex flex-col justify-between gap-4">
          <div className="pb-2">
            <h5 className="text-[17.5px] sm:text-[18.5px] font-bold text-[#141413]">
              五大作弊类型涉案占比
            </h5>
          </div>

          <div className="flex-1 flex flex-col justify-between gap-3.5 py-1">
            {VIP_CHEAT_CATEGORIES.map((cat) => {
              const barColor =
                cat.tone === "blue"
                  ? "bg-[#1b3b82]"
                  : cat.tone === "ink"
                    ? "bg-[#141413]"
                    : "bg-[#9c968c]";
              return (
                <div key={cat.name} className="space-y-1.5 tabular-nums">
                  <div className="flex items-baseline justify-between gap-2 text-[14.5px]">
                    <span className="font-bold text-[#141413]">{cat.name}</span>
                    <div className="flex items-baseline gap-2.5 text-[14px]">
                      <span className="text-[#423e3a]">
                        {cat.people} 人 · 均 {cat.perCapita}
                      </span>
                      <span className="font-semibold text-[#141413]">{cat.amount}</span>
                      <span
                        className={`font-bold w-15 text-right ${
                          cat.tone === "blue" ? "text-[#1b3b82]" : "text-[#423e3a]"
                        }`}
                      >
                        {cat.share.toFixed(2)}%
                      </span>
                    </div>
                  </div>
                  <div className="h-2 w-full bg-[#d9d2c5]/70">
                    <div className={`h-full ${barColor}`} style={{ width: `${Math.max(cat.share, 3)}%` }} />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <div className="report-module-stack pt-2">
        <ReportSubmoduleHeader
          title="高等级会员禁用与拦截明细（VIP 6 – VIP 10 · 人 / 万元）"
          rightContent={
            <button
              type="button"
              onClick={() => setShowDetailTable((prev) => !prev)}
              className="print:hidden bg-[#faf9f6] hover:bg-[#e5dfd4] border border-[#d9d2c5] px-3.5 py-1.5 text-[14px] font-semibold text-[#1b3b82] cursor-pointer whitespace-nowrap shrink-0 transition-colors"
            >
              {showDetailTable ? "收起明细账本" : "展开明细账本（5 档 · 490 人 / 3,921.41 万）"}
            </button>
          }
        />
        <div className={showDetailTable ? "block" : "hidden print:block"}>
          <ReportTableFrame>
          <table className="w-full report-data-table border-collapse whitespace-nowrap text-[14px]">
            <thead>
              <tr className="font-semibold text-[#141413]">
                <th rowSpan={2} className="py-2.5 px-3 text-left">VIP等级</th>
                <th colSpan={2} className="py-2 px-1.5 text-center text-[#141413]">总人数</th>
                <th colSpan={3} className="py-2 px-1.5 text-center">体育</th>
                <th colSpan={3} className="py-2 px-1.5 text-center">电竞</th>
                <th colSpan={3} className="py-2 px-1.5 text-center">代理刷子</th>
                <th colSpan={3} className="py-2 px-1.5 text-center">彩金</th>
                <th colSpan={3} className="py-2 px-1.5 text-center">软件</th>
              </tr>
              <tr className="text-[#423e3a] font-medium text-[13.5px]">
                <th className="px-1.5 py-1.5 text-right text-[#141413]">人数</th>
                <th className="pl-1.5 pr-4 py-1.5 text-right text-[#141413]">占比</th>

                <th className="px-1.5 py-1.5 text-right">人数</th>
                <th className="px-1.5 py-1.5 text-right">金额(万)</th>
                <th className="pl-1.5 pr-4 py-1.5 text-right">占比</th>

                <th className="px-1.5 py-1.5 text-right">人数</th>
                <th className="px-1.5 py-1.5 text-right">金额(万)</th>
                <th className="pl-1.5 pr-4 py-1.5 text-right">占比</th>

                <th className="px-1.5 py-1.5 text-right">人数</th>
                <th className="px-1.5 py-1.5 text-right">金额(万)</th>
                <th className="pl-1.5 pr-4 py-1.5 text-right">占比</th>

                <th className="px-1.5 py-1.5 text-right">人数</th>
                <th className="px-1.5 py-1.5 text-right">金额(万)</th>
                <th className="pl-1.5 pr-4 py-1.5 text-right">占比</th>

                <th className="px-1.5 py-1.5 text-right">人数</th>
                <th className="px-1.5 py-1.5 text-right">金额(万)</th>
                <th className="pl-1.5 pr-3 py-1.5 text-right">占比</th>
              </tr>
            </thead>
            <tbody className="tabular-nums">
              {vipDetailData.map((row, idx) => {
                const isHighDensity = row.vip_level === "VIP 6" || row.vip_level === "VIP 7";
                return (
                  <tr key={idx}>
                    <td className="px-3 py-2.5 text-left font-semibold text-[#141413]">
                      {row.vip_level}
                    </td>
                    <td className={`px-1.5 py-2.5 text-right ${isHighDensity ? "text-[#141413] font-semibold" : "text-[#292524]"}`}>{row.total_people}</td>
                    <td className={`pl-1.5 pr-4 py-2.5 text-right ${isHighDensity ? "text-[#141413] font-semibold" : "text-[#423e3a]"}`}>{row.vip_people_pct}</td>

                    <td className="px-1.5 py-2.5 text-right text-[#292524]">{row.sports_people}</td>
                    <td className={`px-1.5 py-2.5 text-right ${isHighDensity ? "text-[#141413] font-semibold" : "text-[#292524]"}`}>{row.sports_amt}</td>
                    <td className={`pl-1.5 pr-4 py-2.5 text-right ${isHighDensity ? "text-[#141413] font-semibold" : "text-[#423e3a]"}`}>{row.sports_pct}</td>

                    <td className="px-1.5 py-2.5 text-right text-[#292524]">{row.esports_people}</td>
                    <td className="px-1.5 py-2.5 text-right text-[#292524]">{row.esports_amt}</td>
                    <td className="pl-1.5 pr-4 py-2.5 text-right text-[#423e3a]">{row.esports_pct}</td>

                    <td className="px-1.5 py-2.5 text-right text-[#292524]">{row.agent_people}</td>
                    <td className="px-1.5 py-2.5 text-right text-[#292524]">{row.agent_amt}</td>
                    <td className="pl-1.5 pr-4 py-2.5 text-right text-[#423e3a]">{row.agent_pct}</td>

                    <td className="px-1.5 py-2.5 text-right text-[#292524]">{row.bonus_people}</td>
                    <td className="px-1.5 py-2.5 text-right text-[#292524]">{row.bonus_amt}</td>
                    <td className="pl-1.5 pr-4 py-2.5 text-right text-[#423e3a]">{row.bonus_pct}</td>

                    <td className="px-1.5 py-2.5 text-right text-[#292524]">{row.software_people}</td>
                    <td className="px-1.5 py-2.5 text-right text-[#292524]">{row.software_amt}</td>
                    <td className="pl-1.5 pr-3 py-2.5 text-right text-[#423e3a]">{row.software_pct}</td>
                  </tr>
                );
              })}
            </tbody>
            <tfoot className="bg-[#efece4] font-semibold tabular-nums text-[#141413]">
              <tr>
                <td className="px-3 py-2.5 text-left font-semibold text-[#141413]">总计</td>
                <td className="px-1.5 py-2.5 text-right text-[#1b3b82] font-semibold">490</td>
                <td className="pl-1.5 pr-4 py-2.5 text-right text-[#141413] font-semibold">100.00%</td>

                <td className="px-1.5 py-2.5 text-right text-[#141413]">233</td>
                <td className="px-1.5 py-2.5 text-right text-[#1b3b82] font-semibold">2,093.12</td>
                <td className="pl-1.5 pr-4 py-2.5 text-right text-[#141413] font-semibold">100.00%</td>

                <td className="px-1.5 py-2.5 text-right">85</td>
                <td className="px-1.5 py-2.5 text-right text-[#292524]">652.43</td>
                <td className="pl-1.5 pr-4 py-2.5 text-right text-[#423e3a]">100.00%</td>

                <td className="px-1.5 py-2.5 text-right">46</td>
                <td className="px-1.5 py-2.5 text-right text-[#292524]">399.26</td>
                <td className="pl-1.5 pr-4 py-2.5 text-right text-[#423e3a]">100.00%</td>

                <td className="px-1.5 py-2.5 text-right">106</td>
                <td className="px-1.5 py-2.5 text-right text-[#292524]">668.02</td>
                <td className="pl-1.5 pr-4 py-2.5 text-right text-[#423e3a]">100.00%</td>

                <td className="px-1.5 py-2.5 text-right">20</td>
                <td className="px-1.5 py-2.5 text-right text-[#141413]">108.58</td>
                <td className="pl-1.5 pr-3 py-2.5 text-right text-[#423e3a]">100.00%</td>
              </tr>
            </tfoot>
          </table>
          </ReportTableFrame>
        </div>
      </div>
    </div>
  );
};
