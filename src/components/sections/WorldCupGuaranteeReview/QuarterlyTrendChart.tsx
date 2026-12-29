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
  Customized,
  usePlotArea,
  useXAxisScale,
  useYAxisScale,
} from "recharts";
import {
  chartAxisTick,
  chartBarRadius,
  chartColors,
  chartSeriesColors,
  chartTooltipItemStyle,
  chartTooltipStyle,
} from "./chartStyles";
import { IbcsSpanCalloutSvg } from "./IbcsSpanCallout";

export interface SpanCalloutConfig {
  label: string;
  startIndex?: number;
  endIndex?: number;
  tone?: "accent" | "ink";
  barXOffset?: number;
}

export interface QuarterlyPoint {
  quarter: string;
  value: number | null;
  wfBase?: number;
  displayValue: string;
  secondaryValue?: number | null;
  secondaryDisplayValue?: string;
  secondaryLabelPos?: "top" | "bottom";
  isTarget?: boolean;
  note?: string;
}

export interface QuarterlyTrendConfig {
  unit: string;
  chartType: "bar" | "line" | "barLine" | "groupedBar" | "waterfall";
  seriesLabel?: string;
  seriesLabels?: [string, string];
  caveat?: string;
  data: QuarterlyPoint[];
  yDomain: [number, number];
  yTickFormatter?: (value: number) => string;
  secondaryYDomain?: [number, number];
  /** Optional index to highlight in accent blue (defaults to last bar) */
  highlightIndex?: number;
  /** Optional explicit IBCS bar fills by point index */
  barColors?: string[];
  /** Use neutral ink tone instead of Prussian blue for the highlighted bar/line */
  accentTone?: "blue" | "ink";
  /** Show subtle Y-axis ticks for honest visual magnitude */
  showYAxis?: boolean;
  /** Optional IBCS start-to-end span callout bracket above bar/point tops */
  spanCallout?: SpanCalloutConfig;
}

interface QuarterlyTrendChartProps {
  config: QuarterlyTrendConfig;
  heightClass?: string;
}

const ACCENT_HEX: Record<NonNullable<QuarterlyTrendConfig["accentTone"]>, string> = {
  blue: "#1a365d",
  ink: "#141413",
};

const ChartSpanOverlay: React.FC<{
  data: QuarterlyPoint[];
  spanCallout?: SpanCalloutConfig;
  defaultBarXOffset?: number;
  yAxisId?: string | number;
}> = ({ data, spanCallout, defaultBarXOffset = 0, yAxisId = 0 }) => {
  const xScale = useXAxisScale();
  const yScale = useYAxisScale(yAxisId);
  const plotArea = usePlotArea();

  if (!spanCallout || !xScale || !yScale || !plotArea || data.length < 2) {
    return null;
  }

  const startIdx = spanCallout.startIndex ?? 0;
  const endIdx = spanCallout.endIndex ?? data.length - 1;
  const startPt = data[startIdx];
  const endPt = data[endIdx];
  if (!startPt || !endPt || startPt.value === null || endPt.value === null) {
    return null;
  }

  const baseX1 = xScale(startPt.quarter, { position: "middle" });
  const baseX2 = xScale(endPt.quarter, { position: "middle" });
  const y1Bar = yScale(startPt.value);
  const y2Bar = yScale(endPt.value);
  if (
    baseX1 === undefined ||
    baseX2 === undefined ||
    y1Bar === undefined ||
    y2Bar === undefined
  ) {
    return null;
  }

  const xOffset = spanCallout.barXOffset ?? defaultBarXOffset;
  const x1 = baseX1 + xOffset;
  const x2 = baseX2 + xOffset;
  const railY = Math.max(12, plotArea.y - 24);
  // Leave ~25px clearance above bar top so top value label (e.g. "55,017次") is never touched
  const y1 = Math.max(railY + 8, y1Bar - 25);
  const y2 = Math.max(railY + 10, y2Bar - 25);
  const color = spanCallout.tone === "ink" ? "#141413" : "#1a365d";

  return (
    <IbcsSpanCalloutSvg
      x1={x1}
      y1={y1}
      x2={x2}
      y2={y2}
      railY={railY}
      label={spanCallout.label}
      color={color}
      fontSize={12}
    />
  );
};

