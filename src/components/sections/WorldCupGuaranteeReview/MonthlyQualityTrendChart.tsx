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
import { ReportChartCard, ReportChartLegend } from "../../ReportSections";
import { highlightNumbers } from "./utils";
import {
  chartAxisTick,
  chartColors,
  chartBarRadius,
  ibcsColors,
  type RechartsAxisTickProps,
  type RechartsLabelProps,
} from "./chartStyles";
import { QUALITY_METRICS } from "./reportMetrics";
import { IbcsSpanCalloutSvg } from "./IbcsSpanCallout";


interface RoleMetrics {
  system: { orders: number; errors: number; rate: number; rateLabel: string };
  manual: { orders: number; errors: number; rate: number; rateLabel: string };
}

interface QuarterlyQualityItem {
  quarter: string;
  periodNote: string;
  manualErrorMillion: number; // 人工差错金额（百万，涵盖总部/外包/远程）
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
    manualErrorMillion: 10.83,
    systemErrorMillion: 3.09,
    totalErrorMillion: QUALITY_METRICS.amountQ1,
    totalAmountLabel: QUALITY_METRICS.amountQ1.toFixed(2),
    totalChangeLabel: "基线",
    systemChangeVsQ1: "基线",
    totalOrders: 13202176,
    total: {
      overallErrors: 85081,
      overallRate: QUALITY_METRICS.rateQ1,
      overallRateLabel: `${QUALITY_METRICS.rateQ1.toFixed(3)}%`,
      systemRate: QUALITY_METRICS.sysRateQ1,
      systemRateLabel: `${QUALITY_METRICS.sysRateQ1.toFixed(3)}%`,
      roles: {
        system: { orders: 6469188, errors: 14027, rate: QUALITY_METRICS.sysRateQ1, rateLabel: `${QUALITY_METRICS.sysRateQ1.toFixed(3)}%` },
        manual: { orders: 6732988, errors: 71054, rate: 1.055, rateLabel: "1.055%" },
      },
    },
  },
  {
    quarter: "26 Q2",
    periodNote: "4–6 月合计",
    manualErrorMillion: 7.40,
    systemErrorMillion: 2.72,
    totalErrorMillion: QUALITY_METRICS.amountQ2,
    totalAmountLabel: QUALITY_METRICS.amountQ2.toFixed(2),
    totalChangeLabel: "-27.3%",
    systemChangeVsQ1: "-12.1%",
    totalOrders: 15075436,
    total: {
      overallErrors: 82868,
      overallRate: QUALITY_METRICS.rateQ2,
      overallRateLabel: `${QUALITY_METRICS.rateQ2.toFixed(3)}%`,
      systemRate: 0.104,
      systemRateLabel: "0.104%",
      roles: {
        system: { orders: 7647948, errors: 7988, rate: 0.104, rateLabel: "0.104%" },
        manual: { orders: 7427488, errors: 74880, rate: 1.008, rateLabel: "1.008%" },
      },
    },
  },
  {
    quarter: "26 Q3",
    periodNote: "7–9 月合计",
    manualErrorMillion: 12.63,
    systemErrorMillion: 1.86,
    totalErrorMillion: QUALITY_METRICS.amountQ3,
    totalAmountLabel: QUALITY_METRICS.amountQ3.toFixed(2),
    totalChangeLabel: "+4.1%",
    systemChangeVsQ1: "-39.9%",
    totalOrders: 15199846,
    total: {
      overallErrors: 96854,
      overallRate: QUALITY_METRICS.rateQ3,
      overallRateLabel: `${QUALITY_METRICS.rateQ3.toFixed(3)}%`,
      systemRate: 0.102,
      systemRateLabel: "0.102%",
      roles: {
        system: { orders: 7195604, errors: 7334, rate: 0.102, rateLabel: "0.102%" },
        manual: { orders: 8004242, errors: 89520, rate: 1.118, rateLabel: "1.118%" },
      },
    },
  },
  {
    quarter: "26 Q4",
    periodNote: "10–12 月合计",
    manualErrorMillion: 6.01,
    systemErrorMillion: 2.09,
    totalErrorMillion: QUALITY_METRICS.amountQ4,
    totalAmountLabel: QUALITY_METRICS.amountQ4.toFixed(2),
    totalChangeLabel: QUALITY_METRICS.amountPct,
    systemChangeVsQ1: "-32.4%",
    totalOrders: 13673116,
    total: {
      overallErrors: 46101,
      overallRate: QUALITY_METRICS.rateQ4,
      overallRateLabel: `${QUALITY_METRICS.rateQ4.toFixed(3)}%`,
      systemRate: QUALITY_METRICS.sysRateQ4,
      systemRateLabel: `${QUALITY_METRICS.sysRateQ4.toFixed(3)}%`,
      roles: {
        system: { orders: 8563216, errors: 5847, rate: QUALITY_METRICS.sysRateQ4, rateLabel: `${QUALITY_METRICS.sysRateQ4.toFixed(3)}%` },
        manual: { orders: 5109900, errors: 40254, rate: 0.788, rateLabel: "0.788%" },
      },
    },
  },
];


