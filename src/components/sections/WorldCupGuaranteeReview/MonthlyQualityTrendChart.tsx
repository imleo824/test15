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
    quarter: "26 Q4（10月）",
    periodNote: "10 月单月",
    hqErrorAmount: 2361744,
    systemErrorAmount: 581680,
    hqErrorAmountWan: 236.17,
    systemErrorAmountWan: 58.17,
    totalErrorAmountWan: 294.34,
    totalAmountLabel: "294.3万",
    totalOrders: 4776676,
    total: {
      overallErrors: 18995,
      overallRate: 0.398,
      overallRateLabel: "0.398%",
      systemRate: 0.069,
      systemRateLabel: "0.069%",
      roles: {
        system: { orders: 2864440, errors: 2003, rate: 0.069, rateLabel: "0.069%" },
        hq: { orders: 1912236, errors: 16992, rate: 0.880, rateLabel: "0.880%" },
      },
    },
    arbitrage: {
      overallErrors: 5476,
      overallRate: 0.115,
      overallRateLabel: "0.115%",
      systemRate: 0.058,
      systemRateLabel: "0.058%",
      roles: {
        system: { orders: 2864440, errors: 1659, rate: 0.058, rateLabel: "0.058%" },
        hq: { orders: 1912236, errors: 3817, rate: 0.190, rateLabel: "0.190%" },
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
    <div style={chartTooltipStyle} className="p-3 space-y-2.5 min-w-[285px] tabular-nums">
      <div className="border-b border-[#e5e2da] pb-1.5 flex items-baseline justify-between gap-4">
        <span className="font-bold text-[#141413] text-sm">
          {item.quarter}（{item.periodNote}）
        </span>
        <span className="text-xs text-[#57534e]">
          总单量 {item.totalOrders.toLocaleString()}
        </span>
      </div>

      {item.quarter === "26 Q3" && (
        <div className="bg-[#f3f1ec] border-l-2 border-l-[#1b3b82] px-2.5 py-1 text-xs font-semibold text-[#1b3b82]">
          标记：主要是世界杯期间导致
        </div>
      )}

      {/* 核心 1：总质检金额 */}
      <div className="space-y-1 text-xs sm:text-[13px]">
        <div className="flex items-center justify-between gap-4 font-bold text-[#141413]">
          <span>总质检金额（总部 + 系统）</span>
          <span className="text-[#1b3b82]">{item.totalErrorAmountWan.toFixed(2)} 万</span>
        </div>
        <div className="flex items-center justify-between gap-4 text-[#57534e]">
          <span className="flex items-center gap-1.5">
            <span className="w-2 h-2 bg-[#cfcbc2] inline-block shrink-0" />
            <span>总部错误金额</span>
          </span>
          <span>{formatWan(item.hqErrorAmount)}</span>
        </div>
        <div className="flex items-center justify-between gap-4 text-[#57534e]">
          <span className="flex items-center gap-1.5">
            <span className="w-2 h-2 bg-[#1b3b82] inline-block shrink-0" />
            <span>系统错误金额</span>
          </span>
          <span>{formatWan(item.systemErrorAmount)}</span>
        </div>
      </div>

      {/* 核心 2：错误率 */}
      <div className="border-t border-[#e5e2da] pt-2 space-y-1 text-xs sm:text-[13px]">
        <div className="flex items-center justify-between gap-4 font-bold text-[#141413]">
          <span>{scope === "total" ? "全盘总错误率（带流水）" : "全盘套利错误率（不带流水）"}</span>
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
          <div className="flex items-center justify-between gap-4 text-[#57534e]">
            <span>外包审核</span>
            <span>
              {roles.outsource.rateLabel}（{roles.outsource.errors.toLocaleString()} / {roles.outsource.orders.toLocaleString()}）
            </span>
          </div>
        )}
        {roles.remote && (
          <div className="flex items-center justify-between gap-4 text-[#57534e]">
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
    <g>
      {isPeak && (
        <g>
          <rect
            x={cx - 78}
            y={8}
            width={156}
            height={24}
            fill="#f3f1ec"
            stroke="#1b3b82"
            strokeWidth={1.25}
          />
          <text
            x={cx}
            y={24}
            textAnchor="middle"
            fill="#1b3b82"
            fontSize={12}
            fontWeight={700}
            fontFamily="var(--font-sans, sans-serif)"
          >
            主要是世界杯期间导致
          </text>
          <line
            x1={cx}
            y1={32}
            x2={cx}
            y2={50}
            stroke="#1b3b82"
            strokeWidth={1.15}
            strokeDasharray="2.5 2.5"
            strokeOpacity={0.75}
          />
        </g>
      )}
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
    </g>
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
        fontSize={14}
        fontWeight={isQ3 ? 700 : 600}
        fontFamily="var(--font-sans, sans-serif)"
      >
        {payload?.value}
      </text>
      {isQ3 && (
        <text
          x={0}
          y={0}
          dy={31}
          textAnchor="middle"
          fill="#1b3b82"
          fontSize={11.5}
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
  <div className="flex flex-wrap items-center justify-start gap-x-5 gap-y-1.5 pt-2.5 text-[13px] text-[#292524]">
    <div className="flex items-center gap-1.5 font-medium text-[#57534e]">
      <span className="h-2.5 w-2.5 bg-[#cfcbc2] shrink-0" />
      <span>总部错误金额（万元）</span>
    </div>
    <div className="flex items-center gap-1.5 font-semibold text-[#1b3b82]">
      <span className="h-2.5 w-2.5 bg-[#1b3b82] shrink-0" />
      <span>系统错误金额（万元）</span>
    </div>
    <div className="flex items-center gap-1.5 font-semibold text-[#141413]">
      <span className="h-0.5 w-4 bg-[#141413] inline-block my-auto shrink-0" />
      <span>{scope === "total" ? "全盘总错误率（带流水）" : "全盘套利错误率（不带流水）"}</span>
    </div>
    <div className="flex items-center gap-1.5 font-semibold text-[#1b3b82]">
      <span className="w-4 border-t-2 border-dashed border-[#1b3b82] inline-block my-auto shrink-0" />
      <span>{scope === "total" ? "系统总错误率" : "系统套利错误率"}</span>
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
      title="季度质检质量趋势对比"
      subtitle="26 Q1 – 26 Q4（截至 10 月） · 单位：总质检金额（万元） / 错误率（%）"
      badge={
        <div className="inline-flex border border-[#cfcbc2] text-xs font-medium print:hidden">
          <button
            type="button"
            onClick={() => setScope("total")}
            className={`px-2.5 py-1 transition-colors cursor-pointer ${
              scope === "total"
                ? "bg-[#141413] text-[#faf9f6] font-semibold"
                : "bg-transparent text-[#57534e] hover:text-[#141413]"
            }`}
          >
            总错误（带流水）
          </button>
          <button
            type="button"
            onClick={() => setScope("arbitrage")}
            className={`px-2.5 py-1 border-l border-[#cfcbc2] transition-colors cursor-pointer ${
              scope === "arbitrage"
                ? "bg-[#141413] text-[#faf9f6] font-semibold"
                : "bg-transparent text-[#57534e] hover:text-[#141413]"
            }`}
          >
            套利错误（不带流水）
          </button>
        </div>
      }
      description={
        scope === "total"
          ? highlightNumbers(
              "系统错误金额逐季压降（Q1 [[308.99 万]] ➔ Q2 271.71 万 ➔ Q3 185.67 万 ➔ Q4 十月 58.17 万）；Q3 总额冲高至 [[1,338.01 万]]（主要是世界杯期间导致），Q4 回落且全盘总错误率降至 [[0.398%]]（系统 0.217% ➔ [[0.069%]]）。"
            )
          : highlightNumbers(
              "剔除流水类差错后，全盘套利错误率由 Q1 0.229% 降至 Q4 [[0.115%]]（Q3 小幅反弹至 0.155% 主要是世界杯期间导致），系统套利错误率由 0.216% 压降至 [[0.058%]]（-73.1%）。"
            )
      }
      bodyHeight="h-auto"
      footnote="注：左轴堆叠柱为总质检金额（总部错误金额 + 系统错误金额），Q3 金额与错误率阶段性走高主要是世界杯期间导致；Q1–Q3 为整季 3 个月合计，Q4 仅含 10 月实盘数据。"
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
                tick={{ ...chartAxisTick, fill: "#57534e", fontSize: 13.5, fontFamily: "var(--font-sans, sans-serif)" }}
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
                cursor={{ fill: "rgba(243, 241, 236, 0.7)" }}
                content={<CustomTooltip scope={scope} />}
              />

              <Legend content={renderCustomLegend(scope)} />

              <Bar
                yAxisId="left"
                dataKey="systemErrorAmountWan"
                name="系统错误金额"
                stackId="amount"
                fill="#1b3b82"
                radius={chartBarRadius.standard}
                isAnimationActive={false}
              />
              <Bar
                yAxisId="left"
                dataKey="hqErrorAmountWan"
                name="总部错误金额"
                stackId="amount"
                fill="#cfcbc2"
                radius={chartBarRadius.standard}
                isAnimationActive={false}
              >
                {chartData.map((entry) => (
                  <Cell
                    key={`hq-cell-${entry.quarter}`}
                    fill={entry.quarter === "26 Q3" ? "#b8b1a5" : "#cfcbc2"}
                  />
                ))}
                <LabelList dataKey="totalAmountLabel" content={renderStackedTotalLabel} />
              </Bar>

              <Line
                yAxisId="right"
                type="monotone"
                dataKey="overallRate"
                name={scope === "total" ? "全盘总错误率" : "全盘套利错误率"}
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
                name={scope === "total" ? "系统总错误率" : "系统套利错误率"}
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