const WaterfallConnectors: React.FC<{
  data: QuarterlyPoint[];
}> = ({ data }) => {
  const xScale = useXAxisScale();
  const yScale = useYAxisScale(0);

  if (!xScale || !yScale || data.length < 2) return null;

  const halfBar = 17;
  const connectors: Array<{ x1: number; x2: number; y: number }> = [];

  for (let i = 0; i < data.length - 1; i++) {
    const curr = data[i];
    const next = data[i + 1];
    if (curr.value === null || next.value === null) continue;
    const cx1 = xScale(curr.quarter, { position: "middle" });
    const cx2 = xScale(next.quarter, { position: "middle" });
    if (cx1 === undefined || cx2 === undefined) continue;
    const currTopVal = (curr.wfBase ?? 0) + curr.value;
    const y = yScale(currTopVal);
    if (y === undefined) continue;
    connectors.push({
      x1: cx1 + halfBar,
      x2: cx2 - halfBar,
      y,
    });
  }

  return (
    <g aria-hidden="true">
      {connectors.map((c, idx) => (
        <line
          key={`wf-conn-${idx}`}
          x1={c.x1}
          y1={c.y}
          x2={c.x2}
          y2={c.y}
          stroke="#78736a"
          strokeWidth={1}
          strokeDasharray="3 2.5"
        />
      ))}
    </g>
  );
};

