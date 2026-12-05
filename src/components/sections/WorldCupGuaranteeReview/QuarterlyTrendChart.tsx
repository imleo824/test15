import React from "react";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  LineChart,
  Line,
  ComposedChart,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Cell,
} from "recharts";
import {
  chartAxisTick,
  chartBarRadius,
  chartColors,
  chartSeriesColors,
  chartTooltipItemStyle,
  chartTooltipStyle,
} from "./chartStyles";

export interface QuarterlyPoint {
  quarter: string;
  value: number;
  displayValue: string;
  secondaryValue?: number;
  secondaryDisplayValue?: string;
}

export interface QuarterlyTrendConfig {
  unit: string;
  chartType: "bar" | "line" | "dualBar" | "barLine";
  seriesLabels?: [string, string];
  data: QuarterlyPoint[];
  yDomain: [number, number];
  yTickFormatter?: (value: number) => string;
  secondaryYDomain?: [number, number];
  secondaryYTickFormatter?: (value: number) => string;
}

interface QuarterlyTrendChartProps {
  config: QuarterlyTrendConfig;
}

export const QuarterlyTrendChart: React.FC<QuarterlyTrendChartProps> = ({ config }) => {
  const {
    unit,
    chartType,
    seriesLabels,
    data,
    yDomain,
    yTickFormatter,
    secondaryYDomain,
    secondaryYTickFormatter,
  } = config;

  const hasSecondaryAxis = Boolean(secondaryYDomain);
  const isDualSeries = chartType === "dualBar" || chartType === "barLine";

  return (
    <div className="w-full">
      {isDualSeries && seriesLabels && (
        <div className="flex flex-nowrap items-center justify-end gap-x-4 pb-1.5 text-sm font-medium text-slate-700 whitespace-nowrap">
          <span className="inline-flex items-center gap-1.5 shrink-0">
            <span
              className="w-2.5 h-2.5 inline-block shrink-0"
              style={{
                backgroundColor:
                  chartType === "barLine" ? "#94a3b8" : chartSeriesColors.tertiary,
              }}
            />
            <span>{seriesLabels[0]}</span>
          </span>
          <span className="inline-flex items-center gap-1.5 shrink-0">
            {chartType === "barLine" ? (
              <span className="relative inline-flex items-center justify-center w-3.5 h-2.5 shrink-0">
                <span
                  className="w-full h-[2px] block"
                  style={{ backgroundColor: chartSeriesColors.secondary }}
                />
                <span
                  className="absolute w-1.5 h-1.5 block"
                  style={{ backgroundColor: chartSeriesColors.secondary }}
                />
              </span>
            ) : (
              <span
                className="w-2.5 h-2.5 inline-block shrink-0"
                style={{ backgroundColor: chartSeriesColors.secondary }}
              />
            )}
            <span>{seriesLabels[1]}</span>
          </span>
        </div>
      )}
      <div className="w-full h-[180px] sm:h-[195px]">
        <ResponsiveContainer width="100%" height="100%">
          {chartType === "barLine" ? (
            <ComposedChart
              data={data}
              margin={{ top: 32, right: 6, left: 2, bottom: 4 }}
            >
              <CartesianGrid vertical={false} strokeDasharray="3 3" stroke={chartColors.grid} />
              <XAxis
                dataKey="quarter"
                interval={0}
                padding={{
                  left: data.length <= 2 ? 36 : 18,
                  right: data.length <= 2 ? 36 : 18,
                }}
                tick={{ ...chartAxisTick, fontWeight: 600, fontFamily: "var(--font-sans, sans-serif)" }}
                axisLine={{ stroke: chartColors.line }}
                tickLine={false}
              />
              <YAxis
                yAxisId="left"
                width={54}
                domain={yDomain}
                tickCount={4}
                tick={{ fill: "#475569", fontSize: 14, fontFamily: "var(--font-sans, sans-serif)" }}
                axisLine={false}
                tickLine={false}
                tickFormatter={yTickFormatter}
              />
              <YAxis
                yAxisId="right"
                orientation="right"
                width={52}
                domain={secondaryYDomain}
                tickCount={4}
                tick={{ fill: "#1e40af", fontSize: 14, fontFamily: "var(--font-sans, sans-serif)" }}
                axisLine={false}
                tickLine={false}
                tickFormatter={secondaryYTickFormatter}
              />
              <Tooltip
                cursor={{ fill: "rgba(241, 245, 249, 0.7)" }}
                contentStyle={chartTooltipStyle}
                itemStyle={chartTooltipItemStyle}
                labelFormatter={(label) => `${label}`}
                formatter={(val: any, name: any, item: any) => {
                  const isSecondary = name === "secondaryValue";
                  const display = isSecondary
                    ? item?.payload?.secondaryDisplayValue ?? val
                    : item?.payload?.displayValue ?? val;
                  const label = isSecondary
                    ? seriesLabels?.[1] ?? "指标二"
                    : seriesLabels?.[0] ?? "指标一";
                  return [`${display}`, label];
                }}
              />
              <Bar
                yAxisId="left"
                dataKey="value"
                fill="#cbd5e1"
                stroke="#94a3b8"
                strokeWidth={1}
                radius={chartBarRadius.standard}
                barSize={data.length <= 2 ? 42 : 36}
                isAnimationActive={false}
                label={({ x, y, width, index }: any) => {
                  const point = data[index];
                  if (!point || typeof x !== "number" || typeof y !== "number" || typeof width !== "number") {
                    return null;
                  }
                  return (
                    <text
                      x={x + width / 2}
                      y={y - 8}
                      textAnchor="middle"
                      fill="#334155"
                      fontSize={14}
                      fontWeight={700}
                      fontFamily="var(--font-sans, sans-serif)"
                      stroke="#ffffff"
                      strokeWidth={4}
                      paintOrder="stroke fill"
                      strokeLinejoin="round"
                    >
                      {point.displayValue}
                    </text>
                  );
                }}
              />
              <Line
                yAxisId="right"
                type="monotone"
                dataKey="secondaryValue"
                stroke={chartSeriesColors.secondary}
                strokeWidth={2.5}
                isAnimationActive={false}
                dot={(dotProps: any) => {
                  const { cx, cy, index } = dotProps;
                  if (typeof cx !== "number" || typeof cy !== "number") return null;
                  return (
                    <circle
                      key={`dot-${index}`}
                      cx={cx}
                      cy={cy}
                      r={5}
                      fill={chartSeriesColors.secondary}
                      stroke="#ffffff"
                      strokeWidth={2}
                    />
                  );
                }}
                activeDot={{ r: 6, fill: chartSeriesColors.secondary, stroke: "#ffffff", strokeWidth: 2 }}
                label={({ x, y, index }: any) => {
                  const point = data[index];
                  if (!point || typeof x !== "number" || typeof y !== "number") {
                    return null;
                  }
                  return (
                    <text
                      x={x}
                      y={y - 13}
                      textAnchor="middle"
                      fill="#1e40af"
                      fontSize={14}
                      fontWeight={700}
                      fontFamily="var(--font-sans, sans-serif)"
                      stroke="#ffffff"
                      strokeWidth={4}
                      paintOrder="stroke fill"
                      strokeLinejoin="round"
                    >
                      {point.secondaryDisplayValue}
                    </text>
                  );
                }}
              />
            </ComposedChart>
          ) : chartType === "dualBar" ? (
            <BarChart
              data={data}
              margin={{ top: 30, right: hasSecondaryAxis ? 4 : 14, left: 2, bottom: 4 }}
              barGap={6}
            >
              <CartesianGrid vertical={false} strokeDasharray="3 3" stroke={chartColors.grid} />
              <XAxis
                dataKey="quarter"
                interval={0}
                padding={{ left: 14, right: 14 }}
                tick={{ ...chartAxisTick, fontWeight: 600, fontFamily: "var(--font-sans, sans-serif)" }}
                axisLine={{ stroke: chartColors.line }}
                tickLine={false}
              />
              <YAxis
                yAxisId="left"
                width={50}
                domain={yDomain}
                tickCount={4}
                tick={{ fill: "#334155", fontSize: 14, fontFamily: "var(--font-sans, sans-serif)" }}
                axisLine={false}
                tickLine={false}
                tickFormatter={yTickFormatter}
              />
              {hasSecondaryAxis && (
                <YAxis
                  yAxisId="right"
                  orientation="right"
                  width={50}
                  domain={secondaryYDomain}
                  tickCount={4}
                  tick={{ fill: "#1e40af", fontSize: 14, fontFamily: "var(--font-sans, sans-serif)" }}
                  axisLine={false}
                  tickLine={false}
                  tickFormatter={secondaryYTickFormatter}
                />
              )}
              <Tooltip
                cursor={{ fill: "rgba(241, 245, 249, 0.7)" }}
                contentStyle={chartTooltipStyle}
                itemStyle={chartTooltipItemStyle}
                labelFormatter={(label) => `${label}`}
                formatter={(val: any, name: any, item: any) => {
                  const isSecondary = name === "secondaryValue";
                  const display = isSecondary
                    ? item?.payload?.secondaryDisplayValue ?? val
                    : item?.payload?.displayValue ?? val;
                  const label = isSecondary
                    ? seriesLabels?.[1] ?? "指标二"
                    : seriesLabels?.[0] ?? "指标一";
                  return [`${display}`, label];
                }}
              />
              <Bar
                yAxisId="left"
                dataKey="value"
                fill={chartSeriesColors.tertiary}
                radius={chartBarRadius.standard}
                barSize={22}
                isAnimationActive={false}
                label={({ x, y, width, index }: any) => {
                  const point = data[index];
                  if (!point || typeof x !== "number" || typeof y !== "number" || typeof width !== "number") {
                    return null;
                  }
                  return (
                    <text
                      x={x + width / 2}
                      y={y - 8}
                      textAnchor="middle"
                      fill="#334155"
                      fontSize={14}
                      fontWeight={700}
                      fontFamily="var(--font-sans, sans-serif)"
                      stroke="#ffffff"
                      strokeWidth={4}
                      paintOrder="stroke fill"
                      strokeLinejoin="round"
                    >
                      {point.displayValue}
                    </text>
                  );
                }}
              />
              <Bar
                yAxisId={hasSecondaryAxis ? "right" : "left"}
                dataKey="secondaryValue"
                fill={chartSeriesColors.secondary}
                radius={chartBarRadius.standard}
                barSize={22}
                isAnimationActive={false}
                label={({ x, y, width, index }: any) => {
                  const point = data[index];
                  if (!point || typeof x !== "number" || typeof y !== "number" || typeof width !== "number") {
                    return null;
                  }
                  return (
                    <text
                      x={x + width / 2}
                      y={y - 8}
                      textAnchor="middle"
                      fill="#1e40af"
                      fontSize={14}
                      fontWeight={700}
                      fontFamily="var(--font-sans, sans-serif)"
                      stroke="#ffffff"
                      strokeWidth={4}
                      paintOrder="stroke fill"
                      strokeLinejoin="round"
                    >
                      {point.secondaryDisplayValue}
                    </text>
                  );
                }}
              />
            </BarChart>
          ) : chartType === "bar" ? (
            <BarChart
              data={data}
              margin={{ top: 30, right: 18, left: 2, bottom: 4 }}
            >
              <CartesianGrid vertical={false} strokeDasharray="3 3" stroke={chartColors.grid} />
              <XAxis
                dataKey="quarter"
                interval={0}
                padding={{ left: 16, right: 16 }}
                tick={{ ...chartAxisTick, fontWeight: 600, fontFamily: "var(--font-sans, sans-serif)" }}
                axisLine={{ stroke: chartColors.line }}
                tickLine={false}
              />
              <YAxis
                width={54}
                domain={yDomain}
                tickCount={4}
                tick={{ fill: "#334155", fontSize: 14, fontFamily: "var(--font-sans, sans-serif)" }}
                axisLine={false}
                tickLine={false}
                tickFormatter={yTickFormatter}
              />
              <Tooltip
                cursor={{ fill: "rgba(241, 245, 249, 0.7)" }}
                contentStyle={chartTooltipStyle}
                itemStyle={chartTooltipItemStyle}
                labelFormatter={(label) => `${label}`}
                formatter={(_val: any, _name: any, item: any) => [
                  `${item?.payload?.displayValue ?? _val}`,
                  `统计数值（${unit}）`,
                ]}
              />
              <Bar
                dataKey="value"
                radius={chartBarRadius.standard}
                barSize={38}
                isAnimationActive={false}
                label={({ x, y, width, index }: any) => {
                  const point = data[index];
                  if (!point || typeof x !== "number" || typeof y !== "number" || typeof width !== "number") {
                    return null;
                  }
                  return (
                    <text
                      x={x + width / 2}
                      y={y - 9}
                      textAnchor="middle"
                      fill="#0f172a"
                      fontSize={14}
                      fontWeight={700}
                      fontFamily="var(--font-sans, sans-serif)"
                      stroke="#ffffff"
                      strokeWidth={4}
                      paintOrder="stroke fill"
                      strokeLinejoin="round"
                    >
                      {point.displayValue}
                    </text>
                  );
                }}
              >
                {data.map((_entry, idx) => (
                  <Cell
                    key={`cell-${idx}`}
                    fill={chartSeriesColors.secondary}
                  />
                ))}
              </Bar>
            </BarChart>
          ) : (
            <LineChart
              data={data}
              margin={{ top: 32, right: 26, left: 4, bottom: 4 }}
            >
              <CartesianGrid vertical={false} strokeDasharray="3 3" stroke={chartColors.grid} />
              <XAxis
                dataKey="quarter"
                interval={0}
                padding={{ left: 26, right: 26 }}
                tick={{ ...chartAxisTick, fontWeight: 600, fontFamily: "var(--font-sans, sans-serif)" }}
                axisLine={{ stroke: chartColors.line }}
                tickLine={false}
              />
              <YAxis
                width={54}
                domain={yDomain}
                tickCount={4}
                tick={{ fill: "#334155", fontSize: 14, fontFamily: "var(--font-sans, sans-serif)" }}
                axisLine={false}
                tickLine={false}
                tickFormatter={yTickFormatter}
              />
              <Tooltip
                contentStyle={chartTooltipStyle}
                itemStyle={chartTooltipItemStyle}
                labelFormatter={(label) => `${label}`}
                formatter={(_val: any, _name: any, item: any) => [
                  `${item?.payload?.displayValue ?? _val}`,
                  `统计数值（${unit}）`,
                ]}
              />
              <Line
                type="monotone"
                dataKey="value"
                stroke={chartSeriesColors.secondary}
                strokeWidth={2.5}
                isAnimationActive={false}
                dot={(dotProps: any) => {
                  const { cx, cy, index } = dotProps;
                  if (typeof cx !== "number" || typeof cy !== "number") return null;
                  return (
                    <circle
                      key={`dot-${index}`}
                      cx={cx}
                      cy={cy}
                      r={5}
                      fill={chartSeriesColors.secondary}
                      stroke="#ffffff"
                      strokeWidth={2}
                    />
                  );
                }}
                activeDot={{ r: 6, fill: chartSeriesColors.secondary, stroke: "#ffffff", strokeWidth: 2 }}
                label={({ x, y, index }: any) => {
                  const point = data[index];
                  if (!point || typeof x !== "number" || typeof y !== "number") {
                    return null;
                  }
                  return (
                    <text
                      x={x}
                      y={y - 13}
                      textAnchor="middle"
                      fill="#0f172a"
                      fontSize={14}
                      fontWeight={700}
                      fontFamily="var(--font-sans, sans-serif)"
                      stroke="#ffffff"
                      strokeWidth={4}
                      paintOrder="stroke fill"
                      strokeLinejoin="round"
                    >
                      {point.displayValue}
                    </text>
                  );
                }}
              />
            </LineChart>
          )}
        </ResponsiveContainer>
      </div>
    </div>
  );
};
