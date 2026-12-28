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

const monthlyTrendData = [
  {
    month: "2026-01",
    monthLabel: "1月",
    autoRate: 50.71,
    autoRateLabel: "50.71%",
    errorRate: 0.351,
    errorRateLabel: "0.351%",
    isQ4: false,
  },
  {
    month: "2026-02",
    monthLabel: "2月",
    autoRate: 45.63,
    autoRateLabel: "45.63%",
    errorRate: 0.157,
    errorRateLabel: "0.157%",
    isQ4: false,
  },
  {
    month: "2026-03",
    monthLabel: "3月",
    autoRate: 50.47,
    autoRateLabel: "50.47%",
    errorRate: 0.135,
    errorRateLabel: "0.135%",
    isQ4: false,
  },
  {
    month: "2026-04",
    monthLabel: "4月",
    autoRate: 49.87,
    autoRateLabel: "49.87%",
    errorRate: 0.122,
    errorRateLabel: "0.122%",
    isQ4: false,
  },
  {
    month: "2026-05",
    monthLabel: "5月",
    autoRate: 53.87,
    autoRateLabel: "53.87%",
    errorRate: 0.082,
    errorRateLabel: "0.082%",
    isQ4: false,
  },
  {
    month: "2026-06",
    monthLabel: "6月",
    autoRate: 44.37,
    autoRateLabel: "44.37%",
    errorRate: 0.111,
    errorRateLabel: "0.111%",
    isQ4: false,
  },
  {
    month: "2026-07",
    monthLabel: "7月",
    autoRate: 43.17,
    autoRateLabel: "43.17%",
    errorRate: 0.115,
    errorRateLabel: "0.115%",
    isQ4: false,
  },
  {
    month: "2026-08",
    monthLabel: "8月",
    autoRate: 44.55,
    autoRateLabel: "44.55%",
    errorRate: 0.122,
    errorRateLabel: "0.122%",
    isQ4: false,
  },
  {
    month: "2026-09",
    monthLabel: "9月",
    autoRate: 55.59,
    autoRateLabel: "55.59%",
    errorRate: 0.072,
    errorRateLabel: "0.072%",
    isQ4: false,
  },
  {
    month: "2026-10",
    monthLabel: "10月",
    autoRate: 59.97,
    autoRateLabel: "59.97%",
    errorRate: 0.070,
    errorRateLabel: "0.070%",
    isQ4: true,
  },
  {
    month: "2026-11",
    monthLabel: "11月",
    autoRate: 64.06,
    autoRateLabel: "64.06%",
    errorRate: 0.071,
    errorRateLabel: "0.071%",
    isQ4: true,
  },
  {
    month: "2026-12",
    monthLabel: "12月",
    autoRate: 67.00,
    autoRateLabel: "67.00%",
    errorRate: 0.064,
    errorRateLabel: "0.064%",
    isQ4: true,
  },
];


