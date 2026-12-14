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
} from "./chartStyles";

const monthlyTrendData = [
  {
    month: "2026-01",
    monthLabel: "1月",
    autoRate: 52.66,
    autoRateLabel: "52.66%",
    errorRate: 0.324,
    errorRateLabel: "0.324%",
    isSeptember: false,
  },
  {
    month: "2026-02",
    monthLabel: "2月",
    autoRate: 45.61,
    autoRateLabel: "45.61%",
    errorRate: 0.157,
    errorRateLabel: "0.157%",
    isSeptember: false,
  },
  {
    month: "2026-03",
    monthLabel: "3月",
    autoRate: 50.47,
    autoRateLabel: "50.47%",
    errorRate: 0.135,
    errorRateLabel: "0.135%",
    isSeptember: false,
  },
  {
    month: "2026-04",
    monthLabel: "4月",
    autoRate: 50.33,
    autoRateLabel: "50.33%",
    errorRate: 0.122,
    errorRateLabel: "0.122%",
    isSeptember: false,
  },
  {
    month: "2026-05",
    monthLabel: "5月",
    autoRate: 54.47,
    autoRateLabel: "54.47%",
    errorRate: 0.082,
    errorRateLabel: "0.082%",
    isSeptember: false,
  },
  {
    month: "2026-06",
    monthLabel: "6月",
    autoRate: 48.25,
    autoRateLabel: "48.25%",
    errorRate: 0.111,
    errorRateLabel: "0.111%",
    isSeptember: false,
  },
  {
    month: "2026-07",
    monthLabel: "7月",
    autoRate: 48.01,
    autoRateLabel: "48.01%",
    errorRate: 0.094,
    errorRateLabel: "0.094%",
    isSeptember: false,
  },
  {
    month: "2026-08",
    monthLabel: "8月",
    autoRate: 48.37,
    autoRateLabel: "48.37%",
    errorRate: 0.104,
    errorRateLabel: "0.104%",
    isSeptember: false,
  },
  {
    month: "2026-now",
    monthLabel: "现在",
    autoRate: 65.00,
    autoRateLabel: "65.00%",
    errorRate: 0.072,
    errorRateLabel: "0.072%",
    isSeptember: true,
  },
];

const totalMonths = monthlyTrendData.length;
const startRate = monthlyTrendData[0].errorRate;
const endRate = monthlyTrendData[totalMonths - 1].errorRate;

const monthlyTrendDataWithLinear = monthlyTrendData.map((d, i) => ({
  ...d,
  linearErrorRate: Number((startRate + ((endRate - startRate) * i) / (totalMonths - 1)).toFixed(4)),
}));

const renderBarLabel = ({ x, y, width, value, index }: any) => {
  if (typeof x !== "number" || typeof y !== "number" || typeof width !== "number" || value === undefined) {
    return null;
  }
  const isLast = index === monthlyTrendData.length - 1;
  const centerX = x + width / 2;

  return (
    <text
      x={centerX}
      y={y + 22}
      textAnchor="middle"
      fill={isLast ? "#faf9f6" : "#141413"}
      fontSize={14}
      fontFamily="var(--font-sans, sans-serif)"
      fontWeight={600}
      paintOrder="stroke fill"
      stroke={isLast ? "#1b3b82" : "#faf9f6"}
      strokeWidth={isLast ? 1 : 2.5}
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
      y={y - 13}
      textAnchor="middle"
      fill="#141413"
      fontSize={isFirst || isLast ? 14.5 : 14}
      fontFamily="var(--font-sans, sans-serif)"
      fontWeight={isFirst || isLast ? 700 : 600}
      paintOrder="stroke fill"
      stroke="#faf9f6"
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
        stroke="#faf9f6"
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
      fill="#faf9f6"
      stroke="#141413"
      strokeWidth={2.2}
    />
  );
};

const renderCustomLegend = () => (
  <div className="flex flex-wrap items-center justify-start gap-x-5 gap-y-1.5 pt-2.5 text-[13px] text-[#292524]">
    <div className="flex items-center gap-1.5 font-medium text-[#57534e]">
      <span className="h-2.5 w-2.5 bg-[#cfcbc2]" />
      <span>1–8 月出单比例 (%)</span>
    </div>
    <div className="flex items-center gap-1.5 font-semibold text-[#141413]">
      <span className="h-2.5 w-2.5 bg-[#1b3b82]" />
      <span>现在出单比例</span>
    </div>
    <div className="flex items-center gap-1.5 font-semibold text-[#141413]">
      <span className="h-0.5 w-4 bg-[#141413] inline-block my-auto" />
      <span>月度质检差错率</span>
    </div>
    <div className="flex items-center gap-1.5 font-medium text-[#57534e]">
      <span className="w-4 border-t-2 border-dashed border-[#78716c] inline-block my-auto" />
      <span>差错基线（均值 0.141% / 现在 0.072%）</span>
    </div>
  </div>
);

