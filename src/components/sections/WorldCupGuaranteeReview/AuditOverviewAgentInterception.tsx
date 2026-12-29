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

const CATEGORY_STRUCTURE_23 = [
  { name: "额外拦截（佣金）", amount: "6,845.7 万", share: 38.59, tone: "blue" as const },
  { name: "基础拦截（佣金）", amount: "5,022.5 万", share: 28.31, tone: "blue" as const },
  { name: "首复存拦截", amount: "2,113.0 万", share: 11.91, tone: "stone" as const },
  { name: "新增冲刺拦截", amount: "1,772.8 万", share: 9.99, tone: "stone" as const },
  { name: "人头费拦截", amount: "1,104.9 万", share: 6.23, tone: "ink" as const },
  { name: "奖励活动 1", amount: "862.5 万", share: 4.86, tone: "stone" as const },
  { name: "其他", amount: "17.8 万", share: 0.10, tone: "stone" as const },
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
    other_amt: "-",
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
    other_amt: "-",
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
    other_amt: "-",
    other_pct: "0.00%",
    commission: 2423.0,
    head: 105.0,
    activity: 717.0,
    totalVal: 3245.0,
    total_amt: "3,245.0",
  },
];

const maxQuarterTotal = Math.max(...AGENT_QUARTERLY_DATA.map((item) => item.totalVal));

