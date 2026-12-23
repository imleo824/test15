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
            "[[集中于 V6 与 V7]]：全年 VIP 6–10 共禁用 [[490 人]]（涉案 [[3,921.41 万]]），其中 [[VIP 6+7 占 87.14%]]；观察超过 [[7 天 / 15 天]]须升级复核，防范拖延放损。"
          )}
        </p>
      </div>

      {/* 开放纸面顶线三栏指标带 + 独立高 V 升级裁决红线带（消除嵌套卡片） */}
      <div className="space-y-5 tabular-nums">
        <div className="border-t-2 border-t-[#141413] border-b border-[#d9d2c5] py-5 grid grid-cols-1 sm:grid-cols-3 gap-x-8 gap-y-5 divide-y sm:divide-y-0 sm:divide-x divide-[#e5dfd4]">
          <div className="space-y-1.5">
            <div className="text-[14px] font-medium text-[#423e3a]">VIP 6–10 累计禁用（2026 全年口径）</div>
            <div className="text-3xl sm:text-[32px] font-bold text-[#1b3b82] tracking-tight leading-none">
              490 人
            </div>
            <div className="text-[13.5px] text-[#423e3a] pt-0.5">
              总涉案 3,921.41 万 · 人均 8.00 万
            </div>
          </div>

          <div className="space-y-1.5 pt-4 sm:pt-0 sm:pl-7">
            <div className="text-[14px] font-medium text-[#423e3a]">主要集中区间（V6 + V7）</div>
            <div className="flex items-baseline gap-3">
              <strong className="text-2xl sm:text-[28px] font-bold text-[#141413] leading-none">87.14%</strong>
              <span className="text-[14px] text-[#423e3a]">合计 427 人</span>
            </div>
            <div className="text-[13.5px] text-[#423e3a] pt-0.5">VIP 6（254 人）· VIP 7（173 人）</div>
          </div>

          <div className="space-y-1.5 pt-4 sm:pt-0 sm:pl-7">
            <div className="text-[14px] font-medium text-[#423e3a]">主要类型（体育 + 彩金）</div>
            <div className="flex items-baseline gap-3">
              <strong className="text-2xl sm:text-[28px] font-bold text-[#141413] leading-none">70.41%</strong>
              <span className="text-[14px] text-[#423e3a]">2,761.14 万</span>
            </div>
            <div className="text-[13.5px] text-[#423e3a] pt-0.5">VIP 8 电竞单类达 307.47 万</div>
          </div>
        </div>

        {/* 独立高 V 升级复核时效闸门（三阶梯纯纸面顶线） */}
        <div className="space-y-2.5">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <span className="text-[15px] font-bold text-[#141413]">高 V 升级复核时间线</span>
            <span className="text-[13.5px] text-[#423e3a]">防范长期挂单拖延放损</span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 border-b border-[#d9d2c5] divide-y sm:divide-y-0 sm:divide-x divide-[#d9d2c5] text-[14px]">
            <div className="bg-[#efece4]/55 border-t-2 border-t-[#9c968c] px-4 py-3 flex items-baseline justify-between gap-2">
              <span className="font-semibold text-[#4f4a45] whitespace-nowrap">0–7 天观察期</span>
              <span className="text-[#423e3a]">常规跟踪排查</span>
            </div>
            <div className="bg-[#eff2f7]/65 border-t-2 border-t-[#1b3b82] px-4 py-3 flex items-baseline justify-between gap-2">
              <span className="font-bold text-[#1b3b82] whitespace-nowrap">观察超 7 天 →</span>
              <span className="font-medium text-[#141413]">交组长加密复核</span>
            </div>
            <div className="bg-[#f9e7dc]/65 border-t-2 border-t-[#9a3412] px-4 py-3 flex items-baseline justify-between gap-2">
              <span className="font-bold text-[#9a3412] whitespace-nowrap">观察超 15 天 →</span>
              <span className="font-semibold text-[#141413]">升级主管决定</span>
            </div>
          </div>
        </div>
      </div>

      {/* 左右反向 5:7 对照：左侧 V6–V10 人数断崖柱图 + 右侧五大类「人数 × 人均 × 总额」强度账本 */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-8 items-stretch">
        <div className="xl:col-span-5">
          <ReportChartCard
            title="VIP 6–VIP 10 禁用人数断崖"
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
                    tick={{ ...chartAxisTick, fontSize: 12.5 }}
                    axisLine={false}
                    tickLine={false}
                    width={34}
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
                            fontSize={12.5}
                            fontWeight={row.highlight ? 700 : 600}
                            fontFamily="var(--font-sans, sans-serif)"
                          >
                            {row.people}人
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

        <div className="xl:col-span-7 bg-[#efece4] border-t-2 border-t-[#141413] px-5 sm:px-6 py-5 flex flex-col justify-between gap-3 tabular-nums">
          <div className="flex flex-wrap items-baseline justify-between gap-2 pb-2 border-b border-[#d9d2c5]">
            <h5 className="text-[17.5px] sm:text-[18.5px] font-bold text-[#141413]">
              五大作弊类型涉案强度与占比
            </h5>
            <span className="text-[13.5px] text-[#423e3a]">全盘均涉案 8.00 万/人</span>
          </div>

          <div className="overflow-x-auto flex-1 flex flex-col justify-center">
            <table className="w-full border-collapse text-[14px]">
              <thead>
                <tr className="border-b border-[#d9d2c5] text-[#423e3a] text-[13px]">
                  <th className="py-2 text-left font-bold">作弊类型</th>
                  <th className="py-2 text-right font-semibold">人数</th>
                  <th className="py-2 text-right font-semibold">人均涉案</th>
                  <th className="py-2 text-right font-semibold">涉案金额</th>
                  <th className="py-2 text-right font-bold">占比</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#d9d2c5]">
                {VIP_CHEAT_CATEGORIES.map((cat) => (
                  <tr key={cat.name}>
                    <td className="py-2.5 text-left font-bold text-[#141413]">{cat.name}</td>
                    <td className="py-2.5 text-right text-[#292524]">{cat.people} 人</td>
                    <td className="py-2.5 text-right text-[#423e3a]">{cat.perCapita}</td>
                    <td className="py-2.5 text-right font-semibold text-[#141413]">{cat.amount}</td>
                    <td className="py-2.5 text-right">
                      <span className={`font-bold ${cat.tone === "blue" ? "text-[#1b3b82]" : "text-[#423e3a]"}`}>
                        {cat.share.toFixed(2)}%
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      <div className="report-module-stack pt-4 border-t border-[#d9d2c5]">
        <ReportSubmoduleHeader
          title="附表 · 高等级会员禁用与拦截明细（VIP 6 – VIP 10 · 人 / 万元）"
          rightContent="明细核对 · 5 档 / 490 人 / 3,921.41 万"
        />
        <div>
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
