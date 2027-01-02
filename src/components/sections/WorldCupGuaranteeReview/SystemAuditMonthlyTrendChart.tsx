import React from "react";
import {
  ComposedChart,
  BarChart,
  Bar,
  Cell,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  LabelList,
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
  chartTooltipItemStyle,
  chartTooltipStyle,
  ibcsColors,
  type RechartsAxisTickProps,
  type RechartsBarShapeProps,
  type RechartsDotProps,
  type RechartsLabelProps,
} from "./chartStyles";
import { PLAN_2027, QUARTER_25Q4, QUARTER_METRICS, QUALITY_METRICS, SYSTEM_RELEASE } from "./reportMetrics";
import { IbcsSpanCalloutSvg } from "./IbcsSpanCallout";

interface TrendPoint {
  period: string;
  periodLabel: string;
  subRange: string;
  autoRate: number;
  autoRateLabel: string;
  autoTrendActual: number | null;
  autoTrendTarget: number | null;
  errorRateActual: number | null;
  errorRateActualLabel: string | null;
  errorRateTarget: number | null;
  errorRateTargetLabel: string | null;
  tone: "baseline" | "q4" | "latest" | "plan";
}

const trendData: TrendPoint[] = [
  {
    period: QUARTER_25Q4.quarter,
    periodLabel: QUARTER_25Q4.quarter,
    subRange: "基线",
    autoRate: QUARTER_25Q4.sysSharePct,
    autoRateLabel: QUARTER_25Q4.sysShareLabel,
    autoTrendActual: QUARTER_25Q4.sysSharePct,
    autoTrendTarget: null,
    errorRateActual: QUARTER_25Q4.system.rate,
    errorRateActualLabel: QUARTER_25Q4.system.rateLabel,
    errorRateTarget: null,
    errorRateTargetLabel: null,
    tone: "q4",
  },
  {
    period: QUARTER_METRICS.q1.quarter,
    periodLabel: QUARTER_METRICS.q1.quarter,
    subRange: QUARTER_METRICS.q1.subRange,
    autoRate: QUARTER_METRICS.q1.sysSharePct,
    autoRateLabel: QUARTER_METRICS.q1.sysShareLabel,
    autoTrendActual: QUARTER_METRICS.q1.sysSharePct,
    autoTrendTarget: null,
    errorRateActual: QUARTER_METRICS.q1.system.rate,
    errorRateActualLabel: QUARTER_METRICS.q1.system.rateLabel,
    errorRateTarget: null,
    errorRateTargetLabel: null,
    tone: "baseline",
  },
  {
    period: QUARTER_METRICS.q2.quarter,
    periodLabel: QUARTER_METRICS.q2.quarter,
    subRange: QUARTER_METRICS.q2.subRange,
    autoRate: QUARTER_METRICS.q2.sysSharePct,
    autoRateLabel: QUARTER_METRICS.q2.sysShareLabel,
    autoTrendActual: QUARTER_METRICS.q2.sysSharePct,
    autoTrendTarget: null,
    errorRateActual: QUARTER_METRICS.q2.system.rate,
    errorRateActualLabel: QUARTER_METRICS.q2.system.rateLabel,
    errorRateTarget: null,
    errorRateTargetLabel: null,
    tone: "baseline",
  },
  {
    period: QUARTER_METRICS.q3.quarter,
    periodLabel: QUARTER_METRICS.q3.quarter,
    subRange: QUARTER_METRICS.q3.subRange,
    autoRate: QUARTER_METRICS.q3.sysSharePct,
    autoRateLabel: QUARTER_METRICS.q3.sysShareLabel,
    autoTrendActual: QUARTER_METRICS.q3.sysSharePct,
    autoTrendTarget: null,
    errorRateActual: QUARTER_METRICS.q3.system.rate,
    errorRateActualLabel: QUARTER_METRICS.q3.system.rateLabel,
    errorRateTarget: null,
    errorRateTargetLabel: null,
    tone: "baseline",
  },
  {
    period: QUARTER_METRICS.q4.quarter,
    periodLabel: QUARTER_METRICS.q4.quarter,
    subRange: QUARTER_METRICS.q4.subRange,
    autoRate: QUARTER_METRICS.q4.sysSharePct,
    autoRateLabel: QUARTER_METRICS.q4.sysShareLabel,
    autoTrendActual: QUARTER_METRICS.q4.sysSharePct,
    autoTrendTarget: QUARTER_METRICS.q4.sysSharePct,
    errorRateActual: QUARTER_METRICS.q4.system.rate,
    errorRateActualLabel: QUARTER_METRICS.q4.system.rateLabel,
    errorRateTarget: QUARTER_METRICS.q4.system.rate,
    errorRateTargetLabel: null,
    tone: "q4",
  },
  {
    period: "27 Q1",
    periodLabel: "27 Q1",
    subRange: `规划 ${SYSTEM_RELEASE.q1DeltaPct}`,
    autoRate: PLAN_2027.autoReleasePct.q1,
    autoRateLabel: SYSTEM_RELEASE.q1TargetPct,
    autoTrendActual: null,
    autoTrendTarget: PLAN_2027.autoReleasePct.q1,
    errorRateActual: null,
    errorRateActualLabel: null,
    errorRateTarget: PLAN_2027.sysRatePct.q1,
    errorRateTargetLabel: SYSTEM_RELEASE.q1SysErrPct,
    tone: "plan",
  },
  {
    period: "27 Q2",
    periodLabel: "27 Q2",
    subRange: `规划 ${SYSTEM_RELEASE.q2DeltaPct}`,
    autoRate: PLAN_2027.autoReleasePct.q2,
    autoRateLabel: SYSTEM_RELEASE.q2TargetPct,
    autoTrendActual: null,
    autoTrendTarget: PLAN_2027.autoReleasePct.q2,
    errorRateActual: null,
    errorRateActualLabel: null,
    errorRateTarget: PLAN_2027.sysRatePct.q2,
    errorRateTargetLabel: SYSTEM_RELEASE.q2SysErrPct,
    tone: "plan",
  },
  {
    period: "27 Q3",
    periodLabel: "27 Q3",
    subRange: `规划 ${SYSTEM_RELEASE.q3DeltaPct}`,
    autoRate: PLAN_2027.autoReleasePct.q3,
    autoRateLabel: SYSTEM_RELEASE.q3TargetPct,
    autoTrendActual: null,
    autoTrendTarget: PLAN_2027.autoReleasePct.q3,
    errorRateActual: null,
    errorRateActualLabel: null,
    errorRateTarget: PLAN_2027.sysRatePct.q3,
    errorRateTargetLabel: SYSTEM_RELEASE.q3SysErrPct,
    tone: "plan",
  },
  {
    period: "27 Q4",
    periodLabel: "27 Q4",
    subRange: "目标巩固",
    autoRate: PLAN_2027.autoReleasePct.q4,
    autoRateLabel: SYSTEM_RELEASE.q3TargetPct,
    autoTrendActual: null,
    autoTrendTarget: PLAN_2027.autoReleasePct.q4,
    errorRateActual: null,
    errorRateActualLabel: null,
    errorRateTarget: PLAN_2027.sysRatePct.q4,
    errorRateTargetLabel: SYSTEM_RELEASE.q4SysErrPct,
    tone: "plan",
  },
];

