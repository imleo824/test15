import React from "react";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  ComposedChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Cell,
  Customized,
  usePlotArea,
  useXAxisScale,
  useYAxisScale,
} from "recharts";
import { highlightNumbers, AUDIT_OVERVIEW_NODES } from "./utils";
import { ReportBubbleList, ReportChartLegend, SectionTrail } from "../../ReportSections";
import {
  chartAxisTick,
  chartBarRadius,
  chartColors,
  chartSeriesColors,
  chartTooltipItemStyle,
  chartTooltipStyle,
  ibcsColors,
  type RechartsAxisTickProps,
  type RechartsBarShapeProps,
  type RechartsDotProps,
  type RechartsLabelProps,
} from "./chartStyles";
import { PLAN_2027, QUARTER_25Q4, QUARTER_METRICS, QUALITY_METRICS, TIMING_METRICS } from "./reportMetrics";
import { IbcsSpanCalloutSvg } from "./IbcsSpanCallout";


interface QuarterlyErrorAmountDatum {
  quarter: string;
  subRange: string;
  amount: number; // 人工质检金额（bw/季）
  tone: "baseline" | "peak" | "actual" | "plan";
}

interface QuarterlyEffortDatum {
  quarter: string;
  subRange: string;
  volume: number; // 万单（季度合计；27 规划按下降趋势示意）
  volumeLabel: string;
  duration: string | null; // 单均处理时长 MM:SS
  durationVal: number | null; // 单均处理时长（分，实绩）
  manualErrRateActual: number | null; // 人工质检订单率实绩（%）
  manualErrRateTarget: number | null; // 人工质检订单率规划（%）
  tone: "baseline" | "peak" | "actual" | "plan";
}


const quarterlyManualErrorAmountData: QuarterlyErrorAmountDatum[] = [
  { quarter: QUARTER_25Q4.quarter, subRange: "基线", amount: QUARTER_25Q4.manual.amountBw, tone: "actual" },
  { quarter: QUARTER_METRICS.q1.quarter, subRange: QUARTER_METRICS.q1.subRange, amount: QUARTER_METRICS.q1.manual.amountBw, tone: "baseline" },
  { quarter: QUARTER_METRICS.q2.quarter, subRange: QUARTER_METRICS.q2.subRange, amount: QUARTER_METRICS.q2.manual.amountBw, tone: "baseline" },
  { quarter: QUARTER_METRICS.q3.quarter, subRange: QUARTER_METRICS.q3.subRange, amount: QUARTER_METRICS.q3.manual.amountBw, tone: "baseline" },
  { quarter: QUARTER_METRICS.q4.quarter, subRange: QUARTER_METRICS.q4.subRange, amount: QUARTER_METRICS.q4.manual.amountBw, tone: "actual" },
  { quarter: "27 Q1", subRange: "规划", amount: PLAN_2027.manualAmountBw.q1, tone: "plan" },
  { quarter: "27 Q2", subRange: "规划", amount: PLAN_2027.manualAmountBw.q2, tone: "plan" },
  { quarter: "27 Q3", subRange: "规划", amount: PLAN_2027.manualAmountBw.q3, tone: "plan" },
  { quarter: "27 Q4", subRange: "规划", amount: PLAN_2027.manualAmountBw.q4, tone: "plan" },
];

