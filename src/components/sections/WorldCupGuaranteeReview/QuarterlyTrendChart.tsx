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
  isTarget?: boolean;
}

export interface QuarterlyTrendConfig {
  unit: string;
  chartType: "bar" | "line" | "barLine";
  seriesLabels?: [string, string];
  data: QuarterlyPoint[];
  yDomain: [number, number];
  yTickFormatter?: (value: number) => string;
  secondaryYDomain?: [number, number];
  secondaryYTickFormatter?: (value: number) => string;
}

interface QuarterlyTrendChartProps {
  config: QuarterlyTrendConfig;
  heightClass?: string;
}

export const QuarterlyTrendChart: React.FC<QuarterlyTrendChartProps> = ({
  config,
  heightClass = "h-[180px] sm:h-[195px]",
}) => {
  const {
    unit,
    chartType,
    seriesLabels,
    data,
    yDomain,
    secondaryYDomain,
  } = config;
  const hasTarget = data.some((d) => d.isTarget);

  return (
    <div className="w-full">
      {chartType === "barLine" && seriesLabels && (
        <div className="flex flex-wrap items-center justify-end gap-x-4 gap-y-1 pb-1 text-xs sm:text-[13px] font-medium text-[#57534e]">
          <span className="inline-flex items-center gap-1.5 shrink-0">
            <span className="w-2.5 h-2.5 inline-block shrink-0 bg-[#cfcbc2]" />
            <span>{seriesLabels[0]}</span>
          </span>
          <span className="inline-flex items-center gap-1.5 shrink-0">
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
            <span>{seriesLabels[1]}</span>
          </span>
          {hasTarget && (
            <span className="inline-flex items-center gap-1.5 shrink-0 text-[#0f766e]">
              <span className="w-2.5 h-2.5 inline-block shrink-0 border-[1.5px] border-dashed border-[#0f766e] bg-[#faf9f6]" />
              <span>虚框为目标口径</span>
            </span>
          )}
        </div>
      )}
      <div className={`w-full ${heightClass}`}>
        <ResponsiveContainer width="100%" height="100%">
          {chartType === "barLine" ? (
            <ComposedChart
              data={data}
              margin={{ top: 32, right: 28, left: 28, bottom: 4 }}
            >
              <CartesianGrid vertical={false} strokeDasharray="3 3" stroke={chartColors.grid} />
              <XAxis
                dataKey="quarter"
                interval={0}
                padding={{
                  left: data.length <= 2 ? 42 : 20,
                  right: data.length <= 2 ? 42 : 20,
                }}
                tick={{ ...chartAxisTick, fontWeight: 600, fontFamily: "var(--font-sans, sans-serif)" }}
                axisLine={{ stroke: chartColors.line }}
                tickLine={false}
              />
              <YAxis
                yAxisId="left"
                hide
                domain={yDomain}
              />
              <YAxis
                yAxisId="right"
                orientation="right"
                hide
                domain={secondaryYDomain}
              />
              <Tooltip
                cursor={{ fill: "rgba(243, 241, 236, 0.7)" }}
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
                fill="#cfcbc2"
                radius={chartBarRadius.standard}
                barSize={data.length <= 2 ? 42 : 36}
                isAnimationActive={false}
                label={({ x, y, width, index }: any) => {
                  const point = data[index];
                  if (!point || typeof x !== "number" || typeof y !== "number" || typeof width !== "number") {
                    return null;
                  }
                  const isLast = index === data.length - 1;
                  return (
                    <text
                      x={x + width / 2}
                      y={y - 8}
                      textAnchor="middle"
                      fill={point.isTarget ? "#0f766e" : isLast ? "#141413" : "#57534e"}
                      fontSize={13.5}
                      fontWeight={point.isTarget || isLast ? 700 : 600}
                      fontFamily="var(--font-sans, sans-serif)"
                      stroke="#faf9f6"
                      strokeWidth={4}
                      paintOrder="stroke fill"
                      strokeLinejoin="round"
                    >
                      {point.displayValue}
                    </text>
                  );
                }}
              >
                {data.map((entry, idx) => (
                  <Cell
                    key={`barline-cell-${idx}`}
                    fill={entry.isTarget ? "#faf9f6" : "#cfcbc2"}
                    stroke={entry.isTarget ? "#0f766e" : "none"}
                    strokeWidth={entry.isTarget ? 1.8 : 0}
                    strokeDasharray={entry.isTarget ? "4 2" : undefined}
                  />
                ))}
              </Bar>
              <Line
                yAxisId="right"
                type="monotone"
                dataKey="secondaryValue"
                stroke={chartSeriesColors.secondary}
                strokeWidth={2.5}
                isAnimationActive={false}
                dot={(dotProps: any) => {
                  const { cx, cy, index, payload } = dotProps;
                  if (typeof cx !== "number" || typeof cy !== "number") return null;
                  const isTgt = Boolean(payload?.isTarget);
                  return (
                    <circle
                      key={`dot-${index}`}
                      cx={cx}
                      cy={cy}
                      r={5}
                      fill={isTgt ? "#0f766e" : chartSeriesColors.secondary}
                      stroke="#faf9f6"
                      strokeWidth={2}
                    />
                  );
                }}
                activeDot={{ r: 6, fill: chartSeriesColors.secondary, stroke: "#faf9f6", strokeWidth: 2 }}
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
                      fill={point.isTarget ? "#0f766e" : "#1b3b82"}
                      fontSize={14}
                      fontWeight={700}
                      fontFamily="var(--font-sans, sans-serif)"
                      stroke="#faf9f6"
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
          ) : chartType === "bar" ? (
            <BarChart
              data={data}
              margin={{ top: 30, right: 20, left: 20, bottom: 4 }}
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
                hide
                domain={yDomain}
              />
              <Tooltip
                cursor={{ fill: "rgba(243, 241, 236, 0.7)" }}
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
                fill="#cfcbc2"
                radius={chartBarRadius.standard}
                barSize={38}
                isAnimationActive={false}
                label={({ x, y, width, index }: any) => {
                  const point = data[index];
                  if (!point || typeof x !== "number" || typeof y !== "number" || typeof width !== "number") {
                    return null;
                  }
                  const isLast = index === data.length - 1;
                  return (
                    <text
                      x={x + width / 2}
                      y={y - 9}
                      textAnchor="middle"
                      fill={isLast ? "#1b3b82" : "#57534e"}
                      fontSize={13.5}
                      fontWeight={isLast ? 700 : 600}
                      fontFamily="var(--font-sans, sans-serif)"
                      stroke="#faf9f6"
                      strokeWidth={4}
                      paintOrder="stroke fill"
                      strokeLinejoin="round"
                    >
                      {point.displayValue}
                    </text>
                  );
                }}
              >
                {data.map((_, idx) => (
                  <Cell
                    key={`bar-cell-${idx}`}
                    fill={idx === data.length - 1 ? chartSeriesColors.secondary : "#cfcbc2"}
                  />
                ))}
              </Bar>
            </BarChart>
          ) : (
            <LineChart
              data={data}
              margin={{ top: 32, right: 32, left: 32, bottom: 4 }}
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
                hide
                domain={yDomain}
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
                  const isLast = index === data.length - 1;
                  return (
                    <circle
                      key={`dot-${index}`}
                      cx={cx}
                      cy={cy}
                      r={isLast ? 5.5 : 4.5}
                      fill={isLast ? chartSeriesColors.secondary : "#faf9f6"}
                      stroke={chartSeriesColors.secondary}
                      strokeWidth={2}
                    />
                  );
                }}
                activeDot={{ r: 6, fill: chartSeriesColors.secondary, stroke: "#faf9f6", strokeWidth: 2 }}
                label={({ x, y, index }: any) => {
                  const point = data[index];
                  if (!point || typeof x !== "number" || typeof y !== "number") {
                    return null;
                  }
                  const isLast = index === data.length - 1;
                  return (
                    <text
                      x={x}
                      y={y - 13}
                      textAnchor="middle"
                      fill={isLast ? "#1b3b82" : "#292524"}
                      fontSize={13.5}
                      fontWeight={isLast ? 700 : 600}
                      fontFamily="var(--font-sans, sans-serif)"
                      stroke="#faf9f6"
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
