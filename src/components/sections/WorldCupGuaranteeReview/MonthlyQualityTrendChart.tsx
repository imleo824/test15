import React from "react";
import {
  ComposedChart,
  Bar,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Legend,
  ResponsiveContainer,
  LabelList,
  Cell,
} from "recharts";
import { ReportChartCard } from "../../ReportSections";
import { highlightNumbers } from "./utils";
import {
  chartAxisTick,
  chartColors,
  chartBarRadius,
} from "./chartStyles";


interface RoleMetrics {
  system: { orders: number; errors: number; rate: number; rateLabel: string };
  hq: { orders: number; errors: number; rate: number; rateLabel: string };
}

interface QuarterlyQualityItem {
  quarter: string;
  periodNote: string;
  hqErrorMillion: number; // 总部差错金额（百万）
  systemErrorMillion: number; // 系统差错金额（百万）
  totalErrorMillion: number; // 合计差错金额（百万）
  totalAmountLabel: string; // 柱顶金额文案（百万）
  totalChangeLabel: string; // 较 Q1 总额变化比例文案
  systemChangeVsQ1: string; // 系统较 Q1 系统变动比例
  totalOrders: number;
  total: {
    overallErrors: number;
    overallRate: number;
    overallRateLabel: string;
    systemRate: number;
    systemRateLabel: string;
    roles: RoleMetrics;
  };
}

const quarterlyQualityData: QuarterlyQualityItem[] = [
  {
    quarter: "26 Q1",
    periodNote: "1–3 月合计",
    hqErrorMillion: 7.48,
    systemErrorMillion: 3.09,
    totalErrorMillion: 10.57,
    totalAmountLabel: "10.57",
    totalChangeLabel: "基线",
    systemChangeVsQ1: "基线",
    totalOrders: 13187564,
    total: {
      overallErrors: 85080,
      overallRate: 0.645,
      overallRateLabel: "0.645%",
      systemRate: 0.217,
      systemRateLabel: "0.217%",
      roles: {
        system: { orders: 6469188, errors: 14027, rate: 0.217, rateLabel: "0.217%" },
        hq: { orders: 4594276, errors: 34888, rate: 0.759, rateLabel: "0.759%" },
      },
    },
  },
  {
    quarter: "26 Q2",
    periodNote: "4–6 月合计",
    hqErrorMillion: 6.21,
    systemErrorMillion: 2.72,
    totalErrorMillion: 8.93,
    totalAmountLabel: "8.93",
    totalChangeLabel: "-15.5%",
    systemChangeVsQ1: "-12.1%",
    totalOrders: 15653503,
    total: {
      overallErrors: 82393,
      overallRate: 0.526,
      overallRateLabel: "0.526%",
      systemRate: 0.103,
      systemRateLabel: "0.103%",
      roles: {
        system: { orders: 7647948, errors: 7896, rate: 0.103, rateLabel: "0.103%" },
        hq: { orders: 6506378, errors: 46387, rate: 0.713, rateLabel: "0.713%" },
      },
    },
  },
  {
    quarter: "26 Q3",
    periodNote: "7–9 月合计",
    hqErrorMillion: 11.52,
    systemErrorMillion: 1.86,
    totalErrorMillion: 13.38,
    totalAmountLabel: "13.38",
    totalChangeLabel: "+26.6%",
    systemChangeVsQ1: "-39.9%",
    totalOrders: 15199846,
    total: {
      overallErrors: 96848,
      overallRate: 0.637,
      overallRateLabel: "0.637%",
      systemRate: 0.102,
      systemRateLabel: "0.102%",
      roles: {
        system: { orders: 7195604, errors: 7334, rate: 0.102, rateLabel: "0.102%" },
        hq: { orders: 6486908, errors: 60759, rate: 0.937, rateLabel: "0.937%" },
      },
    },
  },
  {
    quarter: "26 Q4",
    periodNote: "10–12 月合计 · 12月暂估",
    hqErrorMillion: 6.01,
    systemErrorMillion: 2.09,
    totalErrorMillion: 8.10,
    totalAmountLabel: "8.10",
    totalChangeLabel: "-23.4%",
    systemChangeVsQ1: "-32.4%",
    totalOrders: 14585000,
    total: {
      overallErrors: 52493,
      overallRate: 0.360,
      overallRateLabel: "0.360%",
      systemRate: 0.070,
      systemRateLabel: "0.070%",
      roles: {
        system: { orders: 9184250, errors: 6468, rate: 0.070, rateLabel: "0.070%" },
        hq: { orders: 5400750, errors: 46025, rate: 0.852, rateLabel: "0.852%" },
      },
    },
  },
];