const quarterlyEffortData: QuarterlyEffortDatum[] = [
  {
    quarter: QUARTER_25Q4.quarter,
    subRange: "基线",
    volume: QUARTER_25Q4.manual.volumeWan,
    volumeLabel: QUARTER_25Q4.manual.volumeLabel,
    duration: null,
    durationVal: null,
    manualErrRateActual: QUARTER_25Q4.manual.rate,
    manualErrRateTarget: null,
    tone: "actual",
  },
  {
    quarter: QUARTER_METRICS.q1.quarter,
    subRange: QUARTER_METRICS.q1.subRange,
    volume: QUARTER_METRICS.q1.manual.volumeWan,
    volumeLabel: QUARTER_METRICS.q1.manual.volumeLabel,
    duration: "09:26",
    durationVal: TIMING_METRICS.manualQ1, // 9.43
    manualErrRateActual: QUARTER_METRICS.q1.manual.rate,
    manualErrRateTarget: null,
    tone: "baseline",
  },
  {
    quarter: QUARTER_METRICS.q2.quarter,
    subRange: QUARTER_METRICS.q2.subRange,
    volume: QUARTER_METRICS.q2.manual.volumeWan,
    volumeLabel: QUARTER_METRICS.q2.manual.volumeLabel,
    duration: "08:42",
    durationVal: TIMING_METRICS.manualQ2, // 8.70
    manualErrRateActual: QUARTER_METRICS.q2.manual.rate,
    manualErrRateTarget: null,
    tone: "baseline",
  },
  {
    quarter: QUARTER_METRICS.q3.quarter,
    subRange: QUARTER_METRICS.q3.subRange,
    volume: QUARTER_METRICS.q3.manual.volumeWan,
    volumeLabel: QUARTER_METRICS.q3.manual.volumeLabel,
    duration: "09:09",
    durationVal: TIMING_METRICS.manualQ3, // 9.15
    manualErrRateActual: QUARTER_METRICS.q3.manual.rate,
    manualErrRateTarget: null,
    tone: "baseline",
  },
  {
    quarter: QUARTER_METRICS.q4.quarter,
    subRange: QUARTER_METRICS.q4.subRange,
    volume: QUARTER_METRICS.q4.manual.volumeWan,
    volumeLabel: QUARTER_METRICS.q4.manual.volumeLabel,
    duration: "09:58",
    durationVal: TIMING_METRICS.manualQ4, // 9.97
    manualErrRateActual: QUARTER_METRICS.q4.manual.rate,
    manualErrRateTarget: QUARTER_METRICS.q4.manual.rate,
    tone: "actual",
  },
  {
    quarter: "27 Q1",
    subRange: "规划",
    volume: 436.96,
    volumeLabel: "",
    duration: `< ${PLAN_2027.manualDurationCapMin}分`,
    durationVal: null,
    manualErrRateActual: null,
    manualErrRateTarget: PLAN_2027.manualRatePct.q1,
    tone: "plan",
  },
  {
    quarter: "27 Q2",
    subRange: "规划",
    volume: 364.13,
    volumeLabel: "",
    duration: `< ${PLAN_2027.manualDurationCapMin}分`,
    durationVal: null,
    manualErrRateActual: null,
    manualErrRateTarget: PLAN_2027.manualRatePct.q2,
    tone: "plan",
  },
  {
    quarter: "27 Q3",
    subRange: "规划",
    volume: 291.31,
    volumeLabel: "",
    duration: `< ${PLAN_2027.manualDurationCapMin}分`,
    durationVal: null,
    manualErrRateActual: null,
    manualErrRateTarget: PLAN_2027.manualRatePct.q3,
    tone: "plan",
  },
  {
    quarter: "27 Q4",
    subRange: "规划",
    volume: 291.31,
    volumeLabel: `< ${PLAN_2027.manualVolumeQ4CapWan}w`,
    duration: `< ${PLAN_2027.manualDurationCapMin}分`,
    durationVal: null,
    manualErrRateActual: null,
    manualErrRateTarget: PLAN_2027.manualRatePct.q4,
    tone: "plan",
  },
];

const volumeValues = quarterlyEffortData.map((item) => item.volume);
const errorAmountValues = quarterlyManualErrorAmountData.map((item) => item.amount);
const durationValues = quarterlyEffortData
  .map((item) => item.durationVal)
  .filter((v): v is number => v !== null);

const getQuarterFill = (tone: "baseline" | "peak" | "actual" | "plan") => {
  if (tone === "actual") return ibcsColors.actual;
  if (tone === "peak") return ibcsColors.peak;
  return ibcsColors.baseline;
};

const renderPlanAwareQuarterTick =
  (data: ReadonlyArray<{ quarter: string; subRange: string; tone: "baseline" | "peak" | "actual" | "plan" }>) =>
  ({ x, y, payload }: RechartsAxisTickProps) => {
    const item = data.find((d) => d.quarter === payload?.value);
    const isActual = item?.tone === "actual";
    const isPlan = item?.tone === "plan";
    return (
      <g transform={`translate(${x},${y})`}>
        <text
          x={0}
          y={16}
          textAnchor="middle"
          fill={isActual || isPlan ? "#1a365d" : "#52504c"}
          fontSize={13}
          fontWeight={isActual || isPlan ? 700 : 500}
          fontFamily="var(--font-sans, sans-serif)"
        >
          {payload?.value}
        </text>
        {item?.subRange && (
          <text
            x={0}
            y={33}
            textAnchor="middle"
            fill={isActual || isPlan ? "#1a365d" : "#66635e"}
            fontSize={13}
            fontWeight={isActual || isPlan ? 600 : 400}
            fontFamily="var(--font-sans, sans-serif)"
          >
            {item.subRange}
          </text>
        )}
      </g>
    );
  };

const createHatchedBarRenderer =
  <T extends { tone?: "baseline" | "peak" | "actual" | "plan"; quarter?: string }>(patternId: string) =>
  (props: RechartsBarShapeProps<T>) => {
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
            fill={ibcsColors.actual}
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
            fill={`url(#${patternId})`}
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
        fill={getQuarterFill(tone)}
      />
    );
  };

const renderEffortVolumeBar = createHatchedBarRenderer<QuarterlyEffortDatum>("effort-plan-hatch");
const renderErrorAmountBar = createHatchedBarRenderer<QuarterlyErrorAmountDatum>("manual-err-amt-plan-hatch");

