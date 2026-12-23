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
  value: number | null;
  displayValue: string;
  secondaryValue?: number | null;
  secondaryDisplayValue?: string;
  secondaryLabelPos?: "top" | "bottom";
  isTarget?: boolean;
  note?: string;
}

export interface QuarterlyTrendConfig {
  unit: string;
  chartType: "bar" | "line" | "barLine";
  seriesLabel?: string;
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
    seriesLabel,
    seriesLabels,
    data,
    yDomain,
    secondaryYDomain,
  } = config;

  const hasNote = data.some((d) => Boolean(d.note));
  const noteByQuarter = new Map(
    data.filter((d) => d.note).map((d) => [d.quarter, d.note as string])
  );

  const renderXAxisTick = ({ x, y, payload }: any) => {
    const label = payload?.value as string;
    const note = noteByQuarter.get(label);
    return (
      <g transform={`translate(${x},${y})`}>
        <text
          x={0}
          y={0}
          dy={13}
          textAnchor="middle"
          fill={note ? "#1b3b82" : chartAxisTick.fill}
          fontSize={chartAxisTick.fontSize}
          fontWeight={note ? 700 : 600}
          fontFamily="var(--font-sans, sans-serif)"
        >
          {label}
        </text>
        {note && (
          <text
            x={0}
            y={0}
            dy={29}
            textAnchor="middle"
            fill="#1b3b82"
            fontSize={12.5}
            fontWeight={600}
            fontFamily="var(--font-sans, sans-serif)"
          >
            {note}
          </text>
        )}
      </g>
    );
  };

  return (
    <div className="w-full">
      <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 mb-2 text-[14px] text-[#423e3a] leading-none">
        {chartType === "barLine" && seriesLabels ? (
          <div className="flex items-center gap-3.5">
            <span className="inline-flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 bg-[#bfb7a8] inline-block shrink-0" aria-hidden="true" />
              <span>{seriesLabels[0]}</span>
            </span>
            <span className="inline-flex items-center gap-1.5 text-[#1b3b82] font-medium">
              <span className="w-2.5 h-0.5 bg-[#1b3b82] inline-block shrink-0 relative" aria-hidden="true">
                <span className="w-1.5 h-1.5 rounded-full bg-[#1b3b82] absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2" />
              </span>
              <span>{seriesLabels[1]}</span>
            </span>
          </div>
        ) : (
          <div className="flex items-center gap-3">
            <span className="inline-flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 bg-[#bfb7a8] inline-block shrink-0" aria-hidden="true" />
              <span>{seriesLabel ?? unit}</span>
            </span>
          </div>
        )}
      </div>
      <div className={`w-full ${heightClass}`}>
        <ResponsiveContainer width="100%" height="100%">
          {chartType === "barLine" ? (
            <ComposedChart
              data={data}
              margin={{ top: 28, right: 12, left: 6, bottom: hasNote ? 18 : 2 }}
            >
              <CartesianGrid vertical={false} strokeDasharray="3 3" stroke={chartColors.grid} />
              <XAxis
                dataKey="quarter"
                interval={0}
                padding={{
                  left: data.length <= 2 ? 32 : 10,
                  right: data.length <= 2 ? 32 : 10,
                }}
                tick={hasNote ? renderXAxisTick : { ...chartAxisTick, fontWeight: 600, fontFamily: "var(--font-sans, sans-serif)" }}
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
                cursor={{ fill: "rgba(239, 236, 228, 0.7)" }}
                contentStyle={chartTooltipStyle}
                itemStyle={chartTooltipItemStyle}
                labelFormatter={(label) => {
                  const note = noteByQuarter.get(String(label));
                  return note ? `${label}（${note}）` : `${label}`;
                }}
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
                fill="#bfb7a8"
                radius={chartBarRadius.standard}
                barSize={34}
                isAnimationActive={false}
                label={({ x, y, width, index }: any) => {
                  const point = data[index];
                  if (
                    !point ||
                    point.value === null ||
                    !point.displayValue ||
                    typeof x !== "number" ||
                    typeof y !== "number" ||
                    typeof width !== "number"
                  ) {
                    return null;
                  }
                  const isLast = index === data.length - 1;
                  return (
                    <text
                      x={x + width / 2}
                      y={y - 8}
                      textAnchor="middle"
                      fill={point.isTarget ? "#0f766e" : isLast ? "#141413" : "#423e3a"}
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
                    fill={entry.isTarget ? "#faf9f6" : entry.note ? "#6e675e" : "#bfb7a8"}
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
                connectNulls
                isAnimationActive={false}
                dot={(dotProps: any) => {
                  const { cx, cy, index, payload } = dotProps;
                  if (
                    typeof cx !== "number" ||
                    typeof cy !== "number" ||
                    payload?.secondaryValue === null ||
                    payload?.secondaryValue === undefined
                  ) {
                    return null;
                  }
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
                  if (
                    !point ||
                    point.secondaryValue === null ||
                    point.secondaryValue === undefined ||
                    !point.secondaryDisplayValue ||
                    typeof x !== "number" ||
                    typeof y !== "number"
                  ) {
                    return null;
                  }
                  const isBottom = point.secondaryLabelPos === "bottom";
                  return (
                    <text
                      x={x}
                      y={isBottom ? y + 18 : y - 12}
                      textAnchor="middle"
                      fill={point.isTarget ? "#0f766e" : "#1b3b82"}
                      fontSize={13.5}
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
              margin={{ top: 28, right: 12, left: 6, bottom: 2 }}
            >
              <CartesianGrid vertical={false} strokeDasharray="3 3" stroke={chartColors.grid} />
              <XAxis
                dataKey="quarter"
                interval={0}
                padding={{ left: 10, right: 10 }}
                tick={{ ...chartAxisTick, fontWeight: 600, fontFamily: "var(--font-sans, sans-serif)" }}
                axisLine={{ stroke: chartColors.line }}
                tickLine={false}
              />
              <YAxis
                hide
                domain={yDomain}
              />
              <Tooltip
                cursor={{ fill: "rgba(239, 236, 228, 0.7)" }}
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
                fill="#bfb7a8"
                radius={chartBarRadius.standard}
                barSize={34}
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
                      fill={isLast ? "#1b3b82" : "#423e3a"}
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
                    fill={idx === data.length - 1 ? chartSeriesColors.secondary : "#bfb7a8"}
                  />
                ))}
              </Bar>
            </BarChart>
          ) : (
            <LineChart
              data={data}
              margin={{ top: 28, right: 20, left: 16, bottom: 2 }}
            >
              <CartesianGrid vertical={false} strokeDasharray="3 3" stroke={chartColors.grid} />
              <XAxis
                dataKey="quarter"
                interval={0}
                padding={{ left: 18, right: 18 }}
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