interface SystemErrorAmountDatum {
  quarter: string;
  subRange: string;
  amount: number;
  tone: "baseline" | "q4" | "plan";
}

const quarterlySystemErrorAmountData: SystemErrorAmountDatum[] = [
  { quarter: QUARTER_25Q4.quarter, subRange: "基线", amount: QUARTER_25Q4.system.amountBw, tone: "q4" },
  { quarter: QUARTER_METRICS.q1.quarter, subRange: QUARTER_METRICS.q1.subRange, amount: QUARTER_METRICS.q1.system.amountBw, tone: "baseline" },
  { quarter: QUARTER_METRICS.q2.quarter, subRange: QUARTER_METRICS.q2.subRange, amount: QUARTER_METRICS.q2.system.amountBw, tone: "baseline" },
  { quarter: QUARTER_METRICS.q3.quarter, subRange: QUARTER_METRICS.q3.subRange, amount: QUARTER_METRICS.q3.system.amountBw, tone: "baseline" },
  { quarter: QUARTER_METRICS.q4.quarter, subRange: QUARTER_METRICS.q4.subRange, amount: QUARTER_METRICS.q4.system.amountBw, tone: "q4" },
  { quarter: "27 Q1", subRange: "规划", amount: PLAN_2027.sysAmountBw.q1, tone: "plan" },
  { quarter: "27 Q2", subRange: "规划", amount: PLAN_2027.sysAmountBw.q2, tone: "plan" },
  { quarter: "27 Q3", subRange: "规划", amount: PLAN_2027.sysAmountBw.q3, tone: "plan" },
  { quarter: "27 Q4", subRange: "规划", amount: PLAN_2027.sysAmountBw.q4, tone: "plan" },
];

const sysErrorAmountValues = quarterlySystemErrorAmountData.map((d) => d.amount);

const RECENT_BAR_COLOR = ibcsColors.actual;

const getBarFill = (tone: TrendPoint["tone"]) => {
  if (tone === "latest" || tone === "q4") return RECENT_BAR_COLOR;
  return ibcsColors.baseline;
};

const renderCustomBar = (props: RechartsBarShapeProps<TrendPoint>) => {
  const { x, y, width, height, payload } = props;
  if (
    typeof x !== "number" ||
    typeof y !== "number" ||
    typeof width !== "number" ||
    typeof height !== "number" ||
    height <= 0
  ) {
    return <g />;
  }

  const tone: TrendPoint["tone"] = payload?.tone ?? "baseline";
  if (tone === "plan") {
    if (payload?.period === "27 Q4") {
      return (
        <path
          d={`M${x},${y + 2} Q${x},${y} ${x + 2},${y} L${x + width - 2},${y} Q${x + width},${y} ${x + width},${y + 2} L${x + width},${y + height} L${x},${y + height} Z`}
          fill={RECENT_BAR_COLOR}
        />
      );
    }
    return (
      <g>
        <rect
          x={x}
          y={y}
          width={width}
          height={height}
          fill="url(#trend-plan-hatch)"
          stroke="#1a365d"
          strokeWidth={1.3}
          strokeDasharray="4 3"
          rx={2}
          ry={2}
        />
      </g>
    );
  }

  return (
    <path
      d={`M${x},${y + 2} Q${x},${y} ${x + 2},${y} L${x + width - 2},${y} Q${x + width},${y} ${x + width},${y + 2} L${x + width},${y + height} L${x},${y + height} Z`}
      fill={getBarFill(tone)}
    />
  );
};

const renderSysErrorAmountBar = (props: RechartsBarShapeProps<SystemErrorAmountDatum>) => {
  const { x, y, width, height, payload } = props;
  if (
    typeof x !== "number" ||
    typeof y !== "number" ||
    typeof width !== "number" ||
    typeof height !== "number" ||
    height <= 0
  ) {
    return <g />;
  }

  const tone = payload?.tone ?? "baseline";
  if (tone === "plan") {
    if (payload?.quarter === "27 Q4") {
      return (
        <path
          d={`M${x},${y + 2} Q${x},${y} ${x + 2},${y} L${x + width - 2},${y} Q${x + width},${y} ${x + width},${y + 2} L${x + width},${y + height} L${x},${y + height} Z`}
          fill={RECENT_BAR_COLOR}
        />
      );
    }
    return (
      <g>
        <rect
          x={x}
          y={y}
          width={width}
          height={height}
          fill="url(#sys-err-amt-plan-hatch)"
          stroke="#1a365d"
          strokeWidth={1.3}
          strokeDasharray="4 3"
          rx={2}
          ry={2}
        />
      </g>
    );
  }

  return (
    <path
      d={`M${x},${y + 2} Q${x},${y} ${x + 2},${y} L${x + width - 2},${y} Q${x + width},${y} ${x + width},${y + 2} L${x + width},${y + height} L${x},${y + height} Z`}
      fill={getBarFill(tone)}
    />
  );
};