const renderStackedTotalLabel = ({ x, y, width, value, index }: any) => {
  if (typeof x !== "number" || typeof y !== "number" || typeof width !== "number" || !value) {
    return null;
  }
  const cx = x + width / 2;
  const isPeak = index === 2; // Q3 13.38
  const isLast = index === quarterlyQualityData.length - 1;
  return (
    <text
      x={cx}
      y={y + 20}
      textAnchor="middle"
      fill={isPeak ? "#faf9f6" : "#141413"}
      fontSize={13.5}
      fontWeight={isPeak || isLast ? 700 : 600}
      fontFamily="var(--font-sans, sans-serif)"
    >
      {value}
    </text>
  );
};

const renderQuarterTick = ({ x, y, payload }: any) => {
  const isQ3 = payload?.value === "26 Q3";
  return (
    <g transform={`translate(${x},${y})`}>
      <text
        x={0}
        y={0}
        dy={15}
        textAnchor="middle"
        fill={isQ3 ? "#1b3b82" : "#292524"}
        fontSize={14.5}
        fontWeight={isQ3 ? 700 : 600}
        fontFamily="var(--font-sans, sans-serif)"
      >
        {payload?.value}
      </text>
      {isQ3 && (
        <text
          x={0}
          y={0}
          dy={32}
          textAnchor="middle"
          fill="#1b3b82"
          fontSize={13}
          fontWeight={600}
          fontFamily="var(--font-sans, sans-serif)"
        >
          世界杯期间
        </text>
      )}
    </g>
  );
};

const renderOverallLineLabel = ({ x, y, value, index }: any) => {
  if (typeof x !== "number" || typeof y !== "number" || value === undefined) return null;
  const isFirst = index === 0;
  const isLast = index === quarterlyQualityData.length - 1;
  return (
    <text
      x={x}
      y={y - 12}
      textAnchor="middle"
      fill="#141413"
      fontSize={isFirst || isLast ? 14 : 13.5}
      fontWeight={isFirst || isLast ? 700 : 600}
      fontFamily="var(--font-sans, sans-serif)"
      paintOrder="stroke fill"
      stroke="#faf9f6"
      strokeWidth={3.5}
      strokeLinejoin="round"
    >
      {value}
    </text>
  );
};

const renderSystemLineLabel =
  (position: "above" | "below") =>
  ({ x, y, value, index }: any) => {
    if (typeof x !== "number" || typeof y !== "number" || value === undefined) return null;
    const isFirst = index === 0;
    const isLast = index === quarterlyQualityData.length - 1;
    return (
      <text
        x={x}
        y={position === "below" ? y + 20 : y - 12}
        textAnchor="middle"
        fill="#1b3b82"
        fontSize={isFirst || isLast ? 13.5 : 13}
        fontWeight={isFirst || isLast ? 700 : 600}
        fontFamily="var(--font-sans, sans-serif)"
        paintOrder="stroke fill"
        stroke="#faf9f6"
        strokeWidth={3.5}
        strokeLinejoin="round"
      >
        {value}
      </text>
    );
  };

const renderCustomLegend = () => (
  <div className="flex flex-wrap items-center justify-start gap-x-5 gap-y-1.5 pt-2.5 text-[14.5px] text-[#292524]">
    <div className="flex items-center gap-1.5 font-medium text-[#423e3a]">
      <span className="h-2.5 w-2.5 bg-[#bfb7a8] shrink-0" />
      <span>总部差错金额（百万）</span>
    </div>
    <div className="flex items-center gap-1.5 font-semibold text-[#1b3b82]">
      <span className="h-2.5 w-2.5 bg-[#1b3b82] shrink-0" />
      <span>系统差错金额（百万）</span>
    </div>
    <div className="flex items-center gap-1.5 font-semibold text-[#141413]">
      <span className="h-0.5 w-4 bg-[#141413] inline-block my-auto shrink-0" />
      <span>全盘总差错率</span>
    </div>
    <div className="flex items-center gap-1.5 font-semibold text-[#1b3b82]">
      <span className="w-4 border-t-2 border-dashed border-[#1b3b82] inline-block my-auto shrink-0" />
      <span>系统总差错率</span>
    </div>
  </div>
);

