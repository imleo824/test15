import React from "react";
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, ComposedChart, Line, CartesianGrid, Tooltip, Cell } from "recharts";
import { highlightNumbers, AUDIT_OVERVIEW_NODES } from "./utils";
import { ReportChartCard, ReportChartLegend, SectionTrail } from "../../ReportSections";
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
    { month: "1月", amount: 0.842, quarter: "q12" },
    { month: "2月", amount: 0.758, quarter: "q12" },
    { month: "3月", amount: 0.810, quarter: "q12" },
    { month: "4月", amount: 0.868, quarter: "q12" },
    { month: "5月", amount: 0.810, quarter: "q12" },
    { month: "6月", amount: 1.046, quarter: "q12" },
    { month: "7月", amount: 1.038, quarter: "q3" },
    { month: "8月", amount: 1.057, quarter: "q3" },
    { month: "9月", amount: 0.882, quarter: "q3" },
    { month: "10月", amount: 0.865, quarter: "q4" },
    { month: "11月", amount: 0.848, quarter: "q4" },
    { month: "12月", amount: 0.763, quarter: "q4" },
  ];

  const effortData = [
    { month: "1月", volume: 236.70, duration: "09:20", durationVal: 9.33, quarter: "q12" },
    { month: "2月", volume: 251.40, duration: "09:42", durationVal: 9.70, quarter: "q12" },
    { month: "3月", volume: 247.65, duration: "09:15", durationVal: 9.25, quarter: "q12" },
    { month: "4月", volume: 228.76, duration: "09:54", durationVal: 9.90, quarter: "q12" },
    { month: "5月", volume: 224.03, duration: "08:07", durationVal: 8.12, quarter: "q12" },
    { month: "6月", volume: 300.77, duration: "08:14", durationVal: 8.23, quarter: "q12" },
    { month: "7月", volume: 329.37, duration: "09:16", durationVal: 9.27, quarter: "q3" },
    { month: "8月", volume: 271.85, duration: "08:02", durationVal: 8.03, quarter: "q3" },
    { month: "9月", volume: 201.92, duration: "10:28", durationVal: 10.47, quarter: "q3" },
    { month: "10月", volume: 196.40, duration: "10:12", durationVal: 10.20, quarter: "q4" },
    { month: "11月", volume: 183.20, duration: "09:58", durationVal: 9.97, quarter: "q4" },
    { month: "12月", volume: 160.48, duration: "09:45", durationVal: 9.75, quarter: "q4" },
  ];
  const amountValues = amountData.map((item) => item.amount);
  const volumeValues = effortData.map((item) => item.volume);
  const durationValues = effortData.map((item) => item.durationVal);

  const getQuarterFill = (quarter: string) => {
    if (quarter === "q4") return chartColors.blue;
    if (quarter === "q3") return "#4f4a45";
    return "#bfb7a8";
  };

  const renderTopLabel =
    (values: number[], formatter: (value: number, index: number) => string, highlight: "max" | "min" = "max") =>
    ({ x, y, width, value, index }: any) => {
      const numericValue = Number(value);
      return (
        <text
          x={x + width / 2}
          y={y - 7}
          textAnchor="middle"
          {...getChartLabelStyle(numericValue, values, { highlight })}
          fontSize={13}
        >
          {formatter(numericValue, index)}
        </text>
      );
    };

  return (
    <div id="section-audit-amount-effort" className="report-module-stack scroll-mt-18">
      <div className="flex flex-col lg:flex-row lg:items-baseline justify-between gap-2 pb-1">
        <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-1">
          <span className="text-[14px] font-bold text-[#1b3b82] tabular-nums">01</span>
          <h4 className="text-[18px] sm:text-[19.5px] font-bold text-[#141413] tracking-tight">
            拦截金额与处理时效
          </h4>
          <span className="text-[14px] font-medium text-[#423e3a]">1–12 月全口径 · 亿元 / 万单</span>
        </div>
        <SectionTrail nodes={AUDIT_OVERVIEW_NODES} currentIndex={0} />
      </div>

      <div className="report-thesis-rule">
        <p className="text-[16px] sm:text-[17px] text-[#141413] leading-relaxed font-medium">
          {highlightNumbers(
            "人工审单[[「量减、难度升高」]]：世界杯后系统识别订单风险程度，低风险直接出、高风险给到人复核，人工审单量从 7 月 [[329.37 万]]降至 12 月 [[160.48 万]]（[[-51.3%]]，12 月暂估）；平均时长仍控制在 [[10 分钟]]以内。"
          )}
        </p>
      </div>

      {/* 三项关键锚点（先看起止幅度，再看月度走势） */}
      <div className="bg-[#efece4] border-t-2 border-t-[#141413] grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-[#d9d2c5] tabular-nums">
        <div className="px-6 py-4.5 space-y-1">
          <div className="text-[13.5px] font-medium text-[#423e3a]">季度拦截金额（Q3 峰值 → Q4）</div>
          <div className="flex items-baseline gap-2">
            <span className="text-[17px] font-semibold text-[#4f4a45]">2.98 亿</span>
            <span className="text-[14px] text-[#4f4a45]">→</span>
            <strong className="text-[22px] sm:text-[24px] font-bold text-[#1b3b82] leading-none">2.48 亿</strong>
          </div>
          <div className="text-[13px] text-[#423e3a]">Q1 2.41 亿 · Q2 2.72 亿 · 12 月暂估</div>
        </div>

        <div className="px-6 py-4.5 space-y-1">
          <div className="text-[13.5px] font-medium text-[#423e3a]">人工审单量（7 月峰值 → 12 月）</div>
          <div className="flex items-baseline gap-2">
            <span className="text-[17px] font-semibold text-[#4f4a45]">329.37 万</span>
            <span className="text-[14px] text-[#4f4a45]">→</span>
            <strong className="text-[22px] sm:text-[24px] font-bold text-[#1b3b82] leading-none">160.48 万</strong>
          </div>
          <div className="text-[13px] text-[#423e3a]">降幅 -51.3%（占 12 月总单量 35.0%）</div>
        </div>

        <div className="px-6 py-4.5 space-y-1">
          <div className="text-[13.5px] font-medium text-[#423e3a]">人工单均处理时长（12 月）</div>
          <div className="flex items-baseline gap-2">
            <strong className="text-[22px] sm:text-[24px] font-bold text-[#141413] leading-none">09:45</strong>
            <span className="text-[13.5px] font-semibold text-[#0f766e]">≤ 10 分钟目标</span>
          </div>
          <div className="text-[13px] text-[#423e3a]">26 Q4 季均 9.97 分（高危疑难单为主）</div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch pt-1">
        <ReportChartCard
          title="拦截金额（亿元）"
          value={<span className="text-[#1b3b82]">26 Q4 2.48 亿</span>}
          bodyHeight="h-[320px]"
          legend={
            <ReportChartLegend
              items={[
                { label: "Q1–Q2（2.41 亿 / 2.72 亿）", color: "#bfb7a8", shape: "rect" },
                { label: "Q3 峰值（2.98 亿）", color: "#4f4a45", shape: "rect" },
                { label: "Q4 回落（2.48 亿）", color: chartColors.blue, shape: "rect" },
              ]}
            />
          }
          footnote="注：26 Q1（2.410 亿）→ Q2（2.724 亿）→ Q3（2.977 亿）到峰后，Q4 回落至 2.476 亿（图显约 2.48 亿）；12 月按较 11 月总单量 -10% 暂估，待月底结束后更新。"
        >
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={amountData} margin={{ top: 38, right: 12, left: 12, bottom: 10 }}>
              <CartesianGrid vertical={false} strokeDasharray="3 3" stroke={chartColors.grid} />
              <XAxis
                dataKey="month"
                interval={0}
                padding={{ left: 8, right: 8 }}
                tick={{ ...chartAxisTick, fontSize: 13.5, fontFamily: "var(--font-sans, sans-serif)" }}
                axisLine={{ stroke: chartColors.line }}
                tickLine={false}
              />
              <YAxis hide domain={[0, 1.35]} />
              <Tooltip
                cursor={{ fill: "rgba(239, 236, 228, 0.7)" }}
                contentStyle={chartTooltipStyle}
                itemStyle={chartTooltipItemStyle}
                labelFormatter={(label) => `2026 年 ${label}`}
                formatter={(val: any) => [`${Number(val).toFixed(3)} 亿元`, "月度拦截金额"]}
              />
              <Bar
                dataKey="amount"
                radius={chartBarRadius.standard}
                barSize={24}
                isAnimationActive={false}
                label={renderTopLabel(amountValues, (value) => value.toFixed(2))}
              >
                {amountData.map((entry) => (
                  <Cell key={entry.month} fill={getQuarterFill(entry.quarter)} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </ReportChartCard>

        <ReportChartCard
          title="人工审单量与单均时长（万单 / 分:秒）"
          value={<span className="text-[#1b3b82]">12月 09:45</span>}
          bodyHeight="h-[320px]"
          legend={
            <ReportChartLegend
              items={[
                { label: "Q1–Q2 审单量", color: "#bfb7a8", shape: "rect" },
                { label: "Q3 审单量", color: "#4f4a45", shape: "rect" },
                { label: "Q4 审单量", color: chartColors.blue, shape: "rect" },
                { label: "人工单均时长", color: chartSeriesColors.trend, shape: "line" },
              ]}
            />
          }
          footnote="注：12 月人工审单降至 160.48 万单（占总单量 35.0%，12 月按较 11 月总单量 -10% 暂估，月底结束后更新）；专审高危单均长 09:45，26 Q4 季均 9.97 分。"
        >
          <ResponsiveContainer width="100%" height="100%">
            <ComposedChart data={effortData} margin={{ top: 46, right: 12, left: 12, bottom: 10 }}>
              <CartesianGrid vertical={false} strokeDasharray="3 3" stroke={chartColors.grid} />
              <XAxis
                dataKey="month"
                interval={0}
                padding={{ left: 8, right: 8 }}
                tick={{ ...chartAxisTick, fontSize: 13.5, fontFamily: "var(--font-sans, sans-serif)" }}
                axisLine={{ stroke: chartColors.line }}
                tickLine={false}
              />
              <YAxis yAxisId="volume" hide domain={[0, 760]} />
              <YAxis yAxisId="duration" hide domain={[0, 13]} />
              <Tooltip
                cursor={{ fill: "rgba(239, 236, 228, 0.7)" }}
                contentStyle={chartTooltipStyle}
                itemStyle={chartTooltipItemStyle}
                labelFormatter={(label) => `2026 年 ${label}`}
                formatter={(val: any, name: string, item: any) => {
                  if (name === "volume") return [`${Number(val).toFixed(2)} 万单`, "人工审核量"];
                  return [item?.payload?.duration ?? `${val}`, "人工单均时长"];
                }}
              />
              <Bar
                yAxisId="volume"
                dataKey="volume"
                radius={chartBarRadius.standard}
                barSize={24}
                isAnimationActive={false}
                label={renderTopLabel(volumeValues, (value) => value.toFixed(0))}
              >
                {effortData.map((entry) => (
                  <Cell key={entry.month} fill={getQuarterFill(entry.quarter)} />
                ))}
              </Bar>
              <Line
                yAxisId="duration"
                type="monotone"
                dataKey="durationVal"
                stroke={chartSeriesColors.trend}
                strokeWidth={2.5}
                isAnimationActive={false}
                dot={{ r: 3.5, fill: "#faf9f6", stroke: chartSeriesColors.trend, strokeWidth: 2 }}
                label={({ x, y, index }) => (
                  <text
                    x={x}
                    y={y - 10}
                    textAnchor="middle"
                    {...getChartLabelStyle(effortData[index].durationVal, durationValues, { highlight: "min" })}
                    fontSize={13}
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
