import React from "react";
import {
  ComposedChart,
  Bar,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  ResponsiveContainer,
  LabelList,
  Cell,
  Customized,
  usePlotArea,
  useXAxisScale,
  useYAxisScale,
} from "recharts";
import { ReportBubbleList, ReportChartCard, ReportChartLegend } from "../../ReportSections";
import { highlightNumbers } from "./utils";
import {
  chartAxisTick,
  chartColors,
  chartBarRadius,
  ibcsColors,
  type RechartsAxisTickProps,
  type RechartsLabelProps,
} from "./chartStyles";
import { QUARTER_25Q4, QUARTER_METRICS, QUALITY_METRICS } from "./reportMetrics";
import { IbcsSpanCalloutSvg } from "./IbcsSpanCallout";


interface RoleMetrics {
  system: { orders: number; errors: number; rate: number; rateLabel: string };
  manual: { orders: number; errors: number; rate: number; rateLabel: string };
}

interface QuarterlyQualityItem {
  quarter: string;
  periodNote: string;
  manualErrorMillion: number; // 人工质检金额（百万，涵盖总部/外包/远程）
  systemErrorMillion: number; // 系统质检金额（百万）
  totalErrorMillion: number; // 合计质检金额（百万）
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
    quarter: QUARTER_25Q4.quarter,
    periodNote: QUARTER_25Q4.periodNote,
    manualErrorMillion: QUARTER_25Q4.manual.amountBw,
    systemErrorMillion: QUARTER_25Q4.system.amountBw,
    totalErrorMillion: QUARTER_25Q4.totalAmountBw,
    totalAmountLabel: QUARTER_25Q4.totalAmountBw.toFixed(2),
    totalChangeLabel: "基线",
    systemChangeVsQ1: "基线",
    totalOrders: QUARTER_25Q4.totalOrders,
    total: {
      overallErrors: QUARTER_25Q4.totalErrors,
      overallRate: QUARTER_25Q4.totalRate,
      overallRateLabel: QUARTER_25Q4.totalRateLabel,
      systemRate: QUARTER_25Q4.system.rate,
      systemRateLabel: QUARTER_25Q4.system.rateLabel,
      roles: {
        system: {
          orders: QUARTER_25Q4.system.orders,
          errors: QUARTER_25Q4.system.errors,
          rate: QUARTER_25Q4.system.rate,
          rateLabel: QUARTER_25Q4.system.rateLabel,
        },
        manual: {
          orders: QUARTER_25Q4.manual.orders,
          errors: QUARTER_25Q4.manual.errors,
          rate: QUARTER_25Q4.manual.rate,
          rateLabel: QUARTER_25Q4.manual.rateLabel,
        },
      },
    },
  },
  {
    quarter: QUARTER_METRICS.q1.quarter,
    periodNote: QUARTER_METRICS.q1.periodNote,
    manualErrorMillion: QUARTER_METRICS.q1.manual.amountBw,
    systemErrorMillion: QUARTER_METRICS.q1.system.amountBw,
    totalErrorMillion: QUARTER_METRICS.q1.totalAmountBw,
    totalAmountLabel: QUARTER_METRICS.q1.totalAmountBw.toFixed(2),
    totalChangeLabel: "基线",
    systemChangeVsQ1: "基线",
    totalOrders: QUARTER_METRICS.q1.totalOrders,
    total: {
      overallErrors: QUARTER_METRICS.q1.totalErrors,
      overallRate: QUARTER_METRICS.q1.totalRate,
      overallRateLabel: `${QUARTER_METRICS.q1.totalRate.toFixed(3)}%`,
      systemRate: QUARTER_METRICS.q1.system.rate,
      systemRateLabel: QUARTER_METRICS.q1.system.rateLabel,
      roles: {
        system: {
          orders: QUARTER_METRICS.q1.system.orders,
          errors: QUARTER_METRICS.q1.system.errors,
          rate: QUARTER_METRICS.q1.system.rate,
          rateLabel: QUARTER_METRICS.q1.system.rateLabel,
        },
        manual: {
          orders: QUARTER_METRICS.q1.manual.orders,
          errors: QUARTER_METRICS.q1.manual.errors,
          rate: QUARTER_METRICS.q1.manual.rate,
          rateLabel: QUARTER_METRICS.q1.manual.rateLabel,
        },
      },
    },
  },
  {
    quarter: QUARTER_METRICS.q2.quarter,
    periodNote: QUARTER_METRICS.q2.periodNote,
    manualErrorMillion: QUARTER_METRICS.q2.manual.amountBw,
    systemErrorMillion: QUARTER_METRICS.q2.system.amountBw,
    totalErrorMillion: QUARTER_METRICS.q2.totalAmountBw,
    totalAmountLabel: QUARTER_METRICS.q2.totalAmountBw.toFixed(2),
    totalChangeLabel: "-27.3%",
    systemChangeVsQ1: "-12.1%",
    totalOrders: QUARTER_METRICS.q2.totalOrders,
    total: {
      overallErrors: QUARTER_METRICS.q2.totalErrors,
      overallRate: QUARTER_METRICS.q2.totalRate,
      overallRateLabel: `${QUARTER_METRICS.q2.totalRate.toFixed(3)}%`,
      systemRate: QUARTER_METRICS.q2.system.rate,
      systemRateLabel: QUARTER_METRICS.q2.system.rateLabel,
      roles: {
        system: {
          orders: QUARTER_METRICS.q2.system.orders,
          errors: QUARTER_METRICS.q2.system.errors,
          rate: QUARTER_METRICS.q2.system.rate,
          rateLabel: QUARTER_METRICS.q2.system.rateLabel,
        },
        manual: {
          orders: QUARTER_METRICS.q2.manual.orders,
          errors: QUARTER_METRICS.q2.manual.errors,
          rate: QUARTER_METRICS.q2.manual.rate,
          rateLabel: QUARTER_METRICS.q2.manual.rateLabel,
        },
      },
    },
  },
  {
    quarter: QUARTER_METRICS.q3.quarter,
    periodNote: QUARTER_METRICS.q3.periodNote,
    manualErrorMillion: QUARTER_METRICS.q3.manual.amountBw,
    systemErrorMillion: QUARTER_METRICS.q3.system.amountBw,
    totalErrorMillion: QUARTER_METRICS.q3.totalAmountBw,
    totalAmountLabel: QUARTER_METRICS.q3.totalAmountBw.toFixed(2),
    totalChangeLabel: "+4.1%",
    systemChangeVsQ1: "-39.9%",
    totalOrders: QUARTER_METRICS.q3.totalOrders,
    total: {
      overallErrors: QUARTER_METRICS.q3.totalErrors,
      overallRate: QUARTER_METRICS.q3.totalRate,
      overallRateLabel: `${QUARTER_METRICS.q3.totalRate.toFixed(3)}%`,
      systemRate: QUARTER_METRICS.q3.system.rate,
      systemRateLabel: QUARTER_METRICS.q3.system.rateLabel,
      roles: {
        system: {
          orders: QUARTER_METRICS.q3.system.orders,
          errors: QUARTER_METRICS.q3.system.errors,
          rate: QUARTER_METRICS.q3.system.rate,
          rateLabel: QUARTER_METRICS.q3.system.rateLabel,
        },
        manual: {
          orders: QUARTER_METRICS.q3.manual.orders,
          errors: QUARTER_METRICS.q3.manual.errors,
          rate: QUARTER_METRICS.q3.manual.rate,
          rateLabel: QUARTER_METRICS.q3.manual.rateLabel,
        },
      },
    },
  },
  {
    quarter: QUARTER_METRICS.q4.quarter,
    periodNote: QUARTER_METRICS.q4.periodNote,
    manualErrorMillion: QUARTER_METRICS.q4.manual.amountBw,
    systemErrorMillion: QUARTER_METRICS.q4.system.amountBw,
    totalErrorMillion: QUARTER_METRICS.q4.totalAmountBw,
    totalAmountLabel: QUARTER_METRICS.q4.totalAmountBw.toFixed(2),
    totalChangeLabel: QUALITY_METRICS.amountPct,
    systemChangeVsQ1: QUALITY_METRICS.sysAmountPct,
    totalOrders: QUARTER_METRICS.q4.totalOrders,
    total: {
      overallErrors: QUARTER_METRICS.q4.totalErrors,
      overallRate: QUARTER_METRICS.q4.totalRate,
      overallRateLabel: `${QUARTER_METRICS.q4.totalRate.toFixed(3)}%`,
      systemRate: QUARTER_METRICS.q4.system.rate,
      systemRateLabel: QUARTER_METRICS.q4.system.rateLabel,
      roles: {
        system: {
          orders: QUARTER_METRICS.q4.system.orders,
          errors: QUARTER_METRICS.q4.system.errors,
          rate: QUARTER_METRICS.q4.system.rate,
          rateLabel: QUARTER_METRICS.q4.system.rateLabel,
        },
        manual: {
          orders: QUARTER_METRICS.q4.manual.orders,
          errors: QUARTER_METRICS.q4.manual.errors,
          rate: QUARTER_METRICS.q4.manual.rate,
          rateLabel: QUARTER_METRICS.q4.manual.rateLabel,
        },
      },
    },
  },
];


