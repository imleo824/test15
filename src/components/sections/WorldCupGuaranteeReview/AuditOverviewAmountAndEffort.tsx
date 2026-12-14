import React from "react";
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, ComposedChart, Line, CartesianGrid, Tooltip, Cell } from "recharts";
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
  const amountData = [
    { month: "2026/4", amount: 0.868, isQ3: false },
    { month: "2026/5", amount: 0.810, isQ3: false },
    { month: "2026/6", amount: 1.046, isQ3: false },
    { month: "2026/7", amount: 1.038, isQ3: true },
    { month: "2026/8", amount: 1.057, isQ3: true },
    { month: "2026/9", amount: 0.882, isQ3: true },
  ];

  const effortData = [
    { month: "2026/4", volume: 228.76, duration: "09:54", durationVal: 9.90, isQ3: false },
    { month: "2026/5", volume: 224.03, duration: "08:07", durationVal: 8.12, isQ3: false },
    { month: "2026/6", volume: 300.77, duration: "08:14", durationVal: 8.23, isQ3: false },
    { month: "2026/7", volume: 329.37, duration: "09:16", durationVal: 9.27, isQ3: true },
    { month: "2026/8", volume: 271.85, duration: "08:02", durationVal: 8.03, isQ3: true },
    { month: "2026/9", volume: 201.92, duration: "10:28", durationVal: 10.47, isQ3: true },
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
      <ReportSectionHeader
        title="2.1 拦截金额与处理时效"
        rightContent={<span className="tabular-nums">2026.04–2026.09 · Q3 累计 2.98E / 均时 09:15</span>}
      />

      <SummaryBox
        lead="拦截总量随赛事峰值冲高回落，人工审单量缩减后人均处理耗时上升：[[Q3 拦截总额 2.98E]]（8 月峰值 1.057E），世界杯后经云盾分流，人工月审单由 7 月 329.37 万降至 9 月 201.92 万，疑难单占比抬升使均时拉长至 10:28；Q1（1–3 月）及 Q4（10–12 月）月度明细[[【待补充】]]。"
      />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch pt-1">
        <ReportChartCard
          title="拦截金额（防范金）"
          subtitle="2026 年 4 月 – 9 月（深蓝高亮为 Q3 周期） · 单位：亿元"
          value={<span className="text-[#1b3b82]">2.98E</span>}
          bodyHeight="h-[320px]"
          legend={
            <ReportChartLegend
              items={[
                { label: "Q2（4–6 月）", color: "#cfcbc2", shape: "rect" },
                { label: "Q3（7–9 月，合计 2.98E）", color: chartColors.blue, shape: "rect" },
              ]}
            />
          }
          footnote="注：右上角 2.98E 为 Q3（7–9 月）累计总额；Q1（1–3 月）及 Q4（10–12 月）分月金额【待补充】。"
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
                cursor={{ fill: "rgba(243, 241, 236, 0.7)" }}
                contentStyle={chartTooltipStyle}
                itemStyle={chartTooltipItemStyle}
                labelFormatter={(label) => `${label}`}
                formatter={(val: any) => [`${Number(val).toFixed(3)} 亿元`, "月度拦截金额"]}
              />
              <Bar
                dataKey="amount"
                radius={chartBarRadius.standard}
                barSize={40}
                isAnimationActive={false}
                label={renderTopLabel(amountValues, (value) => value.toFixed(3))}
              >
                {amountData.map((entry) => (
                  <Cell key={entry.month} fill={entry.isQ3 ? chartColors.blue : "#cfcbc2"} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </ReportChartCard>

        <ReportChartCard
          title="人工审单量与平均时长"
          subtitle="2026 年 4 月 – 9 月（深蓝高亮为 Q3 周期） · 单位：万单 / 分:秒"
          value={<span className="text-[#1b3b82]">09:15</span>}
          bodyHeight="h-[320px]"
          legend={
            <ReportChartLegend
              items={[
                { label: "Q2 审单量", color: "#cfcbc2", shape: "rect" },
                { label: "Q3 审单量（均值 09:15）", color: chartColors.blue, shape: "rect" },
                { label: "平均审核时长", color: chartSeriesColors.trend, shape: "line" },
              ]}
            />
          }
          footnote="注：右上角 09:15 为 Q3 人工审单均值；简单单据由系统自动拦截后，人工专注复杂疑难单使 9 月单均耗时升至 10:28。"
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
              <YAxis yAxisId="volume" hide domain={[0, 760]} />
              <YAxis yAxisId="duration" hide domain={[0, 13]} />
              <Tooltip
                cursor={{ fill: "rgba(243, 241, 236, 0.7)" }}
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
                radius={chartBarRadius.standard}
                barSize={38}
                isAnimationActive={false}
                label={renderTopLabel(volumeValues, (value) => value.toFixed(2))}
              >
                {effortData.map((entry) => (
                  <Cell key={entry.month} fill={entry.isQ3 ? chartColors.blue : "#cfcbc2"} />
                ))}
              </Bar>
              <Line
                yAxisId="duration"
                type="monotone"
                dataKey="durationVal"
                stroke={chartSeriesColors.trend}
                strokeWidth={2.5}
                isAnimationActive={false}
                dot={{ r: 4, fill: "#faf9f6", stroke: chartSeriesColors.trend, strokeWidth: 2 }}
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