interface PanelConfig {
  key: "system" | "manual" | "total";
  index: string;
  title: string;
  summary: string;
  spanLabel: string;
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
    const isQ3 = index === 2;
    const isQ4 = index === 3;
    const fill =
      isQ4 && q4BarTextColor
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
        fontSize={13}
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
    const isEnd = index === 0 || index === 3;
    return (
      <text
        x={x}
        y={y - 10}
        textAnchor="middle"
        fill={accentColor}
        fontSize={13}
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
    const isQ3 = payload?.value === "Q3";
    return (
      <g transform={`translate(${x},${y})`}>
        <text
          x={0}
          y={0}
          dy={14}
          textAnchor="middle"
          fill={isQ3 && showWorldCupOnQ3 ? "#141413" : "#52504c"}
          fontSize={13}
          fontWeight={isQ3 && showWorldCupOnQ3 ? 700 : 600}
          fontFamily="var(--font-sans, sans-serif)"
        >
          {payload?.value}
        </text>
        {isQ3 && showWorldCupOnQ3 && (
          <text
            x={0}
            y={0}
            dy={28}
            textAnchor="middle"
            fill="#52504c"
            fontSize={13}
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

  return (
    <IbcsSpanCalloutSvg
      x1={x1}
      y1={y1}
      x2={x2}
      y2={y2}
      railY={railY}
      label={config.spanLabel}
      color={config.accentColor}
      fontSize={13}
    />
  );
};

const DimensionComboPanel: React.FC<{ config: PanelConfig }> = ({ config }) => (
  <div className="flex flex-col py-4 lg:py-5 min-w-0">
    {/* 面板标题与变动摘要 */}
    <div className="flex flex-wrap items-baseline justify-between gap-x-2 gap-y-0.5 mb-2">
      <div className="flex items-baseline gap-1.5">
        <span className="text-[13px] font-semibold tabular-nums" style={{ color: config.accentColor }}>
          {config.index}
        </span>
        <h6 className="text-[15px] font-bold text-[#141413] leading-snug">
          {config.title}
        </h6>
        {config.subnote && (
          <span className="text-[13px] text-[#66635e]">{config.subnote}</span>
        )}
      </div>
      <span
        className="text-[13px] font-semibold tabular-nums whitespace-nowrap"
        style={{ color: config.accentColor }}
      >
        {config.summary}
      </span>
    </div>

    {/* 面板刻度指示（统一采用全图 IBCS 时序色带：Q1–Q2 基线 / Q3 赛事 / Q4 现状） */}
    <div className="flex items-center justify-between text-[13px] text-[#66635e] mb-1">
      <div className="flex items-center gap-1.5">
        <span className="h-2 w-2 shrink-0" style={{ backgroundColor: config.barColor }} />
        <span>差错额（bw）</span>
      </div>
      <div className="flex items-center gap-1.5" style={{ color: config.accentColor }}>
        <span className="h-0.5 w-3 inline-block shrink-0" style={{ backgroundColor: config.accentColor }} />
        <span>差错率（%）</span>
      </div>
    </div>

    {/* 柱状 + 折线组合图（各图独立刻度避免折线与柱子交集） */}
    <div className="h-[288px]">
      <ResponsiveContainer width="100%" height="100%">
        <ComposedChart
          data={config.data}
          barSize={32}
          margin={{ top: 46, right: 4, left: 2, bottom: 28 }}
        >
          <CartesianGrid vertical={false} strokeDasharray="3 3" stroke={chartColors.grid} />
          <XAxis
            dataKey="shortQuarter"
            scale="band"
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
            name="差错额"
            fill={config.barColor}
            radius={chartBarRadius.standard}
            isAnimationActive={false}
          >
            {config.data.map((entry) => (
              <Cell
                key={`${config.key}-bar-${entry.shortQuarter}`}
                fill={
                  entry.shortQuarter === "Q4" && config.q4BarColor
                    ? config.q4BarColor
                    : entry.shortQuarter === "Q3" && config.q3BarColor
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
            name="差错率"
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
  const panels: PanelConfig[] = [
    {
      key: "total",
      index: "01",
      title: "全盘（合计）",
      summary: `率 ${QUALITY_METRICS.rateDelta} 百分点（${QUALITY_METRICS.ratePct}）· 额 ${QUALITY_METRICS.amountPct}`,
      spanLabel: `率 ${QUALITY_METRICS.rateDelta}%`,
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
        shortQuarter: d.quarter.replace("26 ", ""),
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
      summary: "率 -0.267 百分点（-25.3%）· 额 -44.5%",
      spanLabel: "率 -0.267%",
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
        shortQuarter: d.quarter.replace("26 ", ""),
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
      summary: "率 -0.149 百分点（-68.7%）· 额 -32.4%",
      spanLabel: "率 -0.149%",
      accentColor: ibcsColors.actual,
      barColor: ibcsColors.baseline,
      q3BarColor: ibcsColors.peak,
      q4BarColor: ibcsColors.actual,
      barTextColor: "#141413",
      q3BarTextColor: "#fcfcfb",
      q4BarTextColor: "#fcfcfb",
      amountDomain: [0, 15],
      amountTicks: [0, 5, 10, 15],
      rateDomain: [0, 0.24],
      rateTicks: [0, 0.12, 0.24],
      rateTickFormatter: (val) => `${Number(val).toFixed(2)}%`,
      showWorldCupOnQ3: false,
      data: quarterlyQualityData.map((d) => ({
        quarter: d.quarter,
        shortQuarter: d.quarter.replace("26 ", ""),
        amount: d.systemErrorMillion,
        amountLabel: d.systemErrorMillion.toFixed(2),
        rate: d.total.systemRate,
        rateLabel: d.total.systemRateLabel,
      })),
    },
  ];

  return (
    <ReportChartCard
      title="整体差错率与结构趋势"
      description={highlightNumbers(
        `整体差错率由 ${QUALITY_METRICS.rateQ1.toFixed(3)}% 降至 [[${QUALITY_METRICS.rateQ4.toFixed(3)}%]]，差错额由 ${QUALITY_METRICS.amountQ1.toFixed(2)} bw 降至 [[${QUALITY_METRICS.amountQ4.toFixed(2)} bw]]。`
      )}
      legend={
        <ReportChartLegend
          compact
          items={[
            { label: "基线（Q1–Q2）", color: ibcsColors.baseline },
            { label: "季度值（Q3 峰期）", color: ibcsColors.peak },
            { label: "期末值（Q4 现状）", color: ibcsColors.actual },
            { label: "差错率（%）", color: ibcsColors.ink, shape: "line" },
          ]}
        />
      }
      bodyHeight="h-auto"
      footnote={highlightNumbers(
        "注：系统差错属粗口径统计，包含人工操作不规范导致的系统出错，此部分约占 [[40%]]；分项与合计因四舍五入可能存在 0.01 尾差。"
      )}
    >
      <div className="grid grid-cols-1 lg:grid-cols-3 divide-y divide-[#ebe8e1] lg:divide-y-0 lg:divide-x lg:divide-[#ebe8e1] pt-2">
        {panels.map((config) => (
          <div key={config.key} className="lg:px-5 lg:first:pl-0 lg:last:pr-0">
            <DimensionComboPanel config={config} />
          </div>
        ))}
      </div>
    </ReportChartCard>
  );
};