export const QuarterlyTrendChart: React.FC<QuarterlyTrendChartProps> = ({
  config,
  heightClass = "h-[180px] sm:h-[195px]",
}) => {
  const {
    unit,
    chartType,
    seriesLabel,
    seriesLabels,
    caveat,
    data,
    yDomain,
    yTickFormatter,
    secondaryYDomain,
    highlightIndex,
    barColors,
    accentTone = "blue",
    showYAxis = false,
    spanCallout,
  } = config;

  const accentColor = ACCENT_HEX[accentTone];
  const hasNote = data.some((d) => Boolean(d.note));
  const hasTarget = data.some((d) => Boolean(d.isTarget));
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
          fill={note ? "#1a365d" : chartAxisTick.fill}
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
            fill="#1a365d"
            fontSize={12}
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
      <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1 mb-2 text-[13px] text-[#52504c] leading-snug">
        {chartType === "groupedBar" && seriesLabels ? (
          <div className="flex flex-wrap items-center gap-3.5">
            <span className="inline-flex items-center gap-1.5 font-medium text-[#141413]">
              <span className="w-2.5 h-2.5 bg-[#1a365d] inline-block shrink-0" aria-hidden="true" />
              <span>{seriesLabels[0]}</span>
            </span>
            <span className="inline-flex items-center gap-1.5 font-medium text-[#52504c]">
              <span className="w-2.5 h-2.5 bg-[#52504c] inline-block shrink-0" aria-hidden="true" />
              <span>{seriesLabels[1]}</span>
            </span>
          </div>
        ) : chartType === "barLine" && seriesLabels ? (
          <div className="flex items-center gap-3.5">
            <span className="inline-flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 bg-[#c7c4bc] inline-block shrink-0" aria-hidden="true" />
              <span>{seriesLabels[0]}</span>
            </span>
            <span className="inline-flex items-center gap-1.5 text-[#1a365d] font-medium">
              <span className="w-3 h-0.5 bg-[#1a365d] inline-block shrink-0" aria-hidden="true" />
              <span>{seriesLabels[1]}</span>
            </span>
          </div>
        ) : chartType === "waterfall" ? (
          <div className="flex flex-wrap items-center gap-3.5">
            <span className="inline-flex items-center gap-1.5 font-medium text-[#52504c]">
              <span className="w-2.5 h-2.5 bg-[#52504c] inline-block shrink-0" aria-hidden="true" />
              <span>分项构成</span>
            </span>
            <span className="inline-flex items-center gap-1.5 font-semibold text-[#141413]">
              <span
                className="w-2.5 h-2.5 inline-block shrink-0"
                style={{ backgroundColor: accentColor }}
                aria-hidden="true"
              />
              <span>{seriesLabel ?? "合计挽损（U）"}</span>
            </span>
          </div>
        ) : (
          <div className="flex flex-wrap items-center gap-3">
            <div className="flex items-center gap-2">
              <span
                className="w-2.5 h-2.5 inline-block shrink-0"
                style={{ backgroundColor: chartType === "line" ? accentColor : "#c7c4bc" }}
                aria-hidden="true"
              />
              <span className="font-semibold text-[#141413]">{seriesLabel ?? unit}</span>
            </div>
            {hasTarget && (
              <span className="inline-flex items-center gap-1.5 text-[12px] font-medium text-[#1a365d]">
                <span className="w-2.5 h-2.5 border border-dashed border-[#1a365d] bg-[#fcfcfb] inline-block shrink-0" aria-hidden="true" />
                <span>目标</span>
              </span>
            )}
          </div>
        )}
        {caveat && (
          <span className="text-[12px] text-[#52504c] font-medium whitespace-nowrap tabular-nums">
            {caveat}
          </span>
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
                cursor={{ fill: "rgba(20, 20, 19, 0.04)" }}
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
                fill="#c7c4bc"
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
                      fill={point.isTarget ? "#1a365d" : isLast ? "#141413" : "#52504c"}
                      fontSize={13}
                      fontWeight={point.isTarget || isLast ? 700 : 600}
                      fontFamily="var(--font-sans, sans-serif)"
                      stroke="#fcfcfb"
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
                    fill={entry.isTarget ? "#fcfcfb" : entry.note ? "#66635e" : "#c7c4bc"}
                    stroke={entry.isTarget ? "#1a365d" : "none"}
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
                      fill={isTgt ? "#fcfcfb" : chartSeriesColors.secondary}
                      stroke={isTgt ? "#1a365d" : "#fcfcfb"}
                      strokeWidth={2}
                      strokeDasharray={isTgt ? "2 1.5" : undefined}
                    />
                  );
                }}
                activeDot={{ r: 6, fill: chartSeriesColors.secondary, stroke: "#fcfcfb", strokeWidth: 2 }}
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
                      fill={point.isTarget ? "#1a365d" : "#1a365d"}
                      fontSize={13}
                      fontWeight={700}
                      fontFamily="var(--font-sans, sans-serif)"
                      stroke="#fcfcfb"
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
          ) : chartType === "groupedBar" ? (
            <BarChart
              data={data}
              margin={{ top: spanCallout ? 44 : 28, right: 12, left: showYAxis ? 0 : 6, bottom: hasNote ? 22 : 2 }}
              barGap={4}
              barCategoryGap="24%"
            >
              <CartesianGrid vertical={false} strokeDasharray="3 3" stroke={chartColors.grid} />
              <XAxis
                dataKey="quarter"
                interval={0}
                tick={hasNote ? renderXAxisTick : { ...chartAxisTick, fontSize: 12.5, fontWeight: 600, fontFamily: "var(--font-sans, sans-serif)" }}
                axisLine={{ stroke: chartColors.ink, strokeWidth: 1 }}
                tickLine={false}
              />
              <YAxis
                hide={!showYAxis}
                domain={yDomain}
                tickFormatter={yTickFormatter}
                tick={{ fill: "#52504c", fontSize: 12, fontFamily: "var(--font-sans, sans-serif)" }}
                axisLine={false}
                tickLine={false}
                width={showYAxis ? 42 : 0}
                tickCount={4}
              />
              <Tooltip
                cursor={{ fill: "rgba(20, 20, 19, 0.04)" }}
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
                dataKey="value"
                fill="#1a365d"
                barSize={26}
                isAnimationActive={false}
                label={({ x, y, width, index }: any) => {
                  const point = data[index];
                  if (!point || point.value === null || typeof x !== "number" || typeof y !== "number" || typeof width !== "number") {
                    return null;
                  }
                  return (
                    <text
                      x={x + width / 2}
                      y={y - 7}
                      textAnchor="middle"
                      fill="#1a365d"
                      fontSize={12.5}
                      fontWeight={700}
                      fontFamily="var(--font-sans, sans-serif)"
                      stroke="#fcfcfb"
                      strokeWidth={3}
                      paintOrder="stroke fill"
                      strokeLinejoin="round"
                    >
                      {point.displayValue}
                    </text>
                  );
                }}
              />
              <Bar
                dataKey="secondaryValue"
                fill="#52504c"
                barSize={26}
                isAnimationActive={false}
                label={({ x, y, width, index }: any) => {
                  const point = data[index];
                  if (!point || point.secondaryValue === null || point.secondaryValue === undefined || typeof x !== "number" || typeof y !== "number" || typeof width !== "number") {
                    return null;
                  }
                  return (
                    <text
                      x={x + width / 2}
                      y={y - 7}
                      textAnchor="middle"
                      fill="#52504c"
                      fontSize={12.5}
                      fontWeight={700}
                      fontFamily="var(--font-sans, sans-serif)"
                      stroke="#fcfcfb"
                      strokeWidth={3}
                      paintOrder="stroke fill"
                      strokeLinejoin="round"
                    >
                      {point.secondaryDisplayValue}
                    </text>
                  );
                }}
              />
              {spanCallout && (
                <Customized
                  component={
                    <ChartSpanOverlay
                      data={data}
                      spanCallout={spanCallout}
                      defaultBarXOffset={-15}
                    />
                  }
                />
              )}
            </BarChart>
          ) : chartType === "bar" ? (
            <BarChart
              data={data}
              margin={{ top: spanCallout ? 44 : 26, right: 10, left: showYAxis ? 0 : 4, bottom: hasNote ? 22 : 2 }}
            >
              <CartesianGrid vertical={false} strokeDasharray="3 3" stroke={chartColors.grid} />
              <XAxis
                dataKey="quarter"
                interval={0}
                padding={{ left: 8, right: 8 }}
                tick={hasNote ? renderXAxisTick : { ...chartAxisTick, fontSize: 12.5, fontWeight: 600, fontFamily: "var(--font-sans, sans-serif)" }}
                axisLine={{ stroke: chartColors.ink, strokeWidth: 1 }}
                tickLine={false}
              />
              <YAxis
                hide={!showYAxis}
                domain={yDomain}
                tickFormatter={yTickFormatter}
                tick={{ fill: "#52504c", fontSize: 12, fontFamily: "var(--font-sans, sans-serif)" }}
                axisLine={false}
                tickLine={false}
                width={showYAxis ? 46 : 0}
                tickCount={4}
              />
              <Tooltip
                cursor={{ fill: "rgba(20, 20, 19, 0.04)" }}
                contentStyle={chartTooltipStyle}
                itemStyle={chartTooltipItemStyle}
                labelFormatter={(label) => {
                  const note = noteByQuarter.get(String(label));
                  return note ? `${label}（${note}）` : `${label}`;
                }}
                formatter={(_val: any, _name: any, item: any) => [
                  `${item?.payload?.displayValue ?? _val}`,
                  seriesLabel ?? `统计数值（${unit}）`,
                ]}
              />
              <Bar
                dataKey="value"
                fill="#c7c4bc"
                radius={chartBarRadius.standard}
                barSize={data.length <= 3 ? 34 : 28}
                isAnimationActive={false}
                label={({ x, y, width, index }: any) => {
                  const point = data[index];
                  if (!point || typeof x !== "number" || typeof y !== "number" || typeof width !== "number") {
                    return null;
                  }
                  const activeIdx = typeof highlightIndex === "number" ? highlightIndex : data.length - 1;
                  const isHighlighted = index === activeIdx;
                  return (
                    <text
                      x={x + width / 2}
                      y={y - 7}
                      textAnchor="middle"
                      fill={point.isTarget ? "#1a365d" : isHighlighted ? accentColor : point.note ? "#141413" : "#52504c"}
                      fontSize={12.5}
                      fontWeight={point.isTarget || isHighlighted || point.note ? 700 : 600}
                      fontFamily="var(--font-sans, sans-serif)"
                      stroke="#fcfcfb"
                      strokeWidth={3.5}
                      paintOrder="stroke fill"
                      strokeLinejoin="round"
                    >
                      {point.displayValue}
                    </text>
                  );
                }}
              >
                {data.map((entry, idx) => {
                  const activeIdx = typeof highlightIndex === "number" ? highlightIndex : data.length - 1;
                  const customFill = barColors?.[idx];
                  const fillColor = entry.isTarget
                    ? "#fcfcfb"
                    : customFill ?? (idx === activeIdx ? accentColor : entry.note ? "#52504c" : "#c7c4bc");
                  return (
                    <Cell
                      key={`bar-cell-${idx}`}
                      fill={fillColor}
                      stroke={entry.isTarget ? "#1a365d" : "none"}
                      strokeWidth={entry.isTarget ? 1.8 : 0}
                      strokeDasharray={entry.isTarget ? "4 2" : undefined}
                    />
                  );
                })}
              </Bar>
              {spanCallout && (
                <Customized
                  component={<ChartSpanOverlay data={data} spanCallout={spanCallout} />}
                />
              )}
            </BarChart>
          ) : chartType === "waterfall" ? (
            <BarChart
              data={data}
              margin={{ top: 26, right: 10, left: showYAxis ? 0 : 4, bottom: hasNote ? 22 : 2 }}
            >
              <CartesianGrid vertical={false} strokeDasharray="3 3" stroke={chartColors.grid} />
              <XAxis
                dataKey="quarter"
                interval={0}
                padding={{ left: 8, right: 8 }}
                tick={hasNote ? renderXAxisTick : { ...chartAxisTick, fontSize: 12, fontWeight: 600, fontFamily: "var(--font-sans, sans-serif)" }}
                axisLine={{ stroke: chartColors.ink, strokeWidth: 1 }}
                tickLine={false}
              />
              <YAxis
                hide={!showYAxis}
                domain={yDomain}
                tickFormatter={yTickFormatter}
                tick={{ fill: "#52504c", fontSize: 12, fontFamily: "var(--font-sans, sans-serif)" }}
                axisLine={false}
                tickLine={false}
                width={showYAxis ? 46 : 0}
                tickCount={4}
              />
              <Tooltip
                cursor={{ fill: "rgba(20, 20, 19, 0.04)" }}
                contentStyle={chartTooltipStyle}
                itemStyle={chartTooltipItemStyle}
                formatter={(_val: any, _name: any, item: any) => [
                  `${item?.payload?.displayValue ?? _val}`,
                  seriesLabel ?? `统计数值（${unit}）`,
                ]}
              />
              <Bar
                dataKey="wfBase"
                stackId="wf"
                fill="transparent"
                barSize={34}
                isAnimationActive={false}
                tooltipType="none"
                legendType="none"
              />
              <Bar
                dataKey="value"
                stackId="wf"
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
                      y={y - 7}
                      textAnchor="middle"
                      fill={isLast ? accentColor : "#141413"}
                      fontSize={12.5}
                      fontWeight={isLast ? 700 : 600}
                      fontFamily="var(--font-sans, sans-serif)"
                      stroke="#fcfcfb"
                      strokeWidth={3.5}
                      paintOrder="stroke fill"
                      strokeLinejoin="round"
                    >
                      {point.displayValue}
                    </text>
                  );
                }}
              >
                {data.map((entry, idx) => {
                  const customFill = barColors?.[idx];
                  const fillColor = customFill ?? (idx === data.length - 1 ? accentColor : "#52504c");
                  return <Cell key={`wf-cell-${entry.quarter}`} fill={fillColor} />;
                })}
              </Bar>
              <Customized component={<WaterfallConnectors data={data} />} />
            </BarChart>
          ) : (
            <LineChart
              data={data}
              margin={{ top: spanCallout ? 44 : 26, right: 16, left: showYAxis ? 0 : 12, bottom: hasNote ? 22 : 2 }}
            >
              <CartesianGrid vertical={false} strokeDasharray="3 3" stroke={chartColors.grid} />
              <XAxis
                dataKey="quarter"
                interval={0}
                padding={{ left: 16, right: 16 }}
                tick={hasNote ? renderXAxisTick : { ...chartAxisTick, fontSize: 12.5, fontWeight: 600, fontFamily: "var(--font-sans, sans-serif)" }}
                axisLine={{ stroke: chartColors.ink, strokeWidth: 1 }}
                tickLine={false}
              />
              <YAxis
                hide={!showYAxis}
                domain={yDomain}
                tickFormatter={yTickFormatter}
                tick={{ fill: "#52504c", fontSize: 12, fontFamily: "var(--font-sans, sans-serif)" }}
                axisLine={false}
                tickLine={false}
                width={showYAxis ? 46 : 0}
                tickCount={4}
              />
              <Tooltip
                contentStyle={chartTooltipStyle}
                itemStyle={chartTooltipItemStyle}
                labelFormatter={(label) => {
                  const note = noteByQuarter.get(String(label));
                  return note ? `${label}（${note}）` : `${label}`;
                }}
                formatter={(_val: any, _name: any, item: any) => [
                  `${item?.payload?.displayValue ?? _val}`,
                  seriesLabel ?? `统计数值（${unit}）`,
                ]}
              />
              <Line
                type="linear"
                dataKey="value"
                stroke={accentColor}
                strokeWidth={2.2}
                isAnimationActive={false}
                dot={(dotProps: any) => {
                  const { cx, cy, index, payload } = dotProps;
                  if (typeof cx !== "number" || typeof cy !== "number") return null;
                  const activeIdx = typeof highlightIndex === "number" ? highlightIndex : data.length - 1;
                  const isHighlighted = index === activeIdx;
                  const isTgt = Boolean(payload?.isTarget);
                  return (
                    <circle
                      key={`dot-${index}`}
                      cx={cx}
                      cy={cy}
                      r={isTgt ? 5 : isHighlighted ? 4.5 : payload?.note ? 4 : 3.5}
                      fill={isTgt ? "#fcfcfb" : isHighlighted ? accentColor : payload?.note ? "#52504c" : "#fcfcfb"}
                      stroke={isTgt ? "#1a365d" : payload?.note && !isHighlighted ? "#52504c" : accentColor}
                      strokeWidth={1.8}
                      strokeDasharray={isTgt ? "2 1.5" : undefined}
                    />
                  );
                }}
                activeDot={{ r: 5.5, fill: accentColor, stroke: "#fcfcfb", strokeWidth: 2 }}
                label={({ x, y, index }: any) => {
                  const point = data[index];
                  if (!point || typeof x !== "number" || typeof y !== "number") {
                    return null;
                  }
                  const activeIdx = typeof highlightIndex === "number" ? highlightIndex : data.length - 1;
                  const isHighlighted = index === activeIdx;
                  return (
                    <text
                      x={x}
                      y={y - 11}
                      textAnchor="middle"
                      fill={isHighlighted ? accentColor : "#262523"}
                      fontSize={12.5}
                      fontWeight={isHighlighted || point.note ? 700 : 600}
                      fontFamily="var(--font-sans, sans-serif)"
                      stroke="#fcfcfb"
                      strokeWidth={3.5}
                      paintOrder="stroke fill"
                      strokeLinejoin="round"
                    >
                      {point.displayValue}
                    </text>
                  );
                }}
              />
              {spanCallout && (
                <Customized
                  component={<ChartSpanOverlay data={data} spanCallout={spanCallout} />}
                />
              )}
            </LineChart>
          )}
        </ResponsiveContainer>
      </div>
    </div>
  );
};