const SysErrorAmountPlanBackdrop: React.FC = () => {
  const plotArea = usePlotArea();
  const xScale = useXAxisScale();

  if (!plotArea || !xScale) return null;

  const q4ActualCenter = xScale("26 Q4", { position: "middle" });
  const q1PlanCenter = xScale("27 Q1", { position: "middle" });
  const planLeft =
    q4ActualCenter !== undefined && q1PlanCenter !== undefined
      ? (q4ActualCenter + q1PlanCenter) / 2
      : null;

  if (planLeft === null) return null;

  return (
    <rect
      aria-hidden="true"
      x={planLeft}
      y={plotArea.y}
      width={plotArea.x + plotArea.width - planLeft}
      height={plotArea.height}
      fill="#faf9f6"
    />
  );
};

/** 25 Q4 → 26 Q4 & 26 Q4 → 27 Q4 系统质检订单率跨度变幅尺 */
const SystemErrorRateSpanCallout: React.FC = () => {
  const plotArea = usePlotArea();
  const xScale = useXAxisScale();
  const yScale = useYAxisScale("right");

  if (!plotArea || !xScale || !yScale) return null;

  const x25 = xScale("25 Q4", { position: "middle" });
  const x26 = xScale("26 Q4", { position: "middle" });
  const x27 = xScale("27 Q4", { position: "middle" });
  const y25Dot = yScale(QUALITY_METRICS.sysRateBaseline25Q4);
  const y26Dot = yScale(QUALITY_METRICS.sysRateQ4);
  const y27Dot = yScale(PLAN_2027.sysRatePct.q4);

  if (
    x25 === undefined ||
    x26 === undefined ||
    x27 === undefined ||
    y25Dot === undefined ||
    y26Dot === undefined ||
    y27Dot === undefined
  ) {
    return null;
  }

  const railY = 18;
  return (
    <g>
      <IbcsSpanCalloutSvg
        x1={x25}
        y1={Math.max(railY + 8, y25Dot - 28)}
        x2={x26 - 4}
        y2={Math.max(railY + 10, y26Dot - 26)}
        railY={railY}
        label={`较 25 Q4 ${QUALITY_METRICS.sysRatePctVs25Q4}（${QUALITY_METRICS.sysRateDeltaVs25Q4}%）`}
        color="#1a365d"
        fontSize={12.5}
      />
      <IbcsSpanCalloutSvg
        x1={x26 + 4}
        y1={Math.max(railY + 8, y26Dot - 26)}
        x2={x27}
        y2={Math.max(railY + 10, y27Dot - 26)}
        railY={railY}
        label={`较 26 Q4 ${(((PLAN_2027.sysRatePct.q4 - QUALITY_METRICS.sysRateQ4) / QUALITY_METRICS.sysRateQ4) * 100 >= 0 ? "+" : "−")}${Math.abs(((PLAN_2027.sysRatePct.q4 - QUALITY_METRICS.sysRateQ4) / QUALITY_METRICS.sysRateQ4) * 100).toFixed(1)}%（${PLAN_2027.sysRatePct.q4 - QUALITY_METRICS.sysRateQ4 >= 0 ? "+" : "−"}${Math.abs(PLAN_2027.sysRatePct.q4 - QUALITY_METRICS.sysRateQ4).toFixed(3)}%）`}
        color="#1a365d"
        fontSize={12.5}
      />
    </g>
  );
};

/** 25 Q4 → 26 Q4 & 26 Q4 → 27 Q4 系统质检金额跨度变幅尺 */
const SystemErrorAmountSpanCallout: React.FC = () => {
  const plotArea = usePlotArea();
  const xScale = useXAxisScale();
  const yScale = useYAxisScale("left");

  if (!plotArea || !xScale || !yScale) return null;

  const x25 = xScale("25 Q4", { position: "middle" });
  const x26 = xScale("26 Q4", { position: "middle" });
  const x27 = xScale("27 Q4", { position: "middle" });
  const y25Bar = yScale(QUALITY_METRICS.sysAmountBaseline25Q4);
  const y26Bar = yScale(QUALITY_METRICS.sysAmountQ4);
  const y27Bar = yScale(PLAN_2027.sysAmountBw.q4);

  if (
    x25 === undefined ||
    x26 === undefined ||
    x27 === undefined ||
    y25Bar === undefined ||
    y26Bar === undefined ||
    y27Bar === undefined
  ) {
    return null;
  }

  const railY = 18;
  return (
    <g>
      <IbcsSpanCalloutSvg
        x1={x25}
        y1={Math.max(railY + 8, y25Bar - 26)}
        x2={x26 - 4}
        y2={Math.max(railY + 10, y26Bar - 26)}
        railY={railY}
        label={`较 25 Q4 ${QUALITY_METRICS.sysAmountPctVs25Q4}（${QUALITY_METRICS.sysAmountDeltaVs25Q4} bw）`}
        color="#1a365d"
        fontSize={12.5}
      />
      <IbcsSpanCalloutSvg
        x1={x26 + 4}
        y1={Math.max(railY + 8, y26Bar - 26)}
        x2={x27}
        y2={Math.max(railY + 10, y27Bar - 26)}
        railY={railY}
        label={`较 26 Q4 ${(((PLAN_2027.sysAmountBw.q4 - QUALITY_METRICS.sysAmountQ4) / QUALITY_METRICS.sysAmountQ4) * 100 >= 0 ? "+" : "−")}${Math.abs(((PLAN_2027.sysAmountBw.q4 - QUALITY_METRICS.sysAmountQ4) / QUALITY_METRICS.sysAmountQ4) * 100).toFixed(1)}%（${PLAN_2027.sysAmountBw.q4 - QUALITY_METRICS.sysAmountQ4 >= 0 ? "+" : "−"}${Math.abs(PLAN_2027.sysAmountBw.q4 - QUALITY_METRICS.sysAmountQ4).toFixed(2)} bw）`}
        color="#1a365d"
        fontSize={12.5}
      />
    </g>
  );
};

