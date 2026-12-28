import React from "react";
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, LineChart, Line, CartesianGrid, Tooltip, Cell } from "recharts";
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
  ibcsColors,
} from "./chartStyles";
import { TIMING_METRICS } from "./reportMetrics";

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
    if (quarter === "q4") return ibcsColors.actual;
    if (quarter === "q3") return ibcsColors.peak;
    return ibcsColors.baseline;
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
      <div className="report-subsection-header flex flex-col lg:flex-row lg:items-baseline justify-between gap-x-6 gap-y-1.5 sm:gap-y-2">
        <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-1">
          <span className="text-[13.5px] sm:text-[14px] font-semibold text-[#1a365d] tabular-nums">01</span>
          <h4>
            人工审单量较 7 月降 51.3%，Q4 拦截额 2.48 亿
          </h4>
          <span className="text-[13px] sm:text-[14px] font-medium text-[#52504c]">拦截金额与处理时长 · 1–12 月全口径</span>
        </div>
        <SectionTrail nodes={AUDIT_OVERVIEW_NODES} currentIndex={0} />
      </div>

      <div className="report-thesis-rule">
        <p className="text-[15.5px] sm:text-[17px] text-[#141413] leading-[1.72] font-medium">
          {highlightNumbers(
            "人工审单「[[量减、难度升]]」：低风险由系统直出后，审单量由 7 月 329.37 万降至 12 月 160.48 万（[[-51.3%]]），高危单均时长控在 10 分钟内。"
          )}
        </p>
      </div>

      {/* 三项关键锚点（先看起止幅度，再看月度走势） */}
      <div className="bg-transparent border-t border-t-[#141413] grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-[#ebe8e1] tabular-nums">
        <div className="py-5 sm:pr-6 space-y-1">
          <div className="text-[13.5px] font-medium text-[#52504c]">季度拦截金额（Q3 峰值 → Q4）</div>
          <div className="flex items-baseline gap-2">
            <span className="text-[17px] font-semibold text-[#52504c]">2.98 亿</span>
            <span className="text-[14px] text-[#52504c]">→</span>
            <strong className="text-[22px] sm:text-[24px] font-bold text-[#1a365d] leading-none">2.48 亿</strong>
          </div>
          <div className="text-[13px] text-[#52504c]">Q1 2.41 亿 · Q2 2.72 亿</div>
        </div>

        <div className="py-5 sm:px-6 space-y-1">
          <div className="text-[13.5px] font-medium text-[#52504c]">人工审单量（7 月峰值 → 12 月）</div>
          <div className="flex items-baseline gap-2">
            <span className="text-[17px] font-semibold text-[#52504c]">329.37 万</span>
            <span className="text-[14px] text-[#52504c]">→</span>
            <strong className="text-[22px] sm:text-[24px] font-bold text-[#1a365d] leading-none">160.48 万</strong>
          </div>
          <div className="text-[13px] text-[#52504c]">降幅 -51.3%（最新人工占比 33.0%）</div>
        </div>

        <div className="py-5 sm:pl-6 space-y-1">
          <div className="text-[13.5px] font-medium text-[#52504c]">人工单均处理时长（12 月）</div>
          <div className="flex items-baseline gap-2">
            <strong className="text-[22px] sm:text-[24px] font-bold text-[#141413] leading-none">09:45</strong>
            <span className="text-[13.5px] font-semibold text-[#1a365d]">≤ 10 分钟目标</span>
          </div>
          <div className="text-[13px] text-[#52504c]">{`26 Q4 季均 ${TIMING_METRICS.manualQ4.toFixed(2)} 分（约 09:58，高危人工初审为主）`}</div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch pt-2">
        <ReportChartCard
          title="Q3 赛事期间拦截达 2.98 亿，Q4 回落至 2.48 亿"
          value={<span className="text-[#1a365d]">26 Q4 2.48 亿</span>}
          bodyHeight="h-[320px]"
          legend={
            <ReportChartLegend
              items={[
                { label: "Q1–Q2 基线（2.41 / 2.72 亿）", color: ibcsColors.baseline, shape: "rect" },
                { label: "Q3 峰值（2.98 亿）", color: ibcsColors.peak, shape: "rect" },
                { label: "Q4 实绩（2.48 亿）", color: ibcsColors.actual, shape: "rect" },
              ]}
            />
          }
        >
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={amountData} margin={{ top: 34, right: 10, left: 2, bottom: 10 }}>
              <CartesianGrid vertical={false} strokeDasharray="3 3" stroke={chartColors.grid} />
              <XAxis
                dataKey="month"
                interval={0}
                padding={{ left: 6, right: 6 }}
                tick={{ ...chartAxisTick, fontSize: 13.5, fontFamily: "var(--font-sans, sans-serif)" }}
                axisLine={{ stroke: chartColors.line }}
                tickLine={false}
              />
              <YAxis
                width={38}
                domain={[0, 1.3]}
                ticks={[0, 0.4, 0.8, 1.2]}
                tick={{ ...chartAxisTick, fontSize: 12, fontFamily: "var(--font-sans, sans-serif)" }}
                tickFormatter={(val) => `${Number(val).toFixed(1)}`}
                axisLine={false}
                tickLine={false}
              />
              <Tooltip
                cursor={{ fill: "rgba(20, 20, 19, 0.04)" }}
                contentStyle={chartTooltipStyle}
                itemStyle={chartTooltipItemStyle}
                labelFormatter={(label) => `2026 年 ${label}`}
                formatter={(val: any) => [`${Number(val).toFixed(3)} 亿元`, "月度拦截金额"]}
              />
              <Bar
                dataKey="amount"
                radius={chartBarRadius.standard}
                barSize={22}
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
          title="人工审单较 7 月降 51.3%，12 月单均时长 09:45"
          value={<span className="text-[#1a365d]">12月 09:45</span>}
          bodyHeight="h-[320px]"
          legend={
            <ReportChartLegend
              items={[
                { label: "Q1–Q2 审单量", color: ibcsColors.baseline, shape: "rect" },
                { label: "Q3 赛事峰期", color: ibcsColors.peak, shape: "rect" },
                { label: "Q4 云盾实绩", color: ibcsColors.actual, shape: "rect" },
                { label: "人工单均时长", color: chartSeriesColors.trend, shape: "line" },
              ]}
            />
          }
        >
          <div className="h-full flex flex-col gap-1.5">
            <div className="h-[176px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={effortData} margin={{ top: 24, right: 8, left: 2, bottom: 2 }}>
                  <CartesianGrid vertical={false} strokeDasharray="3 3" stroke={chartColors.grid} />
                  <XAxis dataKey="month" hide padding={{ left: 6, right: 6 }} />
                  <YAxis
                    width={36}
                    domain={[0, 380]}
                    ticks={[0, 150, 300]}
                    tick={{ ...chartAxisTick, fontSize: 11.5, fontFamily: "var(--font-sans, sans-serif)" }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <Tooltip
                    cursor={{ fill: "rgba(20, 20, 19, 0.04)" }}
                    contentStyle={chartTooltipStyle}
                    itemStyle={chartTooltipItemStyle}
                    labelFormatter={(label) => `2026 年 ${label}`}
                    formatter={(val: any) => [`${Number(val).toFixed(2)} 万单`, "人工审核量"]}
                  />
                  <Bar
                    dataKey="volume"
                    radius={chartBarRadius.standard}
                    barSize={22}
                    isAnimationActive={false}
                    label={renderTopLabel(volumeValues, (value) => value.toFixed(0))}
                  >
                    {effortData.map((entry) => (
                      <Cell key={entry.month} fill={getQuarterFill(entry.quarter)} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>

            <div className="h-[138px] w-full border-t border-dashed border-[#ebe8e1] pt-1">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={effortData} margin={{ top: 24, right: 8, left: 2, bottom: 6 }}>
                  <CartesianGrid vertical={false} strokeDasharray="3 3" stroke={chartColors.grid} />
                  <XAxis
                    dataKey="month"
                    interval={0}
                    padding={{ left: 6, right: 6 }}
                    tick={{ ...chartAxisTick, fontSize: 13, fontFamily: "var(--font-sans, sans-serif)" }}
                    axisLine={{ stroke: chartColors.line }}
                    tickLine={false}
                  />
                  <YAxis
                    width={36}
                    domain={[7, 11.5]}
                    ticks={[8, 10]}
                    tickFormatter={(val) => `${val}分`}
                    tick={{ ...chartAxisTick, fill: chartSeriesColors.trend, fontSize: 11.5, fontFamily: "var(--font-sans, sans-serif)" }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <Tooltip
                    cursor={{ stroke: "#d6d3cc", strokeDasharray: "3 3" }}
                    contentStyle={chartTooltipStyle}
                    itemStyle={chartTooltipItemStyle}
                    labelFormatter={(label) => `2026 年 ${label}`}
                    formatter={(_val: any, _name: string, item: any) => [
                      item?.payload?.duration ?? `${_val}`,
                      "人工单均时长",
                    ]}
                  />
                  <Line
                    type="monotone"
                    dataKey="durationVal"
                    stroke={chartSeriesColors.trend}
                    strokeWidth={2.25}
                    isAnimationActive={false}
                    dot={{ r: 3.25, fill: "#fcfcfb", stroke: chartSeriesColors.trend, strokeWidth: 2 }}
                    label={({ x, y, index }) => (
                      <text
                        x={x}
                        y={y - 9}
                        textAnchor="middle"
                        {...getChartLabelStyle(effortData[index].durationVal, durationValues, { highlight: "min" })}
                        fontSize={12}
                        paintOrder="stroke fill"
                        stroke="#fcfcfb"
                        strokeWidth={3}
                        strokeLinejoin="round"
                      >
                        {effortData[index].duration}
                      </text>
                    )}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
        </ReportChartCard>
      </div>
    </div>
  );
};
