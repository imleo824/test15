import React from "react";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  LabelList,
  ReferenceLine,
} from "recharts";
import { highlightNumbers } from "./utils";
import {
  chartAxisTick,
  chartColors,
  chartTooltipItemStyle,
  chartTooltipStyle,
  type RechartsAxisTickProps,
  type RechartsLabelProps,
} from "./chartStyles";
import {
  ReportBubbleList,
  ReportChartLegend,
  ReportSubmoduleHeader,
  ReportTableFrame,
} from "../../ReportSections";

const CATEGORY_STRUCTURE_23 = [
  { name: "额外拦截（佣金）", amount: "6,845.7 w", share: 38.59, tone: "blue" as const },
  { name: "基础拦截（佣金）", amount: "5,022.5 w", share: 28.31, tone: "blue" as const },
  { name: "首复存拦截", amount: "2,113.0 w", share: 11.91, tone: "stone" as const },
  { name: "新增冲刺拦截", amount: "1,772.8 w", share: 9.99, tone: "stone" as const },
  { name: "人头费拦截", amount: "1,104.9 w", share: 6.23, tone: "ink" as const },
  { name: "奖励活动 1", amount: "862.5 w", share: 4.86, tone: "stone" as const },
  { name: "其他", amount: "17.8 w", share: 0.10, tone: "stone" as const },
];

const AGENT_QUARTERLY_DATA = [
  {
    quarter: "26 Q1",
    base_amt: "1,241.3",
    base_pct: "24.71%",
    extra_amt: "1,809.1",
    extra_pct: "26.43%",
    head_amt: "181.1",
    head_pct: "16.39%",
    first_dep_amt: "690.0",
    first_dep_pct: "32.65%",
    reward1_amt: "190.5",
    reward1_pct: "22.09%",
    sprint_amt: "473.4",
    sprint_pct: "26.70%",
    other_amt: "17.8",
    other_pct: "100.00%",
    commission: 3050.4,
    head: 181.1,
    activity: 1371.7,
    totalVal: 4603.2,
    total_amt: "4,603.2",
  },
  {
    quarter: "26 Q2",
    base_amt: "847.3",
    base_pct: "16.87%",
    extra_amt: "1,625.5",
    extra_pct: "23.74%",
    head_amt: "193.0",
    head_pct: "17.47%",
    first_dep_amt: "794.2",
    first_dep_pct: "37.59%",
    reward1_amt: "194.7",
    reward1_pct: "22.57%",
    sprint_amt: "590.0",
    sprint_pct: "33.28%",
    other_amt: "—",
    other_pct: "0.00%",
    commission: 2472.8,
    head: 193.0,
    activity: 1578.9,
    totalVal: 4244.7,
    total_amt: "4,244.7",
  },
  {
    quarter: "26 Q3",
    base_amt: "1,883.9",
    base_pct: "37.51%",
    extra_amt: "2,038.1",
    extra_pct: "29.77%",
    head_amt: "625.8",
    head_pct: "56.64%",
    first_dep_amt: "391.8",
    first_dep_pct: "18.54%",
    reward1_amt: "261.3",
    reward1_pct: "30.30%",
    sprint_amt: "445.4",
    sprint_pct: "25.12%",
    other_amt: "—",
    other_pct: "0.00%",
    commission: 3922.0,
    head: 625.8,
    activity: 1098.5,
    totalVal: 5646.3,
    total_amt: "5,646.3",
  },
  {
    quarter: "26 Q4",
    base_amt: "1,050.0",
    base_pct: "20.91%",
    extra_amt: "1,373.0",
    extra_pct: "20.06%",
    head_amt: "105.0",
    head_pct: "9.50%",
    first_dep_amt: "237.0",
    first_dep_pct: "11.22%",
    reward1_amt: "216.0",
    reward1_pct: "25.04%",
    sprint_amt: "264.0",
    sprint_pct: "14.89%",
    other_amt: "—",
    other_pct: "0.00%",
    commission: 2423.0,
    head: 105.0,
    activity: 717.0,
    totalVal: 3245.0,
    total_amt: "3,245.0",
  },
];