const renderSysErrorAmountTick = ({ x, y, payload }: RechartsAxisTickProps) => {
  const item = quarterlySystemErrorAmountData.find((d) => d.quarter === payload?.value);
  const isQ4 = item?.tone === "q4";
  const isPlan = item?.tone === "plan";
  return (
    <g transform={`translate(${x},${y})`}>
      <text
        x={0}
        y={16}
        textAnchor="middle"
        fill={isQ4 || isPlan ? "#1a365d" : "#52504c"}
        fontSize={13}
        fontWeight={isQ4 || isPlan ? 700 : 500}
        fontFamily="var(--font-sans, sans-serif)"
      >
        {payload?.value}
      </text>
      {item?.subRange && (
        <text
          x={0}
          y={33}
          textAnchor="middle"
          fill={isQ4 || isPlan ? "#1a365d" : "#66635e"}
          fontSize={13}
          fontWeight={isQ4 || isPlan ? 600 : 400}
          fontFamily="var(--font-sans, sans-serif)"
        >
          {item.subRange}
        </text>
      )}
    </g>
  );
};

const renderBarLabel = ({ x, y, width, value, index }: RechartsLabelProps) => {
  if (typeof x !== "number" || typeof y !== "number" || typeof width !== "number" || value === undefined || value === null) {
    return null;
  }
  const entry = index !== undefined ? trendData[index] : undefined;
  const centerX = x + width / 2;
  const isPlanOrLate =
    entry?.tone === "plan" || entry?.tone === "latest" || entry?.tone === "q4";

  return (
    <text
      x={centerX}
      y={y - 12}
      textAnchor="middle"
      fill={isPlanOrLate ? "#1a365d" : "#141413"}
      fontSize={entry?.tone === "latest" || entry?.tone === "plan" ? 14 : 13}
      fontFamily="var(--font-sans, sans-serif)"
      fontWeight={700}
      paintOrder="stroke fill"
      stroke="#fcfcfb"
      strokeWidth={4}
      strokeLinejoin="round"
    >
      {value}
    </text>
  );
};

const renderAutoTrendDot = (props: RechartsDotProps) => {
  const { cx, cy, index, value } = props;
  if (value === null || value === undefined || typeof cx !== "number" || typeof cy !== "number") {
    return null;
  }
  const tone = index !== undefined ? trendData[index]?.tone : undefined;
  if (tone === "latest" || tone === "q4") {
    return (
      <circle
        key={`auto-dot-${index}`}
        cx={cx}
        cy={cy}
        r={4.5}
        fill="#1a365d"
        stroke="#fcfcfb"
        strokeWidth={2}
      />
    );
  }
  return (
    <circle
      key={`auto-dot-${index}`}
      cx={cx}
      cy={cy}
      r={3.5}
      fill="#fcfcfb"
      stroke="#1a365d"
      strokeWidth={2}
    />
  );
};

const renderAutoTargetDot = (props: RechartsDotProps) => {
  const { cx, cy, index, value } = props;
  const entry = index !== undefined ? trendData[index] : undefined;
  if (
    entry?.tone !== "plan" ||
    value === null ||
    value === undefined ||
    typeof cx !== "number" ||
    typeof cy !== "number"
  ) {
    return null;
  }
  return (
    <circle
      key={`auto-target-dot-${index}`}
      cx={cx}
      cy={cy}
      r={3.8}
      fill="#fcfcfb"
      stroke="#1a365d"
      strokeWidth={2}
    />
  );
};

const renderActualLineLabel = ({ x, y, value, index }: RechartsLabelProps) => {
  if (typeof x !== "number" || typeof y !== "number" || value === undefined || value === null) {
    return null;
  }
  const isLatest = index !== undefined && (trendData[index]?.tone === "latest" || trendData[index]?.tone === "q4");
  const isFirst = index === 0;

  return (
    <text
      x={x}
      y={y - 12}
      textAnchor="middle"
      fill="#141413"
      fontSize={isFirst || isLatest ? 14 : 13}
      fontFamily="var(--font-sans, sans-serif)"
      fontWeight={isFirst || isLatest ? 700 : 600}
      paintOrder="stroke fill"
      stroke="#fcfcfb"
      strokeWidth={4.5}
      strokeLinejoin="round"
    >
      {value}
    </text>
  );
};

const renderTargetLineLabel = ({ x, y, value, index }: RechartsLabelProps) => {
  if (typeof x !== "number" || typeof y !== "number" || !value) {
    return null;
  }
  const entry = index !== undefined ? trendData[index] : undefined;
  if (entry?.tone !== "plan") return null;

  return (
    <text
      x={x}
      y={y - 12}
      textAnchor="middle"
      fill="#141413"
      fontSize={13}
      fontFamily="var(--font-sans, sans-serif)"
      fontWeight={700}
      paintOrder="stroke fill"
      stroke="#fcfcfb"
      strokeWidth={4.5}
      strokeLinejoin="round"
    >
      {String(value).startsWith("<") ? value : `< ${value}`}
    </text>
  );
};