const renderQuarterAxisTick = ({ x, y, payload }: any) => {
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
      <div className="report-subsection-header flex flex-col lg:flex-row lg:items-baseline justify-between gap-x-6 gap-y-1.5 sm:gap-y-2">
        <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-1">
          <span className="text-[13.5px] sm:text-[14px] font-semibold text-[#1a365d] tabular-nums">04</span>
          <h4>代理拦截分析</h4>
          <span className="text-[13px] sm:text-[14px] font-medium text-[#52504c]">
            26 Q1–Q4 季度口径（万元）
          </span>
        </div>
        <SectionTrail nodes={AUDIT_OVERVIEW_NODES} currentIndex={3} />
      </div>

      <div className="report-thesis-rule">
        <p className="text-[15.5px] sm:text-[17px] text-[#262523] leading-[1.72] font-normal">
          {highlightNumbers(
            "佣金套利占比最高：全年代理累计拦截 [[17,739.2 万]]（基础与额外佣金占 [[66.90%]]）；Q3 集中清查达峰（5,646.3 万*）后，Q4 回落至 [[3,245.0 万]]（[[-42.5%]]）。"
          )}
        </p>
      </div>

      {/* 结构结论先行 + 三项核心指标 */}
      <div className="border-t border-t-[#141413] pt-5 pb-2 space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-[#ebe8e1] tabular-nums">
          <div className="space-y-1.5 pb-4 sm:pb-0 sm:pr-6">
            <div className="text-[14px] font-medium text-[#52504c]">
              全年代理累计拦截（Q1–Q4 合计）
            </div>
            <div className="text-3xl sm:text-[32px] font-bold text-[#141413] tracking-tight leading-none">
              17,739.2 万
            </div>
            <div className="text-[13.5px] text-[#52504c] pt-0.5">
              季均 4,434.8 万 · Q4 回落至 3,245.0 万
            </div>
          </div>

          <div className="space-y-1.5 py-4 sm:py-0 sm:px-6">
            <div className="text-[14px] font-medium text-[#52504c]">核心拦截项（基础 + 额外佣金）</div>
            <div className="flex items-baseline gap-3">
              <strong className="text-2xl sm:text-[28px] font-bold text-[#1a365d] leading-none">66.90%</strong>
              <span className="text-[14px] text-[#52504c]">合计 11,868.2 万</span>
            </div>
            <div className="text-[13.5px] text-[#52504c] pt-0.5">额外 38.59% · 基础 28.31%</div>
          </div>

          <div className="space-y-1.5 pt-4 sm:pt-0 sm:pl-6">
            <div className="text-[14px] font-medium text-[#52504c]">年内峰值（26 Q3）</div>
            <div className="flex items-baseline gap-3">
              <strong className="text-2xl sm:text-[28px] font-bold text-[#141413] leading-none">5,646.3 万</strong>
              <span className="text-[14px] text-[#52504c]">占全年 31.83%</span>
            </div>
            <div className="text-[13.5px] text-[#52504c] pt-0.5">Q3 人头费占全年 56.64%</div>
          </div>
        </div>

        <p className="text-[15px] text-[#262523] leading-[1.72] pt-1">
          {highlightNumbers("波动主因：Q3 杯赛拉新推高人头费拦截至 625.8 万并集中清查 MK 真人代理佣金冲高，Q4 随代理云盾上线[[明显回落]]。")}
        </p>
      </div>

      {/* 全宽季度堆叠构成图 */}
      <ReportChartCard
        title="代理拦截趋势与构成"
        bodyHeight="h-[300px]"
        footnote={highlightNumbers(
          "注：* 季度结算口径 Q3 代理类为 5,854.86 万，本表子项口径 26 Q3 合计 5,646.3 万（差 208.56 万 / 3.6%，源自跨期结算与尾差）；Q4 合计 [[3,245.0 万]]，较结算口径回落 44.6%（较子项口径回落 42.5%）。"
        )}
        legend={
          <ReportChartLegend
            compact
            items={[
              { label: "佣金（基础+额外）", color: chartColors.blue },
              { label: "人头费拦截", color: chartColors.ink },
              { label: "活动与存款类", color: "#9c968c" },
            ]}
          />
        }
      >
        <div className="h-full w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={AGENT_QUARTERLY_DATA}
              margin={{ top: 32, right: 20, left: 6, bottom: 20 }}
              barCategoryGap="32%"
            >
              <CartesianGrid strokeDasharray="3 3" stroke={chartColors.grid} vertical={false} />
              <XAxis
                dataKey="quarter"
                height={30}
                tick={renderQuarterAxisTick}
                axisLine={{ stroke: chartColors.ink, strokeWidth: 1 }}
                tickLine={false}
              />
              <YAxis
                tick={{ ...chartAxisTick, fontSize: 12.5 }}
                axisLine={false}
                tickLine={false}
                width={56}
                domain={[0, 6600]}
                ticks={[0, 2000, 4000, 6000]}
                tickFormatter={(v) => `${v}`}
              />
              <Tooltip
                cursor={{ fill: "rgba(20, 20, 19, 0.04)" }}
                contentStyle={chartTooltipStyle}
                itemStyle={chartTooltipItemStyle}
                formatter={(val: any, name: any) => [`${Number(val).toFixed(1)} 万`, name]}
                labelFormatter={(label) => label}
              />
              <ReferenceLine
                y={4434.8}
                stroke="#52504c"
                strokeDasharray="4 3"
                strokeWidth={1}
                label={{
                  value: "季均 4,434.8",
                  position: "insideTopLeft",
                  fill: "#52504c",
                  fontSize: 12.5,
                  fontWeight: 600,
                }}
              />
              <Bar
                dataKey="commission"
                name="佣金（基础+额外）"
                stackId="agent"
                fill={chartColors.blue}
                barSize={72}
                isAnimationActive={false}
              />
              <Bar
                dataKey="head"
                name="人头费拦截"
                stackId="agent"
                fill={chartColors.ink}
                barSize={72}
                isAnimationActive={false}
              />
              <Bar
                dataKey="activity"
                name="活动与存款类"
                stackId="agent"
                fill="#9c968c"
                barSize={72}
                isAnimationActive={false}
              >
                <LabelList
                  dataKey="totalVal"
                  position="top"
                  content={({ x, y, width, value, index }: any) => {
                    const num = Number(value);
                    const isMax = num === maxQuarterTotal;
                    const isQ4 = index === AGENT_QUARTERLY_DATA.length - 1;
                    return (
                      <text
                        x={Number(x) + Number(width) / 2}
                        y={Number(y) - 8}
                        textAnchor="middle"
                        fill={isMax ? "#141413" : isQ4 ? "#1a365d" : chartColors.ink}
                        fontSize={isMax || isQ4 ? 13.5 : 13}
                        fontWeight={isMax || isQ4 ? 700 : 600}
                        fontFamily="var(--font-sans, sans-serif)"
                      >
                        {num.toLocaleString("zh-CN", { minimumFractionDigits: 1, maximumFractionDigits: 1 })} 万
                      </text>
                    );
                  }}
                />
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </ReportChartCard>

      {/* 七大类作弊结构 */}
      <div className="space-y-3">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h5 className="report-exhibit-title">代理拦截作弊类型构成</h5>
          <span className="text-[13px] sm:text-[13.5px] text-[#52504c] tabular-nums">
            佣金 66.90% · 活动与存款 26.86% · 人头费 6.23%
          </span>
        </div>
        <div className="bg-transparent border-t border-t-[#141413] border-b border-[#d6d3cc] py-5 sm:py-6 space-y-4 sm:space-y-3.5">
          {CATEGORY_STRUCTURE_23.map((cat) => {
            const barColor =
              cat.tone === "blue"
                ? "bg-[#1a365d]"
                : cat.tone === "ink"
                  ? "bg-[#141413]"
                  : "bg-[#9c968c]";
            return (
              <div
                key={cat.name}
                className="grid grid-cols-1 sm:grid-cols-[164px_minmax(0,1fr)_172px] items-center gap-1.5 sm:gap-5 tabular-nums text-[14px]"
              >
                <span className="font-semibold text-[#141413] truncate">{cat.name}</span>
                <div className="h-2.5 w-full bg-[#eeebe4]">
                  <div
                    className={`h-full ${barColor}`}
                    style={{ width: `${Math.max(cat.share, 1.5)}%` }}
                  />
                </div>
                <span className="text-right whitespace-nowrap">
                  <strong className="text-[#141413] font-bold">{cat.amount}</strong>
                  <span
                    className={`ml-2 inline-block w-[58px] text-right font-semibold ${
                      cat.tone === "blue" ? "text-[#1a365d]" : "text-[#52504c]"
                    }`}
                  >
                    {cat.share.toFixed(2)}%
                  </span>
                </span>
              </div>
            );
          })}
        </div>
      </div>

      <div className="report-module-stack">
        <ReportSubmoduleHeader
          title="附表 · 代理拦截季度明细（26 Q1–Q4 · 万元）"
          rightContent="明细核对 · 4 个季度 / 17,739.2 万"
        />
        <div>
          <ReportTableFrame scrollHint>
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
