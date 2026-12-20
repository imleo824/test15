import React, { useState } from "react";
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
} from "recharts";
import { ReportChartCard } from "../../ReportSections";
import { highlightNumbers } from "./utils";
import {
  chartAxisTick,
  chartColors,
  chartBarRadius,
  chartTooltipStyle,
} from "./chartStyles";

type ErrorScope = "total" | "arbitrage";

interface RoleMetrics {
  system: { orders: number; errors: number; rate: number; rateLabel: string };
  hq: { orders: number; errors: number; rate: number; rateLabel: string };
  remote?: { orders: number; errors: number; rate: number; rateLabel: string };
  outsource?: { orders: number; errors: number; rate: number; rateLabel: string };
}

interface QuarterlyQualityItem {
  quarter: string;
  periodNote: string;
  hqErrorAmount: number; // 元
  systemErrorAmount: number; // 元
  hqErrorAmountWan: number; // 万元
  systemErrorAmountWan: number; // 万元
  totalErrorAmountWan: number; // 万元
  totalAmountLabel: string;
  totalOrders: number;
  total: {
    overallErrors: number;
    overallRate: number;
    overallRateLabel: string;
    systemRate: number;
    systemRateLabel: string;
    roles: RoleMetrics;
  };
  arbitrage: {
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
    hqErrorAmount: 7477388,
    systemErrorAmount: 3089916,
    hqErrorAmountWan: 747.74,
    systemErrorAmountWan: 308.99,
    totalErrorAmountWan: 1056.73,
    totalAmountLabel: "1,056.7万",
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
        remote: { orders: 746759, errors: 11253, rate: 1.507, rateLabel: "1.507%" },
        outsource: { orders: 1377341, errors: 24912, rate: 1.809, rateLabel: "1.809%" },
      },
    },
    arbitrage: {
      overallErrors: 30194,
      overallRate: 0.229,
      overallRateLabel: "0.229%",
      systemRate: 0.216,
      systemRateLabel: "0.216%",
      roles: {
        system: { orders: 6469188, errors: 13980, rate: 0.216, rateLabel: "0.216%" },
        hq: { orders: 4594276, errors: 7730, rate: 0.168, rateLabel: "0.168%" },
        remote: { orders: 746759, errors: 2914, rate: 0.390, rateLabel: "0.390%" },
        outsource: { orders: 1377341, errors: 5570, rate: 0.404, rateLabel: "0.404%" },
      },
    },
  },
  {
    quarter: "26 Q2",
    periodNote: "4–6 月合计",
    hqErrorAmount: 6210610,
    systemErrorAmount: 2717102,
    hqErrorAmountWan: 621.06,
    systemErrorAmountWan: 271.71,
    totalErrorAmountWan: 892.77,
    totalAmountLabel: "892.8万",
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
        outsource: { orders: 1499177, errors: 28110, rate: 1.875, rateLabel: "1.875%" },
      },
    },
    arbitrage: {
      overallErrors: 21586,
      overallRate: 0.138,
      overallRateLabel: "0.138%",
      systemRate: 0.102,
      systemRateLabel: "0.102%",
      roles: {
        system: { orders: 7647948, errors: 7810, rate: 0.102, rateLabel: "0.102%" },
        hq: { orders: 6506378, errors: 10701, rate: 0.164, rateLabel: "0.164%" },
        outsource: { orders: 1499177, errors: 3075, rate: 0.205, rateLabel: "0.205%" },
      },
    },
  },
  {
    quarter: "26 Q3",
    periodNote: "7–9 月合计",
    hqErrorAmount: 11523323,
    systemErrorAmount: 1856745,
    hqErrorAmountWan: 1152.33,
    systemErrorAmountWan: 185.67,
    totalErrorAmountWan: 1338.01,
    totalAmountLabel: "1,338.0万",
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
        outsource: { orders: 1517334, errors: 28755, rate: 1.895, rateLabel: "1.895%" },
      },
    },
    arbitrage: {
      overallErrors: 23501,
      overallRate: 0.155,
      overallRateLabel: "0.155%",
      systemRate: 0.096,
      systemRateLabel: "0.096%",
      roles: {
        system: { orders: 7195604, errors: 6924, rate: 0.096, rateLabel: "0.096%" },
        hq: { orders: 6486908, errors: 14335, rate: 0.221, rateLabel: "0.221%" },
        outsource: { orders: 1517334, errors: 2242, rate: 0.148, rateLabel: "0.148%" },
      },
    },
  },
  {
    quarter: "26 Q4",
    periodNote: "10–12 月合计 · 12月暂估",
    hqErrorAmount: 6634300,
    systemErrorAmount: 1571600,
    hqErrorAmountWan: 663.43,
    systemErrorAmountWan: 157.16,
    totalErrorAmountWan: 820.59,
    totalAmountLabel: "820.6万",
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
    arbitrage: {
      overallErrors: 15096,
      overallRate: 0.104,
      overallRateLabel: "0.104%",
      systemRate: 0.057,
      systemRateLabel: "0.057%",
      roles: {
        system: { orders: 9184250, errors: 5193, rate: 0.057, rateLabel: "0.057%" },
        hq: { orders: 5400750, errors: 9903, rate: 0.183, rateLabel: "0.183%" },
      },
    },
  },
];

