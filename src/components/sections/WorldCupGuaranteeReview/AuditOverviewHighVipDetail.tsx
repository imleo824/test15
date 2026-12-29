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
      <div className="report-subsection-header flex flex-col lg:flex-row lg:items-baseline justify-between gap-x-6 gap-y-1.5 sm:gap-y-2">
        <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-1">
          <span className="text-[13.5px] sm:text-[14px] font-semibold text-[#1a365d] tabular-nums">06</span>
          <h4>
            高等级会员拦截
          </h4>
          <span className="text-[13px] sm:text-[14px] font-medium text-[#52504c]">
            26 Q1–Q4 累计（VIP 6–10 · 人 / 万元）
          </span>
        </div>
        <SectionTrail nodes={AUDIT_OVERVIEW_NODES} currentIndex={5} />
      </div>

      <div className="report-thesis-rule">
        <p className="text-[15.5px] sm:text-[17px] text-[#262523] leading-[1.72] font-normal">
          {highlightNumbers(
            "集中 VIP 6–7：26 Q1–Q4 累计 VIP 6–10 禁用 490 人（涉案 [[3,921.41 万]]），VIP 6–7 占 [[87.14%]]；观察超 7 / 15 天须升级复核，严防拖延放损。"
          )}
        </p>
      </div>

      {/* 开放纸面顶线三栏指标带 + 独立高 V 升级裁决红线带（消除嵌套卡片） */}
      <div className="space-y-6 tabular-nums">
        <div className="border-t border-t-[#141413] pt-5 pb-2 grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-[#ebe8e1]">
          <div className="space-y-1.5 pb-4 sm:pb-0 sm:pr-6">
            <div className="text-[14px] font-medium text-[#52504c]">VIP 6–10 累计禁用（26 Q1–Q4 合计）</div>
            <div className="text-3xl sm:text-[32px] font-bold text-[#1a365d] tracking-tight leading-none">
              490 人
            </div>
            <div className="text-[13.5px] text-[#52504c] pt-0.5">
              总涉案 3,921.41 万 · 人均 8.00 万
            </div>
          </div>

          <div className="space-y-1.5 py-4 sm:py-0 sm:px-6">
            <div className="text-[14px] font-medium text-[#52504c]">主要集中区间（VIP 6–7）</div>
            <div className="flex items-baseline gap-3">
              <strong className="text-2xl sm:text-[28px] font-bold text-[#141413] leading-none">87.14%</strong>
              <span className="text-[14px] text-[#52504c]">合计 427 人</span>
            </div>
            <div className="text-[13.5px] text-[#52504c] pt-0.5">VIP 6（254 人）· VIP 7（173 人）</div>
          </div>

          <div className="space-y-1.5 pt-4 sm:pt-0 sm:pl-6">
            <div className="text-[14px] font-medium text-[#52504c]">主要类型（体育 + 彩金）</div>
            <div className="flex items-baseline gap-3">
              <strong className="text-2xl sm:text-[28px] font-bold text-[#141413] leading-none">70.41%</strong>
              <span className="text-[14px] text-[#52504c]">2,761.14 万</span>
            </div>
            <div className="text-[13.5px] text-[#52504c] pt-0.5">VIP 8 电竞单类达 307.47 万</div>
          </div>
        </div>

        {/* 独立高 V 升级复核时长闸门（三阶梯纯纸面顶线） */}
        <div className="space-y-2.5">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <span className="text-[15px] font-bold text-[#141413]">高 V 升级复核时间线</span>
            <span className="text-[13.5px] text-[#52504c]">防范长期挂单拖延放损</span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 border-t border-t-[#141413] border-b border-[#d6d3cc] divide-y sm:divide-y-0 sm:divide-x divide-[#ebe8e1] text-[14px]">
            <div className="py-3 sm:pr-6 flex items-baseline justify-between gap-2">
              <span className="font-semibold text-[#52504c] whitespace-nowrap">0–7 天观察期</span>
              <span className="text-[#52504c]">常规跟踪排查</span>
            </div>
            <div className="py-3 sm:px-6 flex items-baseline justify-between gap-2">
              <span className="font-bold text-[#1a365d] whitespace-nowrap">观察超 7 天</span>
              <span className="font-medium text-[#141413]">交组长加急复核</span>
            </div>
            <div className="py-3 sm:pl-6 flex items-baseline justify-between gap-2">
              <span className="font-bold text-[#141413] whitespace-nowrap">观察超 15 天</span>
              <span className="font-semibold text-[#141413]">升级主管裁决</span>
            </div>
          </div>
        </div>
      </div>

      {/* 左右反向 5:7 对照：左侧 V6–V10 人数断崖柱图 + 右侧五大类「人数 × 人均 × 总额」强度账本 */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-8 items-stretch">
        <div className="xl:col-span-5">
          <ReportChartCard
            title="高等级会员禁用人数分布"
            bodyHeight="h-[250px]"
            legend={
              <ReportChartLegend
                items={[
                  { label: "高集中区间（VIP 6–7）", color: chartColors.blue },
                  { label: "长尾高等级（VIP 8–10）", color: "#9c968c" },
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
                    cursor={{ fill: "rgba(20, 20, 19, 0.04)" }}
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

        <div className="xl:col-span-7 bg-transparent border-t border-t-[#141413] border-b border-b-[#141413] py-5 flex flex-col justify-between gap-3 tabular-nums">
          <div className="flex flex-wrap items-baseline justify-between gap-2 pb-2">
            <h5 className="report-exhibit-title">
              高等级会员作弊类型涉案分布
            </h5>
            <span className="text-[13px] sm:text-[13.5px] text-[#52504c]">全盘均涉案 8.00 万/人</span>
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
                  <td className="py-3 text-right text-[#52504c] font-semibold">8.00 万/人</td>
                  <td className="py-3 text-right">3,921.41 万</td>
                  <td className="py-3 text-right text-[#1a365d]">100.00%</td>
                </tr>
              </tfoot>
            </table>
          </div>
        </div>
      </div>

      <div className="report-module-stack">
        <ReportSubmoduleHeader
          title="附表 · 高等级会员禁用与拦截明细（26 Q1–Q4 累计 · VIP 6–10）"
          rightContent="明细核对 · 5 档 / 490 人 / 3,921.41 万"
        />
        <p className="text-[12.5px] sm:text-[13px] text-[#52504c] -mt-1">
          注：当前数据源仅包含 26 Q1–Q4 累计汇总，待补充单季明细后可拆分展示 Q1–Q4 分季趋势。
        </p>
        <div>
          <ReportTableFrame scrollHint>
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
                <th className="pl-1.5 pr-0 py-1.5 text-right">占比</th>
              </tr>
            </thead>
            <tbody className="tabular-nums">
              {vipDetailData.map((row, idx) => {
                const isHighDensity = row.vip_level === "VIP 6" || row.vip_level === "VIP 7";
                return (
                  <tr key={idx}>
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
                <td className="report-sticky-col pl-0 pr-3 py-2.5 text-left font-semibold text-[#141413]">总计</td>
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