interface PanelConfig {
  key: "system" | "manual" | "total";
  index: string;
  title: string;
  spanLabel: string;
  amountSpanLabel: string;
  subnote?: string;
  accentColor: string;
  barColor: string;
  q3BarColor?: string;
  q4BarColor?: string;
  barTextColor: string;
  q3BarTextColor?: string;
  q4BarTextColor?: string;
  amountDomain: [number, number];
  amountTicks: number[];
  rateDomain: [number, number];
  rateTicks: number[];
  rateTickFormatter: (val: number) => string;
  showWorldCupOnQ3: boolean;
  data: {
    quarter: string;
    shortQuarter: string;
    amount: number;
    amountLabel: string;
    rate: number;
    rateLabel: string;
  }[];
}

const renderBottomBarLabel =
  (barTextColor: string, q3BarTextColor?: string, q4BarTextColor?: string) =>
  ({ x, y, width, height, value, index }: RechartsLabelProps) => {
    if (
      typeof x !== "number" ||
      typeof y !== "number" ||
      typeof width !== "number" ||
      typeof height !== "number" ||
      value === undefined
    ) {
      return null;
    }
    const isBaseline = index === 0;
    const isQ3 = index === 3;
    const isQ4 = index === 4;
    const fill =
      (isBaseline || isQ4) && q4BarTextColor
        ? q4BarTextColor
        : isQ3 && q3BarTextColor
          ? q3BarTextColor
          : barTextColor;
    return (
      <text
        x={x + width / 2}
        y={y + height - 7}
        textAnchor="middle"
        fill={fill}
        fontSize={12}
        fontWeight={600}
        fontFamily="var(--font-sans, sans-serif)"
      >
        {value}
      </text>
    );
  };