const formatWan = (val: number) => `${(val / 10000).toFixed(2)}万`;

const CustomTooltip = ({
  active,
  payload,
  scope,
}: {
  active?: boolean;
  payload?: any[];
  scope: ErrorScope;
}) => {
  if (!active || !payload || payload.length === 0) return null;
  const item = payload[0]?.payload as QuarterlyQualityItem & {
    overallRate: number;
    overallRateLabel: string;
    systemRate: number;
    systemRateLabel: string;
  };
  if (!item) return null;

  const activeData = item[scope];
  const { roles } = activeData;

  return (
    <div style={chartTooltipStyle} className="p-3.5 space-y-2.5 min-w-[300px] tabular-nums">
      <div className="border-b border-[#d9d2c5] pb-1.5 flex items-baseline justify-between gap-4">
        <span className="font-bold text-[#141413] text-[15px]">
          {item.quarter}（{item.periodNote}）
        </span>
        <span className="text-[13.5px] text-[#423e3a]">
          总单量 {item.totalOrders.toLocaleString()}
        </span>
      </div>

      {item.quarter === "26 Q3" && (
        <div className="bg-[#efece4] px-2.5 py-1 text-[13.5px] font-medium text-[#1b3b82]">
          备注：Q3 含世界杯赛事期
        </div>
      )}

      {/* 核心 1：总差错金额 */}
      <div className="space-y-1 text-[14px]">
        <div className="flex items-center justify-between gap-4 font-bold text-[#141413]">
          <span>总差错金额（总部 + 系统）</span>
          <span className="text-[#1b3b82]">{item.totalErrorAmountWan.toFixed(2)} 万</span>
        </div>
        <div className="flex items-center justify-between gap-4 text-[#423e3a]">
          <span className="flex items-center gap-1.5">
            <span className="w-2 h-2 bg-[#bfb7a8] inline-block shrink-0" />
            <span>总部差错金额</span>
          </span>
          <span>{formatWan(item.hqErrorAmount)}</span>
        </div>
        <div className="flex items-center justify-between gap-4 text-[#423e3a]">
          <span className="flex items-center gap-1.5">
            <span className="w-2 h-2 bg-[#1b3b82] inline-block shrink-0" />
            <span>系统差错金额</span>
          </span>
          <span>{formatWan(item.systemErrorAmount)}</span>
        </div>
      </div>

      {/* 核心 2：差错率 */}
      <div className="border-t border-[#d9d2c5] pt-2 space-y-1 text-[14px]">
        <div className="flex items-center justify-between gap-4 font-bold text-[#141413]">
          <span>{scope === "total" ? "全盘总差错率（含流水）" : "全盘套利差错率（不含流水）"}</span>
          <span>
            {activeData.overallRateLabel}（{activeData.overallErrors.toLocaleString()}单）
          </span>
        </div>
        <div className="flex items-center justify-between gap-4 text-[#1b3b82] font-semibold">
          <span>系统审核</span>
          <span>
            {roles.system.rateLabel}（{roles.system.errors.toLocaleString()} / {roles.system.orders.toLocaleString()}）
          </span>
        </div>
        <div className="flex items-center justify-between gap-4 text-[#292524]">
          <span>总部审核</span>
          <span>
            {roles.hq.rateLabel}（{roles.hq.errors.toLocaleString()} / {roles.hq.orders.toLocaleString()}）
          </span>
        </div>
        {roles.outsource && (
          <div className="flex items-center justify-between gap-4 text-[#423e3a]">
            <span>外包审核</span>
            <span>
              {roles.outsource.rateLabel}（{roles.outsource.errors.toLocaleString()} / {roles.outsource.orders.toLocaleString()}）
            </span>
          </div>
        )}
        {roles.remote && (
          <div className="flex items-center justify-between gap-4 text-[#423e3a]">
            <span>远程审核</span>
            <span>
              {roles.remote.rateLabel}（{roles.remote.errors.toLocaleString()} / {roles.remote.orders.toLocaleString()}）
            </span>
          </div>
        )}
      </div>
    </div>
  );
};

