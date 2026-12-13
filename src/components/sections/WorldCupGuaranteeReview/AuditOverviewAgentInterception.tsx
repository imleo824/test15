import React, { useState } from "react";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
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

const PEAK_MONTHS_23 = new Set(["1月", "7月", "8月", "9月"]);

const CATEGORY_STRUCTURE_23 = [
  { name: "额外拦截（佣金）", amount: "5,472.7 万", share: 37.76, tone: "blue" as const },
  { name: "基础拦截（佣金）", amount: "3,972.5 万", share: 27.41, tone: "blue" as const },
  { name: "首复存拦截", amount: "1,875.9 万", share: 12.94, tone: "stone" as const },
  { name: "新增冲刺拦截", amount: "1,508.8 万", share: 10.41, tone: "stone" as const },
  { name: "人头费拦截", amount: "999.9 万", share: 6.9, tone: "ink" as const },
  { name: "奖励活动1", amount: "646.5 万", share: 4.46, tone: "stone" as const },
  { name: "其他", amount: "17.8 万", share: 0.12, tone: "stone" as const },
];

export const AuditOverviewAgentInterception: React.FC = () => {
  const [focusPeakMonths, setFocusPeakMonths] = useState(false);
  const agentTableData = [
    {
      month: "1月",
      base_amt: "683.0",
      base_pct: "17.19%",
      extra_amt: "740.9",
      extra_pct: "13.54%",
      head_amt: "61.1",
      head_pct: "6.11%",
      first_dep_amt: "322.4",
      first_dep_pct: "17.19%",
      reward1_amt: "66.4",
      reward1_pct: "10.27%",
      sprint_amt: "146.6",
      sprint_pct: "9.72%",
      other_amt: "-",
      other_pct: "0.00%",
    },
    {
      month: "2月",
      base_amt: "399.3",
      base_pct: "10.05%",
      extra_amt: "684.0",
      extra_pct: "12.50%",
      head_amt: "81.3",
      head_pct: "8.13%",
      first_dep_amt: "165.6",
      first_dep_pct: "8.83%",
      reward1_amt: "73.2",
      reward1_pct: "11.32%",
      sprint_amt: "202.0",
      sprint_pct: "13.39%",
      other_amt: "-",
      other_pct: "0.00%",
    },
    {
      month: "3月",
      base_amt: "159.0",
      base_pct: "4.00%",
      extra_amt: "384.2",
      extra_pct: "7.02%",
      head_amt: "38.7",
      head_pct: "3.87%",
      first_dep_amt: "202.0",
      first_dep_pct: "10.77%",
      reward1_amt: "50.9",
      reward1_pct: "7.87%",
      sprint_amt: "124.8",
      sprint_pct: "8.27%",
      other_amt: "17.8",
      other_pct: "100.00%",
    },
    {
      month: "4月",
      base_amt: "304.2",
      base_pct: "7.66%",
      extra_amt: "540.8",
      extra_pct: "9.88%",
      head_amt: "62.2",
      head_pct: "6.22%",
      first_dep_amt: "276.1",
      first_dep_pct: "14.72%",
      reward1_amt: "64.5",
      reward1_pct: "9.98%",
      sprint_amt: "203.4",
      sprint_pct: "13.48%",
      other_amt: "-",
      other_pct: "0.00%",
    },
    {
      month: "5月",
      base_amt: "298.4",
      base_pct: "7.51%",
      extra_amt: "588.9",
      extra_pct: "10.76%",
      head_amt: "66.9",
      head_pct: "6.69%",
      first_dep_amt: "233.2",
      first_dep_pct: "12.43%",
      reward1_amt: "66.8",
      reward1_pct: "10.33%",
      sprint_amt: "249.8",
      sprint_pct: "16.56%",
      other_amt: "-",
      other_pct: "0.00%",
    },
    {
      month: "6月",
      base_amt: "244.7",
      base_pct: "6.16%",
      extra_amt: "495.8",
      extra_pct: "9.06%",
      head_amt: "63.9",
      head_pct: "6.39%",
      first_dep_amt: "284.9",
      first_dep_pct: "15.19%",
      reward1_amt: "63.4",
      reward1_pct: "9.81%",
      sprint_amt: "136.8",
      sprint_pct: "9.07%",
      other_amt: "-",
      other_pct: "0.00%",
    },
    {
      month: "7月",
      base_amt: "272.5",
      base_pct: "6.86%",
      extra_amt: "258.1",
      extra_pct: "4.72%",
      head_amt: "530.5",
      head_pct: "53.06%",
      first_dep_amt: "229.0",
      first_dep_pct: "12.21%",
      reward1_amt: "80.5",
      reward1_pct: "12.45%",
      sprint_amt: "203.4",
      sprint_pct: "13.48%",
      other_amt: "-",
      other_pct: "0.00%",
    },
    {
      month: "8月",
      base_amt: "1,216.4",
      base_pct: "30.62%",
      extra_amt: "1,267.4",
      extra_pct: "23.16%",
      head_amt: "53.8",
      head_pct: "5.38%",
      first_dep_amt: "73.0",
      first_dep_pct: "3.89%",
      reward1_amt: "100.7",
      reward1_pct: "15.58%",
      sprint_amt: "144.2",
      sprint_pct: "9.56%",
      other_amt: "-",
      other_pct: "0.00%",
    },
    {
      month: "9月",
      base_amt: "395.0",
      base_pct: "9.94%",
      extra_amt: "512.6",
      extra_pct: "9.37%",
      head_amt: "41.5",
      head_pct: "4.15%",
      first_dep_amt: "89.8",
      first_dep_pct: "4.78%",
      reward1_amt: "80.1",
      reward1_pct: "12.39%",
      sprint_amt: "97.8",
      sprint_pct: "6.48%",
      other_amt: "-",
      other_pct: "0.00%",
    },
  ];

  const parseNum = (val: string) => {
    if (!val || val === "-") return 0;
    return parseFloat(val.replace(/,/g, "")) || 0;
  };

  const processedData = agentTableData.map((row) => {
    const commission = Number((parseNum(row.base_amt) + parseNum(row.extra_amt)).toFixed(1));
    const head = Number(parseNum(row.head_amt).toFixed(1));
    const activity = Number(
      (
        parseNum(row.first_dep_amt) +
        parseNum(row.reward1_amt) +
        parseNum(row.sprint_amt) +
        parseNum(row.other_amt)
      ).toFixed(1),
    );
    const sum = Number((commission + head + activity).toFixed(1));
    return {
      ...row,
      commission,
      head,
      activity,
      totalVal: sum,
      total_amt: sum > 0 ? sum.toFixed(1) : "-",
    };
  });

  const maxMonthTotal = Math.max(...processedData.map((item) => item.totalVal));

  return (
    <div id="section-audit-agent-interception" className="report-module-stack">
      <ReportSectionHeader
        title="2.4 代理拦截分析"
        rightContent={<span className="tabular-nums">1–9 月累计 14,494.1 万 · 佣金占 65.17%</span>}
      />

      {/* 上下排布：三项核心指标横列在上，结构结论在下 */}
      <div className="bg-[#f3f1ec] px-6 sm:px-8 py-7 space-y-6">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-x-10 gap-y-6 tabular-nums">
          <div className="space-y-1.5">
            <div className="text-xs font-medium text-[#57534e]">
              1–9 月代理累计拦截（Q3 占 5,854.86 万）
            </div>
            <div className="text-3xl sm:text-[32px] font-bold text-[#141413] tracking-tight leading-none">
              14,494.1 万
            </div>
            <div className="text-xs text-[#57534e] pt-0.5">
              月均 1,610.5 万 · 9 月回落至 1,216.8 万
            </div>
          </div>

          <div className="space-y-1.5">
            <div className="text-xs font-medium text-[#57534e]">核心拦截项（基础 + 额外佣金）</div>
            <div className="flex items-baseline gap-3">
              <strong className="text-2xl sm:text-[28px] font-bold text-[#1b3b82] leading-none">65.17%</strong>
              <span className="text-xs sm:text-sm text-[#57534e]">合计 9,445.2 万</span>
            </div>
            <div className="text-xs text-[#57534e] pt-0.5">额外 37.76% · 基础 27.41%</div>
          </div>

          <div className="space-y-1.5">
            <div className="text-xs font-medium text-[#57534e]">年内异常峰值（8 月单月）</div>
            <div className="flex items-baseline gap-3">
              <strong className="text-2xl sm:text-[28px] font-bold text-[#141413] leading-none">2,855.5 万</strong>
              <span className="text-xs sm:text-sm text-[#57534e]">占 1–9 月 19.70%</span>
            </div>
            <div className="text-xs text-[#57534e] pt-0.5">7 月人头费单月占全年 53.06%</div>
          </div>
        </div>

        <p className="text-sm text-[#292524] leading-[1.75] border-t border-[#e5e2da] pt-4">
          {highlightNumbers("8 月受 MK 真人代理佣金拦截增长影响达年内峰值；其余明细中代理活动（[[首复存与新增冲刺]]）占 23%、会员首复存占 13%，人头费整体走低，仅 7 月因杯赛偏高。")}
        </p>
      </div>

      {/* 结构化可视化对照：月度波动构成 + 7 大类占比 */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        <div className="lg:col-span-8 flex flex-col">
          <ReportChartCard
            title="1–9 月代理拦截月度构成趋势"
            subtitle="单位：万元 · 8 月佣金达峰值 / 7 月人头费冲高"
            bodyHeight="h-[270px]"
            legend={
              <ReportChartLegend
                items={[
                  { label: "佣金（基础+额外）", color: chartColors.blue },
                  { label: "人头费拦截", color: chartColors.ink },
                  { label: "活动与存款类（首复存/冲刺/奖励/其他）", color: "#9c968c" },
                ]}
              />
            }
          >
            <div className="h-full w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={processedData}
                  margin={{ top: 28, right: 16, left: 4, bottom: 8 }}
                  barCategoryGap="24%"
                >
                  <CartesianGrid strokeDasharray="3 3" stroke={chartColors.grid} vertical={false} />
                  <XAxis
                    dataKey="month"
                    tick={chartAxisTick}
                    axisLine={{ stroke: chartColors.line }}
                    tickLine={false}
                  />
                  <YAxis
                    tick={{ ...chartAxisTick, fontSize: 12 }}
                    axisLine={false}
                    tickLine={false}
                    width={52}
                    domain={[0, 3200]}
                    tickFormatter={(v) => `${v}`}
                  />
                  <Tooltip
                    contentStyle={chartTooltipStyle}
                    itemStyle={chartTooltipItemStyle}
                    formatter={(val: any, name: any) => [`${Number(val).toFixed(1)} 万`, name]}
                  />
                  <Bar
                    dataKey="commission"
                    name="佣金（基础+额外）"
                    stackId="agent"
                    fill={chartColors.blue}
                    isAnimationActive={false}
                  />
                  <Bar
                    dataKey="head"
                    name="人头费拦截"
                    stackId="agent"
                    fill={chartColors.ink}
                    isAnimationActive={false}
                  />
                  <Bar
                    dataKey="activity"
                    name="活动与存款类（首复存/冲刺/奖励/其他）"
                    stackId="agent"
                    fill="#9c968c"
                    isAnimationActive={false}
                  >
                    <LabelList
                      dataKey="totalVal"
                      position="top"
                      content={({ x, y, width, value }: any) => {
                        const num = Number(value);
                        const isMax = num === maxMonthTotal;
                        return (
                          <text
                            x={Number(x) + Number(width) / 2}
                            y={Number(y) - 7}
                            textAnchor="middle"
                            fill={isMax ? chartColors.blue : chartColors.ink}
                            fontSize={12.5}
                            fontWeight={isMax ? 700 : 600}
                            fontFamily="var(--font-sans, sans-serif)"
                          >
                            {num.toFixed(1)}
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

        <div className="lg:col-span-4 border-t border-b border-[#e5e2da] py-6 px-4 sm:px-5 flex flex-col justify-between bg-[#faf9f6]">
          <div className="pb-3 border-b border-[#e5e2da] flex items-baseline justify-between gap-2">
            <h4 className="text-[17px] sm:text-[19px] font-bold text-[#141413]">七大类金额结构占比</h4>
            <span className="text-xs sm:text-sm text-[#78716c] tabular-nums whitespace-nowrap">总计 14,494.1 万</span>
          </div>
          <div className="py-3 space-y-3 flex-1 flex flex-col justify-center">
            {CATEGORY_STRUCTURE_23.map((cat) => {
              const barColor =
                cat.tone === "blue"
                  ? "bg-[#1b3b82]"
                  : cat.tone === "ink"
                    ? "bg-[#141413]"
                    : "bg-[#9c968c]";
              return (
                <div key={cat.name} className="space-y-1">
                  <div className="flex items-baseline justify-between gap-2 text-xs tabular-nums">
                    <span className="font-medium text-[#292524]">{cat.name}</span>
                    <span className="text-[#141413] font-semibold">
                      {cat.amount}{" "}
                      <span className={cat.tone === "blue" ? "text-[#1b3b82]" : "text-[#57534e]"}>
                        ({cat.share.toFixed(2)}%)
                      </span>
                    </span>
                  </div>
                  <div className="h-1.5 w-full bg-[#e5e2da]/70">
                    <div
                      className={`h-full ${barColor}`}
                      style={{ width: `${Math.max(cat.share, 1.2)}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
          <div className="pt-2.5 border-t border-[#f0ede6] text-xs text-[#57534e]">
            基础与额外佣金两项合计占 65.17%，系代理防控绝对重心
          </div>
        </div>
      </div>

      <div className="report-module-stack">
        <ReportSubmoduleHeader
          title="代理拦截月度明细（1 月 – 9 月）"
          rightContent={
            <div className="flex flex-wrap items-center gap-3">
              <span className="tabular-nums">单位：万元 / 占比（%）</span>
              <button
                type="button"
                onClick={() => setFocusPeakMonths((prev) => !prev)}
                className="print:hidden bg-[#f3f1ec] hover:bg-[#e7e4dc] px-3 py-1 text-xs sm:text-sm font-medium text-[#141413] cursor-pointer"
              >
                {focusPeakMonths ? "查看全部 1–9 月" : "只看峰值与近期月份"}
              </button>
            </div>
          }
        />
        <ReportTableFrame>
          <table className="w-full report-data-table border-collapse whitespace-nowrap text-[13.5px]">
            <thead>
              <tr className="font-semibold text-[#141413]">
                <th rowSpan={2} className="py-2.5 px-3 text-left">时间</th>
                <th rowSpan={2} className="py-2.5 pl-2 pr-4 text-right text-[#141413]">合计</th>
                <th colSpan={2} className="py-2 px-1.5 text-center">基础拦截</th>
                <th colSpan={2} className="py-2 px-1.5 text-center">额外拦截金额</th>
                <th colSpan={2} className="py-2 px-1.5 text-center">人头费拦截</th>
                <th colSpan={2} className="py-2 px-1.5 text-center">首复存</th>
                <th colSpan={2} className="py-2 px-1.5 text-center">奖励活动1</th>
                <th colSpan={2} className="py-2 px-1.5 text-center">新增冲刺</th>
                <th colSpan={2} className="py-2 px-1.5 text-center">其他</th>
              </tr>
              <tr className="text-[#57534e] font-medium text-[12.5px]">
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
                <th className="pl-1.5 pr-3 py-1.5 text-right">占比</th>
              </tr>
            </thead>
            <tbody className="tabular-nums">
              {processedData.map((row, idx) => {
                const isAug = row.month === "8月";
                const isJul = row.month === "7月";
                const isHiddenOnFocus = focusPeakMonths && !PEAK_MONTHS_23.has(row.month);
                return (
                  <tr
                    key={idx}
                    className={`${isHiddenOnFocus ? "hidden print:table-row" : ""}`}
                  >
                    <td className="px-3 py-2.5 text-left font-semibold text-[#141413]">{row.month}</td>
                    <td className="pl-2 pr-4 py-2.5 text-right font-semibold text-[#141413]">{row.total_amt}</td>
                    <td className={`px-1.5 py-2.5 text-right ${isAug ? "text-[#141413] font-semibold" : "text-[#292524]"}`}>{row.base_amt}</td>
                    <td className={`pl-1.5 pr-4 py-2.5 text-right ${isAug ? "text-[#141413] font-semibold" : "text-[#57534e]"}`}>{row.base_pct}</td>
                    <td className={`px-1.5 py-2.5 text-right ${isAug ? "text-[#141413] font-semibold" : "text-[#292524]"}`}>{row.extra_amt}</td>
                    <td className={`pl-1.5 pr-4 py-2.5 text-right ${isAug ? "text-[#141413] font-semibold" : "text-[#57534e]"}`}>{row.extra_pct}</td>
                    <td className={`px-1.5 py-2.5 text-right ${isJul ? "text-[#141413] font-semibold" : "text-[#292524]"}`}>{row.head_amt}</td>
                    <td className={`pl-1.5 pr-4 py-2.5 text-right ${isJul ? "text-[#141413] font-semibold" : "text-[#57534e]"}`}>{row.head_pct}</td>
                    <td className="px-1.5 py-2.5 text-right text-[#292524]">{row.first_dep_amt}</td>
                    <td className="pl-1.5 pr-4 py-2.5 text-right text-[#57534e]">{row.first_dep_pct}</td>
                    <td className="px-1.5 py-2.5 text-right text-[#292524]">{row.reward1_amt}</td>
                    <td className="pl-1.5 pr-4 py-2.5 text-right text-[#57534e]">{row.reward1_pct}</td>
                    <td className="px-1.5 py-2.5 text-right text-[#292524]">{row.sprint_amt}</td>
                    <td className="pl-1.5 pr-4 py-2.5 text-right text-[#57534e]">{row.sprint_pct}</td>
                    <td className="px-1.5 py-2.5 text-right text-[#292524]">{row.other_amt}</td>
                    <td className="pl-1.5 pr-3 py-2.5 text-right text-[#57534e]">{row.other_pct}</td>
                  </tr>
                );
              })}
            </tbody>
            <tfoot className="tabular-nums text-[#141413] font-semibold">
              <tr className="bg-[#f3f1ec]/65">
                <td className="px-3 py-2.5 text-left font-semibold">小计</td>
                <td className="pl-2 pr-4 py-2.5 text-right font-semibold text-[#141413]">14,494.1</td>
                <td className="px-1.5 py-2.5 text-right text-[#292524]">3,972.5</td>
                <td className="pl-1.5 pr-4 py-2.5 text-right text-[#57534e]">100.00%</td>
                <td className="px-1.5 py-2.5 text-right text-[#292524]">5,472.7</td>
                <td className="pl-1.5 pr-4 py-2.5 text-right text-[#57534e]">100.00%</td>
                <td className="px-1.5 py-2.5 text-right text-[#292524]">999.9</td>
                <td className="pl-1.5 pr-4 py-2.5 text-right text-[#57534e]">100.00%</td>
                <td className="px-1.5 py-2.5 text-right text-[#292524]">1,875.9</td>
                <td className="pl-1.5 pr-4 py-2.5 text-right text-[#57534e]">100.00%</td>
                <td className="px-1.5 py-2.5 text-right text-[#292524]">646.5</td>
                <td className="pl-1.5 pr-4 py-2.5 text-right text-[#57534e]">100.00%</td>
                <td className="px-1.5 py-2.5 text-right text-[#292524]">1,508.8</td>
                <td className="pl-1.5 pr-4 py-2.5 text-right text-[#57534e]">100.00%</td>
                <td className="px-1.5 py-2.5 text-right text-[#292524]">17.8</td>
                <td className="pl-1.5 pr-3 py-2.5 text-right text-[#57534e]">100.00%</td>
              </tr>
              <tr className="bg-[#f3f1ec] font-semibold">
                <td className="px-3 py-2.5 text-left font-semibold text-[#141413]">总计</td>
                <td className="pl-2 pr-4 py-2.5 text-right font-semibold text-[#1b3b82]">14,494.1</td>
                <td colSpan={2} className="pl-1.5 pr-4 py-2.5 text-right text-[#141413]">27.41%</td>
                <td colSpan={2} className="pl-1.5 pr-4 py-2.5 text-right font-bold text-[#1b3b82]">37.76%</td>
                <td colSpan={2} className="pl-1.5 pr-4 py-2.5 text-right text-[#141413]">6.90%</td>
                <td colSpan={2} className="pl-1.5 pr-4 py-2.5 text-right text-[#141413]">12.94%</td>
                <td colSpan={2} className="pl-1.5 pr-4 py-2.5 text-right text-[#141413]">4.46%</td>
                <td colSpan={2} className="pl-1.5 pr-4 py-2.5 text-right text-[#141413]">10.41%</td>
                <td colSpan={2} className="pl-1.5 pr-3 py-2.5 text-right text-[#57534e]">0.12%</td>
              </tr>
            </tfoot>
          </table>
        </ReportTableFrame>
      </div>
    </div>
  );
};
