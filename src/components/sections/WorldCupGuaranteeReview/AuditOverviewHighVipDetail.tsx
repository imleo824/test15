import React from "react";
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
  type RechartsLabelProps,
} from "./chartStyles";
import {
  ReportBubbleList,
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
  { name: "体育", amount: "2,093.12 w", people: 233, perCapita: "8.98 w/人", share: 53.38, tone: "blue" as const },
  { name: "彩金", amount: "668.02 w", people: 106, perCapita: "6.30 w/人", share: 17.04, tone: "blue" as const },
  { name: "电竞", amount: "652.43 w", people: 85, perCapita: "7.68 w/人", share: 16.64, tone: "ink" as const },
  { name: "代理刷子", amount: "399.26 w", people: 46, perCapita: "8.68 w/人", share: 10.18, tone: "stone" as const },
  { name: "软件", amount: "108.58 w", people: 20, perCapita: "5.43 w/人", share: 2.77, tone: "stone" as const },
];

export const AuditOverviewHighVipDetail: React.FC = () => {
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
      <div className="report-subsection-header flex flex-col lg:flex-row lg:items-baseline justify-between gap-x-6 gap-y-1.5 sm:gap-y-2">
        <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-1">
          <span className="text-[13.5px] sm:text-[14px] font-semibold text-[#1a365d] tabular-nums">03</span>
          <h4>
            高等级会员拦截
          </h4>
        </div>
        <SectionTrail nodes={AUDIT_OVERVIEW_NODES} currentIndex={2} />
      </div>

      <div className="report-thesis-rule space-y-3">
        <p className="text-[15.5px] sm:text-[17px] text-[#262523] leading-[1.72] font-normal">
          {highlightNumbers(
            "高等级会员禁用集中在 [[VIP 6–7]] 区间，作弊以[[体育与彩金]]为主；同时对高 VIP 观察单设分级时限，[[严防长期挂单]]。"
          )}
        </p>
        <ReportBubbleList
          items={[
            {
              code: "01",
              label: "区间高度集中",
              tone: "accent",
              content: highlightNumbers("禁用账号绝大部分集中在 [[VIP 6–7 区间]]，VIP 8 及以上呈长尾分布，重点盯防腰部高 VIP 套利。"),
            },
            {
              code: "02",
              label: "类型主次分明",
              tone: "accent",
              content: highlightNumbers("[[体育与彩金]]两类占高 VIP 涉案主体，中高段位中电竞等高单价玩法风险同样突出。"),
            },
            {
              code: "03",
              label: "升级复核时间线",
              tone: "accent",
              content: highlightNumbers("严守挂单时限红线：[[0–7 天]]常规跟踪排查，观察[[超 7 天]]交组长加急复核，[[超 15 天]]升级主管裁决。"),
            },
          ]}
        />
      </div>

      {/* 等宽双栏：左 V6–V10 人数断崖柱图 + 右五大类强度账本 */}
      <div className="border-t border-t-[#141413] border-b border-b-[#141413] grid grid-cols-1 xl:grid-cols-2 divide-y xl:divide-y-0 xl:gap-x-10 divide-[#ebe8e1] items-stretch">
        <div className="min-w-0 py-5">
          <ReportChartCard
            title="高等级会员禁用人数分布"
            bodyHeight="h-[250px]"
            legend={
              <ReportChartLegend
                items={[
                  { label: "高集中区间（VIP 6–7）", color: chartColors.blue },
                  { label: "长尾高等级（VIP 8–10）", color: "#c7c4bc" },
                ]}
              />
            }
          >
            <div className="h-full w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={VIP_CLIFF_SERIES}
                  margin={{ top: 28, right: 12, left: 4, bottom: 8 }}
                  barCategoryGap="28%"
                >
                  <CartesianGrid strokeDasharray="3 3" stroke={chartColors.grid} vertical={false} />
                  <XAxis
                    dataKey="level"
                    tick={{ ...chartAxisTick, fontSize: 13 }}
                    axisLine={{ stroke: chartColors.line }}
                    tickLine={false}
                  />
                  <YAxis
                    tick={{ ...chartAxisTick, fontSize: 13 }}
                    axisLine={false}
                    tickLine={false}
                    width={34}
                    domain={[0, 300]}
                  />
                  <Tooltip
                    cursor={{ fill: "rgba(20, 20, 19, 0.04)" }}
                    contentStyle={chartTooltipStyle}
                    itemStyle={chartTooltipItemStyle}
                    formatter={(val, _name, props) => [
                      `${String(val ?? "")} 人（占 ${(props?.payload as { pct?: string } | undefined)?.pct ?? ""}）`,
                      "禁用人数",
                    ]}
                  />
                  <Bar dataKey="people" name="禁用人数" isAnimationActive={false}>
                    {VIP_CLIFF_SERIES.map((entry) => (
                      <Cell
                        key={entry.level}
                        fill={entry.highlight ? chartColors.blue : "#c7c4bc"}
                      />
                    ))}
                    <LabelList
                      dataKey="people"
                      position="top"
                      content={({ x, y, width, index }: RechartsLabelProps) => {
                        const row = index !== undefined ? VIP_CLIFF_SERIES[index] : undefined;
                        if (!row) return null;
                        return (
                          <text
                            x={Number(x) + Number(width) / 2}
                            y={Number(y) - 7}
                            textAnchor="middle"
                            fill={row.highlight ? chartColors.blue : chartColors.ink}
                            fontSize={13}
                            fontWeight={row.highlight ? 700 : 600}
                            fontFamily="var(--font-sans, sans-serif)"
                          >
                            {row.people} 人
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

        <div className="min-w-0 bg-transparent py-5 flex flex-col justify-between gap-3 tabular-nums">
          <div className="pb-2">
            <h5 className="report-exhibit-title">
              高等级会员作弊类型涉案分布
            </h5>
          </div>

          <div className="overflow-x-auto flex-1 flex flex-col justify-center">
            <table className="w-full border-collapse text-[14px]">
              <thead>
                <tr className="border-b border-b-[#141413] text-[#52504c] text-[13px]">
                  <th className="py-2 text-left font-semibold">作弊类型</th>
                  <th className="py-2 text-right font-semibold">人数</th>
                  <th className="py-2 text-right font-semibold">人均涉案</th>
                  <th className="py-2 text-right font-semibold">涉案金额</th>
                  <th className="py-2 text-right font-semibold">占比</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#eeebe4]">
                {VIP_CHEAT_CATEGORIES.map((cat) => (
                  <tr key={cat.name}>
                    <td className="py-3 text-left font-semibold text-[#141413]">{cat.name}</td>
                    <td className="py-3 text-right text-[#262523]">{cat.people} 人</td>
                    <td className="py-3 text-right text-[#52504c]">{cat.perCapita}</td>
                    <td className="py-3 text-right font-semibold text-[#141413]">{cat.amount}</td>
                    <td className="py-3 text-right">
                      <span className={`font-bold ${cat.tone === "blue" ? "text-[#1a365d]" : "text-[#52504c]"}`}>
                        {cat.share.toFixed(2)}%
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
              <tfoot>
                <tr className="border-t border-t-[#141413] font-bold text-[#141413]">
                  <td className="py-3 text-left">合计</td>
                  <td className="py-3 text-right">490 人</td>
                  <td className="py-3 text-right text-[#52504c] font-semibold">8.00 w/人</td>
                  <td className="py-3 text-right">3,921.41 w</td>
                  <td className="py-3 text-right text-[#1a365d]">100.00%</td>
                </tr>
              </tfoot>
            </table>
          </div>
        </div>
      </div>

      <div className="report-module-stack">
        <ReportSubmoduleHeader
          title="附表 · 高等级会员禁用与拦截明细"
          rightContent="单位：人 / w（万元）"
        />
        <div>
          <ReportTableFrame scrollHint wide>
          <table className="w-full report-data-table border-collapse whitespace-nowrap text-[14px]">
            <thead>
              <tr className="font-semibold text-[#141413]">
                <th rowSpan={2} className="report-sticky-col py-2.5 pl-0 pr-3 text-left">VIP 等级</th>
                <th colSpan={2} className="py-2 px-1.5 text-center text-[#141413]">总人数</th>
                <th colSpan={3} className="py-2 px-1.5 text-center">体育</th>
                <th colSpan={3} className="py-2 px-1.5 text-center">电竞</th>
                <th colSpan={3} className="py-2 px-1.5 text-center">代理刷子</th>
                <th colSpan={3} className="py-2 px-1.5 text-center">彩金</th>
                <th colSpan={3} className="py-2 px-1.5 text-center">软件</th>
              </tr>
              <tr className="text-[#52504c] font-medium text-[13.5px]">
                <th className="px-1.5 py-1.5 text-right text-[#141413]">人数</th>
                <th className="pl-1.5 pr-4 py-1.5 text-right text-[#141413]">占比</th>

                <th className="px-1.5 py-1.5 text-right">人数</th>
                <th className="px-1.5 py-1.5 text-right">金额（w）</th>
                <th className="pl-1.5 pr-4 py-1.5 text-right">占比</th>

                <th className="px-1.5 py-1.5 text-right">人数</th>
                <th className="px-1.5 py-1.5 text-right">金额（w）</th>
                <th className="pl-1.5 pr-4 py-1.5 text-right">占比</th>

                <th className="px-1.5 py-1.5 text-right">人数</th>
                <th className="px-1.5 py-1.5 text-right">金额（w）</th>
                <th className="pl-1.5 pr-4 py-1.5 text-right">占比</th>

                <th className="px-1.5 py-1.5 text-right">人数</th>
                <th className="px-1.5 py-1.5 text-right">金额（w）</th>
                <th className="pl-1.5 pr-4 py-1.5 text-right">占比</th>

                <th className="px-1.5 py-1.5 text-right">人数</th>
                <th className="px-1.5 py-1.5 text-right">金额（w）</th>
                <th className="pl-1.5 pr-0 py-1.5 text-right">占比</th>
              </tr>
            </thead>
            <tbody className="tabular-nums">
              {vipDetailData.map((row) => {
                const isHighDensity = row.vip_level === "VIP 6" || row.vip_level === "VIP 7";
                return (
                  <tr key={row.vip_level}>
                    <td className="report-sticky-col pl-0 pr-3 py-2.5 text-left font-semibold text-[#141413]">
                      {row.vip_level}
                    </td>
                    <td className={`px-1.5 py-2.5 text-right ${isHighDensity ? "text-[#141413] font-semibold" : "text-[#262523]"}`}>{row.total_people}</td>
                    <td className={`pl-1.5 pr-4 py-2.5 text-right ${isHighDensity ? "text-[#141413] font-semibold" : "text-[#52504c]"}`}>{row.vip_people_pct}</td>

                    <td className="px-1.5 py-2.5 text-right text-[#262523]">{row.sports_people}</td>
                    <td className={`px-1.5 py-2.5 text-right ${isHighDensity ? "text-[#141413] font-semibold" : "text-[#262523]"}`}>{row.sports_amt}</td>
                    <td className={`pl-1.5 pr-4 py-2.5 text-right ${isHighDensity ? "text-[#141413] font-semibold" : "text-[#52504c]"}`}>{row.sports_pct}</td>

                    <td className="px-1.5 py-2.5 text-right text-[#262523]">{row.esports_people}</td>
                    <td className="px-1.5 py-2.5 text-right text-[#262523]">{row.esports_amt}</td>
                    <td className="pl-1.5 pr-4 py-2.5 text-right text-[#52504c]">{row.esports_pct}</td>

                    <td className="px-1.5 py-2.5 text-right text-[#262523]">{row.agent_people}</td>
                    <td className="px-1.5 py-2.5 text-right text-[#262523]">{row.agent_amt}</td>
                    <td className="pl-1.5 pr-4 py-2.5 text-right text-[#52504c]">{row.agent_pct}</td>

                    <td className="px-1.5 py-2.5 text-right text-[#262523]">{row.bonus_people}</td>
                    <td className="px-1.5 py-2.5 text-right text-[#262523]">{row.bonus_amt}</td>
                    <td className="pl-1.5 pr-4 py-2.5 text-right text-[#52504c]">{row.bonus_pct}</td>

                    <td className="px-1.5 py-2.5 text-right text-[#262523]">{row.software_people}</td>
                    <td className="px-1.5 py-2.5 text-right text-[#262523]">{row.software_amt}</td>
                    <td className="pl-1.5 pr-0 py-2.5 text-right text-[#52504c]">{row.software_pct}</td>
                  </tr>
                );
              })}
            </tbody>
            <tfoot className="bg-transparent font-semibold tabular-nums text-[#141413]">
              <tr>
                <td className="report-sticky-col pl-0 pr-3 py-2.5 text-left font-semibold text-[#141413]">合计</td>
                <td className="px-1.5 py-2.5 text-right text-[#1a365d] font-semibold">490</td>
                <td className="pl-1.5 pr-4 py-2.5 text-right text-[#141413] font-semibold">100.00%</td>

                <td className="px-1.5 py-2.5 text-right text-[#141413]">233</td>
                <td className="px-1.5 py-2.5 text-right text-[#1a365d] font-semibold">2,093.12</td>
                <td className="pl-1.5 pr-4 py-2.5 text-right text-[#141413] font-semibold">100.00%</td>

                <td className="px-1.5 py-2.5 text-right">85</td>
                <td className="px-1.5 py-2.5 text-right text-[#262523]">652.43</td>
                <td className="pl-1.5 pr-4 py-2.5 text-right text-[#52504c]">100.00%</td>

                <td className="px-1.5 py-2.5 text-right">46</td>
                <td className="px-1.5 py-2.5 text-right text-[#262523]">399.26</td>
                <td className="pl-1.5 pr-4 py-2.5 text-right text-[#52504c]">100.00%</td>

                <td className="px-1.5 py-2.5 text-right">106</td>
                <td className="px-1.5 py-2.5 text-right text-[#262523]">668.02</td>
                <td className="pl-1.5 pr-4 py-2.5 text-right text-[#52504c]">100.00%</td>

                <td className="px-1.5 py-2.5 text-right">20</td>
                <td className="px-1.5 py-2.5 text-right text-[#141413]">108.58</td>
                <td className="pl-1.5 pr-0 py-2.5 text-right text-[#52504c]">100.00%</td>
              </tr>
            </tfoot>
          </table>
          </ReportTableFrame>
        </div>
      </div>
    </div>
  );
};
