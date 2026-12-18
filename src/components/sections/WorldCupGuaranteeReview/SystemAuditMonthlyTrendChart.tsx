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
    month: "2026-09",
    monthLabel: "9月",
    autoRate: 55.77,
    autoRateLabel: "55.77%",
    errorRate: 0.088,
    errorRateLabel: "0.088%",
    isSeptember: false,
  },
  {
    month: "2026-10",
    monthLabel: "10月",
    autoRate: 60.72,
    autoRateLabel: "60.72%",
    errorRate: 0.076,
    errorRateLabel: "0.076%",
    isSeptember: true,
  },
  {
    month: "2026-11",
    monthLabel: "11月",
    autoRate: 63.36,
    autoRateLabel: "63.36%",
    errorRate: 0.072,
    errorRateLabel: "0.072%",
    isSeptember: true,
  },
  {
    month: "2026-12",
    monthLabel: "12月",
    autoRate: 65.00,
    autoRateLabel: "65.00%",
    errorRate: 0.069,
    errorRateLabel: "0.069%",
    isSeptember: true,
  },
];


const renderBarLabel = ({ x, y, width, value, index }: any) => {
  if (typeof x !== "number" || typeof y !== "number" || typeof width !== "number" || value === undefined) {
    return null;
  }
  const isQ4 = index >= 9;
  const centerX = x + width / 2;

  return (
    <text
      x={centerX}
      y={y + 20}
      textAnchor="middle"
      fill={isQ4 ? "#faf9f6" : "#141413"}
      fontSize={12.5}
      fontFamily="var(--font-sans, sans-serif)"
      fontWeight={600}
      paintOrder="stroke fill"
      stroke={isQ4 ? "#1b3b82" : "#faf9f6"}
      strokeWidth={isQ4 ? 1 : 2.5}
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
      fontSize={isFirst || isLast ? 13.5 : 12.5}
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
  <div className="flex flex-wrap items-center justify-start gap-x-5 gap-y-1.5 pt-2.5 text-[14px] text-[#292524]">
    <div className="flex items-center gap-1.5 font-medium text-[#57534e]">
      <span className="h-2.5 w-2.5 bg-[#cfcbc2]" />
      <span>1–9 月出单比例 (%)</span>
    </div>
    <div className="flex items-center gap-1.5 font-semibold text-[#141413]">
      <span className="h-2.5 w-2.5 bg-[#1b3b82]" />
      <span>Q4 出单比例（10–12 月）</span>
    </div>
    <div className="flex items-center gap-1.5 font-semibold text-[#141413]">
      <span className="h-0.5 w-4 bg-[#141413] inline-block my-auto" />
      <span>月度质检差错率</span>
    </div>
    <div className="flex items-center gap-1.5 font-medium text-[#57534e]">
      <span className="w-4 border-t-2 border-dashed border-[#635e59] inline-block my-auto" />
      <span>差错基线（前期均值 0.141% / Q4 均值 0.072%）</span>
    </div>
  </div>
);

export const SystemAuditMonthlyTrendChart: React.FC = () => {
  return (
    <ReportChartCard
      title="系统出单占比与月度质检差错率趋势"
      description={highlightNumbers(
        "系统直出逐月抬升至 12 月 [[65.00%]]，质检差错率未出现反弹，Q4 均值降至 [[0.072%]]（12 月收于 [[0.069%]]）。"
      )}
      bodyHeight="h-auto"
      footnote="注：9 月云盾切入后系统直出稳步扩量，Q4（10–12 月）系统差错率均值收于 0.072%（12 月达 0.069%）。"
    >
      <div className="flex flex-col h-full justify-between">
        <div className="h-[340px] pt-1">
          <ResponsiveContainer width="100%" height="100%">
            <ComposedChart
              data={monthlyTrendData}
              barSize={36}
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
                stroke="#635e59"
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