export const MonthlyQualityTrendChart: React.FC = () => {
  const chartData = quarterlyQualityData.map((d) => ({
    ...d,
    overallRate: d.total.overallRate,
    overallRateLabel: d.total.overallRateLabel,
    systemRate: d.total.systemRate,
    systemRateLabel: d.total.systemRateLabel,
  }));

  const rightDomain: [number, number] = [0, 0.75];
  const rightTicks = [0, 0.25, 0.5, 0.75];

  return (
    <ReportChartCard
      title="差错额与差错率趋势"
      description={highlightNumbers(
        "除 Q3 受世界杯影响阶段性反弹外，全年[[差错额与差错率整体呈下降趋势]]，审核质量持续向好。"
      )}
      bodyHeight="h-auto"
      footnote="注：差错金额单位为百万。Q3 含世界杯期；Q4 为 10–12 月合计（外包清退完毕，系统直出占比 62.97%，12 月达 65.00%），其中 12 月差错金额暂按较 11 月总单量 -10%、差错率 -10%（11 月 × 0.81）测算，待月底结束后更新。"
    >
      <div className="flex flex-col h-full justify-between">
        <div className="h-[340px] pt-1">
          <ResponsiveContainer width="100%" height="100%">
            <ComposedChart
              data={chartData}
              barSize={64}
              margin={{ top: 52, right: 24, left: 10, bottom: 20 }}
            >
              <CartesianGrid vertical={false} strokeDasharray="3 3" stroke={chartColors.grid} />
              <XAxis
                dataKey="quarter"
                stroke={chartColors.line}
                tick={renderQuarterTick}
                tickLine={false}
              />

              <YAxis
                yAxisId="left"
                width={68}
                stroke={chartColors.line}
                tick={{ ...chartAxisTick, fill: "#423e3a", fontSize: 13.5, fontFamily: "var(--font-sans, sans-serif)" }}
                tickFormatter={(val) => `${val}`}
                domain={[0, 24]}
                ticks={[0, 6, 12, 18, 24]}
                axisLine={false}
                tickLine={false}
              />

              <YAxis
                yAxisId="right"
                orientation="right"
                width={64}
                stroke="#141413"
                tick={{ ...chartAxisTick, fill: "#141413", fontSize: 13.5, fontWeight: 600, fontFamily: "var(--font-sans, sans-serif)" }}
                tickFormatter={(val) => `${Number(val).toFixed(2)}%`}
                domain={rightDomain}
                ticks={rightTicks}
                axisLine={false}
                tickLine={false}
              />

              <Legend content={renderCustomLegend} />

              <Bar
                yAxisId="left"
                dataKey="systemErrorMillion"
                name="系统差错金额"
                stackId="amount"
                fill="#1b3b82"
                radius={chartBarRadius.standard}
                isAnimationActive={false}
              />
              <Bar
                yAxisId="left"
                dataKey="hqErrorMillion"
                name="总部差错金额"
                stackId="amount"
                fill="#bfb7a8"
                radius={chartBarRadius.standard}
                isAnimationActive={false}
              >
                {chartData.map((entry) => (
                  <Cell
                    key={`hq-cell-${entry.quarter}`}
                    fill={entry.quarter === "26 Q3" ? "#6e675e" : "#bfb7a8"}
                  />
                ))}
                <LabelList dataKey="totalAmountLabel" content={renderStackedTotalLabel} />
              </Bar>

              <Line
                yAxisId="right"
                type="monotone"
                dataKey="overallRate"
                name="全盘总差错率"
                stroke="#141413"
                strokeWidth={2.5}
                dot={{ r: 4.5, fill: "#faf9f6", stroke: "#141413", strokeWidth: 2.2 }}
                activeDot={false}
                isAnimationActive={false}
              >
                <LabelList dataKey="overallRateLabel" content={renderOverallLineLabel} />
              </Line>

              <Line
                yAxisId="right"
                type="monotone"
                dataKey="systemRate"
                name="系统总差错率"
                stroke="#1b3b82"
                strokeWidth={2.25}
                strokeDasharray="5 3"
                dot={{ r: 4, fill: "#faf9f6", stroke: "#1b3b82", strokeWidth: 2.2 }}
                activeDot={false}
                isAnimationActive={false}
              >
                <LabelList
                  dataKey="systemRateLabel"
                  content={renderSystemLineLabel("above")}
                />
              </Line>
            </ComposedChart>
          </ResponsiveContainer>
        </div>
      </div>
    </ReportChartCard>
  );
};
