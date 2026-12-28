import React from "react";
import {
  ComposedChart,
  Bar,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  LabelList,
  Cell,
  ReferenceLine,
} from "recharts";
import { ReportChartCard } from "../../ReportSections";
import { highlightNumbers } from "./utils";
import {
  chartAxisTick,
  chartColors,
  chartBarRadius,
  chartTooltipStyle,
  ibcsColors,
} from "./chartStyles";
import { QUALITY_METRICS, SYSTEM_RELEASE } from "./reportMetrics";

const quarterlyTrendData = [
  {
    period: "26 Q1",
    periodLabel: "26 Q1",
    subRange: "1–3 月",
    autoRate: 49.0,
    autoRateLabel: "49.0%",
    errorRate: QUALITY_METRICS.sysRateQ1,
    errorRateLabel: `${QUALITY_METRICS.sysRateQ1.toFixed(3)}%`,
    tone: "baseline" as const,
  },
  {
    period: "26 Q2",
    periodLabel: "26 Q2",
    subRange: "4–6 月",
    autoRate: 50.73,
    autoRateLabel: "50.7%",
    errorRate: 0.104,
    errorRateLabel: "0.104%",
    tone: "baseline" as const,
  },
  {
    period: "26 Q3",
    periodLabel: "26 Q3",
    subRange: "7–9 月",
    autoRate: 47.34,
    autoRateLabel: "47.3%",
    errorRate: 0.102,
    errorRateLabel: "0.102%",
    tone: "peak" as const,
  },
  {
    period: "26 Q4",
    periodLabel: "26 Q4",
    subRange: "10–12 月",
    autoRate: 62.63,
    autoRateLabel: "62.6%",
    errorRate: QUALITY_METRICS.sysRateQ4,
    errorRateLabel: `${QUALITY_METRICS.sysRateQ4.toFixed(3)}%`,
    tone: "q4" as const,
  },
  {
    period: "近期",
    periodLabel: "近期",
    subRange: "最新",
    autoRate: 67.0,
    autoRateLabel: SYSTEM_RELEASE.currentPct,
    errorRate: 0.064,
    errorRateLabel: "0.064%",
    tone: "latest" as const,
  },
];

const RECENT_BAR_COLOR = "#0f2342";

const getBarFill = (tone: (typeof quarterlyTrendData)[number]["tone"]) => {
  if (tone === "latest") return RECENT_BAR_COLOR;
  if (tone === "q4") return ibcsColors.actual;
  if (tone === "peak") return ibcsColors.peak;
  return ibcsColors.baseline;
};

const renderBarLabel = ({ x, y, width, value, index }: any) => {
  if (typeof x !== "number" || typeof y !== "number" || typeof width !== "number" || value === undefined) {
    return null;
  }
  const entry = quarterlyTrendData[index];
  const isDark = entry ? entry.tone !== "baseline" : false;
  const isLatest = entry?.tone === "latest";
  const centerX = x + width / 2;

  return (
    <text
      x={centerX}
      y={y + 22}
      textAnchor="middle"
      fill={isDark ? "#fcfcfb" : "#141413"}
      fontSize={isLatest ? 14 : 13.5}
      fontFamily="var(--font-sans, sans-serif)"
      fontWeight={isLatest || entry?.tone === "q4" ? 700 : 600}
      paintOrder="stroke fill"
      stroke={entry ? getBarFill(entry.tone) : "#fcfcfb"}
      strokeWidth={isDark ? 1 : 2.5}
      strokeLinejoin="round"
    >
      {value}
    </text>
  );
};

const renderLineLabel = ({ x, y, value, index }: any) => {
  if (typeof x !== "number" || typeof y !== "number" || value === undefined) {
    return null;
  }
  const isLast = index === quarterlyTrendData.length - 1;
  const isFirst = index === 0;

  return (
    <text
      x={x}
      y={y - 13}
      textAnchor="middle"
      fill="#141413"
      fontSize={isFirst || isLast ? 14 : 13}
      fontFamily="var(--font-sans, sans-serif)"
      fontWeight={isFirst || isLast ? 700 : 600}
      paintOrder="stroke fill"
      stroke="#fcfcfb"
      strokeWidth={4.5}
      strokeLinejoin="round"
    >
      {value}
    </text>
  );
};