export const SystemAuditMonthlyTrendChart: React.FC = () => {
  return (
    <ReportChartCard
      title="系统出单占比与月度质检差错率趋势"
      subtitle="单位：出单比例（%） / 质检差错率（%） · 2026 年 1 月 – 现在（含 9 月全量试运行样本）"
      description={highlightNumbers(
        "系统出单由 1–8 月均值 49.77% 升至 [[65.00%]]，质检差错率由 0.141%（1 月峰值 0.324%）降至 [[0.072%]]。"
      )}
      bodyHeight="h-auto"
      footnote="注：左轴系统出单占比，右轴月度质检差错率；虚线为 0.141% 与 0.072% 基线；10–12 月分月趋势【待补充】。"
    >
      <div className="flex flex-col h-full justify-between">
        <div className="h-[340px] pt-1">
          <ResponsiveContainer width="100%" height="100%">
            <ComposedChart
              data={monthlyTrendDataWithLinear}
              barSize={48}
              margin={{ top: 42, right: 20, left: 10, bottom: 8 }}
            >
              <CartesianGrid vertical={false} strokeDasharray="3 3" stroke={chartColors.grid} />
              <XAxis
                dataKey="monthLabel"
                stroke={chartColors.line}
                tick={{ ...chartAxisTick, fontSize: 14, fontFamily: "var(--font-sans, sans-serif)" }}
              />

              <YAxis
                yAxisId="left"
                width={54}
                stroke={chartColors.blue}
                tick={{ ...chartAxisTick, fill: "#1b3b82", fontSize: 14, fontWeight: 600, fontFamily: "var(--font-sans, sans-serif)" }}
                tickFormatter={(val) => `${val}%`}
                domain={[0, 75]}
                ticks={[0, 15, 30, 45, 60, 75]}
              />

              <YAxis
                yAxisId="right"
                orientation="right"
                width={64}
                stroke="#141413"
                tick={{ ...chartAxisTick, fill: "#141413", fontSize: 14, fontWeight: 600, fontFamily: "var(--font-sans, sans-serif)" }}
                tickFormatter={(val) => `${Number(val).toFixed(2)}%`}
                domain={[0, 0.40]}
                ticks={[0, 0.08, 0.16, 0.24, 0.32, 0.40]}
              />

              <Tooltip
                contentStyle={chartTooltipStyle}
                formatter={(val: any, name: string) => {
                  if (name === "系统出单比例") return [`${val}%`, "系统出单比例"];
                  if (name === "月度质检差错率") return [`${val}%`, "月度质检差错率"];
                  if (name === "0.324% ➔ 0.072% 直线连接") return [`${val}%`, "趋势参考线"];
                  return [val, name];
                }}
                labelFormatter={(label) => (label === "现在" ? "现在（云盾全量）" : `2026年 ${label}`)}
              />

              <Legend content={renderCustomLegend} />

              <Bar
                yAxisId="left"
                dataKey="autoRate"
                name="系统出单比例"
                radius={chartBarRadius.standard}
                isAnimationActive={false}
              >
                {monthlyTrendDataWithLinear.map((entry, index) => (
                  <Cell
                    key={`cell-${index}`}
                    fill={entry.isSeptember ? "#1b3b82" : "#cfcbc2"}
                  />
                ))}
                <LabelList dataKey="autoRateLabel" content={renderBarLabel} />
              </Bar>

              <ReferenceLine
                y={0.141}
                yAxisId="right"
                stroke="#cfcbc2"
                strokeDasharray="3 3"
                strokeWidth={1.5}
                isFront={true}
              />

              <ReferenceLine
                y={0.072}
                yAxisId="right"
                stroke="#78716c"
                strokeDasharray="4 3"
                strokeWidth={1.5}
                isFront={true}
              />

              <Line
                yAxisId="right"
                type="linear"
                dataKey="linearErrorRate"
                name="0.324% ➔ 0.072% 直线连接"
                legendType="none"
                stroke="#78716c"
                strokeWidth={1.75}
                strokeDasharray="4 3"
                dot={(props: any) => {
                  const { cx, cy, index } = props;
                  if (typeof cx !== "number" || typeof cy !== "number") return <g key={`linear-empty-${index}`} />;
                  if (index === 0 || index === monthlyTrendDataWithLinear.length - 1) {
                    return (
                      <circle
                        key={`linear-dot-${index}`}
                        cx={cx}
                        cy={cy}
                        r={4}
                        fill="#78716c"
                        stroke="#faf9f6"
                        strokeWidth={1.5}
                      />
                    );
                  }
                  return <g key={`linear-empty-${index}`} />;
                }}
                isAnimationActive={false}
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
