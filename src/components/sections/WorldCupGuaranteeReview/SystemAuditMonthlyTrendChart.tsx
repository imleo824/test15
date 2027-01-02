import React from "react";
import {
  ComposedChart,
  Bar,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  LabelList,
} from "recharts";
import { ReportBubbleList, ReportChartCard, ReportChartLegend } from "../../ReportSections";
import { highlightNumbers } from "./utils";
import {
  chartAxisTick,
  chartColors,
  chartTooltipStyle,
  ibcsColors,
  type RechartsAxisTickProps,
  type RechartsBarShapeProps,
  type RechartsDotProps,
  type RechartsLabelProps,
} from "./chartStyles";
import { QUALITY_METRICS, SYSTEM_RELEASE } from "./reportMetrics";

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
    period: "26 Q1",
    periodLabel: "26 Q1",
    subRange: "",
    autoRate: 49.0,
    autoRateLabel: "49.0%",
    autoTrendActual: 49.0,
    autoTrendTarget: null,
    errorRateActual: QUALITY_METRICS.sysRateQ1,
    errorRateActualLabel: `${QUALITY_METRICS.sysRateQ1.toFixed(3)}%`,
    errorRateTarget: null,
    errorRateTargetLabel: null,
    tone: "baseline",
  },
  {
    period: "26 Q2",
    periodLabel: "26 Q2",
    subRange: "",
    autoRate: 50.73,
    autoRateLabel: "50.7%",
    autoTrendActual: 50.73,
    autoTrendTarget: null,
    errorRateActual: 0.104,
    errorRateActualLabel: "0.104%",
    errorRateTarget: null,
    errorRateTargetLabel: null,
    tone: "baseline",
  },
  {
    period: "26 Q3",
    periodLabel: "26 Q3",
    subRange: "",
    autoRate: 47.34,
    autoRateLabel: "47.3%",
    autoTrendActual: 47.34,
    autoTrendTarget: null,
    errorRateActual: 0.102,
    errorRateActualLabel: "0.102%",
    errorRateTarget: null,
    errorRateTargetLabel: null,
    tone: "baseline",
  },
  {
    period: "26 Q4",
    periodLabel: "26 Q4",
    subRange: "云盾启动",
    autoRate: 62.63,
    autoRateLabel: "62.6%",
    autoTrendActual: 62.63,
    autoTrendTarget: null,
    errorRateActual: QUALITY_METRICS.sysRateQ4,
    errorRateActualLabel: `${QUALITY_METRICS.sysRateQ4.toFixed(3)}%`,
    errorRateTarget: null,
    errorRateTargetLabel: null,
    tone: "q4",
  },
  {
    period: "近期",
    periodLabel: "近期",
    subRange: "最新实绩",
    autoRate: 67.0,
    autoRateLabel: SYSTEM_RELEASE.currentPct,
    autoTrendActual: 67.0,
    autoTrendTarget: 67.0,
    errorRateActual: 0.064,
    errorRateActualLabel: "0.064%",
    errorRateTarget: 0.064,
    errorRateTargetLabel: null,
    tone: "latest",
  },
  {
    period: "27 Q1",
    periodLabel: "27 Q1",
    subRange: `规划 ${SYSTEM_RELEASE.q1DeltaPct}`,
    autoRate: 70.0,
    autoRateLabel: SYSTEM_RELEASE.q1TargetPct,
    autoTrendActual: null,
    autoTrendTarget: 70.0,
    errorRateActual: null,
    errorRateActualLabel: null,
    errorRateTarget: 0.058,
    errorRateTargetLabel: SYSTEM_RELEASE.q1SysErrPct,
    tone: "plan",
  },
  {
    period: "27 Q2",
    periodLabel: "27 Q2",
    subRange: `规划 ${SYSTEM_RELEASE.q2DeltaPct}`,
    autoRate: 75.0,
    autoRateLabel: SYSTEM_RELEASE.q2TargetPct,
    autoTrendActual: null,
    autoTrendTarget: 75.0,
    errorRateActual: null,
    errorRateActualLabel: null,
    errorRateTarget: 0.052,
    errorRateTargetLabel: SYSTEM_RELEASE.q2SysErrPct,
    tone: "plan",
  },
  {
    period: "27 Q3",
    periodLabel: "27 Q3",
    subRange: `规划 ${SYSTEM_RELEASE.q3DeltaPct}`,
    autoRate: 80.0,
    autoRateLabel: SYSTEM_RELEASE.q3TargetPct,
    autoTrendActual: null,
    autoTrendTarget: 80.0,
    errorRateActual: null,
    errorRateActualLabel: null,
    errorRateTarget: 0.047,
    errorRateTargetLabel: SYSTEM_RELEASE.q3SysErrPct,
    tone: "plan",
  },
];

const STAGE_BAR_COLOR = ibcsColors.peak;
const RECENT_BAR_COLOR = ibcsColors.actual;

const getBarFill = (tone: TrendPoint["tone"]) => {
  if (tone === "latest") return RECENT_BAR_COLOR;
  if (tone === "q4") return STAGE_BAR_COLOR;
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
  if (tone === "latest") {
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
  const isLatest = index !== undefined && trendData[index]?.tone === "latest";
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
      {value}
    </text>
  );
};