const renderRateLineLabel =
  (accentColor: string) =>
  ({ x, y, value, index }: RechartsLabelProps) => {
    if (typeof x !== "number" || typeof y !== "number" || value === undefined) return null;
    const isEnd = index === 0 || index === 4;
    return (
      <text
        x={x}
        y={y - 10}
        textAnchor="middle"
        fill={accentColor}
        fontSize={12}
        fontWeight={isEnd ? 700 : 600}
        fontFamily="var(--font-sans, sans-serif)"
        paintOrder="stroke fill"
        stroke="#fcfcfb"
        strokeWidth={3}
        strokeLinejoin="round"
      >
        {value}
      </text>
    );
  };

const renderCompactQuarterTick =
  (showWorldCupOnQ3: boolean) =>
  ({ x, y, payload }: RechartsAxisTickProps) => {
    const isQ3 = payload?.value === "26Q3";
    return (
      <g transform={`translate(${x},${y})`}>
        <text
          x={0}
          y={0}
          dy={10}
          textAnchor="middle"
          fill={isQ3 && showWorldCupOnQ3 ? "#141413" : "#52504c"}
          fontSize={12}
          fontWeight={isQ3 && showWorldCupOnQ3 ? 700 : 600}
          fontFamily="var(--font-sans, sans-serif)"
        >
          {payload?.value}
        </text>
        {isQ3 && showWorldCupOnQ3 && (
          <text
            x={0}
            y={0}
            dy={24}
            textAnchor="middle"
            fill="#52504c"
            fontSize={12}
            fontWeight={500}
            fontFamily="var(--font-sans, sans-serif)"
          >
            世界杯
          </text>
        )}
      </g>
    );
  };