const renderActualDot = (props: RechartsDotProps) => {
  const { cx, cy, index, value } = props;
  if (value === null || value === undefined || typeof cx !== "number" || typeof cy !== "number") {
    return null;
  }
  const isLatest = index !== undefined && (trendData[index]?.tone === "latest" || trendData[index]?.tone === "q4");
  if (isLatest) {
    return (
      <circle
        key={`dot-actual-${index}`}
        cx={cx}
        cy={cy}
        r={5.5}
        fill="#141413"
        stroke="#fcfcfb"
        strokeWidth={2.4}
      />
    );
  }
  return (
    <circle
      key={`dot-actual-${index}`}
      cx={cx}
      cy={cy}
      r={4.5}
      fill="#fcfcfb"
      stroke="#141413"
      strokeWidth={2.3}
    />
  );
};

const renderTargetDot = (props: RechartsDotProps) => {
  const { cx, cy, index, value } = props;
  const entry = index !== undefined ? trendData[index] : undefined;
  if (
    entry?.tone !== "plan" ||
    value === null ||
    value === undefined ||
    typeof cx !== "number" ||
    typeof cy !== "number"
  ) {
    return null;
  }
  return (
    <circle
      key={`dot-target-${index}`}
      cx={cx}
      cy={cy}
      r={4.2}
      fill="#fcfcfb"
      stroke="#141413"
      strokeWidth={2}
      strokeDasharray="2 1.5"
    />
  );
};

const renderCustomXAxisTick = ({ x, y, payload }: RechartsAxisTickProps) => {
  const item = trendData.find((d) => d.periodLabel === payload?.value);
  const isLatest = item?.tone === "latest";
  const isQ4 = item?.tone === "q4";
  const isPlan = item?.tone === "plan";
  return (
    <g transform={`translate(${x},${y})`}>
      <text
        x={0}
        y={16}
        textAnchor="middle"
        fill={isQ4 || isPlan ? "#1a365d" : isLatest ? "#141413" : "#52504c"}
        fontSize={13}
        fontWeight={isLatest || isQ4 || isPlan ? 700 : 500}
        fontFamily="var(--font-sans, sans-serif)"
      >
        {payload?.value}
      </text>
      {item?.subRange && (
        <text
          x={0}
          y={33}
          textAnchor="middle"
          fill={isQ4 || isPlan || isLatest ? "#1a365d" : "#66635e"}
          fontSize={13}
          fontWeight={isQ4 || isPlan || isLatest ? 600 : 400}
          fontFamily="var(--font-sans, sans-serif)"
        >
          {item.subRange}
        </text>
      )}
    </g>
  );
};