const renderActualDot = (props: RechartsDotProps) => {
  const { cx, cy, index, value } = props;
  if (value === null || value === undefined || typeof cx !== "number" || typeof cy !== "number") {
    return null;
  }
  const isLatest = index !== undefined && trendData[index]?.tone === "latest";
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
        fill={isPlan ? "#1a365d" : isLatest || isQ4 ? "#141413" : "#52504c"}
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
          fill={isPlan || isLatest ? "#1a365d" : "#66635e"}
          fontSize={13}
          fontWeight={isPlan || isLatest ? 600 : 400}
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
      title="系统直出占比与差错率趋势"
      bodyHeight="h-auto"
      footnote={highlightNumbers(
        "注：系统差错属粗口径统计，包含人工操作不规范导致的系统出错，此部分约占 [[40%]]。"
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
                `系统直出由前期基线 49.0% 经 Q4 云盾启动（62.6%，+13.6%）升至近期 [[${SYSTEM_RELEASE.currentPct}]]，累计净增 [[+18.0%]]（增幅 +36.7%）。`
              ),
            },
            {
              code: "02",
              label: "质效同步",
              tone: "accent",
              content: highlightNumbers(
                "直出提速的同时，系统差错率由 26 Q1 的 0.217% 经 Q4（0.068%）降至近期的 [[0.064%]]，累计压降 0.153%（[[-70.5%]]），**直出量与准确率同时改善**。"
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
                      `27 Q1–Q3 直出目标按 **${SYSTEM_RELEASE.q1TargetPct} → ${SYSTEM_RELEASE.q2TargetPct} → ${SYSTEM_RELEASE.q3TargetPct}**（较近期再增 +13.0% / +19.4%）推进（27 Q4 转入巩固），差错率每季再降 10% 至 [[${SYSTEM_RELEASE.q3SysErrPct}]]（较近期 -0.017% / -26.6%）。后续增量（按理想上限估算）主要来自三项：`
                    )}
                  </p>
                  <div className="border-t-[1.5px] border-t-[#141413] border-b border-b-[#e5e1d8] bg-[#faf9f6] grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-[#ebe8e1]">
                    {[
                      {
                        code: "01",
                        title: "策略优化",
                        limitPrefix: "极限约",
                        limitValue: "+5.0%",
                        desc: "精调拦截精度、减少正常单误拦，释放直出空间。",
                      },
                      {
                        code: "02",
                        title: "标签清理",
                        limitPrefix: "极限约",
                        limitValue: "+5.0%",
                        desc: "清理陈旧历史标签，减少系统误拦与无效人工。",
                      },
                      {
                        code: "03",
                        title: "关联清理",
                        limitPrefix: "极限约",
                        limitValue: "+5.0%",
                        desc: "清理跨站多账号冗余关联链路，释放可直出单量。",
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
                <div className="border-t-[1.5px] border-t-[#141413] border-b border-b-[#e5e1d8] bg-[#faf9f6] grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-[#ebe8e1]">
                  {[
                    {
                      code: "01",
                      title: "边际提效与漏放风险",
                      desc: highlightNumbers(
                        "越往后每**多提 1%** 的系统自动出单比例，**实现难度与漏放风险陡增**。"
                      ),
                    },
                    {
                      code: "02",
                      title: "复杂度依赖与稳定性要求",
                      desc: highlightNumbers(
                        "系统越来越强，复杂度与依赖度也越来越高，**对技术稳定性要求更高**。"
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

        {/* 图例紧贴图表右上角，位于规划栏下方、画布上方 */}
        <div>
          <div className="flex items-center justify-end pb-1">
            <ReportChartLegend
              compact
              items={[
                { label: "系统直出比例（%）", color: ibcsColors.baseline },
                { label: "系统差错率（%）", color: "#141413", shape: "line" },
                { label: "目标规划（27 计划）", color: "#1a365d", shape: "target" },
              ]}
            />
          </div>

          {/* 单图错位双轴：左轴直出柱+走势线居下（0–100%），右轴差错率居上（0.00%–0.25%），折线与柱状零交集 */}
          <div className="h-[410px]">
          <ResponsiveContainer width="100%" height="100%">
            <ComposedChart
              data={trendData}
              barCategoryGap="16%"
              margin={{ top: 40, right: 18, left: 10, bottom: 18 }}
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
                domain={[-0.35, 0.25]}
                ticks={[0, 0.05, 0.10, 0.15, 0.20, 0.25]}
              />

              <Tooltip
                contentStyle={chartTooltipStyle}
                formatter={(val, name, item) => {
                  if (val === null || val === undefined) return [null, null];
                  const isPlan = (item?.payload as TrendPoint | undefined)?.tone === "plan";
                  const label = String(name ?? "");
                  if (label === "系统直出比例") {
                    return [`${String(val)}%`, isPlan ? "系统直出目标" : "系统直出比例"];
                  }
                  if (label === "系统差错率（实绩）") {
                    return [`${String(val)}%`, "系统差错率（实绩）"];
                  }
                  if (label === "系统差错率目标") {
                    if (!isPlan) return [null, null];
                    return [`${String(val)}%`, "系统差错率目标"];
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
                name="系统直出比例"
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

              {/* 白色衬底折线：确保柱体内部差错率下行折线清晰可读 */}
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
                name="系统差错率（实绩）"
                connectNulls={false}
                stroke="#141413"
                strokeWidth={2.75}
                dot={renderActualDot}
                activeDot={{ r: 6.5 }}
                isAnimationActive={false}
              >
                <LabelList dataKey="errorRateActualLabel" content={renderActualLineLabel} />
              </Line>

              {/* 27 Q1–Q3 差错率目标虚线（每季持续按 -10% 递减） */}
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
                name="系统差错率目标"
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
            </ComposedChart>
          </ResponsiveContainer>
          </div>
        </div>
      </div>
    </ReportChartCard>
  );
};