const renderCustomDot = (props: any) => {
  const { cx, cy, index } = props;
  const isLast = index === quarterlyTrendData.length - 1;
  if (isLast) {
    return (
      <circle
        key={`dot-${index}`}
        cx={cx}
        cy={cy}
        r={5.8}
        fill="#141413"
        stroke="#fcfcfb"
        strokeWidth={2.5}
      />
    );
  }
  return (
    <circle
      key={`dot-${index}`}
      cx={cx}
      cy={cy}
      r={4.8}
      fill="#fcfcfb"
      stroke="#141413"
      strokeWidth={2.4}
    />
  );
};

const renderCustomXAxisTick = ({ x, y, payload }: any) => {
  const item = quarterlyTrendData.find((d) => d.periodLabel === payload?.value);
  const isLatest = item?.tone === "latest";
  const isQ4 = item?.tone === "q4";
  return (
    <g transform={`translate(${x},${y})`}>
      <text
        x={0}
        y={16}
        textAnchor="middle"
        fill={isLatest || isQ4 ? "#141413" : "#52504c"}
        fontSize={13.5}
        fontWeight={isLatest || isQ4 ? 700 : 500}
        fontFamily="var(--font-sans, sans-serif)"
      >
        {payload?.value}
      </text>
      {item?.subRange && (
        <text
          x={0}
          y={33}
          textAnchor="middle"
          fill={isLatest ? "#1a365d" : "#66635e"}
          fontSize={12}
          fontWeight={isLatest ? 600 : 400}
          fontFamily="var(--font-sans, sans-serif)"
        >
          {item.subRange}
        </text>
      )}
    </g>
  );
};

const renderCustomLegend = () => (
  <div className="flex flex-wrap items-center justify-start gap-x-5 gap-y-1.5 pt-2.5 text-[13px] sm:text-[13.5px] text-[#262523]">
    <div className="flex items-center gap-1.5 font-medium text-[#52504c]">
      <span className="h-2.5 w-2.5" style={{ backgroundColor: ibcsColors.baseline }} />
      <span>Q1–Q2 基线</span>
    </div>
    <div className="flex items-center gap-1.5 font-medium text-[#52504c]">
      <span className="h-2.5 w-2.5" style={{ backgroundColor: ibcsColors.peak }} />
      <span>Q3 赛事期</span>
    </div>
    <div className="flex items-center gap-1.5 font-semibold text-[#141413]">
      <span className="h-2.5 w-2.5" style={{ backgroundColor: ibcsColors.actual }} />
      <span>Q4 实绩</span>
    </div>
    <div className="flex items-center gap-1.5 font-semibold text-[#141413]">
      <span className="h-2.5 w-2.5" style={{ backgroundColor: RECENT_BAR_COLOR }} />
      <span>近期（{SYSTEM_RELEASE.currentPct}）</span>
    </div>
    <div className="flex items-center gap-1.5 font-semibold text-[#141413]">
      <span className="h-0.5 w-4 bg-[#141413] inline-block my-auto" />
      <span>系统质检差错率</span>
    </div>
    <div className="flex items-center gap-1.5 font-medium text-[#52504c]">
      <span className="w-4 border-t border-dashed border-[#52504c] inline-block my-auto" />
      <span>差错基线（1–8 月均值 0.147% · Q4 {QUALITY_METRICS.sysRateQ4.toFixed(3)}%）</span>
    </div>
  </div>
);