/** 底层参考线：第一行三泳道水平分隔 + 各层辅助参考线 + 规划区微底色 */
const EffortQuarterlyBackdrop: React.FC = () => {
  const plotArea = usePlotArea();
  const xScale = useXAxisScale();
  const yVolScale = useYAxisScale("vol");
  const yDurScale = useYAxisScale("dur");
  const yErrScale = useYAxisScale("err");

  if (!plotArea || !xScale || !yVolScale || !yDurScale || !yErrScale) return null;

  const q4ActualCenter = xScale("26 Q4", { position: "middle" });
  const q1PlanCenter = xScale("27 Q1", { position: "middle" });
  const planLeft =
    q4ActualCenter !== undefined && q1PlanCenter !== undefined
      ? (q4ActualCenter + q1PlanCenter) / 2
      : null;

  const errToDurY = yDurScale(13.0);
  const durToVolY = yVolScale(1020);
  const twelveMinY = yDurScale(12);
  const vol400Y = yVolScale(400);
  const vol800Y = yVolScale(800);
  const err03Y = yErrScale(0.3);
  const err07Y = yErrScale(0.7);
  const err11Y = yErrScale(1.1);

  return (
    <g aria-hidden="true">
      {planLeft !== null && (
        <rect
          x={planLeft}
          y={plotArea.y}
          width={plotArea.x + plotArea.width - planLeft}
          height={plotArea.height}
          fill="#faf9f6"
        />
      )}
      {[vol400Y, vol800Y].map((yy, i) =>
        yy !== undefined ? (
          <line
            key={`vol-g-${i}`}
            x1={plotArea.x}
            y1={yy}
            x2={plotArea.x + plotArea.width}
            y2={yy}
            stroke={chartColors.grid}
            strokeWidth={1}
            strokeDasharray="3 3"
          />
        ) : null,
      )}
      {[err03Y, err07Y, err11Y].map((yy, i) =>
        yy !== undefined ? (
          <line
            key={`err-g-${i}`}
            x1={plotArea.x}
            y1={yy}
            x2={plotArea.x + plotArea.width}
            y2={yy}
            stroke={chartColors.grid}
            strokeWidth={1}
            strokeDasharray="3 3"
          />
        ) : null,
      )}
      {twelveMinY !== undefined && (
        <line
          x1={plotArea.x}
          y1={twelveMinY}
          x2={plotArea.x + plotArea.width}
          y2={twelveMinY}
          stroke="#a8a399"
          strokeWidth={1.25}
          strokeDasharray="5 4"
        />
      )}
      {errToDurY !== undefined && (
        <line
          x1={plotArea.x}
          y1={errToDurY}
          x2={plotArea.x + plotArea.width}
          y2={errToDurY}
          stroke="#d6d3cc"
          strokeWidth={1}
        />
      )}
      {durToVolY !== undefined && (
        <line
          x1={plotArea.x}
          y1={durToVolY}
          x2={plotArea.x + plotArea.width}
          y2={durToVolY}
          stroke="#d6d3cc"
          strokeWidth={1}
        />
      )}
    </g>
  );
};

/** 底层参考线：第二行质检金额规划区微底色 */
const ErrorAmountPlanBackdrop: React.FC = () => {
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

/** 前景右侧分泳道刻度 + 规划期 `< 12 分` 约束提示 */
const EffortQuarterlyAnnotations: React.FC = () => {
  const plotArea = usePlotArea();
  const xScale = useXAxisScale();
  const yDurScale = useYAxisScale("dur");
  const yErrScale = useYAxisScale("err");

  if (!plotArea || !xScale || !yDurScale || !yErrScale) return null;

  const rightX = plotArea.x + plotArea.width + 10;
  const twelveMinY = yDurScale(12);
  const q1PlanX = xScale("27 Q1", { position: "middle" });
  const q4PlanX = xScale("27 Q4", { position: "middle" });
  const targetMidX =
    q1PlanX !== undefined && q4PlanX !== undefined ? (q1PlanX + q4PlanX) / 2 : null;

  return (
    <g aria-hidden="true">
      {[
        { val: 1.1, label: "1.1%" },
        { val: 0.7, label: "0.7%" },
        { val: 0.3, label: "0.3%" },
      ].map((t) => {
        const ty = yErrScale(t.val);
        if (ty === undefined) return null;
        return (
          <text
            key={`err-t-${t.val}`}
            x={rightX}
            y={ty + 4}
            fill="#1a365d"
            fontSize={13}
            fontWeight={600}
            fontFamily="var(--font-sans, sans-serif)"
          >
            {t.label}
          </text>
        );
      })}

      {[
        { val: 12, label: "12分" },
        { val: 9, label: "9分" },
      ].map((t) => {
        const ty = yDurScale(t.val);
        if (ty === undefined) return null;
        return (
          <text
            key={`dur-t-${t.val}`}
            x={rightX}
            y={ty + 4}
            fill="#66635e"
            fontSize={13}
            fontWeight={500}
            fontFamily="var(--font-sans, sans-serif)"
          >
            {t.label}
          </text>
        );
      })}

      {twelveMinY !== undefined && targetMidX !== null && (
        <text
          x={targetMidX}
          y={twelveMinY + 18}
          textAnchor="middle"
          fill="#52504c"
          fontSize={13}
          fontWeight={600}
          fontFamily="var(--font-sans, sans-serif)"
          paintOrder="stroke fill"
          stroke="#faf9f6"
          strokeWidth={4}
          strokeLinejoin="round"
        >
          保持 &lt; 12 分
        </text>
      )}

      {(() => {
        const x25 = xScale("25 Q4", { position: "middle" });
        const x26 = xScale("26 Q4", { position: "middle" });
        const x27 = xScale("27 Q4", { position: "middle" });
        const y25Dot = yErrScale(QUALITY_METRICS.manualRateBaseline25Q4);
        const y26Dot = yErrScale(QUALITY_METRICS.manualRateQ4);
        const y27Dot = yErrScale(PLAN_2027.manualRatePct.q4);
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
              label={`较 25 Q4 ${QUALITY_METRICS.manualRatePctVs25Q4}（${QUALITY_METRICS.manualRateDeltaVs25Q4}%）`}
              color="#1a365d"
              fontSize={12.5}
            />
            <IbcsSpanCalloutSvg
              x1={x26 + 4}
              y1={Math.max(railY + 8, y26Dot - 26)}
              x2={x27}
              y2={Math.max(railY + 10, y27Dot - 26)}
              railY={railY}
              label={`较 26 Q4 ${(((PLAN_2027.manualRatePct.q4 - QUALITY_METRICS.manualRateQ4) / QUALITY_METRICS.manualRateQ4) * 100 >= 0 ? "+" : "−")}${Math.abs(((PLAN_2027.manualRatePct.q4 - QUALITY_METRICS.manualRateQ4) / QUALITY_METRICS.manualRateQ4) * 100).toFixed(1)}%（${PLAN_2027.manualRatePct.q4 - QUALITY_METRICS.manualRateQ4 >= 0 ? "+" : "−"}${Math.abs(PLAN_2027.manualRatePct.q4 - QUALITY_METRICS.manualRateQ4).toFixed(3)}%）`}
              color="#1a365d"
              fontSize={12.5}
            />
          </g>
        );
      })()}
    </g>
  );
};