const QualitySpanOverlay: React.FC<{ config: PanelConfig }> = ({ config }) => {
  const xScale = useXAxisScale();
  const yScale = useYAxisScale("right");
  const plotArea = usePlotArea();

  if (!xScale || !yScale || !plotArea || config.data.length < 2) {
    return null;
  }

  const first = config.data[0];
  const last = config.data[config.data.length - 1];
  const x1 = xScale(first.shortQuarter, { position: "middle" });
  const x2 = xScale(last.shortQuarter, { position: "middle" });
  const y1Dot = yScale(first.rate);
  const y2Dot = yScale(last.rate);
  if (x1 === undefined || x2 === undefined || y1Dot === undefined || y2Dot === undefined) {
    return null;
  }

  const railY = Math.max(12, plotArea.y - 24);
  const y1 = Math.max(railY + 8, y1Dot - 24);
  const y2 = Math.max(railY + 10, y2Dot - 24);

  const xAxisBaseY = plotArea.y + plotArea.height;
  const amountAnchorY = xAxisBaseY + 24;
  const amountRailY = xAxisBaseY + 52;

  return (
    <g>
      <IbcsSpanCalloutSvg
        x1={x1}
        y1={y1}
        x2={x2}
        y2={y2}
        railY={railY}
        label={config.spanLabel}
        color={config.accentColor}
        fontSize={11}
      />
      <IbcsSpanCalloutSvg
        x1={x1}
        y1={amountAnchorY}
        x2={x2}
        y2={amountAnchorY}
        railY={amountRailY}
        label={config.amountSpanLabel}
        color="#52504c"
        fontSize={11}
        direction="up"
      />
    </g>
  );
};

const DimensionComboPanel: React.FC<{ config: PanelConfig }> = ({ config }) => (
  <div className="flex flex-col py-4 lg:py-5 min-w-0">
    {/* 面板标题（单行左对齐，避免与顶部气泡摘要重复） */}
    <div className="flex items-baseline gap-1.5 min-w-0 mb-2">
      <span className="text-[14px] font-semibold tabular-nums shrink-0" style={{ color: config.accentColor }}>
        {config.index}
      </span>
      <h6 className="text-[16px] font-bold text-[#141413] leading-[1.45] shrink-0">
        {config.title}
      </h6>
      {config.subnote && (
        <span className="text-[14px] text-[#66635e] truncate">{config.subnote}</span>
      )}
    </div>

    {/* 柱状 + 折线组合图（各图独立刻度避免折线与柱子交集；图例统一在顶栏展示） */}
    <div className="h-[312px]">
      <ResponsiveContainer width="100%" height="100%">
        <ComposedChart
          data={config.data}
          barCategoryGap="8%"
          margin={{ top: 46, right: 4, left: 2, bottom: 44 }}
        >
          <CartesianGrid vertical={false} strokeDasharray="3 3" stroke={chartColors.grid} />
          <XAxis
            dataKey="shortQuarter"
            scale="band"
            interval={0}
            stroke={chartColors.line}
            tick={renderCompactQuarterTick(config.showWorldCupOnQ3)}
            tickLine={false}
          />
          <YAxis
            yAxisId="left"
            width={28}
            stroke={chartColors.line}
            tick={{ ...chartAxisTick, fill: "#66635e", fontSize: 13, fontFamily: "var(--font-sans, sans-serif)" }}
            tickFormatter={(val) => `${val}`}
            domain={config.amountDomain}
            ticks={config.amountTicks}
            axisLine={false}
            tickLine={false}
          />
          <YAxis
            yAxisId="right"
            orientation="right"
            width={40}
            stroke={config.accentColor}
            tick={{ ...chartAxisTick, fill: config.accentColor, fontSize: 13, fontFamily: "var(--font-sans, sans-serif)" }}
            tickFormatter={config.rateTickFormatter}
            domain={config.rateDomain}
            ticks={config.rateTicks}
            axisLine={false}
            tickLine={false}
          />
          <Bar
            yAxisId="left"
            dataKey="amount"
            name="质检金额"
            fill={config.barColor}
            maxBarSize={56}
            radius={chartBarRadius.standard}
            isAnimationActive={false}
          >
            {config.data.map((entry) => (
              <Cell
                key={`${config.key}-bar-${entry.shortQuarter}`}
                fill={
                  (entry.shortQuarter === "25Q4" || entry.shortQuarter === "26Q4") && config.q4BarColor
                    ? config.q4BarColor
                    : entry.shortQuarter === "26Q3" && config.q3BarColor
                      ? config.q3BarColor
                      : config.barColor
                }
              />
            ))}
            <LabelList
              dataKey="amountLabel"
              content={renderBottomBarLabel(config.barTextColor, config.q3BarTextColor, config.q4BarTextColor)}
            />
          </Bar>
          <Line
            yAxisId="right"
            type="monotone"
            dataKey="rate"
            name="质检订单率"
            stroke={config.accentColor}
            strokeWidth={2.2}
            dot={{ r: 3.5, fill: "#fcfcfb", stroke: config.accentColor, strokeWidth: 2 }}
            activeDot={false}
            isAnimationActive={false}
          >
            <LabelList
              dataKey="rateLabel"
              content={renderRateLineLabel(config.accentColor)}
            />
          </Line>
          <Customized component={<QualitySpanOverlay config={config} />} />
        </ComposedChart>
      </ResponsiveContainer>
    </div>
  </div>
);