const renderStackedTotalLabel = ({ x, y, width, value, index }: any) => {
  if (typeof x !== "number" || typeof y !== "number" || typeof width !== "number" || !value) {
    return null;
  }
  const cx = x + width / 2;
  const isPeak = index === 2; // Q3 1,338.0万
  const isLast = index === quarterlyQualityData.length - 1;
  return (
    <text
      x={cx}
      y={y - 8}
      textAnchor="middle"
      fill={isPeak ? "#1b3b82" : "#292524"}
      fontSize={13.5}
      fontWeight={isPeak || isLast ? 700 : 600}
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

const renderCustomLegend = (scope: ErrorScope) => () => (
  <div className="flex flex-wrap items-center justify-start gap-x-5 gap-y-1.5 pt-2.5 text-[14.5px] text-[#292524]">
    <div className="flex items-center gap-1.5 font-medium text-[#423e3a]">
      <span className="h-2.5 w-2.5 bg-[#bfb7a8] shrink-0" />
      <span>总部差错金额（万元）</span>
    </div>
    <div className="flex items-center gap-1.5 font-semibold text-[#1b3b82]">
      <span className="h-2.5 w-2.5 bg-[#1b3b82] shrink-0" />
      <span>系统差错金额（万元）</span>
    </div>
    <div className="flex items-center gap-1.5 font-semibold text-[#141413]">
      <span className="h-0.5 w-4 bg-[#141413] inline-block my-auto shrink-0" />
      <span>{scope === "total" ? "全盘总差错率（含流水）" : "全盘套利差错率（不含流水）"}</span>
    </div>
    <div className="flex items-center gap-1.5 font-semibold text-[#1b3b82]">
      <span className="w-4 border-t-2 border-dashed border-[#1b3b82] inline-block my-auto shrink-0" />
      <span>{scope === "total" ? "系统总差错率" : "系统套利差错率"}</span>
    </div>
  </div>
);

export const MonthlyQualityTrendChart: React.FC = () => {
  const [scope, setScope] = useState<ErrorScope>("total");

  const chartData = quarterlyQualityData.map((d) => ({
    ...d,
    overallRate: d[scope].overallRate,
    overallRateLabel: d[scope].overallRateLabel,
    systemRate: d[scope].systemRate,
    systemRateLabel: d[scope].systemRateLabel,
  }));

  const rightDomain: [number, number] = scope === "total" ? [0, 0.8] : [0, 0.3];
  const rightTicks =
    scope === "total" ? [0, 0.2, 0.4, 0.6, 0.8] : [0, 0.1, 0.2, 0.3];

  return (
    <ReportChartCard
      title="季度质检差错金额与差错率趋势"
      badge={
        <div className="inline-flex bg-[#faf9f6] border border-[#d9d2c5] p-0.5 text-[14px] font-medium print:hidden shrink-0">
          <button
            type="button"
            onClick={() => setScope("total")}
            className={`px-3 py-1 cursor-pointer whitespace-nowrap ${
              scope === "total"
                ? "bg-[#141413] text-[#faf9f6] font-semibold"
                : "bg-transparent text-[#423e3a] hover:text-[#141413]"
            }`}
          >
            总差错（含流水）
          </button>
          <button
            type="button"
            onClick={() => setScope("arbitrage")}
            className={`px-3 py-1 cursor-pointer whitespace-nowrap ${
              scope === "arbitrage"
                ? "bg-[#141413] text-[#faf9f6] font-semibold"
                : "bg-transparent text-[#423e3a] hover:text-[#141413]"
            }`}
          >
            套利差错（不含流水）
          </button>
        </div>
      }
      description={
        scope === "total"
          ? highlightNumbers(
              "系统差错金额逐季下降（Q1 [[308.99 万]] ➔ Q2 271.71 万 ➔ Q3 185.67 万 ➔ Q4 [[157.16 万]]）；Q3 总额因世界杯升至 [[1,338.01 万]]，Q4 降至 [[820.59 万]]，总差错率降至 [[0.360%]]（系统从 0.217% 降至 [[0.070%]]）。"
            )
          : highlightNumbers(
              "去掉流水差错后，整体套利差错率从 Q1 0.229% 降至 Q4 [[0.104%]]（Q3 因世界杯升至 0.155%），系统套利差错率从 0.216% 降至 [[0.057%]]（-73.6%）。"
            )
      }
      bodyHeight="h-auto"
      footnote="注：Q3 含世界杯期；Q4 为 10–12 月合计（外包清退完毕，系统直出占比 62.97%，12 月达 65.00%）。12 月暂按较 11 月总单量 -10%、差错率 -10% 测算，待月底结束后更新。"
    >
      <div className="flex flex-col h-full justify-between">
        <div className="h-[360px] pt-1">
          <ResponsiveContainer width="100%" height="100%">
            <ComposedChart
              data={chartData}
              barSize={68}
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
                tickFormatter={(val) => `${val}万`}
                domain={[0, 2000]}
                ticks={[0, 500, 1000, 1500, 2000]}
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

              <Tooltip
                cursor={{ fill: "rgba(239, 236, 228, 0.7)" }}
                content={<CustomTooltip scope={scope} />}
              />

              <Legend content={renderCustomLegend(scope)} />

              <Bar
                yAxisId="left"
                dataKey="systemErrorAmountWan"
                name="系统差错金额"
                stackId="amount"
                fill="#1b3b82"
                radius={chartBarRadius.standard}
                isAnimationActive={false}
              />
              <Bar
                yAxisId="left"
                dataKey="hqErrorAmountWan"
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
                name={scope === "total" ? "全盘总差错率" : "全盘套利差错率"}
                stroke="#141413"
                strokeWidth={2.5}
                dot={{ r: 4.5, fill: "#faf9f6", stroke: "#141413", strokeWidth: 2.2 }}
                activeDot={{ r: 6.5 }}
                isAnimationActive={false}
              >
                <LabelList dataKey="overallRateLabel" content={renderOverallLineLabel} />
              </Line>

              <Line
                yAxisId="right"
                type="monotone"
                dataKey="systemRate"
                name={scope === "total" ? "系统总差错率" : "系统套利差错率"}
                stroke="#1b3b82"
                strokeWidth={2.25}
                strokeDasharray="5 3"
                dot={{ r: 4, fill: "#faf9f6", stroke: "#1b3b82", strokeWidth: 2.2 }}
                activeDot={{ r: 6 }}
                isAnimationActive={false}
              >
                <LabelList
                  dataKey="systemRateLabel"
                  content={renderSystemLineLabel(scope === "total" ? "above" : "below")}
                />
              </Line>
            </ComposedChart>
          </ResponsiveContainer>
        </div>
      </div>
    </ReportChartCard>
  );
};