/** 25 Q4 → 26 Q4 & 26 Q4 → 27 Q4 人工质检金额跨度变幅尺 */
const ManualErrorAmountSpanCallout: React.FC = () => {
  const plotArea = usePlotArea();
  const xScale = useXAxisScale();
  const yScale = useYAxisScale();

  if (!plotArea || !xScale || !yScale) return null;

  const x25 = xScale("25 Q4", { position: "middle" });
  const x26 = xScale("26 Q4", { position: "middle" });
  const x27 = xScale("27 Q4", { position: "middle" });
  const y25Bar = yScale(QUALITY_METRICS.manualAmountBaseline25Q4);
  const y26Bar = yScale(QUALITY_METRICS.manualAmountQ4);
  const y27Bar = yScale(PLAN_2027.manualAmountBw.q4);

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
        y2={Math.max(railY + 10, y26Bar - 24)}
        railY={railY}
        label={`较 25 Q4 ${QUALITY_METRICS.manualAmountPctVs25Q4}（${QUALITY_METRICS.manualAmountDeltaVs25Q4} bw）`}
        color="#1a365d"
        fontSize={12.5}
      />
      <IbcsSpanCalloutSvg
        x1={x26 + 4}
        y1={Math.max(railY + 8, y26Bar - 24)}
        x2={x27}
        y2={Math.max(railY + 10, y27Bar - 24)}
        railY={railY}
        label={`较 26 Q4 ${(((PLAN_2027.manualAmountBw.q4 - QUALITY_METRICS.manualAmountQ4) / QUALITY_METRICS.manualAmountQ4) * 100 >= 0 ? "+" : "−")}${Math.abs(((PLAN_2027.manualAmountBw.q4 - QUALITY_METRICS.manualAmountQ4) / QUALITY_METRICS.manualAmountQ4) * 100).toFixed(1)}%（${PLAN_2027.manualAmountBw.q4 - QUALITY_METRICS.manualAmountQ4 >= 0 ? "+" : "−"}${Math.abs(PLAN_2027.manualAmountBw.q4 - QUALITY_METRICS.manualAmountQ4).toFixed(2)} bw）`}
        color="#1a365d"
        fontSize={12.5}
      />
    </g>
  );
};