export const MonthlyQualityTrendChart: React.FC = () => {
  const toShortQuarter = (q: string) => q.replace(" ", "");

  const panels: PanelConfig[] = [
    {
      key: "total",
      index: "01",
      title: "合计",
      subnote: "系统+人工",
      spanLabel: `率 ${QUALITY_METRICS.rateDeltaVs25Q4}% · ${QUALITY_METRICS.ratePctVs25Q4}`,
      amountSpanLabel: `额 ${QUALITY_METRICS.amountDeltaVs25Q4} bw · ${QUALITY_METRICS.amountPctVs25Q4}`,
      accentColor: ibcsColors.actual,
      barColor: ibcsColors.baseline,
      q3BarColor: ibcsColors.peak,
      q4BarColor: ibcsColors.actual,
      barTextColor: "#141413",
      q3BarTextColor: "#fcfcfb",
      q4BarTextColor: "#fcfcfb",
      amountDomain: [0, 39],
      amountTicks: [0, 13, 26, 39],
      rateDomain: [0, 0.8],
      rateTicks: [0, 0.4, 0.8],
      rateTickFormatter: (val) => `${Number(val).toFixed(1)}%`,
      showWorldCupOnQ3: true,
      data: quarterlyQualityData.map((d) => ({
        quarter: d.quarter,
        shortQuarter: toShortQuarter(d.quarter),
        amount: d.totalErrorMillion,
        amountLabel: d.totalAmountLabel,
        rate: d.total.overallRate,
        rateLabel: d.total.overallRateLabel,
      })),
    },
    {
      key: "manual",
      index: "02",
      title: "人工",
      subnote: "含场地/外包/远程",
      spanLabel: `率 ${QUALITY_METRICS.manualRateDeltaVs25Q4}% · ${QUALITY_METRICS.manualRatePctVs25Q4}`,
      amountSpanLabel: `额 ${QUALITY_METRICS.manualAmountDeltaVs25Q4} bw · ${QUALITY_METRICS.manualAmountPctVs25Q4}`,
      accentColor: ibcsColors.ink,
      barColor: ibcsColors.baseline,
      q3BarColor: ibcsColors.peak,
      q4BarColor: ibcsColors.actual,
      barTextColor: "#141413",
      q3BarTextColor: "#fcfcfb",
      q4BarTextColor: "#fcfcfb",
      amountDomain: [0, 39],
      amountTicks: [0, 13, 26, 39],
      rateDomain: [0, 1.4],
      rateTicks: [0, 0.7, 1.4],
      rateTickFormatter: (val) => `${Number(val).toFixed(1)}%`,
      showWorldCupOnQ3: true,
      data: quarterlyQualityData.map((d) => ({
        quarter: d.quarter,
        shortQuarter: toShortQuarter(d.quarter),
        amount: d.manualErrorMillion,
        amountLabel: d.manualErrorMillion.toFixed(2),
        rate: d.total.roles.manual.rate,
        rateLabel: d.total.roles.manual.rateLabel,
      })),
    },
    {
      key: "system",
      index: "03",
      title: "系统",
      subnote: "粗口径 · 独立纵轴",
      spanLabel: `率 ${QUALITY_METRICS.sysRateDeltaVs25Q4}% · ${QUALITY_METRICS.sysRatePctVs25Q4}`,
      amountSpanLabel: `额 ${QUALITY_METRICS.sysAmountDeltaVs25Q4} bw · ${QUALITY_METRICS.sysAmountPctVs25Q4}`,
      accentColor: ibcsColors.actual,
      barColor: ibcsColors.baseline,
      q3BarColor: ibcsColors.peak,
      q4BarColor: ibcsColors.actual,
      barTextColor: "#141413",
      q3BarTextColor: "#fcfcfb",
      q4BarTextColor: "#fcfcfb",
      amountDomain: [0, 15],
      amountTicks: [0, 5, 10, 15],
      rateDomain: [0, 0.36],
      rateTicks: [0, 0.18, 0.36],
      rateTickFormatter: (val) => `${Number(val).toFixed(2)}%`,
      showWorldCupOnQ3: false,
      data: quarterlyQualityData.map((d) => ({
        quarter: d.quarter,
        shortQuarter: toShortQuarter(d.quarter),
        amount: d.systemErrorMillion,
        amountLabel: d.systemErrorMillion.toFixed(2),
        rate: d.total.systemRate,
        rateLabel: d.total.systemRateLabel,
      })),
    },
  ];

  return (
    <ReportChartCard
      title="质检订单率与金额"
      legend={
        <ReportChartLegend
          compact
          items={[
            { label: "质检金额（bw）", color: ibcsColors.baseline },
            { label: "质检订单率（%）", color: ibcsColors.ink, shape: "line" },
          ]}
        />
      }
      description={
        <ReportBubbleList
          compact
          labelWidthClass="sm:grid-cols-[128px_minmax(0,1fr)]"
          items={[
            {
              code: "01",
              label: "全盘合计",
              tone: "accent",
              content: highlightNumbers(
                `较 25 Q4 基线，质检订单率由 ${QUALITY_METRICS.rateBaseline25Q4.toFixed(3)}% 降至 [[${QUALITY_METRICS.rateQ4.toFixed(3)}%]]（[[${QUALITY_METRICS.ratePctVs25Q4}]]），质检金额由 ${QUALITY_METRICS.amountBaseline25Q4.toFixed(2)} bw 降至 [[${QUALITY_METRICS.amountQ4.toFixed(2)} bw]]（[[${QUALITY_METRICS.amountPctVs25Q4}]]）。`
              ),
            },
            {
              code: "02",
              label: "人工审核",
              tone: "neutral",
              content: highlightNumbers(
                `较 25 Q4 基线，质检订单率由 ${QUALITY_METRICS.manualRateBaseline25Q4.toFixed(3)}% 降至 [[${QUALITY_METRICS.manualRateQ4.toFixed(3)}%]]（[[${QUALITY_METRICS.manualRatePctVs25Q4}]]），质检金额由 ${QUALITY_METRICS.manualAmountBaseline25Q4.toFixed(2)} bw 降至 [[${QUALITY_METRICS.manualAmountQ4.toFixed(2)} bw]]（[[${QUALITY_METRICS.manualAmountPctVs25Q4}]]）。`
              ),
            },
            {
              code: "03",
              label: "系统审核",
              tone: "accent",
              content: highlightNumbers(
                `较 25 Q4 基线，质检订单率由 ${QUALITY_METRICS.sysRateBaseline25Q4.toFixed(3)}% 降至 [[${QUALITY_METRICS.sysRateQ4.toFixed(3)}%]]（[[${QUALITY_METRICS.sysRatePctVs25Q4}]]），质检金额由 ${QUALITY_METRICS.sysAmountBaseline25Q4.toFixed(2)} bw 降至 [[${QUALITY_METRICS.sysAmountQ4.toFixed(2)} bw]]（[[${QUALITY_METRICS.sysAmountPctVs25Q4}]]）。`
              ),
            },
          ]}
        />
      }
      bodyHeight="h-auto"
      footnote={highlightNumbers(
        "注：三图均以 [[25 Q4]] 为对比基线（10–12 月汇总）；系统差错属粗口径统计，包含人工操作不规范导致的系统出错，此部分约占 [[40%]]；分项与合计因四舍五入可能存在 0.01 尾差。"
      )}
    >
      <div className="grid grid-cols-1 lg:grid-cols-3 divide-y divide-[#ebe8e1] lg:divide-y-0 lg:divide-x lg:divide-[#ebe8e1] pt-2">
        {panels.map((config) => (
          <div key={config.key} className="lg:px-3.5 lg:first:pl-0 lg:last:pr-0">
            <DimensionComboPanel config={config} />
          </div>
        ))}
      </div>
    </ReportChartCard>
  );
};
