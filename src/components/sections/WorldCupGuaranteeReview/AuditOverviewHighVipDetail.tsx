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
import { highlightNumbers } from "./utils";
import {
  chartAxisTick,
  chartColors,
  chartTooltipItemStyle,
  chartTooltipStyle,
} from "./chartStyles";
import {
  ReportChartCard,
  ReportChartLegend,
  ReportSectionHeader,
  ReportSubmoduleHeader,
  ReportTableFrame,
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
    <div id="section-audit-high-vip-detail" className="report-module-stack">
      <ReportSectionHeader
        title="2.6 高等级会员拦截"
        rightContent={<span className="tabular-nums">VIP 6–10 共 490 人 · 涉案 3,921.41 万（周期【待补充】）</span>}
      />

      {/* 上下排布：三项核心指标横列在上，核心判断与加密复核机制在下 */}
      <div className="bg-[#f3f1ec] px-6 sm:px-8 py-7 space-y-6">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-x-10 gap-y-6 tabular-nums">
          <div className="space-y-1.5">
            <div className="text-xs font-medium text-[#57534e]">VIP6–VIP10 累计禁用（周期【待补充】）</div>
            <div className="text-3xl sm:text-[32px] font-bold text-[#1b3b82] tracking-tight leading-none">
              490 人
            </div>
            <div className="text-xs text-[#57534e] pt-0.5">
              人均涉案 8.00 万 · 高 V 禁用人数呈逐月走低趋势
            </div>
          </div>

          <div className="space-y-1.5">
            <div className="text-xs font-medium text-[#57534e]">集中区间（V6 + V7）</div>
            <div className="flex items-baseline gap-3">
              <strong className="text-2xl sm:text-[28px] font-bold text-[#141413] leading-none">87.14%</strong>
              <span className="text-xs sm:text-sm text-[#57534e]">合计 427 人</span>
            </div>
            <div className="text-xs text-[#57534e] pt-0.5">VIP6 254 人 · VIP7 173 人</div>
          </div>

          <div className="space-y-1.5">
            <div className="text-xs font-medium text-[#57534e]">核心作弊类型（体育 + 彩金）</div>
            <div className="flex items-baseline gap-3">
              <strong className="text-2xl sm:text-[28px] font-bold text-[#141413] leading-none">70%</strong>
              <span className="text-xs sm:text-sm text-[#57534e]">涉案金额占比（2,761.14 万）</span>
            </div>
            <div className="text-xs text-[#57534e] pt-0.5">体育 2,093.12 万 · 彩金 668.02 万</div>
          </div>
        </div>

        <p className="text-sm text-[#292524] leading-[1.75] border-t border-[#e5e2da] pt-4">
          {highlightNumbers(
            "核心结论：高等级风险呈现显著「断崖收敛」与「体育/彩金主导」特征——VIP8 起涉案人数骤降，仅 VIP8 电竞单类达 307.47 万；对隐蔽作弊实施分级加密复核（观察超 [[7 天]]交组长、超 [[15 天]]升级主管），兼顾精准打击与正常高 V 体验；本表统计起止周期[[【待补充】]]。"
          )}
        </p>
      </div>

      {/* 垂直分层可视化：VIP 6-10 断崖柱图 + 五大作弊类型强度账本 */}
      <ReportChartCard
        title="VIP 6–VIP 10 禁用人数断崖分布"
        subtitle="87.14% 集中于 VIP6–VIP7，VIP8 起大幅收窄至长尾极高等级"
        bodyHeight="h-[240px]"
        legend={
          <ReportChartLegend
            items={[
              { label: "高集中度区间（V6–V7）", color: chartColors.blue },
              { label: "长尾极高等级（V8–V10）", color: "#9c968c" },
            ]}
          />
        }
      >
        <div className="h-full w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={VIP_CLIFF_SERIES}
              margin={{ top: 28, right: 20, left: 4, bottom: 8 }}
              barCategoryGap="32%"
            >
              <CartesianGrid strokeDasharray="3 3" stroke={chartColors.grid} vertical={false} />
              <XAxis
                dataKey="level"
                tick={chartAxisTick}
                axisLine={{ stroke: chartColors.line }}
                tickLine={false}
              />
              <YAxis
                tick={{ ...chartAxisTick, fontSize: 12 }}
                axisLine={false}
                tickLine={false}
                width={40}
                domain={[0, 300]}
              />
              <Tooltip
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

      <div className="border-t-[1.5px] border-t-[#141413] border-b border-b-[#e5e2da] py-5">
        <div className="flex flex-wrap items-baseline justify-between gap-2 pb-4 border-b border-[#e5e2da]">
          <h4 className="text-[16px] sm:text-[18px] font-bold text-[#141413]">五大作弊类型涉案规模与人均强度</h4>
          <span className="text-xs text-[#57534e] tabular-nums">合计 3,921.41 万 · 490 人 · 均案 8.00 万/人</span>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6 pt-4">
          {VIP_CHEAT_CATEGORIES.map((cat) => {
            const barColor =
              cat.tone === "blue"
                ? "bg-[#1b3b82]"
                : cat.tone === "ink"
                  ? "bg-[#141413]"
                  : "bg-[#9c968c]";
            return (
              <div key={cat.name} className="space-y-2 tabular-nums">
                <div className="flex items-baseline justify-between gap-2">
                  <span className="text-[14px] font-bold text-[#141413]">{cat.name}</span>
                  <span className={`text-xs font-semibold ${cat.tone === "blue" ? "text-[#1b3b82]" : "text-[#57534e]"}`}>
                    {cat.share.toFixed(2)}%
                  </span>
                </div>
                <div className="h-1.5 w-full bg-[#e5e2da]/70">
                  <div className={`h-full ${barColor}`} style={{ width: `${Math.max(cat.share, 3)}%` }} />
                </div>
                <div className="text-xs text-[#292524] font-semibold">{cat.amount}</div>
                <div className="text-[11.5px] text-[#78716c]">
                  {cat.people} 人 · 均 {cat.perCapita}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="report-module-stack">
        <ReportSubmoduleHeader
          title="高等级会员禁用与拦截明细（VIP 6 – VIP 10）"
          rightContent={<span className="tabular-nums">单位：人 / 万元 / 占比（%）</span>}
        />
        <ReportTableFrame>
          <table className="w-full report-data-table border-collapse whitespace-nowrap text-[13.5px]">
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
              <tr className="text-[#57534e] font-medium text-[12.5px]">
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
                    <td className={`pl-1.5 pr-4 py-2.5 text-right ${isHighDensity ? "text-[#141413] font-semibold" : "text-[#57534e]"}`}>{row.vip_people_pct}</td>

                    <td className="px-1.5 py-2.5 text-right text-[#292524]">{row.sports_people}</td>
                    <td className={`px-1.5 py-2.5 text-right ${isHighDensity ? "text-[#141413] font-semibold" : "text-[#292524]"}`}>{row.sports_amt}</td>
                    <td className={`pl-1.5 pr-4 py-2.5 text-right ${isHighDensity ? "text-[#141413] font-semibold" : "text-[#57534e]"}`}>{row.sports_pct}</td>

                    <td className="px-1.5 py-2.5 text-right text-[#292524]">{row.esports_people}</td>
                    <td className="px-1.5 py-2.5 text-right text-[#292524]">{row.esports_amt}</td>
                    <td className="pl-1.5 pr-4 py-2.5 text-right text-[#57534e]">{row.esports_pct}</td>

                    <td className="px-1.5 py-2.5 text-right text-[#292524]">{row.agent_people}</td>
                    <td className="px-1.5 py-2.5 text-right text-[#292524]">{row.agent_amt}</td>
                    <td className="pl-1.5 pr-4 py-2.5 text-right text-[#57534e]">{row.agent_pct}</td>

                    <td className="px-1.5 py-2.5 text-right text-[#292524]">{row.bonus_people}</td>
                    <td className="px-1.5 py-2.5 text-right text-[#292524]">{row.bonus_amt}</td>
                    <td className="pl-1.5 pr-4 py-2.5 text-right text-[#57534e]">{row.bonus_pct}</td>

                    <td className="px-1.5 py-2.5 text-right text-[#292524]">{row.software_people}</td>
                    <td className="px-1.5 py-2.5 text-right text-[#292524]">{row.software_amt}</td>
                    <td className="pl-1.5 pr-3 py-2.5 text-right text-[#57534e]">{row.software_pct}</td>
                  </tr>
                );
              })}
            </tbody>
            <tfoot className="bg-[#f3f1ec] font-semibold tabular-nums text-[#141413]">
              <tr>
                <td className="px-3 py-2.5 text-left font-semibold text-[#141413]">总计</td>
                <td className="px-1.5 py-2.5 text-right text-[#1b3b82] font-semibold">490</td>
                <td className="pl-1.5 pr-4 py-2.5 text-right text-[#141413] font-semibold">100.00%</td>

                <td className="px-1.5 py-2.5 text-right text-[#141413]">233</td>
                <td className="px-1.5 py-2.5 text-right text-[#1b3b82] font-semibold">2,093.12</td>
                <td className="pl-1.5 pr-4 py-2.5 text-right text-[#141413] font-semibold">100.00%</td>

                <td className="px-1.5 py-2.5 text-right">85</td>
                <td className="px-1.5 py-2.5 text-right text-[#292524]">652.43</td>
                <td className="pl-1.5 pr-4 py-2.5 text-right text-[#57534e]">100.00%</td>

                <td className="px-1.5 py-2.5 text-right">46</td>
                <td className="px-1.5 py-2.5 text-right text-[#292524]">399.26</td>
                <td className="pl-1.5 pr-4 py-2.5 text-right text-[#57534e]">100.00%</td>

                <td className="px-1.5 py-2.5 text-right">106</td>
                <td className="px-1.5 py-2.5 text-right text-[#292524]">668.02</td>
                <td className="pl-1.5 pr-4 py-2.5 text-right text-[#57534e]">100.00%</td>

                <td className="px-1.5 py-2.5 text-right">20</td>
                <td className="px-1.5 py-2.5 text-right text-[#141413]">108.58</td>
                <td className="pl-1.5 pr-3 py-2.5 text-right text-[#57534e]">100.00%</td>
              </tr>
            </tfoot>
          </table>
        </ReportTableFrame>
      </div>
    </div>
  );
};