export const AuditOverviewAmountAndEffort: React.FC = () => {
  return (
    <div id="section-audit-amount-effort" className="report-module-stack scroll-mt-18">
      <div className="report-subsection-header flex flex-col lg:flex-row lg:items-baseline justify-between gap-x-6 gap-y-1.5 sm:gap-y-2">
        <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-1">
          <span className="text-[14px] font-semibold text-[#1a365d] tabular-nums">01</span>
          <h4>人工单量、时长与质检</h4>
        </div>
        <SectionTrail nodes={AUDIT_OVERVIEW_NODES} currentIndex={0} />
      </div>

      <div className="report-thesis-rule space-y-3">
        <p>
          {highlightNumbers(
            `低风险直出后，人工多审复杂单——[[不强压人工均长]]（保持 [[< ${PLAN_2027.manualDurationCapMin} 分]]），重心[[抓质量]]。质检订单率由 25 Q4 基线 ${QUALITY_METRICS.manualRateBaseline25Q4.toFixed(3)}% 经 26 Q4（${QUALITY_METRICS.manualRateQ4.toFixed(3)}%）与近期 [[${PLAN_2027.recentActual.manualRatePct.toFixed(3)}%]] 规划压至 27 Q4 的 [[${PLAN_2027.manualRatePct.q4.toFixed(3)}%]]，推进三项手段：`
          )}
        </p>
        <ReportBubbleList
          items={[
            {
              code: "01",
              label: "持续末位淘汰",
              tone: "accent",
              content: highlightNumbers("常态化追踪审核[[准确率与稳定性]]，淘汰高频差错人员，稳住团队质量基线。"),
            },
            {
              code: "02",
              label: "出款前加复审",
              tone: "accent",
              content: highlightNumbers("对高风险、高盈利及疑似违规放行单落实[[独立复审]]，在放款前截停错漏。"),
            },
            {
              code: "03",
              label: "统一审核流程",
              tone: "accent",
              content: highlightNumbers("将判定标准固化为[[线上标准化必经流程]]，减少因人而异导致的漏判与误判。"),
            },
          ]}
        />
      </div>

      {/* 单一合并展图：第 1 行全宽展示单量/时长/质检订单率三泳道图，第 2 行全宽展示人工质检金额（含 27 规划） */}
      <div className="report-chart-card pt-2 space-y-5">
        <div className="report-chart-card-head lg:items-center">
          <span className="report-exhibit-title leading-[1.4] min-w-0">
            人工单量、人工均长、质检订单率
          </span>
        </div>

        {/* 第一行：全宽三泳道组合图 */}
        <div className="space-y-2">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-baseline gap-2">
              <span className="text-[14px] font-semibold text-[#1a365d] tabular-nums">01</span>
              <span className="text-[15px] font-bold text-[#141413]">人工单量、人工均长与质检订单率</span>
            </div>
            <ReportChartLegend
              compact
              items={[
                { label: "人工单量（w）", color: ibcsColors.baseline },
                { label: "人工均长（分）", color: "#78736a", shape: "dashed-line" },
                { label: "质检订单率（%）", color: chartSeriesColors.secondary, shape: "line" },
                { label: "27 规划", color: "#1a365d", shape: "target" },
              ]}
            />
          </div>
          <div className="h-[500px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <ComposedChart
                data={quarterlyEffortData}
                barCategoryGap="18%"
                margin={{ top: 56, right: 56, left: 6, bottom: 20 }}
              >
                <defs>
                  <pattern
                    id="effort-plan-hatch"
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

                <Customized component={EffortQuarterlyBackdrop} />

                <XAxis
                  dataKey="quarter"
                  height={42}
                  padding={{ left: 20, right: 20 }}
                  tick={renderPlanAwareQuarterTick(quarterlyEffortData)}
                  axisLine={{ stroke: chartColors.ink, strokeWidth: 1 }}
                  tickLine={false}
                />

                {/* 左轴仅服务于下层审单量柱状 */}
                <YAxis
                  yAxisId="vol"
                  width={50}
                  domain={[0, 2850]}
                  ticks={[0, 400, 800]}
                  allowDataOverflow
                  tick={{ ...chartAxisTick, fontSize: 13, fontFamily: "var(--font-sans, sans-serif)" }}
                  tickFormatter={(val) => (val === 0 ? "0" : `${val}w`)}
                  axisLine={false}
                  tickLine={false}
                />

                {/* 中/上两层独立数值域（刻度由 EffortQuarterlyAnnotations 落位于右侧对应泳道） */}
                <YAxis
                  yAxisId="dur"
                  orientation="right"
                  hide
                  domain={[-0.8, 21.5]}
                  ticks={[9, 12]}
                  allowDataOverflow
                />
                <YAxis
                  yAxisId="err"
                  orientation="right"
                  hide
                  domain={[-2.1, 1.34]}
                  ticks={[0.3, 0.7, 1.1]}
                  allowDataOverflow
                />

                <Tooltip
                  cursor={{ fill: "rgba(20, 20, 19, 0.035)" }}
                  content={({ active, payload }) => {
                    if (!active || !payload || payload.length === 0) return null;
                    const row = payload[0]?.payload as QuarterlyEffortDatum | undefined;
                    if (!row) return null;
                    const errVal = row.manualErrRateActual ?? row.manualErrRateTarget;
                    const isPlan = row.tone === "plan";
                    return (
                      <div
                        style={{ ...chartTooltipStyle, padding: "10px 12px" }}
                        className="space-y-1.5 text-[14px] tabular-nums"
                      >
                        <div className="font-bold text-[#141413] border-b border-[#ebe8e1] pb-1">
                          {isPlan ? `${row.quarter}（规划）` : row.quarter}
                        </div>
                        <div className="flex items-center justify-between gap-5">
                          <span className="text-[#52504c]">人工审单量</span>
                          <span className="font-semibold text-[#141413]">
                            {row.quarter === "27 Q4"
                              ? "< 300 万单"
                              : isPlan
                                ? "趋势下降"
                                : `${row.volume.toFixed(2)} 万单`}
                          </span>
                        </div>
                        <div className="flex items-center justify-between gap-5">
                          <span className="inline-flex items-center gap-1.5 text-[#66635e]">
                            <span aria-hidden="true" className="w-3 border-t-[2px] border-dashed border-[#78736a]" />
                            人工均长
                          </span>
                          <span className="font-semibold text-[#52504c]">
                            {row.durationVal !== null
                              ? `${row.duration}（${row.durationVal.toFixed(2)} 分）`
                              : (row.duration ?? "暂无记录")}
                          </span>
                        </div>
                        {errVal !== null && (
                          <div className="flex items-center justify-between gap-5">
                            <span className="inline-flex items-center gap-1.5 text-[#1a365d]">
                              <span
                                aria-hidden="true"
                                className={`w-3 ${isPlan ? "border-t-[2px] border-dashed border-[#1a365d]" : "h-[2px] bg-[#1a365d]"}`}
                              />
                              {isPlan ? "人工质检订单率目标" : "人工质检订单率"}
                            </span>
                            <span className="font-bold text-[#1a365d]">
                              {isPlan ? `< ${errVal.toFixed(3)}%` : `${errVal.toFixed(3)}%`}
                            </span>
                          </div>
                        )}
                      </div>
                    );
                  }}
                />

                {/* 下层：人工审单量（实绩实柱 + 规划斜纹柱） */}
                <Bar
                  yAxisId="vol"
                  dataKey="volume"
                  maxBarSize={62}
                  shape={renderEffortVolumeBar}
                  isAnimationActive={false}
                  label={({ x, y, width, index }: RechartsLabelProps) => {
                    const item = index !== undefined ? quarterlyEffortData[index] : undefined;
                    if (!item || !item.volumeLabel) return null;
                    const isMax = item.volume === Math.max(...volumeValues);
                    const isPlanOrActual = item.tone === "plan" || item.tone === "actual";
                    return (
                      <text
                        x={Number(x ?? 0) + Number(width ?? 0) / 2}
                        y={Number(y ?? 0) - 8}
                        textAnchor="middle"
                        fill={isPlanOrActual ? "#1a365d" : isMax ? "#141413" : "#52504c"}
                        fontSize={isMax || item.quarter === "27 Q4" ? 13.5 : 13}
                        fontWeight={isMax || item.quarter === "27 Q4" ? 700 : 600}
                        fontFamily="var(--font-sans, sans-serif)"
                      >
                        {item.volumeLabel}
                      </text>
                    );
                  }}
                >
                  {quarterlyEffortData.map((entry) => (
                    <Cell key={entry.quarter} fill={getQuarterFill(entry.tone)} />
                  ))}
                </Bar>

                {/* 中层：人工均长（仅实绩至 26 Q4，暖灰虚线 + 方形节点；后续保持 < 12 分） */}
                <Line
                  yAxisId="dur"
                  type="monotone"
                  dataKey="durationVal"
                  connectNulls={false}
                  stroke="#fcfcfb"
                  strokeWidth={5}
                  dot={false}
                  activeDot={false}
                  isAnimationActive={false}
                  legendType="none"
                  tooltipType="none"
                />
                <Line
                  yAxisId="dur"
                  type="monotone"
                  dataKey="durationVal"
                  connectNulls={false}
                  stroke="#78736a"
                  strokeWidth={2}
                  strokeDasharray="6 4"
                  isAnimationActive={false}
                  dot={({ cx, cy, index, value }: RechartsDotProps) => {
                    if (value === null || value === undefined || typeof cx !== "number" || typeof cy !== "number") {
                      return null;
                    }
                    const item = index !== undefined ? quarterlyEffortData[index] : undefined;
                    const isEdge = item?.tone === "actual" || item?.durationVal === Math.min(...durationValues);
                    const size = isEdge ? 7.5 : 6.5;
                    return (
                      <rect
                        key={`q-dur-dot-${index}`}
                        x={cx - size / 2}
                        y={cy - size / 2}
                        width={size}
                        height={size}
                        fill={isEdge ? "#78736a" : "#fcfcfb"}
                        stroke="#78736a"
                        strokeWidth={1.8}
                      />
                    );
                  }}
                  activeDot={{ r: 5, fill: "#78736a", stroke: "#fcfcfb", strokeWidth: 1.5 }}
                  label={({ x, y, index, value }: RechartsLabelProps) => {
                    if (value === null || value === undefined) return null;
                    const item = index !== undefined ? quarterlyEffortData[index] : undefined;
                    if (!item || !item.duration) return null;
                    const isDip = item.quarter === "26 Q2";
                    return (
                      <text
                        x={Number(x ?? 0)}
                        y={isDip ? Number(y ?? 0) + 17 : Number(y ?? 0) - 11}
                        textAnchor="middle"
                        fill="#52504c"
                        fontSize={13}
                        fontWeight={600}
                        fontFamily="var(--font-sans, sans-serif)"
                        paintOrder="stroke fill"
                        stroke="#fcfcfb"
                        strokeWidth={3.5}
                        strokeLinejoin="round"
                      >
                        {item.duration}
                      </text>
                    );
                  }}
                />

                {/* 上层：人工质检订单率（实绩实线至 26 Q4 0.768% + 27 Q1–Q4 规划虚线至 0.300%） */}
                <Line
                  yAxisId="err"
                  type="monotone"
                  dataKey="manualErrRateActual"
                  connectNulls={false}
                  stroke="#fcfcfb"
                  strokeWidth={5.5}
                  dot={false}
                  activeDot={false}
                  isAnimationActive={false}
                  legendType="none"
                  tooltipType="none"
                />
                <Line
                  yAxisId="err"
                  type="monotone"
                  dataKey="manualErrRateActual"
                  connectNulls={false}
                  stroke={chartSeriesColors.secondary}
                  strokeWidth={2.5}
                  isAnimationActive={false}
                  dot={({ cx, cy, index, value }: RechartsDotProps) => {
                    if (value === null || value === undefined || typeof cx !== "number" || typeof cy !== "number") {
                      return null;
                    }
                    const item = index !== undefined ? quarterlyEffortData[index] : undefined;
                    const isLatestActual = item?.tone === "actual";
                    return (
                      <circle
                        key={`q-err-dot-${index}`}
                        cx={cx}
                        cy={cy}
                        r={isLatestActual ? 5 : 4}
                        fill={isLatestActual ? chartSeriesColors.secondary : "#fcfcfb"}
                        stroke={chartSeriesColors.secondary}
                        strokeWidth={2.2}
                      />
                    );
                  }}
                  activeDot={{ r: 6, fill: chartSeriesColors.secondary, stroke: "#fcfcfb", strokeWidth: 1.8 }}
                  label={({ x, y, index, value }: RechartsLabelProps) => {
                    if (value === null || value === undefined) return null;
                    const item = index !== undefined ? quarterlyEffortData[index] : undefined;
                    if (!item || item.manualErrRateActual === null) return null;
                    const isLatestActual = item.tone === "actual";
                    const isDip = item.quarter === "26 Q2";
                    return (
                      <text
                        x={Number(x ?? 0)}
                        y={isDip ? Number(y ?? 0) + 17 : Number(y ?? 0) - 11}
                        textAnchor="middle"
                        fill={isLatestActual ? "#1a365d" : "#262523"}
                        fontSize={isLatestActual || index === 0 ? 13.5 : 13}
                        fontWeight={isLatestActual || index === 0 ? 700 : 600}
                        fontFamily="var(--font-sans, sans-serif)"
                        paintOrder="stroke fill"
                        stroke="#fcfcfb"
                        strokeWidth={4}
                        strokeLinejoin="round"
                      >
                        {item.manualErrRateActual.toFixed(3)}%
                      </text>
                    );
                  }}
                />

                <Line
                  yAxisId="err"
                  type="monotone"
                  dataKey="manualErrRateTarget"
                  connectNulls={false}
                  stroke="#faf9f6"
                  strokeWidth={5}
                  dot={false}
                  activeDot={false}
                  isAnimationActive={false}
                  legendType="none"
                  tooltipType="none"
                />
                <Line
                  yAxisId="err"
                  type="monotone"
                  dataKey="manualErrRateTarget"
                  connectNulls={false}
                  stroke={chartSeriesColors.secondary}
                  strokeWidth={2.2}
                  strokeDasharray="5 4"
                  isAnimationActive={false}
                  dot={({ cx, cy, index, value }: RechartsDotProps) => {
                    const item = index !== undefined ? quarterlyEffortData[index] : undefined;
                    if (
                      item?.tone !== "plan" ||
                      value === null ||
                      value === undefined ||
                      typeof cx !== "number" ||
                      typeof cy !== "number"
                    ) {
                      return null;
                    }
                    const isEnd = item.quarter === "27 Q4";
                    return (
                      <circle
                        key={`q-err-target-dot-${index}`}
                        cx={cx}
                        cy={cy}
                        r={isEnd ? 4.8 : 3.8}
                        fill="#faf9f6"
                        stroke={chartSeriesColors.secondary}
                        strokeWidth={2}
                        strokeDasharray={isEnd ? undefined : "2 1.5"}
                      />
                    );
                  }}
                  activeDot={{ r: 5.5, fill: chartSeriesColors.secondary, stroke: "#faf9f6", strokeWidth: 1.5 }}
                  label={({ x, y, index, value }: RechartsLabelProps) => {
                    const item = index !== undefined ? quarterlyEffortData[index] : undefined;
                    if (item?.tone !== "plan" || value === null || value === undefined || item.manualErrRateTarget === null) {
                      return null;
                    }
                    const isEnd = item.quarter === "27 Q4";
                    return (
                      <text
                        x={Number(x ?? 0)}
                        y={Number(y ?? 0) - 11}
                        textAnchor="middle"
                        fill="#1a365d"
                        fontSize={isEnd ? 13.5 : 13}
                        fontWeight={isEnd ? 700 : 600}
                        fontFamily="var(--font-sans, sans-serif)"
                        paintOrder="stroke fill"
                        stroke="#faf9f6"
                        strokeWidth={4}
                        strokeLinejoin="round"
                      >
                        &lt; {item.manualErrRateTarget.toFixed(3)}%
                      </text>
                    );
                  }}
                />

                <Customized component={EffortQuarterlyAnnotations} />
              </ComposedChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* 第二行：全宽展示人工质检金额（与上方 01 柱宽与横坐标 1:1 对齐，含 27 Q1–Q4 目标） */}
        <div className="border-t border-[#ebe8e1] pt-6 space-y-2">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-baseline gap-2">
              <span className="text-[14px] font-semibold text-[#1a365d] tabular-nums">02</span>
              <span className="text-[15px] font-bold text-[#141413]">人工质检金额</span>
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
                data={quarterlyManualErrorAmountData}
                barCategoryGap="18%"
                margin={{ top: 52, right: 56, left: 6, bottom: 20 }}
              >
                <defs>
                  <pattern
                    id="manual-err-amt-plan-hatch"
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

                <Customized component={ErrorAmountPlanBackdrop} />
                <CartesianGrid vertical={false} strokeDasharray="3 3" stroke={chartColors.grid} />
                <XAxis
                  dataKey="quarter"
                  height={42}
                  padding={{ left: 20, right: 20 }}
                  tick={renderPlanAwareQuarterTick(quarterlyManualErrorAmountData)}
                  axisLine={{ stroke: chartColors.ink, strokeWidth: 1 }}
                  tickLine={false}
                />
                <YAxis
                  width={50}
                  domain={[0, 17]}
                  ticks={[0, 5, 10, 15]}
                  tick={{ ...chartAxisTick, fontSize: 13, fontFamily: "var(--font-sans, sans-serif)" }}
                  tickFormatter={(val) => `${Number(val).toFixed(0)}`}
                  axisLine={false}
                  tickLine={false}
                />
                <Tooltip
                  cursor={{ fill: "rgba(20, 20, 19, 0.04)" }}
                  contentStyle={chartTooltipStyle}
                  itemStyle={chartTooltipItemStyle}
                  formatter={(val, _name, item) => {
                    const isPlan = (item?.payload as QuarterlyErrorAmountDatum | undefined)?.tone === "plan";
                    const numText = `${Number(val ?? 0).toFixed(2)} bw`;
                    return [isPlan ? `< ${numText}` : numText, isPlan ? "人工质检金额目标" : "人工质检金额"];
                  }}
                  labelFormatter={(label) => {
                    const row = quarterlyManualErrorAmountData.find((d) => d.quarter === label);
                    return row?.tone === "plan" ? `${label}（规划）` : label;
                  }}
                />
                <Bar
                  dataKey="amount"
                  maxBarSize={62}
                  shape={renderErrorAmountBar}
                  isAnimationActive={false}
                    label={({ x, y, width, index, value }: RechartsLabelProps) => {
                      const item = index !== undefined ? quarterlyManualErrorAmountData[index] : undefined;
                      const numericValue = Number(value ?? 0);
                      const isMax = numericValue === Math.max(...errorAmountValues);
                      const isEnd = item?.quarter === "27 Q4";
                      const isPlanOrActual = item?.tone === "plan" || item?.tone === "actual";
                      return (
                        <text
                          x={Number(x ?? 0) + Number(width ?? 0) / 2}
                          y={Number(y ?? 0) - 8}
                          textAnchor="middle"
                          fill={isPlanOrActual ? "#1a365d" : isMax ? "#141413" : "#52504c"}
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
                    {quarterlyManualErrorAmountData.map((entry) => (
                      <Cell key={entry.quarter} fill={getQuarterFill(entry.tone)} />
                    ))}
                </Bar>
                <Customized component={ManualErrorAmountSpanCallout} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <p className="text-[14px] text-[#66635e] leading-[1.68] border-t border-[#ebe8e1] pt-3">
          {highlightNumbers(
            `注：图表已纳入 [[25 Q4]] 基线节点（10–12 月汇总，人工均长暂无记录故自 26 Q1 起绘）；近期人工质检订单率 [[${PLAN_2027.recentActual.manualRatePct.toFixed(3)}%]] 取 12 月最新实绩；27 Q1–Q3 人工单量柱高仅示意[[下降趋势]]，27 Q4 目标控制在 [[< ${PLAN_2027.manualVolumeQ4CapWan}w]]；人工均长目标保持 [[< ${PLAN_2027.manualDurationCapMin} 分]]；人工质检订单率目标按 ${PLAN_2027.manualRatePct.q1.toFixed(3)}% → ${PLAN_2027.manualRatePct.q2.toFixed(3)}% → ${PLAN_2027.manualRatePct.q3.toFixed(3)}% → [[${PLAN_2027.manualRatePct.q4.toFixed(3)}%]]，人工质检金额目标按 ${PLAN_2027.manualAmountBw.q1.toFixed(2)} → ${PLAN_2027.manualAmountBw.q2.toFixed(2)} → ${PLAN_2027.manualAmountBw.q3.toFixed(2)} → [[${PLAN_2027.manualAmountBw.q4.toFixed(2)} bw/季]]（对齐 2027 年规划指标总览表）。`
          )}
        </p>
      </div>
    </div>
  );
};
