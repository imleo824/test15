import React from "react";
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, ComposedChart, Line, CartesianGrid, Tooltip } from "recharts";
import { SummaryBox } from "./utils";
import { ReportChartCard, ReportChartLegend, ReportSectionHeader } from "../../ReportSections";
import {
  chartAxisTick,
  chartBarRadius,
  chartColors,
  getChartLabelStyle,
  chartSeriesColors,
  chartTooltipItemStyle,
  chartTooltipStyle,
} from "./chartStyles";

export const AuditOverviewAmountAndEffort: React.FC = () => {
  // Chart 1: 26年三季度总防范金 (月度数据 2026/4 ~ 2026/9，Q3 累计 2.98e)
  const amountData = [
    { month: "2026/4", amount: 0.868 },
    { month: "2026/5", amount: 0.810 },
    { month: "2026/6", amount: 1.046 },
    { month: "2026/7", amount: 1.038 },
    { month: "2026/8", amount: 1.057 },
    { month: "2026/9", amount: 0.882 },
  ];

  // Chart 2: 26年三季度平均审核时长 (月度双轴数据: 人工单量 & 人工时效，Q3 均值 09:15)
  const effortData = [
    { month: "2026/4", volume: 228.76, duration: "09:54", durationVal: 9.90 },
    { month: "2026/5", volume: 224.03, duration: "08:07", durationVal: 8.12 },
    { month: "2026/6", volume: 300.77, duration: "08:14", durationVal: 8.23 },
    { month: "2026/7", volume: 329.37, duration: "09:16", durationVal: 9.27 },
    { month: "2026/8", volume: 271.85, duration: "08:02", durationVal: 8.03 },
    { month: "2026/9", volume: 201.92, duration: "10:28", durationVal: 10.47 },
  ];
  const amountValues = amountData.map((item) => item.amount);
  const volumeValues = effortData.map((item) => item.volume);
  const durationValues = effortData.map((item) => item.durationVal);

  const renderTopLabel =
    (values: number[], formatter: (value: number, index: number) => string, highlight: "max" | "min" = "max") =>
    ({ x, y, width, value, index }: any) => {
      const numericValue = Number(value);
      return (
        <text
          x={x + width / 2}
          y={y - 8}
          textAnchor="middle"
          {...getChartLabelStyle(numericValue, values, { highlight })}
        >
          {formatter(numericValue, index)}
        </text>
      );
    };

  return (
    <div id="section-audit-amount-effort" className="report-module-stack">
      {/* 模块标题 - 统一规范 */}
      <ReportSectionHeader title="2.1 拦截金额与处理时效" />

      {/* 文字总结区 */}
      <SummaryBox
        lead="三季度累计防范拦截 [[2.98E]]（8 月代理类拦截推高至 1.057E，9 月回落至常态区间 0.882E）；全季平均人工审核时长 [[09:15]]（保持在 10 分钟内合理区间），随世界杯结束及系统分流逐步分担人工审核工作量。"
      />

      {/* 图表展示区 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
        {/* 左卡片: 26年第三季度总防范金 */}
        <ReportChartCard
          title="总防范金"
          subtitle="2026 年 4 月 – 9 月 · 单位：亿元"
          value={<span className="text-[#1e40af]">2.98E</span>}
          footnote="注：统计周期为 2026 年 4 月至 9 月（三季度累计防范拦截 2.98E），单位：亿元。"
        >
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={amountData} margin={{ top: 44, right: 24, left: 24, bottom: 10 }}>
                <CartesianGrid vertical={false} strokeDasharray="3 3" stroke={chartColors.grid} />
                <XAxis
                  dataKey="month"
                  interval={0}
                  padding={{ left: 18, right: 18 }}
                  tick={{ ...chartAxisTick, fontFamily: "var(--font-sans, sans-serif)" }}
                  axisLine={{ stroke: chartColors.line }}
                  tickLine={false}
                />
                <YAxis hide domain={[0, 1.4]} />
                <Tooltip
                  cursor={{ fill: "rgba(241, 245, 249, 0.7)" }}
                  contentStyle={chartTooltipStyle}
                  itemStyle={chartTooltipItemStyle}
                  labelFormatter={(label) => `${label}`}
                  formatter={(val: any) => [`${Number(val).toFixed(3)} 亿元`, "月度防范金"]}
                />
                <Bar
                  dataKey="amount"
                  fill={chartSeriesColors.secondary}
                  radius={chartBarRadius.standard}
                  barSize={40}
                  isAnimationActive={false}
                  label={renderTopLabel(amountValues, (value) => value.toFixed(3))}
                />
              </BarChart>
            </ResponsiveContainer>
        </ReportChartCard>

        {/* 右卡片: 26年第三季度平均审核时长 */}
        <ReportChartCard
          title="平均时长"
          subtitle="2026 年 4 月 – 9 月 · 单位：万单 / 分:秒"
          value={<span className="text-[#1e40af]">09:15</span>}
          legend={
            <ReportChartLegend
              items={[
                { label: "人工审核量", color: chartSeriesColors.secondary, shape: "rect" },
                { label: "平均审核时长", color: chartSeriesColors.trend, shape: "line" },
              ]}
            />
          }
          footnote="注：柱状为月度人工审核量（万单），折线为平均人工审核时长（分:秒）。"
        >
            <ResponsiveContainer width="100%" height="100%">
              <ComposedChart data={effortData} margin={{ top: 52, right: 24, left: 24, bottom: 10 }}>
                <CartesianGrid vertical={false} strokeDasharray="3 3" stroke={chartColors.grid} />
                <XAxis
                  dataKey="month"
                  interval={0}
                  padding={{ left: 18, right: 18 }}
                  tick={{ ...chartAxisTick, fontFamily: "var(--font-sans, sans-serif)" }}
                  axisLine={{ stroke: chartColors.line }}
                  tickLine={false}
                />
                {/* 调整单量 Y 轴 Range 使柱状图处于下半区，彻底与折线及文本点分离 */}
                <YAxis yAxisId="volume" hide domain={[0, 760]} />
                {/* 调整时效 Y 轴 Range 使折线点拉高至上半区并留出顶部标注空间 */}
                <YAxis yAxisId="duration" hide domain={[0, 13]} />
                <Tooltip
                  cursor={{ fill: "rgba(241, 245, 249, 0.7)" }}
                  contentStyle={chartTooltipStyle}
                  itemStyle={chartTooltipItemStyle}
                  labelFormatter={(label) => `${label}`}
                  formatter={(val: any, name: string, item: any) => {
                    if (name === "volume") return [`${Number(val).toFixed(2)} 万单`, "人工审核量"];
                    return [item?.payload?.duration ?? `${val}`, "平均审核时长"];
                  }}
                />
                <Bar
                  yAxisId="volume"
                  dataKey="volume"
                  fill={chartSeriesColors.secondary}
                  radius={chartBarRadius.standard}
                  barSize={38}
                  isAnimationActive={false}
                  label={renderTopLabel(volumeValues, (value) => value.toFixed(2))}
                />
                <Line
                  yAxisId="duration"
                  type="monotone"
                  dataKey="durationVal"
                  stroke={chartSeriesColors.trend}
                  strokeWidth={2.5}
                  isAnimationActive={false}
                  dot={{ r: 4, fill: "#ffffff", stroke: chartSeriesColors.trend, strokeWidth: 2 }}
                  label={({ x, y, index }) => (
                    <text
                      x={x}
                      y={y - 12}
                      textAnchor="middle"
                      {...getChartLabelStyle(effortData[index].durationVal, durationValues, { highlight: "min" })}
                    >
                      {effortData[index].duration}
                    </text>
                  )}
                />
              </ComposedChart>
            </ResponsiveContainer>
        </ReportChartCard>
      </div>
    </div>
  );
};