const maxQuarterTotal = Math.max(...AGENT_QUARTERLY_DATA.map((item) => item.totalVal));

const renderQuarterAxisTick = ({ x, y, payload }: RechartsAxisTickProps) => {
  const isQ4 = payload?.value === "26 Q4";
  return (
    <g transform={`translate(${x},${y})`}>
      <text
        x={0}
        y={0}
        dy={18}
        textAnchor="middle"
        fill={isQ4 ? "#1a365d" : "#262523"}
        fontSize={13.5}
        fontWeight={isQ4 ? 700 : 600}
        fontFamily="var(--font-sans, sans-serif)"
      >
        {payload?.value}
      </text>
    </g>
  );
};

export const AuditOverviewAgentInterception: React.FC = () => {
  return (
    <div id="section-audit-agent-interception" className="report-module-stack scroll-mt-18">
      <div className="report-thesis-rule space-y-3">
        <p className="text-[15.5px] sm:text-[17px] text-[#262523] leading-[1.72] font-normal">
          {highlightNumbers(
            "代理作弊治理重点盯防[[佣金套利]]，全年呈「[[Q3 冲高、Q4 回落]]」走势——集中清查达峰后，云盾接管有效压降风险。"
          )}
        </p>
        <ReportBubbleList
          items={[
            {
              code: "01",
              label: "佣金套利占主体",
              tone: "accent",
              content: highlightNumbers("[[基础与额外佣金]]占代理拦截主体，活动与存款类次之，重点盯防高返佣链条套利。"),
            },
            {
              code: "02",
              label: "Q3 集中清查达峰",
              tone: "accent",
              content: highlightNumbers("Q3 [[世界杯拉新]]推高人头费拦截，叠加 MK 真人代理佣金专项清查，带动拦截规模阶段性冲高。"),
            },
            {
              code: "03",
              label: "Q4 云盾接管回落",
              tone: "accent",
              content: highlightNumbers("Q4 代理云盾上线后[[前置拦截见效]]，违规代理新增规模收窄，整体拦截量较峰期明显回落。"),
            },
          ]}
        />
      </div>

      {/* 左右两列：左列季度堆叠柱状图 + 右列七大类作弊构成 */}
      <div className="border-t border-t-[#141413] border-b border-b-[#141413] grid grid-cols-1 lg:grid-cols-2 divide-y lg:divide-y-0 divide-[#ebe8e1] items-stretch">
        {/* 左列：季度堆叠柱状图 */}
        <div className="min-w-0 py-5 lg:pr-8 lg:border-r lg:border-[#ebe8e1] flex flex-col gap-4">
          <div className="min-h-[30px] pb-2.5 border-b border-[#ebe8e1] flex flex-wrap items-baseline justify-between gap-2">
            <h5 className="report-exhibit-title">季度对比</h5>
            <ReportChartLegend
              compact
              items={[
                { label: "佣金（基础+额外）", color: chartColors.blue },
                { label: "人头费拦截", color: chartColors.ink },
                { label: "活动与存款类", color: "#c7c4bc" },
              ]}
            />
          </div>

            <div className="w-full h-[296px] lg:h-[312px] min-w-0">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={AGENT_QUARTERLY_DATA}
                  margin={{ top: 28, right: 12, left: 0, bottom: 4 }}
                  barCategoryGap="28%"
                >
                  <CartesianGrid strokeDasharray="3 3" stroke={chartColors.grid} vertical={false} />
                  <XAxis
                    dataKey="quarter"
                    height={28}
                    tick={renderQuarterAxisTick}
                    axisLine={{ stroke: chartColors.ink, strokeWidth: 1 }}
                    tickLine={false}
                  />
                  <YAxis
                    tick={{ ...chartAxisTick, fontSize: 13 }}
                    axisLine={false}
                    tickLine={false}
                    width={46}
                    domain={[0, 6600]}
                    ticks={[0, 2000, 4000, 6000]}
                    tickFormatter={(v) => `${v}`}
                  />
                  <Tooltip
                    cursor={{ fill: "rgba(20, 20, 19, 0.04)" }}
                    contentStyle={chartTooltipStyle}
                    itemStyle={chartTooltipItemStyle}
                    formatter={(val, name) => [`${Number(val ?? 0).toFixed(1)} w`, String(name ?? "")]}
                    labelFormatter={(label) => label}
                  />
                  <ReferenceLine
                    y={4434.8}
                    stroke="#52504c"
                    strokeDasharray="4 3"
                    strokeWidth={1}
                    label={{
                      value: "季均 4,434.8",
                      position: "insideTopRight",
                      fill: "#52504c",
                      fontSize: 13,
                      fontWeight: 600,
                    }}
                  />
                  <Bar
                    dataKey="commission"
                    name="佣金（基础+额外）"
                    stackId="agent"
                    fill={chartColors.blue}
                    barSize={46}
                    isAnimationActive={false}
                  />
                  <Bar
                    dataKey="head"
                    name="人头费拦截"
                    stackId="agent"
                    fill={chartColors.ink}
                    barSize={46}
                    isAnimationActive={false}
                  />
                  <Bar
                    dataKey="activity"
                    name="活动与存款类"
                    stackId="agent"
                    fill="#c7c4bc"
                    barSize={46}
                    isAnimationActive={false}
                  >
                    <LabelList
                      dataKey="totalVal"
                      position="top"
                      content={({ x, y, width, value, index }: RechartsLabelProps) => {
                        const num = Number(value);
                        const isMax = num === maxQuarterTotal;
                        const isQ4 = index === AGENT_QUARTERLY_DATA.length - 1;
                        return (
                          <text
                            x={Number(x) + Number(width) / 2}
                            y={Number(y) - 8}
                            textAnchor="middle"
                            fill={isMax ? "#141413" : isQ4 ? "#1a365d" : chartColors.ink}
                            fontSize={isMax || isQ4 ? 13 : 12.5}
                            fontWeight={isMax || isQ4 ? 700 : 600}
                            fontFamily="var(--font-sans, sans-serif)"
                          >
                            {num.toLocaleString("zh-CN", { minimumFractionDigits: 1, maximumFractionDigits: 1 })} w
                          </text>
                        );
                      }}
                    />
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* 右列：七大类作弊构成 */}
          <div className="min-w-0 py-5 lg:pl-8 flex flex-col gap-4">
            <div className="min-h-[30px] pb-2.5 border-b border-[#ebe8e1] flex flex-wrap items-baseline justify-between gap-2">
              <h5 className="report-exhibit-title">类型构成</h5>
              <span className="text-[13px] text-[#52504c] tabular-nums">
                佣金 66.90% · 活动与存款 26.87% · 人头费 6.23%
              </span>
            </div>

            <div className="lg:h-[312px] flex flex-col justify-between gap-3.5 lg:gap-0 py-0.5 tabular-nums">
              {CATEGORY_STRUCTURE_23.map((cat) => {
                const barColor =
                  cat.tone === "blue"
                    ? "bg-[#1a365d]"
                    : cat.tone === "ink"
                      ? "bg-[#141413]"
                      : "bg-[#c7c4bc]";
                return (
                  <div key={cat.name} className="space-y-1.5">
                    <div className="flex items-baseline justify-between gap-2 text-[14px]">
                      <span className="font-semibold text-[#141413]">{cat.name}</span>
                      <span className="whitespace-nowrap">
                        <strong className="text-[#141413] font-semibold">{cat.amount}</strong>
                        <span
                          className={`ml-2 inline-block w-[56px] text-right font-semibold ${
                            cat.tone === "blue" ? "text-[#1a365d]" : "text-[#52504c]"
                          }`}
                        >
                          {cat.share.toFixed(2)}%
                        </span>
                      </span>
                    </div>
                    <div className="h-2 w-full bg-[#eeebe4]">
                      <div
                        className={`h-full ${barColor}`}
                        style={{ width: `${Math.max(cat.share, 1.5)}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
        </div>
      </div>

      <div className="report-module-stack">
        <ReportSubmoduleHeader
          title="附表 · 季度明细"
          rightContent="单位：w（万元）"
        />
        <div>
          <ReportTableFrame scrollHint wide>
            <table className="w-full report-data-table border-collapse whitespace-nowrap text-[14px]">
              <thead>
                <tr className="font-semibold text-[#141413]">
                  <th rowSpan={2} className="report-sticky-col py-2.5 pl-0 pr-3 text-left">季度</th>
                  <th rowSpan={2} className="py-2.5 pl-2 pr-4 text-right text-[#141413]">合计</th>
                  <th colSpan={2} className="py-2 px-1.5 text-center">基础拦截</th>
                  <th colSpan={2} className="py-2 px-1.5 text-center">额外拦截</th>
                  <th colSpan={2} className="py-2 px-1.5 text-center">人头费拦截</th>
                  <th colSpan={2} className="py-2 px-1.5 text-center">首复存</th>
                  <th colSpan={2} className="py-2 px-1.5 text-center">奖励活动 1</th>
                  <th colSpan={2} className="py-2 px-1.5 text-center">新增冲刺</th>
                  <th colSpan={2} className="py-2 px-1.5 text-center">其他</th>
                </tr>
                <tr className="text-[#52504c] font-medium text-[13.5px]">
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
                  <th className="pl-1.5 pr-4 py-1.5 text-right">占比</th>
                  <th className="px-1.5 py-1.5 text-right">金额</th>
                  <th className="pl-1.5 pr-0 py-1.5 text-right">占比</th>
                </tr>
              </thead>
              <tbody className="tabular-nums">
                {AGENT_QUARTERLY_DATA.map((row) => {
                  const isQ3 = row.quarter === "26 Q3";
                  const isQ4 = row.quarter === "26 Q4";
                  return (
                    <tr key={row.quarter}>
                      <td
                        className={`report-sticky-col pl-0 pr-3 py-2.5 text-left font-semibold ${
                          isQ4 ? "text-[#1a365d]" : "text-[#141413]"
                        }`}
                      >
                        {row.quarter}
                      </td>
                      <td
                        className={`pl-2 pr-4 py-2.5 text-right font-semibold ${
                          isQ4 ? "text-[#1a365d]" : "text-[#141413]"
                        }`}
                      >
                        {row.total_amt}
                      </td>
                      <td className={`px-1.5 py-2.5 text-right ${isQ3 ? "text-[#141413] font-semibold" : "text-[#262523]"}`}>{row.base_amt}</td>
                      <td className={`pl-1.5 pr-4 py-2.5 text-right ${isQ3 ? "text-[#141413] font-semibold" : "text-[#52504c]"}`}>{row.base_pct}</td>
                      <td className={`px-1.5 py-2.5 text-right ${isQ3 ? "text-[#141413] font-semibold" : "text-[#262523]"}`}>{row.extra_amt}</td>
                      <td className={`pl-1.5 pr-4 py-2.5 text-right ${isQ3 ? "text-[#141413] font-semibold" : "text-[#52504c]"}`}>{row.extra_pct}</td>
                      <td className={`px-1.5 py-2.5 text-right ${isQ3 ? "text-[#141413] font-semibold" : "text-[#262523]"}`}>{row.head_amt}</td>
                      <td className={`pl-1.5 pr-4 py-2.5 text-right ${isQ3 ? "text-[#141413] font-semibold" : "text-[#52504c]"}`}>{row.head_pct}</td>
                      <td className="px-1.5 py-2.5 text-right text-[#262523]">{row.first_dep_amt}</td>
                      <td className="pl-1.5 pr-4 py-2.5 text-right text-[#52504c]">{row.first_dep_pct}</td>
                      <td className="px-1.5 py-2.5 text-right text-[#262523]">{row.reward1_amt}</td>
                      <td className="pl-1.5 pr-4 py-2.5 text-right text-[#52504c]">{row.reward1_pct}</td>
                      <td className="px-1.5 py-2.5 text-right text-[#262523]">{row.sprint_amt}</td>
                      <td className="pl-1.5 pr-4 py-2.5 text-right text-[#52504c]">{row.sprint_pct}</td>
                      <td className="px-1.5 py-2.5 text-right text-[#262523]">{row.other_amt}</td>
                      <td className="pl-1.5 pr-0 py-2.5 text-right text-[#52504c]">{row.other_pct}</td>
                    </tr>
                  );
                })}
              </tbody>
              <tfoot className="tabular-nums text-[#141413] font-semibold">
                <tr className="bg-transparent">
                  <td className="report-sticky-col pl-0 pr-3 py-2.5 text-left font-semibold">合计</td>
                  <td className="pl-2 pr-4 py-2.5 text-right font-semibold text-[#141413]">17,739.2</td>
                  <td className="px-1.5 py-2.5 text-right text-[#262523]">5,022.5</td>
                  <td className="pl-1.5 pr-4 py-2.5 text-right text-[#52504c]">100.00%</td>
                  <td className="px-1.5 py-2.5 text-right text-[#262523]">6,845.7</td>
                  <td className="pl-1.5 pr-4 py-2.5 text-right text-[#52504c]">100.00%</td>
                  <td className="px-1.5 py-2.5 text-right text-[#262523]">1,104.9</td>
                  <td className="pl-1.5 pr-4 py-2.5 text-right text-[#52504c]">100.00%</td>
                  <td className="px-1.5 py-2.5 text-right text-[#262523]">2,113.0</td>
                  <td className="pl-1.5 pr-4 py-2.5 text-right text-[#52504c]">100.00%</td>
                  <td className="px-1.5 py-2.5 text-right text-[#262523]">862.5</td>
                  <td className="pl-1.5 pr-4 py-2.5 text-right text-[#52504c]">100.00%</td>
                  <td className="px-1.5 py-2.5 text-right text-[#262523]">1,772.8</td>
                  <td className="pl-1.5 pr-4 py-2.5 text-right text-[#52504c]">100.00%</td>
                  <td className="px-1.5 py-2.5 text-right text-[#262523]">17.8</td>
                  <td className="pl-1.5 pr-0 py-2.5 text-right text-[#52504c]">100.00%</td>
                </tr>
                <tr className="bg-transparent font-semibold">
                  <td className="report-sticky-col pl-0 pr-3 py-2.5 text-left font-semibold text-[#141413]">占总计比</td>
                  <td className="pl-2 pr-4 py-2.5 text-right font-semibold text-[#1a365d]">100.00%</td>
                  <td colSpan={2} className="pl-1.5 pr-4 py-2.5 text-right text-[#141413]">28.31%</td>
                  <td colSpan={2} className="pl-1.5 pr-4 py-2.5 text-right font-bold text-[#1a365d]">38.59%</td>
                  <td colSpan={2} className="pl-1.5 pr-4 py-2.5 text-right text-[#141413]">6.23%</td>
                  <td colSpan={2} className="pl-1.5 pr-4 py-2.5 text-right text-[#141413]">11.91%</td>
                  <td colSpan={2} className="pl-1.5 pr-4 py-2.5 text-right text-[#141413]">4.86%</td>
                  <td colSpan={2} className="pl-1.5 pr-4 py-2.5 text-right text-[#141413]">9.99%</td>
                  <td colSpan={2} className="pl-1.5 pr-0 py-2.5 text-right text-[#52504c]">0.10%</td>
                </tr>
              </tfoot>
            </table>
          </ReportTableFrame>
        </div>
      </div>
    </div>
  );
};