export const SystemAuditMonthlyTrendChart: React.FC = () => {
  return (
    <ReportChartCard
      title="系统直出占比、质检订单率"
      bodyHeight="h-auto"
      footnote={highlightNumbers(
        `注：图表已纳入 [[25 Q4]] 基线节点（10–12 月汇总）；系统质检订单率属粗口径统计，包含人工操作不规范导致的系统出错，此部分约占 [[40%]]；27 Q1–Q3 直出规划增量（${SYSTEM_RELEASE.q1DeltaPct} / ${SYSTEM_RELEASE.q2DeltaPct} / ${SYSTEM_RELEASE.q3DeltaPct}）以近期实绩 [[${SYSTEM_RELEASE.currentPct}]] 为对比基线（较 26 Q4 实绩 ${QUARTER_METRICS.q4.sysShareLabel} 分别 +${(PLAN_2027.autoReleasePct.q1 - QUARTER_METRICS.q4.sysSharePct).toFixed(1)}% / +${(PLAN_2027.autoReleasePct.q2 - QUARTER_METRICS.q4.sysSharePct).toFixed(1)}% / +${(PLAN_2027.autoReleasePct.q3 - QUARTER_METRICS.q4.sysSharePct).toFixed(1)}%）；27 Q1–Q4 系统质检订单率目标按 < ${SYSTEM_RELEASE.q1SysErrPct} → < ${SYSTEM_RELEASE.q2SysErrPct} → < ${SYSTEM_RELEASE.q3SysErrPct} → [[< ${SYSTEM_RELEASE.q4SysErrPct}]]，系统质检金额目标按 < ${PLAN_2027.sysAmountBw.q1.toFixed(2)} → < ${PLAN_2027.sysAmountBw.q2.toFixed(2)} → < ${PLAN_2027.sysAmountBw.q3.toFixed(2)} → [[< ${PLAN_2027.sysAmountBw.q4.toFixed(2)} bw/季]]（对齐 2027 年规划指标总览表）。`
      )}
    >
      <div className="space-y-4">
        <ReportBubbleList
          compact
          items={[
            {
              code: "01",
              label: "当前进步",
              tone: "accent",
              content: highlightNumbers(
                `系统直出占比由 25 Q4 基线 ${QUARTER_25Q4.sysShareLabel} 经 26 Q4 云盾启动（${QUARTER_METRICS.q4.sysShareLabel}，+${(QUARTER_METRICS.q4.sysSharePct - QUARTER_25Q4.sysSharePct).toFixed(1)}%）升至近期 [[${SYSTEM_RELEASE.currentPct}]]，累计净增 [[+${(PLAN_2027.recentActual.autoReleasePct - QUARTER_25Q4.sysSharePct).toFixed(1)}%]]（增幅 +${(((PLAN_2027.recentActual.autoReleasePct - QUARTER_25Q4.sysSharePct) / QUARTER_25Q4.sysSharePct) * 100).toFixed(1)}%）。`
              ),
            },
            {
              code: "02",
              label: "质效同步",
              tone: "accent",
              content: highlightNumbers(
                `直出提速的同时，系统质检订单率由 25 Q4 的 ${QUALITY_METRICS.sysRateBaseline25Q4.toFixed(3)}% 经 26 Q4（${QUALITY_METRICS.sysRateQ4.toFixed(3)}%）降至近期 [[${PLAN_2027.recentActual.sysRatePct.toFixed(3)}%]]，累计压降 ${(QUALITY_METRICS.sysRateBaseline25Q4 - PLAN_2027.recentActual.sysRatePct).toFixed(3)}%（[[−${Math.abs(((PLAN_2027.recentActual.sysRatePct - QUALITY_METRICS.sysRateBaseline25Q4) / QUALITY_METRICS.sysRateBaseline25Q4) * 100).toFixed(1)}%]]），**量质齐升**。`
              ),
            },
            {
              code: "03",
              label: "未来目标",
              tone: "neutral",
              content: (
                <div className="space-y-2.5">
                  <p>
                    {highlightNumbers(
                      `27 Q1–Q3 系统直出占比目标按 **${SYSTEM_RELEASE.q1TargetPct} → ${SYSTEM_RELEASE.q2TargetPct} → ${SYSTEM_RELEASE.q3TargetPct}**（较近期再增 ${SYSTEM_RELEASE.q3DeltaPct} / +${(((PLAN_2027.autoReleasePct.q3 - PLAN_2027.recentActual.autoReleasePct) / PLAN_2027.recentActual.autoReleasePct) * 100).toFixed(1)}%）推进（27 Q4 转入巩固），系统质检订单率按 **${SYSTEM_RELEASE.q1SysErrPct} → ${SYSTEM_RELEASE.q2SysErrPct} → ${SYSTEM_RELEASE.q3SysErrPct} → ${SYSTEM_RELEASE.q4SysErrPct}** 逐步压至 [[${SYSTEM_RELEASE.q4SysErrPct}]]（较近期 −${Math.abs(PLAN_2027.sysRatePct.q4 - PLAN_2027.recentActual.sysRatePct).toFixed(3)}% / −${Math.abs(((PLAN_2027.sysRatePct.q4 - PLAN_2027.recentActual.sysRatePct) / PLAN_2027.recentActual.sysRatePct) * 100).toFixed(1)}%）。后续增量（按理想上限估算）主要来自三项：`
                    )}
                  </p>
                  <div className="border-t border-t-[#141413] border-b border-b-[#e5e1d8] bg-[#faf9f6] grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-[#ebe8e1]">
                    {[
                      {
                        code: "01",
                        title: "策略优化",
                        limitPrefix: "极限约",
                        limitValue: "+5.0%",
                        desc: "精调拦截精度、减少正常单误拦。",
                      },
                      {
                        code: "02",
                        title: "标签清理",
                        limitPrefix: "极限约",
                        limitValue: "+5.0%",
                        desc: "清理陈旧标签，减少误拦与无效人工。",
                      },
                      {
                        code: "03",
                        title: "关联清理",
                        limitPrefix: "极限约",
                        limitValue: "+5.0%",
                        desc: "清理多账号关联链路，释放直出单量。",
                      },
                    ].map((item) => (
                      <div key={item.code} className="px-4 py-4 space-y-2">
                        <div className="flex flex-wrap items-baseline justify-between gap-x-2 gap-y-0.5">
                          <div className="flex items-baseline gap-1.5">
                            <span className="text-[14px] font-semibold text-[#1a365d] tabular-nums leading-none">
                              {item.code}
                            </span>
                            <span className="text-[15px] font-semibold text-[#141413] tracking-tight leading-[1.45]">
                              {item.title}
                            </span>
                          </div>
                          <span className="text-[14px] text-[#1a365d] tabular-nums leading-none whitespace-nowrap">
                            <span className="font-normal text-[#45648e]">{item.limitPrefix}</span>{" "}
                            <span className="font-semibold">{item.limitValue}</span>
                          </span>
                        </div>
                        <p className="text-[15px] text-[#52504c] leading-[1.66]">
                          {item.desc}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              ),
            },
            {
              code: "04",
              label: "面临挑战",
              tone: "neutral",
              content: (
                <div className="border-t border-t-[#141413] border-b border-b-[#e5e1d8] bg-[#faf9f6] grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-[#ebe8e1]">
                  {[
                    {
                      code: "01",
                      title: "边际提效与漏放风险",
                      desc: highlightNumbers(
                        "越往后每**多提 1%** 系统直出，**实现难度与漏放风险陡增**。"
                      ),
                    },
                    {
                      code: "02",
                      title: "复杂度依赖与稳定性要求",
                      desc: highlightNumbers(
                        "系统越强、复杂度与依赖度越高，**对技术稳定性要求更高**。"
                      ),
                    },
                  ].map((item) => (
                    <div key={item.code} className="px-4 py-4 space-y-1.5">
                      <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                        <span className="text-[14px] font-semibold text-[#52504c] tabular-nums leading-none">
                          {item.code}
                        </span>
                        <span className="text-[15px] font-semibold text-[#141413] tracking-tight leading-[1.45]">
                          {item.title}
                        </span>
                      </div>
                      <p className="text-[15px] text-[#52504c] leading-[1.68]">
                        {item.desc}
                      </p>
                    </div>
                  ))}
                </div>
              ),
            },
          ]}
        />

        {/* 第一行：系统直出占比与质检订单率趋势 */}
        <div className="space-y-2">
          <div className="flex flex-wrap items-center justify-between gap-2 pb-1">
            <div className="flex items-baseline gap-2">
              <span className="text-[14px] font-semibold text-[#1a365d] tabular-nums">01</span>
              <span className="text-[15px] font-bold text-[#141413]">系统直出占比、质检订单率</span>
            </div>
            <ReportChartLegend
              compact
              items={[
                { label: "系统直出占比（%）", color: ibcsColors.baseline },
                { label: "系统质检订单率（%）", color: "#141413", shape: "line" },
                { label: "目标规划（27 计划）", color: "#1a365d", shape: "target" },
              ]}
            />
          </div>

          {/* 单图错位双轴：左轴直出柱+走势线居下（0–100%），右轴质检订单率居上（0.00%–0.30%，实际域 [-0.45, 0.35]），折线与柱状零交集 */}
          <div className="h-[410px]">
          <ResponsiveContainer width="100%" height="100%">
            <ComposedChart
              data={trendData}
              barCategoryGap="14%"
              margin={{ top: 56, right: 18, left: 10, bottom: 18 }}
            >
              <defs>
                <pattern
                  id="trend-plan-hatch"
                  width="6"
                  height="6"
                  patternUnits="userSpaceOnUse"
                  patternTransform="rotate(45)"
                >
                  <rect width="6" height="6" fill="#fcfcfb" />
                  <line x1="0" y1="0" x2="0" y2="6" stroke="#1a365d" strokeWidth="1.2" strokeOpacity="0.4" />
                </pattern>
              </defs>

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
                width={52}
                axisLine={false}
                tickLine={false}
                tick={{ ...chartAxisTick, fill: "#1a365d", fontSize: 13, fontWeight: 600, fontFamily: "var(--font-sans, sans-serif)" }}
                tickFormatter={(val) => `${val}%`}
                domain={[0, 150]}
                ticks={[0, 25, 50, 75, 100]}
              />

              <YAxis
                yAxisId="right"
                orientation="right"
                width={62}
                axisLine={false}
                tickLine={false}
                tick={{ ...chartAxisTick, fill: "#141413", fontSize: 13, fontWeight: 600, fontFamily: "var(--font-sans, sans-serif)" }}
                tickFormatter={(val) => `${Number(val).toFixed(2)}%`}
                domain={[-0.45, 0.35]}
                ticks={[0, 0.10, 0.20, 0.30]}
              />

              <Tooltip
                contentStyle={chartTooltipStyle}
                formatter={(val, name, item) => {
                  if (val === null || val === undefined) return [null, null];
                  const isPlan = (item?.payload as TrendPoint | undefined)?.tone === "plan";
                  const label = String(name ?? "");
                  if (label === "系统直出占比") {
                    return [`${String(val)}%`, isPlan ? "系统直出目标" : "系统直出占比"];
                  }
                  if (label === "系统质检订单率（实绩）") {
                    return [`${String(val)}%`, "系统质检订单率（实绩）"];
                  }
                  if (label === "系统质检订单率目标") {
                    if (!isPlan) return [null, null];
                    return [`< ${Number(val).toFixed(3)}%`, "系统质检订单率目标"];
                  }
                  return [String(val), label];
                }}
                labelFormatter={(label) => {
                  if (label === "近期") return "近期（最新实绩）";
                  if (String(label).startsWith("27 ")) return `20${String(label).slice(0, 2)} 年 ${String(label).slice(3)} 规划`;
                  return `20${String(label).slice(0, 2)} 年 ${String(label).slice(3)}`;
                }}
              />

              <Bar
                yAxisId="left"
                dataKey="autoRate"
                name="系统直出占比"
                maxBarSize={72}
                shape={renderCustomBar}
                isAnimationActive={false}
              >
                <LabelList dataKey="autoRateLabel" content={renderBarLabel} />
              </Bar>

              {/* 直出比例上升走势线（紧贴柱顶走势：实绩实线 + 规划虚线） */}
              <Line
                yAxisId="left"
                type="monotone"
                dataKey="autoTrendActual"
                legendType="none"
                tooltipType="none"
                connectNulls={false}
                stroke="#fcfcfb"
                strokeWidth={5}
                dot={false}
                activeDot={false}
                isAnimationActive={false}
              />
              <Line
                yAxisId="left"
                type="monotone"
                dataKey="autoTrendActual"
                legendType="none"
                tooltipType="none"
                connectNulls={false}
                stroke="#1a365d"
                strokeWidth={2.5}
                dot={renderAutoTrendDot}
                activeDot={false}
                isAnimationActive={false}
              />
              <Line
                yAxisId="left"
                type="monotone"
                dataKey="autoTrendTarget"
                legendType="none"
                tooltipType="none"
                connectNulls={false}
                stroke="#fcfcfb"
                strokeWidth={4.5}
                dot={false}
                activeDot={false}
                isAnimationActive={false}
              />
              <Line
                yAxisId="left"
                type="monotone"
                dataKey="autoTrendTarget"
                legendType="none"
                tooltipType="none"
                connectNulls={false}
                stroke="#1a365d"
                strokeWidth={2.2}
                strokeDasharray="5 4"
                dot={renderAutoTargetDot}
                activeDot={false}
                isAnimationActive={false}
              />

              {/* 白色衬底折线：确保柱体内部质检订单率下行折线清晰可读 */}
              <Line
                yAxisId="right"
                type="monotone"
                dataKey="errorRateActual"
                legendType="none"
                tooltipType="none"
                connectNulls={false}
                stroke="#fcfcfb"
                strokeWidth={6}
                dot={false}
                activeDot={false}
                isAnimationActive={false}
              />

              <Line
                yAxisId="right"
                type="monotone"
                dataKey="errorRateActual"
                name="系统质检订单率（实绩）"
                connectNulls={false}
                stroke="#141413"
                strokeWidth={2.75}
                dot={renderActualDot}
                activeDot={{ r: 6.5 }}
                isAnimationActive={false}
              >
                <LabelList dataKey="errorRateActualLabel" content={renderActualLineLabel} />
              </Line>

              {/* 27 Q1–Q4 质检订单率目标虚线（0.050% → 0.045% → 0.040% → 0.035%） */}
              <Line
                yAxisId="right"
                type="monotone"
                dataKey="errorRateTarget"
                legendType="none"
                tooltipType="none"
                connectNulls={false}
                stroke="#fcfcfb"
                strokeWidth={5}
                dot={false}
                activeDot={false}
                isAnimationActive={false}
              />

              <Line
                yAxisId="right"
                type="monotone"
                dataKey="errorRateTarget"
                name="系统质检订单率目标"
                connectNulls={false}
                stroke="#141413"
                strokeWidth={2.2}
                strokeDasharray="5 4"
                dot={renderTargetDot}
                activeDot={{ r: 6 }}
                isAnimationActive={false}
              >
                <LabelList dataKey="errorRateTargetLabel" content={renderTargetLineLabel} />
              </Line>
              <Customized component={SystemErrorRateSpanCallout} />
            </ComposedChart>
          </ResponsiveContainer>
          </div>
        </div>

        {/* 第二行：系统质检金额（参照人工质检金额，含 27 Q1–Q4 目标） */}
        <div className="border-t border-[#ebe8e1] pt-6 space-y-2">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-baseline gap-2">
              <span className="text-[14px] font-semibold text-[#1a365d] tabular-nums">02</span>
              <span className="text-[15px] font-bold text-[#141413]">系统质检金额</span>
              <span className="text-[14px] text-[#66635e]">bw / 季</span>
            </div>
            <ReportChartLegend
              compact
              items={[
                { label: "实绩（bw）", color: ibcsColors.baseline },
                { label: "27 规划", color: "#1a365d", shape: "target" },
              ]}
            />
          </div>
          <div className="h-[325px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={quarterlySystemErrorAmountData}
                barCategoryGap="14%"
                margin={{ top: 52, right: 18, left: 10, bottom: 18 }}
              >
                <defs>
                  <pattern
                    id="sys-err-amt-plan-hatch"
                    width="6"
                    height="6"
                    patternUnits="userSpaceOnUse"
                    patternTransform="rotate(45)"
                  >
                    <rect width="6" height="6" fill="#faf9f6" />
                    <line
                      x1="0"
                      y1="0"
                      x2="0"
                      y2="6"
                      stroke="#1a365d"
                      strokeWidth="1.2"
                      strokeOpacity="0.4"
                    />
                  </pattern>
                </defs>

                <Customized component={SysErrorAmountPlanBackdrop} />
                <CartesianGrid vertical={false} strokeDasharray="3 3" stroke={chartColors.grid} />
                <XAxis
                  dataKey="quarter"
                  height={42}
                  tick={renderSysErrorAmountTick}
                  axisLine={{ stroke: chartColors.ink, strokeWidth: 1 }}
                  tickLine={false}
                />
                <YAxis
                  yAxisId="left"
                  width={52}
                  domain={[0, 4.8]}
                  ticks={[0, 1, 2, 3, 4]}
                  tick={{ ...chartAxisTick, fontSize: 13, fontFamily: "var(--font-sans, sans-serif)" }}
                  tickFormatter={(val) => `${Number(val).toFixed(0)}`}
                  axisLine={false}
                  tickLine={false}
                />
                {/* 占位右轴：与上方 01 图右轴（width=62）保持严格等宽，确保两图柱宽与横坐标 1:1 对齐 */}
                <YAxis
                  yAxisId="right"
                  orientation="right"
                  width={62}
                  tick={false}
                  axisLine={false}
                  tickLine={false}
                />
                <Tooltip
                  cursor={{ fill: "rgba(20, 20, 19, 0.04)" }}
                  contentStyle={chartTooltipStyle}
                  itemStyle={chartTooltipItemStyle}
                  formatter={(val, _name, item) => {
                    const isPlan = (item?.payload as SystemErrorAmountDatum | undefined)?.tone === "plan";
                    const numText = `${Number(val ?? 0).toFixed(2)} bw`;
                    return [isPlan ? `< ${numText}` : numText, isPlan ? "系统质检金额目标" : "系统质检金额"];
                  }}
                  labelFormatter={(label) => {
                    const row = quarterlySystemErrorAmountData.find((d) => d.quarter === label);
                    return row?.tone === "plan" ? `${label}（规划）` : label;
                  }}
                />
                <Bar
                  yAxisId="left"
                  dataKey="amount"
                  maxBarSize={72}
                  shape={renderSysErrorAmountBar}
                  isAnimationActive={false}
                  label={({ x, y, width, index, value }: RechartsLabelProps) => {
                    const item = index !== undefined ? quarterlySystemErrorAmountData[index] : undefined;
                    const numericValue = Number(value ?? 0);
                    const isMax = numericValue === Math.max(...sysErrorAmountValues);
                    const isEnd = item?.quarter === "27 Q4";
                    const isPlanOrQ4 = item?.tone === "plan" || item?.tone === "q4";
                    return (
                      <text
                        x={Number(x ?? 0) + Number(width ?? 0) / 2}
                        y={Number(y ?? 0) - 8}
                        textAnchor="middle"
                        fill={isPlanOrQ4 ? "#1a365d" : isMax ? "#141413" : "#52504c"}
                        fontSize={isMax || isEnd ? 13.5 : 13}
                        fontWeight={isMax || isEnd ? 700 : 600}
                        fontFamily="var(--font-sans, sans-serif)"
                        paintOrder="stroke fill"
                        stroke={item?.tone === "plan" ? "#faf9f6" : "#fcfcfb"}
                        strokeWidth={3}
                        strokeLinejoin="round"
                      >
                        {item?.tone === "plan" ? `< ${numericValue.toFixed(2)}` : numericValue.toFixed(2)}
                      </text>
                    );
                  }}
                >
                  {quarterlySystemErrorAmountData.map((entry) => (
                    <Cell key={entry.quarter} fill={getBarFill(entry.tone)} />
                  ))}
                </Bar>
                <Customized component={SystemErrorAmountSpanCallout} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </ReportChartCard>
  );
};