export const SystemAuditMonthlyTrendChart: React.FC = () => {
  return (
    <ReportChartCard
      title={`系统直出由 1–8 月均值 ${SYSTEM_RELEASE.baselineAvgPct} 升至 ${SYSTEM_RELEASE.currentPct}，差错率降至 0.064%`}
      hideTopRule
      description={highlightNumbers(
        `增幅 [[${SYSTEM_RELEASE.deltaFromBaselinePp}]]（精确基线 ${SYSTEM_RELEASE.baselineAvgExactPct}）；四个季度加权走势叠加近期最新 [[${SYSTEM_RELEASE.currentPct} / 0.064%]]。`
      )}
      bodyHeight="h-auto"
      footnote={highlightNumbers(
        `注：Q1–Q4 为按单量加权的季度口径（Q4 差错率 [[${QUALITY_METRICS.sysRateQ4.toFixed(3)}%]]，含人工操作不规范连带差错约 [[40%]]）；「近期」为最新单期实绩（[[${SYSTEM_RELEASE.currentPct}]] / 0.064%）。`
      )}
    >
      <div className="flex flex-col h-full justify-between">
        <div className="h-[348px] pt-1">
          <ResponsiveContainer width="100%" height="100%">
            <ComposedChart
              data={quarterlyTrendData}
              barSize={62}
              margin={{ top: 44, right: 20, left: 10, bottom: 18 }}
            >
              <CartesianGrid vertical={false} strokeDasharray="3 3" stroke={chartColors.grid} />
              <XAxis
                dataKey="periodLabel"
                height={42}
                axisLine={{ stroke: chartColors.ink, strokeWidth: 1 }}
                tickLine={false}
                tick={renderCustomXAxisTick}
              />

              <YAxis
                yAxisId="left"
                width={54}
                axisLine={false}
                tickLine={false}
                tick={{ ...chartAxisTick, fill: "#1a365d", fontSize: 13.5, fontWeight: 600, fontFamily: "var(--font-sans, sans-serif)" }}
                tickFormatter={(val) => `${val}%`}
                domain={[0, 80]}
                ticks={[0, 20, 40, 60, 80]}
              />

              <YAxis
                yAxisId="right"
                orientation="right"
                width={64}
                axisLine={false}
                tickLine={false}
                tick={{ ...chartAxisTick, fill: "#141413", fontSize: 13.5, fontWeight: 600, fontFamily: "var(--font-sans, sans-serif)" }}
                tickFormatter={(val) => `${Number(val).toFixed(2)}%`}
                domain={[0, 0.30]}
                ticks={[0, 0.10, 0.20, 0.30]}
              />

              <Tooltip
                contentStyle={chartTooltipStyle}
                formatter={(val: any, name: string) => {
                  if (name === "系统出单比例") return [`${val}%`, "系统出单比例"];
                  if (name === "系统质检差错率") return [`${val}%`, "系统质检差错率"];
                  return [val, name];
                }}
                labelFormatter={(label) => (label === "近期" ? "近期（最新）" : `2026 年 ${label}`)}
              />

              <Legend content={renderCustomLegend} />

              <Bar
                yAxisId="left"
                dataKey="autoRate"
                name="系统出单比例"
                radius={chartBarRadius.standard}
                isAnimationActive={false}
              >
                {quarterlyTrendData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={getBarFill(entry.tone)} />
                ))}
                <LabelList dataKey="autoRateLabel" content={renderBarLabel} />
              </Bar>

              <ReferenceLine
                y={0.147}
                yAxisId="right"
                stroke="#c7c4bc"
                strokeDasharray="3 3"
                strokeWidth={1.5}
                isFront={true}
              />

              <ReferenceLine
                y={QUALITY_METRICS.sysRateQ4}
                yAxisId="right"
                stroke="#52504c"
                strokeDasharray="4 3"
                strokeWidth={1.5}
                isFront={true}
              />

              {/* 白色衬底折线：确保深色柱体上折线依然清晰可读 */}
              <Line
                yAxisId="right"
                type="monotone"
                dataKey="errorRate"
                legendType="none"
                tooltipType="none"
                stroke="#fcfcfb"
                strokeWidth={5.5}
                dot={false}
                activeDot={false}
                isAnimationActive={false}
              />

              <Line
                yAxisId="right"
                type="monotone"
                dataKey="errorRate"
                name="系统质检差错率"
                stroke="#141413"
                strokeWidth={2.75}
                dot={renderCustomDot}
                activeDot={{ r: 6.5 }}
                isAnimationActive={false}
              >
                <LabelList dataKey="errorRateLabel" content={renderLineLabel} />
              </Line>
            </ComposedChart>
          </ResponsiveContainer>
        </div>
      </div>
    </ReportChartCard>
  );
};
