import React from "react";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  LineChart,
  Line,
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
  chartType: "bar" | "line" | "barLine" | "groupedBar" | "splitDual";
  seriesLabel?: string;
  seriesLabels?: [string, string];
  /** Optional explicit units for each series when splitDual renders two aligned single-axis panels */
  seriesUnits?: [string, string];
  data: QuarterlyPoint[];
  yDomain: [number, number];
  yTickFormatter?: (value: number) => string;
  secondaryYDomain?: [number, number];
  secondaryYTickFormatter?: (value: number) => string;
  /** Optional inline scope/caveat shown directly in the chart header */
  caveat?: string;
}

interface QuarterlyTrendChartProps {
  config: QuarterlyTrendConfig;
  heightClass?: string;
}

const renderLabelText = (
  x: number,
  y: number,
  text: string,
  fill: string,
  fontWeight: number,
  fontSize = 13
) => (
  <text
    x={x}
    y={y}
    textAnchor="middle"
    fill={fill}
    fontSize={fontSize}
    fontWeight={fontWeight}
    fontFamily="var(--font-sans, sans-serif)"
    stroke="#faf9f6"
    strokeWidth={4}
    paintOrder="stroke fill"
    strokeLinejoin="round"
  >
    {text}
  </text>
);

export const QuarterlyTrendChart: React.FC<QuarterlyTrendChartProps> = ({
  config,
  heightClass = "h-[180px] sm:h-[195px]",
}) => {
  const {
    unit,
    chartType,
    seriesLabel,
    seriesLabels,
    seriesUnits,
    data,
    yDomain,
    yTickFormatter,
    secondaryYDomain,
    secondaryYTickFormatter,
    caveat,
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
          fontSize={12.5}
          fontWeight={note ? 700 : 600}
          fontFamily="var(--font-sans, sans-serif)"
        >
          {label}
        </text>
        {note && (
          <text
            x={0}
            y={0}
            dy={28}
            textAnchor="middle"
            fill="#1b3b82"
            fontSize={11.5}
            fontWeight={600}
            fontFamily="var(--font-sans, sans-serif)"
          >
            {note}
          </text>
        )}
      </g>
    );
  };

  /* 1. splitDual / barLine: Always split into two honest single-axis aligned small-multiples (no dual-axis distortion) */
  if ((chartType === "splitDual" || chartType === "barLine") && seriesLabels) {
    const unit0 = seriesUnits?.[0] ?? unit;
    const unit1 = seriesUnits?.[1] ?? unit;
    const leftDomain: [number, number] = [Math.max(0, yDomain[0]), yDomain[1]];
    const rightDomain: [number, number] = secondaryYDomain
      ? [Math.max(0, secondaryYDomain[0]), secondaryYDomain[1]]
      : [0, 100];

    return (
      <div className="w-full space-y-2.5">
        {caveat && (
          <div className="text-[12.5px] font-medium text-[#9a3412] flex items-center gap-1.5">
            <span className="inline-block w-1.5 h-1.5 bg-[#9a3412] shrink-0" aria-hidden="true" />
            <span>{caveat}</span>
          </div>
        )}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5 items-stretch">
          {/* 左小图：系列一（独立单轴、0 起点或合理正区间，不隐藏刻度） */}
          <div className="min-w-0 flex flex-col gap-1.5">
            <div className="flex items-baseline justify-between gap-2 text-[13px] text-[#292524] leading-none">
              <span className="inline-flex items-center gap-1.5 font-semibold">
                <span className="w-2.5 h-2.5 bg-[#6e675e] inline-block shrink-0" aria-hidden="true" />
                <span>{seriesLabels[0]}</span>
              </span>
              <span className="text-[12px] text-[#4f4a45] tabular-nums">{unit0}</span>
            </div>
            <div className={`w-full ${heightClass}`}>
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={data}
                  margin={{ top: 24, right: 8, left: 0, bottom: hasNote ? 18 : 2 }}
                >
                  <CartesianGrid vertical={false} strokeDasharray="3 3" stroke={chartColors.grid} />
                  <XAxis
                    dataKey="quarter"
                    interval={0}
                    padding={{ left: 6, right: 6 }}
                    tick={
                      hasNote
                        ? renderXAxisTick
                        : {
                            ...chartAxisTick,
                            fontSize: 12.5,
                            fontWeight: 600,
                            fontFamily: "var(--font-sans, sans-serif)",
                          }
                    }
                    axisLine={{ stroke: chartColors.line }}
                    tickLine={false}
                  />
                  <YAxis
                    width={42}
                    domain={leftDomain}
                    tickFormatter={yTickFormatter}
                    tickCount={4}
                    tick={{ fontSize: 11.5, fill: "#6e675e", fontFamily: "var(--font-sans, sans-serif)" }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <Tooltip
                    cursor={{ fill: "rgba(239, 236, 228, 0.7)" }}
                    contentStyle={chartTooltipStyle}
                    itemStyle={chartTooltipItemStyle}
                    labelFormatter={(label) => {
                      const note = noteByQuarter.get(String(label));
                      return note ? `${label}（${note}）` : `${label}`;
                    }}
                    formatter={(_val: any, _name: any, item: any) => [
                      `${item?.payload?.displayValue ?? _val}`,
                      seriesLabels[0],
                    ]}
                  />
                  <Bar
                    dataKey="value"
                    radius={chartBarRadius.standard}
                    barSize={28}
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
                      return renderLabelText(
                        x + width / 2,
                        y - 7,
                        point.displayValue,
                        point.isTarget ? "#0f766e" : isLast ? "#141413" : "#423e3a",
                        point.isTarget || isLast ? 700 : 600,
                        12
                      );
                    }}
                  >
                    {data.map((entry, idx) => (
                      <Cell
                        key={`split-bar-${idx}`}
                        fill={
                          entry.isTarget
                            ? "#faf9f6"
                            : entry.note
                              ? "#9a3412"
                              : idx === data.length - 1
                                ? "#141413"
                                : "#bfb7a8"
                        }
                        stroke={entry.isTarget ? "#0f766e" : "none"}
                        strokeWidth={entry.isTarget ? 1.8 : 0}
                        strokeDasharray={entry.isTarget ? "4 2" : undefined}
                      />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* 右小图：系列二（独立单轴、显示真实刻度，彻底杜绝双轴错觉） */}
          <div className="min-w-0 flex flex-col gap-1.5 sm:pl-4 sm:border-l sm:border-[#e5dfd4]">
            <div className="flex items-baseline justify-between gap-2 text-[13px] text-[#1b3b82] leading-none">
              <span className="inline-flex items-center gap-1.5 font-semibold">
                <span className="w-3 h-0.5 bg-[#1b3b82] inline-block shrink-0 relative" aria-hidden="true">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#1b3b82] absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2" />
                </span>
                <span>{seriesLabels[1]}</span>
              </span>
              <span className="text-[12px] text-[#4f4a45] tabular-nums">{unit1}</span>
            </div>
            <div className={`w-full ${heightClass}`}>
              <ResponsiveContainer width="100%" height="100%">
                <LineChart
                  data={data}
                  margin={{ top: 24, right: 14, left: 0, bottom: hasNote ? 18 : 2 }}
                >
                  <CartesianGrid vertical={false} strokeDasharray="3 3" stroke={chartColors.grid} />
                  <XAxis
                    dataKey="quarter"
                    interval={0}
                    padding={{ left: 16, right: 16 }}
                    tick={
                      hasNote
                        ? renderXAxisTick
                        : {
                            ...chartAxisTick,
                            fontSize: 12.5,
                            fontWeight: 600,
                            fontFamily: "var(--font-sans, sans-serif)",
                          }
                    }
                    axisLine={{ stroke: chartColors.line }}
                    tickLine={false}
                  />
                  <YAxis
                    width={46}
                    domain={rightDomain}
                    tickFormatter={secondaryYTickFormatter}
                    tickCount={4}
                    tick={{ fontSize: 11.5, fill: "#6e675e", fontFamily: "var(--font-sans, sans-serif)" }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <Tooltip
                    contentStyle={chartTooltipStyle}
                    itemStyle={chartTooltipItemStyle}
                    labelFormatter={(label) => {
                      const note = noteByQuarter.get(String(label));
                      return note ? `${label}（${note}）` : `${label}`;
                    }}
                    formatter={(_val: any, _name: any, item: any) => [
                      `${item?.payload?.secondaryDisplayValue ?? _val}`,
                      seriesLabels[1],
                    ]}
                  />
                  <Line
                    type="linear"
                    dataKey="secondaryValue"
                    stroke={chartSeriesColors.secondary}
                    strokeWidth={2.4}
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
                      const isLast = index === data.length - 1;
                      const isTgt = Boolean(payload?.isTarget);
                      return (
                        <circle
                          key={`split-dot-${index}`}
                          cx={cx}
                          cy={cy}
                          r={isLast ? 5 : 4}
                          fill={isTgt ? "#0f766e" : isLast ? chartSeriesColors.secondary : "#faf9f6"}
                          stroke={isTgt ? "#0f766e" : chartSeriesColors.secondary}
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
                      const isLast = index === data.length - 1;
                      return renderLabelText(
                        x,
                        y - 11,
                        point.secondaryDisplayValue,
                        point.isTarget ? "#0f766e" : isLast ? "#1b3b82" : "#292524",
                        isLast ? 700 : 600,
                        12
                      );
                    }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      </div>
    );
  }

  /* 2. groupedBar: Same-unit two-series comparison sharing ONE honest Y axis */
  if (chartType === "groupedBar" && seriesLabels) {
    return (
      <div className="w-full">
        <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 mb-2 text-[13.5px] text-[#423e3a] leading-none">
          <div className="flex flex-wrap items-center gap-3.5">
            <span className="inline-flex items-center gap-1.5 font-medium">
              <span className="w-2.5 h-2.5 bg-[#1b3b82] inline-block shrink-0" aria-hidden="true" />
              <span>{seriesLabels[0]}</span>
            </span>
            <span className="inline-flex items-center gap-1.5 font-medium text-[#9a3412]">
              <span className="w-2.5 h-2.5 bg-[#c25e2b] inline-block shrink-0" aria-hidden="true" />
              <span>{seriesLabels[1]}</span>
            </span>
          </div>
          <span className="text-[12.5px] text-[#4f4a45] tabular-nums">共轴单位：{unit}</span>
        </div>
        <div className={`w-full ${heightClass}`}>
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={data}
              margin={{ top: 26, right: 12, left: 0, bottom: 2 }}
              barGap={4}
            >
              <CartesianGrid vertical={false} strokeDasharray="3 3" stroke={chartColors.grid} />
              <XAxis
                dataKey="quarter"
                interval={0}
                tick={{ ...chartAxisTick, fontSize: 13, fontWeight: 600, fontFamily: "var(--font-sans, sans-serif)" }}
                axisLine={{ stroke: chartColors.line }}
                tickLine={false}
              />
              <YAxis
                width={40}
                domain={[0, yDomain[1]]}
                tickFormatter={yTickFormatter}
                tickCount={4}
                tick={{ fontSize: 12, fill: "#6e675e", fontFamily: "var(--font-sans, sans-serif)" }}
                axisLine={false}
                tickLine={false}
              />
              <Tooltip
                cursor={{ fill: "rgba(239, 236, 228, 0.7)" }}
                contentStyle={chartTooltipStyle}
                itemStyle={chartTooltipItemStyle}
                formatter={(val: any, name: any, item: any) => {
                  const isSec = name === "secondaryValue";
                  return [
                    isSec
                      ? item?.payload?.secondaryDisplayValue ?? `${val}${unit}`
                      : item?.payload?.displayValue ?? `${val}${unit}`,
                    isSec ? seriesLabels[1] : seriesLabels[0],
                  ];
                }}
              />
              <Bar
                dataKey="value"
                fill="#1b3b82"
                radius={chartBarRadius.standard}
                barSize={24}
                isAnimationActive={false}
                label={({ x, y, width, index }: any) => {
                  const point = data[index];
                  if (!point || typeof x !== "number" || typeof y !== "number" || typeof width !== "number") return null;
                  return renderLabelText(x + width / 2, y - 6, point.displayValue, "#1b3b82", 700, 11.5);
                }}
              />
              <Bar
                dataKey="secondaryValue"
                fill="#c25e2b"
                radius={chartBarRadius.standard}
                barSize={24}
                isAnimationActive={false}
                label={({ x, y, width, index }: any) => {
                  const point = data[index];
                  if (!point || !point.secondaryDisplayValue || typeof x !== "number" || typeof y !== "number" || typeof width !== "number") return null;
                  return renderLabelText(x + width / 2, y - 6, point.secondaryDisplayValue, "#9a3412", 700, 11.5);
                }}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    );
  }

  /* 3. Single-series bar or line chart with visible Y-axis ticks & scope caveat */
  return (
    <div className="w-full">
      <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 mb-2 text-[13.5px] text-[#423e3a] leading-none">
        <div className="flex items-center gap-3">
          <span className="inline-flex items-center gap-1.5 font-medium">
            <span className="w-2.5 h-2.5 bg-[#bfb7a8] inline-block shrink-0" aria-hidden="true" />
            <span>{seriesLabel ?? unit}</span>
          </span>
        </div>
        {caveat && (
          <span className="text-[12px] font-medium text-[#4f4a45] tabular-nums">{caveat}</span>
        )}
      </div>
      <div className={`w-full ${heightClass}`}>
        <ResponsiveContainer width="100%" height="100%">
          {chartType === "bar" ? (
            <BarChart
              data={data}
              margin={{ top: 26, right: 10, left: 0, bottom: 2 }}
            >
              <CartesianGrid vertical={false} strokeDasharray="3 3" stroke={chartColors.grid} />
              <XAxis
                dataKey="quarter"
                interval={0}
                padding={{ left: 8, right: 8 }}
                tick={{ ...chartAxisTick, fontSize: 12.5, fontWeight: 600, fontFamily: "var(--font-sans, sans-serif)" }}
                axisLine={{ stroke: chartColors.line }}
                tickLine={false}
              />
              <YAxis
                width={46}
                domain={[0, yDomain[1]]}
                tickFormatter={yTickFormatter ?? ((v: number) => (v >= 1000 ? `${(v / 1000).toFixed(0)}k` : `${v}`))}
                tickCount={4}
                tick={{ fontSize: 11.5, fill: "#6e675e", fontFamily: "var(--font-sans, sans-serif)" }}
                axisLine={false}
                tickLine={false}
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
                  return renderLabelText(
                    x + width / 2,
                    y - 8,
                    point.displayValue,
                    isLast ? "#1b3b82" : "#423e3a",
                    isLast ? 700 : 600,
                    12.5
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
              margin={{ top: 26, right: 16, left: 0, bottom: 2 }}
            >
              <CartesianGrid vertical={false} strokeDasharray="3 3" stroke={chartColors.grid} />
              <XAxis
                dataKey="quarter"
                interval={0}
                padding={{ left: 16, right: 16 }}
                tick={{ ...chartAxisTick, fontSize: 12.5, fontWeight: 600, fontFamily: "var(--font-sans, sans-serif)" }}
                axisLine={{ stroke: chartColors.line }}
                tickLine={false}
              />
              <YAxis
                width={44}
                domain={yDomain}
                tickFormatter={yTickFormatter}
                tickCount={4}
                tick={{ fontSize: 11.5, fill: "#6e675e", fontFamily: "var(--font-sans, sans-serif)" }}
                axisLine={false}
                tickLine={false}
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
                type="linear"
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
                  return renderLabelText(
                    x,
                    y - 12,
                    point.displayValue,
                    isLast ? "#1b3b82" : "#292524",
                    isLast ? 700 : 600,
                    12.5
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