const renderBarLabel = ({ x, y, width, value, index }: any) => {
  if (typeof x !== "number" || typeof y !== "number" || typeof width !== "number" || value === undefined) {
    return null;
  }
  const isQ3 = index >= 6 && index <= 8;
  const isQ4 = index >= 9;
  const centerX = x + width / 2;

  return (
    <text
      x={centerX}
      y={y + 20}
      textAnchor="middle"
      fill={isQ4 || isQ3 ? "#fcfcfb" : "#141413"}
      fontSize={13}
      fontFamily="var(--font-sans, sans-serif)"
      fontWeight={600}
      paintOrder="stroke fill"
      stroke={isQ4 ? ibcsColors.actual : isQ3 ? ibcsColors.peak : "#fcfcfb"}
      strokeWidth={isQ4 || isQ3 ? 1 : 2.5}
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
  const isLast = index === monthlyTrendData.length - 1;
  const isFirst = index === 0;

  return (
    <text
      x={x}
      y={y - 12}
      textAnchor="middle"
      fill="#141413"
      fontSize={isFirst || isLast ? 14 : 13}
      fontFamily="var(--font-sans, sans-serif)"
      fontWeight={isFirst || isLast ? 700 : 600}
      paintOrder="stroke fill"
      stroke="#fcfcfb"
      strokeWidth={4}
      strokeLinejoin="round"
    >
      {value}
    </text>
  );
};

const renderCustomDot = (props: any) => {
  const { cx, cy, index } = props;
  const isLast = index === monthlyTrendData.length - 1;
  if (isLast) {
    return (
      <circle
        key={`dot-${index}`}
        cx={cx}
        cy={cy}
        r={5.5}
        fill="#141413"
        stroke="#fcfcfb"
        strokeWidth={2}
      />
    );
  }
  return (
    <circle
      key={`dot-${index}`}
      cx={cx}
      cy={cy}
      r={4.2}
      fill="#fcfcfb"
      stroke="#141413"
      strokeWidth={2.2}
    />
  );
};

const renderCustomLegend = () => (
  <div className="flex flex-wrap items-center justify-start gap-x-5 gap-y-1.5 pt-2.5 text-[13px] sm:text-[13.5px] text-[#262523]">
    <div className="flex items-center gap-1.5 font-medium text-[#52504c]">
      <span className="h-2.5 w-2.5" style={{ backgroundColor: ibcsColors.baseline }} />
      <span>1–6 月基线</span>
    </div>
    <div className="flex items-center gap-1.5 font-medium text-[#52504c]">
      <span className="h-2.5 w-2.5" style={{ backgroundColor: ibcsColors.peak }} />
      <span>7–9 月赛事期</span>
    </div>
    <div className="flex items-center gap-1.5 font-semibold text-[#141413]">
      <span className="h-2.5 w-2.5" style={{ backgroundColor: ibcsColors.actual }} />
      <span>10–12 月 Q4 实绩</span>
    </div>
    <div className="flex items-center gap-1.5 font-semibold text-[#141413]">
      <span className="h-0.5 w-4 bg-[#141413] inline-block my-auto" />
      <span>月度质检差错率</span>
    </div>
    <div className="flex items-center gap-1.5 font-medium text-[#52504c]">
      <span className="w-4 border-t border-dashed border-[#52504c] inline-block my-auto" />
      <span>差错基线（1–8 月 0.147% / Q4 {QUALITY_METRICS.sysRateQ4.toFixed(3)}%）</span>
    </div>
  </div>
);

export const SystemAuditMonthlyTrendChart: React.FC = () => {
  return (
    <ReportChartCard
      title={`1–8 月均值 ${SYSTEM_RELEASE.baselineAvgPct}，最新系统直出升至 ${SYSTEM_RELEASE.currentPct}，同期差错率降至 0.064%`}
      hideTopRule
      description={highlightNumbers(
        `系统出单比例由 26 年 1–8 月均值 [[${SYSTEM_RELEASE.baselineAvgPct}]]（精确 ${SYSTEM_RELEASE.baselineAvgExactPct}）升至最新 [[${SYSTEM_RELEASE.currentPct}]]（[[${SYSTEM_RELEASE.deltaFromBaselinePp}]]），同期系统月度质检差错率由 1 月 0.351% 降至 12 月 [[0.064%]]。`
      )}
      bodyHeight="h-auto"
      footnote={highlightNumbers(
        `注：10–12 月月均与 Q4 加权差错率均为 [[${QUALITY_METRICS.sysRateQ4.toFixed(3)}%]]（含人工操作不规范连带差错约 [[40%]]）。`
      )}
    >
      <div className="flex flex-col h-full justify-between">
        <div className="h-[340px] pt-1">
          <ResponsiveContainer width="100%" height="100%">
            <ComposedChart
              data={monthlyTrendData}
              barSize={36}
              margin={{ top: 48, right: 20, left: 10, bottom: 8 }}
            >
              <CartesianGrid vertical={false} strokeDasharray="3 3" stroke={chartColors.grid} />
              <XAxis
                dataKey="monthLabel"
                axisLine={{ stroke: chartColors.ink, strokeWidth: 1 }}
                tickLine={false}
                tick={{ ...chartAxisTick, fontSize: 13.5, fontFamily: "var(--font-sans, sans-serif)" }}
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
                domain={[0, 0.42]}
                ticks={[0, 0.14, 0.28, 0.42]}
              />

              <Tooltip
                contentStyle={chartTooltipStyle}
                formatter={(val: any, name: string) => {
                  if (name === "系统出单比例") return [`${val}%`, "系统出单比例"];
                  if (name === "月度质检差错率") return [`${val}%`, "月度质检差错率"];
                  return [val, name];
                }}
                labelFormatter={(label) => `2026年 ${label}`}
              />

              <Legend content={renderCustomLegend} />

              <Bar
                yAxisId="left"
                dataKey="autoRate"
                name="系统出单比例"
                radius={chartBarRadius.standard}
                isAnimationActive={false}
              >
                {monthlyTrendData.map((entry, index) => (
                  <Cell
                    key={`cell-${index}`}
                    fill={
                      entry.isQ4
                        ? ibcsColors.actual
                        : index >= 6
                          ? ibcsColors.peak
                          : ibcsColors.baseline
                    }
                  />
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


              <Line
                yAxisId="right"
                type="monotone"
                dataKey="errorRate"
                name="月度质检差错率"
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
