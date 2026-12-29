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
import { ReportChartLegend, SectionTrail } from "../../ReportSections";
import {
  chartAxisTick,
  chartBarRadius,
  chartColors,
  getChartLabelStyle,
  chartSeriesColors,
  chartTooltipItemStyle,
  chartTooltipStyle,
  ibcsColors,
} from "./chartStyles";
import { QUALITY_METRICS, TIMING_METRICS } from "./reportMetrics";

interface QuarterlyAmountDatum {
  quarter: string;
  amount: number;
  tone: "baseline" | "peak" | "actual";
}

interface QuarterlyEffortDatum {
  quarter: string;
  volume: number; // 万单（季度合计）
  duration: string; // 单均处理时长 MM:SS
  durationVal: number; // 单均处理时长（分）
  manualErrRate: number; // 人工差错率（%）
  tone: "baseline" | "peak" | "actual";
}

const quarterlyAmountData: QuarterlyAmountDatum[] = [
  { quarter: "26 Q1", amount: 2.410, tone: "baseline" },
  { quarter: "26 Q2", amount: 2.724, tone: "baseline" },
  { quarter: "26 Q3", amount: 2.977, tone: "peak" },
  { quarter: "26 Q4", amount: 2.476, tone: "actual" },
];

const quarterlyEffortData: QuarterlyEffortDatum[] = [
  {
    quarter: "26 Q1",
    volume: 735.75,
    duration: "09:26",
    durationVal: TIMING_METRICS.manualQ1, // 9.43
    manualErrRate: 1.055,
    tone: "baseline",
  },
  {
    quarter: "26 Q2",
    volume: 753.56,
    duration: "08:42",
    durationVal: TIMING_METRICS.manualQ2, // 8.70
    manualErrRate: 1.008,
    tone: "baseline",
  },
  {
    quarter: "26 Q3",
    volume: 803.14,
    duration: "09:09",
    durationVal: TIMING_METRICS.manualQ3, // 9.15
    manualErrRate: 1.118,
    tone: "peak",
  },
  {
    quarter: "26 Q4",
    volume: 540.08,
    duration: "09:58",
    durationVal: TIMING_METRICS.manualQ4, // 9.97
    manualErrRate: 0.788,
    tone: "actual",
  },
];

const amountValues = quarterlyAmountData.map((item) => item.amount);
const volumeValues = quarterlyEffortData.map((item) => item.volume);
const durationValues = quarterlyEffortData.map((item) => item.durationVal);
const manualErrValues = quarterlyEffortData.map((item) => item.manualErrRate);

const getQuarterFill = (tone: "baseline" | "peak" | "actual") => {
  if (tone === "actual") return ibcsColors.actual;
  if (tone === "peak") return ibcsColors.peak;
  return ibcsColors.baseline;
};

const renderQuarterTick = (
  data: ReadonlyArray<{ quarter: string; tone: "baseline" | "peak" | "actual" }>,
) =>
  ({ x, y, payload }: any) => {
    const item = data.find((d) => d.quarter === payload?.value);
    const isActual = item?.tone === "actual";
    return (
      <g transform={`translate(${x},${y})`}>
        <text
          x={0}
          y={0}
          dy={18}
          textAnchor="middle"
          fill={isActual ? "#1a365d" : "#262523"}
          fontSize={13}
          fontWeight={isActual ? 700 : 600}
          fontFamily="var(--font-sans, sans-serif)"
        >
          {payload?.value}
        </text>
      </g>
    );
  };

/** 底层参考线：三泳道水平分隔 + 各层辅助参考线 */
const EffortQuarterlyBackdrop: React.FC = () => {
  const plotArea = usePlotArea();
  const xScale = useXAxisScale();
  const yVolScale = useYAxisScale("vol");
  const yDurScale = useYAxisScale("dur");
  const yErrScale = useYAxisScale("err");

  if (!plotArea || !xScale || !yVolScale || !yDurScale || !yErrScale) return null;

  const q4Center = xScale("26 Q4", { position: "middle" });
  const q3Center = xScale("26 Q3", { position: "middle" });
  const q4Left = q4Center !== undefined && q3Center !== undefined ? (q3Center + q4Center) / 2 : null;

  const errToDurY = yDurScale(11.15);
  const durToVolY = yVolScale(1120);
  const tenMinY = yDurScale(10);
  const vol400Y = yVolScale(400);
  const vol800Y = yVolScale(800);
  const err08Y = yErrScale(0.8);
  const err11Y = yErrScale(1.1);

  return (
    <g aria-hidden="true">
      {q4Left !== null && (
        <rect
          x={q4Left}
          y={plotArea.y}
          width={plotArea.x + plotArea.width - q4Left}
          height={plotArea.height}
          fill="#f6f8fb"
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
      {[err08Y, err11Y].map((yy, i) =>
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
      {tenMinY !== undefined && (
        <line
          x1={plotArea.x}
          y1={tenMinY}
          x2={plotArea.x + plotArea.width}
          y2={tenMinY}
          stroke="#c7c4bc"
          strokeWidth={1}
          strokeDasharray="4 4"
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

/** 前景右侧分泳道刻度 */
const EffortQuarterlyAnnotations: React.FC = () => {
  const plotArea = usePlotArea();
  const yDurScale = useYAxisScale("dur");
  const yErrScale = useYAxisScale("err");

  if (!plotArea || !yDurScale || !yErrScale) return null;

  const rightX = plotArea.x + plotArea.width + 10;

  return (
    <g aria-hidden="true">
      {[
        { val: 1.1, label: "1.1%" },
        { val: 0.8, label: "0.8%" },
      ].map((t) => {
        const ty = yErrScale(t.val);
        if (ty === undefined) return null;
        return (
          <text
            key={`err-t-${t.val}`}
            x={rightX}
            y={ty + 4}
            fill="#1a365d"
            fontSize={12}
            fontWeight={600}
            fontFamily="var(--font-sans, sans-serif)"
          >
            {t.label}
          </text>
        );
      })}

      {[
        { val: 10, label: "10分" },
        { val: 9, label: "9分" },
      ].map((t) => {
        const ty = yDurScale(t.val);
        if (ty === undefined) return null;
        return (
          <text
            key={`dur-t-${t.val}`}
            x={rightX}
            y={ty + 4}
            fill="#52504c"
            fontSize={12}
            fontWeight={500}
            fontFamily="var(--font-sans, sans-serif)"
          >
            {t.label}
          </text>
        );
      })}
    </g>
  );
};

export const AuditOverviewAmountAndEffort: React.FC = () => {
  return (
    <div id="section-audit-amount-effort" className="report-module-stack scroll-mt-18">
      <div className="report-subsection-header flex flex-col lg:flex-row lg:items-baseline justify-between gap-x-6 gap-y-1.5 sm:gap-y-2">
        <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-1">
          <span className="text-[13.5px] sm:text-[14px] font-semibold text-[#1a365d] tabular-nums">01</span>
          <h4>拦截金额与处理时长</h4>
        </div>
        <SectionTrail nodes={AUDIT_OVERVIEW_NODES} currentIndex={0} />
      </div>

      <div className="report-thesis-rule">
        <p className="text-[15.5px] sm:text-[17px] text-[#262523] leading-[1.72] font-normal">
          {highlightNumbers(
            `审单量由 Q3 峰值 803.14 万单降至 Q4 540.08 万单（[[-32.8%]]）；低风险单分流直出后，留存人工队列复杂单的[[人工单均时长]]控在 10 分钟内（Q4 ${TIMING_METRICS.manualQ4.toFixed(2)} 分，全盘单均时长降至 ${TIMING_METRICS.overallQ4.toFixed(2)} 分），人工差错率由 Q3 1.118% 降至 Q4 [[0.788%]]（[[-0.330pp / -29.5%]]，整体差错率同步降至 ${QUALITY_METRICS.rateQ4.toFixed(3)}%）。`
          )}
        </p>
      </div>

      {/* 单一合并展图：标题居左、统一图例居右，下方左右双图保持原样并排 */}
      <div className="report-chart-card pt-2">
        <div className="report-chart-card-head lg:items-center">
          <span className="report-exhibit-title leading-snug min-w-0">
            人工审单量、人工单均时长、差错率与拦截金额趋势
          </span>
          <div className="shrink-0">
            <ReportChartLegend
              compact
              items={[
                { label: "基线（Q1–Q2）", color: ibcsColors.baseline, shape: "rect" },
                { label: "季度值（Q3 峰期）", color: ibcsColors.peak, shape: "rect" },
                { label: "期末值（Q4 现状）", color: ibcsColors.actual, shape: "rect" },
                { label: "人工单均时长（分）", color: chartSeriesColors.trend, shape: "line" },
                { label: "人工差错率（%）", color: chartSeriesColors.secondary, shape: "line" },
              ]}
            />
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-x-10 pt-2">
          {/* 左图：季度审单量、人工单均时长与人工差错率（单画布三层分离） */}
          <div>
            <div className="h-[440px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <ComposedChart
                data={quarterlyEffortData}
                margin={{ top: 24, right: 56, left: 4, bottom: 16 }}
              >
                <Customized component={EffortQuarterlyBackdrop} />

                <XAxis
                  dataKey="quarter"
                  height={28}
                  padding={{ left: 26, right: 26 }}
                  tick={renderQuarterTick(quarterlyEffortData)}
                  axisLine={{ stroke: chartColors.ink, strokeWidth: 1 }}
                  tickLine={false}
                />

                {/* 左轴仅服务于下层审单量柱状（allowDataOverflow 锁定像素域，严防三层交叠） */}
                <YAxis
                  yAxisId="vol"
                  width={50}
                  domain={[0, 2900]}
                  ticks={[0, 400, 800]}
                  allowDataOverflow
                  tick={{ ...chartAxisTick, fontSize: 12, fontFamily: "var(--font-sans, sans-serif)" }}
                  tickFormatter={(val) => (val === 0 ? "0" : `${val}万`)}
                  axisLine={false}
                  tickLine={false}
                />

                {/* 中/上两层独立数值域（刻度由 EffortQuarterlyAnnotations 落位于右侧对应泳道） */}
                <YAxis
                  yAxisId="dur"
                  orientation="right"
                  hide
                  domain={[3.6, 14.4]}
                  ticks={[9, 10]}
                  allowDataOverflow
                />
                <YAxis
                  yAxisId="err"
                  orientation="right"
                  hide
                  domain={[-1.18, 1.32]}
                  ticks={[0.8, 1.1]}
                  allowDataOverflow
                />

              <Tooltip
                cursor={{ fill: "rgba(20, 20, 19, 0.035)" }}
                content={({ active, payload }) => {
                  if (!active || !payload || payload.length === 0) return null;
                  const row = payload[0]?.payload as QuarterlyEffortDatum | undefined;
                  if (!row) return null;
                  return (
                    <div
                      style={{ ...chartTooltipStyle, padding: "10px 12px" }}
                      className="space-y-1.5 text-[13px] tabular-nums"
                    >
                      <div className="font-bold text-[#141413] border-b border-[#ebe8e1] pb-1">
                        {row.quarter}
                      </div>
                      <div className="flex items-center justify-between gap-5">
                        <span className="text-[#52504c]">人工审单量</span>
                        <span className="font-semibold text-[#141413]">
                          {row.volume.toFixed(2)} 万单
                        </span>
                      </div>
                      <div className="flex items-center justify-between gap-5">
                        <span className="text-[#52504c]">人工单均时长</span>
                        <span className="font-semibold text-[#141413]">
                          {row.duration}（{row.durationVal.toFixed(2)} 分）
                        </span>
                      </div>
                      <div className="flex items-center justify-between gap-5">
                        <span className="text-[#1a365d]">人工差错率</span>
                        <span className="font-bold text-[#1a365d]">
                          {row.manualErrRate.toFixed(3)}%
                        </span>
                      </div>
                    </div>
                  );
                }}
              />

              {/* 下层：人工审单量（季度柱） */}
              <Bar
                yAxisId="vol"
                dataKey="volume"
                barSize={44}
                radius={chartBarRadius.standard}
                isAnimationActive={false}
                label={({ x, y, width, value }: any) => {
                  const numericValue = Number(value);
                  const isMax = numericValue === Math.max(...volumeValues);
                  return (
                    <text
                      x={x + width / 2}
                      y={y - 8}
                      textAnchor="middle"
                      {...getChartLabelStyle(numericValue, volumeValues, { highlight: "max" })}
                      fontSize={isMax ? 13 : 12.5}
                    >
                      {numericValue.toFixed(0)} 万
                    </text>
                  );
                }}
              >
                {quarterlyEffortData.map((entry) => (
                  <Cell key={entry.quarter} fill={getQuarterFill(entry.tone)} />
                ))}
              </Bar>

              {/* 中层：人工单均时长（炭黑折线） */}
              <Line
                yAxisId="dur"
                type="monotone"
                dataKey="durationVal"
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
                stroke={chartSeriesColors.trend}
                strokeWidth={2.25}
                isAnimationActive={false}
                dot={({ cx, cy, index }: any) => {
                  const item = quarterlyEffortData[index];
                  const isEdge = item?.tone === "actual" || item?.durationVal === Math.min(...durationValues);
                  return (
                    <circle
                      key={`q-dur-dot-${index}`}
                      cx={cx}
                      cy={cy}
                      r={isEdge ? 4.25 : 3.5}
                      fill={isEdge ? chartSeriesColors.trend : "#fcfcfb"}
                      stroke={chartSeriesColors.trend}
                      strokeWidth={2}
                    />
                  );
                }}
                activeDot={{ r: 5, fill: chartSeriesColors.trend, stroke: "#fcfcfb", strokeWidth: 1.5 }}
                label={({ x, y, index }: any) => {
                  const item = quarterlyEffortData[index];
                  if (!item) return null;
                  const halo = item.tone === "actual" ? "#f6f8fb" : "#fcfcfb";
                  const isDip = item.quarter === "26 Q2";
                  return (
                    <text
                      x={x}
                      y={isDip ? y + 18 : y - 12}
                      textAnchor="middle"
                      {...getChartLabelStyle(item.durationVal, durationValues, { highlight: "min" })}
                      fontSize={12}
                      paintOrder="stroke fill"
                      stroke={halo}
                      strokeWidth={3.5}
                      strokeLinejoin="round"
                    >
                      {item.duration}
                    </text>
                  );
                }}
              />

              {/* 上层：人工差错率（普鲁士蓝折线） */}
              <Line
                yAxisId="err"
                type="monotone"
                dataKey="manualErrRate"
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
                dataKey="manualErrRate"
                stroke={chartSeriesColors.secondary}
                strokeWidth={2.5}
                isAnimationActive={false}
                dot={({ cx, cy, index }: any) => {
                  const item = quarterlyEffortData[index];
                  const isBest = item?.manualErrRate === Math.min(...manualErrValues);
                  return (
                    <circle
                      key={`q-err-dot-${index}`}
                      cx={cx}
                      cy={cy}
                      r={isBest ? 5 : 4}
                      fill={isBest ? chartSeriesColors.secondary : "#fcfcfb"}
                      stroke={chartSeriesColors.secondary}
                      strokeWidth={2.2}
                    />
                  );
                }}
                activeDot={{ r: 6, fill: chartSeriesColors.secondary, stroke: "#fcfcfb", strokeWidth: 1.8 }}
                label={({ x, y, index }: any) => {
                  const item = quarterlyEffortData[index];
                  if (!item) return null;
                  const isBest = item.manualErrRate === Math.min(...manualErrValues);
                  const isDip = item.quarter === "26 Q2";
                  const halo = item.tone === "actual" ? "#f6f8fb" : "#fcfcfb";
                  return (
                    <text
                      x={x}
                      y={isDip ? y + 18 : y - 12}
                      textAnchor="middle"
                      fill={isBest ? "#1a365d" : "#262523"}
                      fontSize={isBest ? 13 : 12.5}
                      fontWeight={isBest ? 700 : 600}
                      fontFamily="var(--font-sans, sans-serif)"
                      paintOrder="stroke fill"
                      stroke={halo}
                      strokeWidth={4}
                      strokeLinejoin="round"
                    >
                      {item.manualErrRate.toFixed(3)}%
                    </text>
                  );
                }}
              />

              <Customized component={EffortQuarterlyAnnotations} />
              </ComposedChart>
            </ResponsiveContainer>
            </div>
          </div>

          {/* 右图：季度拦截金额趋势 */}
          <div>
            <div className="h-[440px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={quarterlyAmountData} margin={{ top: 36, right: 20, left: 4, bottom: 16 }}>
                <CartesianGrid vertical={false} strokeDasharray="3 3" stroke={chartColors.grid} />
                <XAxis
                  dataKey="quarter"
                  height={28}
                  padding={{ left: 20, right: 20 }}
                  tick={renderQuarterTick(quarterlyAmountData)}
                  axisLine={{ stroke: chartColors.ink, strokeWidth: 1 }}
                  tickLine={false}
                />
                <YAxis
                  width={48}
                  domain={[0, 3.6]}
                  ticks={[0, 1, 2, 3]}
                  tick={{ ...chartAxisTick, fontSize: 12, fontFamily: "var(--font-sans, sans-serif)" }}
                  tickFormatter={(val) => `${Number(val).toFixed(0)}亿`}
                  axisLine={false}
                  tickLine={false}
                />
                <Tooltip
                  cursor={{ fill: "rgba(20, 20, 19, 0.04)" }}
                  contentStyle={chartTooltipStyle}
                  itemStyle={chartTooltipItemStyle}
                  formatter={(val: any) => [`${Number(val).toFixed(3)} 亿元`, "季度拦截金额"]}
                  labelFormatter={(label) => label}
                />
                <Bar
                  dataKey="amount"
                  radius={chartBarRadius.standard}
                  barSize={54}
                  isAnimationActive={false}
                  label={({ x, y, width, value }: any) => {
                    const numericValue = Number(value);
                    const isMax = numericValue === Math.max(...amountValues);
                    return (
                      <text
                        x={x + width / 2}
                        y={y - 9}
                        textAnchor="middle"
                        {...getChartLabelStyle(numericValue, amountValues, { highlight: "max" })}
                        fontSize={isMax ? 14 : 13}
                      >
                        {numericValue.toFixed(2)} 亿
                      </text>
                    );
                  }}
                >
                  {quarterlyAmountData.map((entry) => (
                    <Cell key={entry.quarter} fill={getQuarterFill(entry.tone)} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
            </div>
          </div>
        </div>

        <p className="mt-3 pt-2.5 border-t border-[#eeebe4] text-[12.5px] sm:text-[13px] text-[#52504c] leading-[1.6] tabular-nums">
          {highlightNumbers(
            "口径说明：本节审单量（735.75 / 753.56 / 803.14 / 540.08 万单）为人工全流程经办口径，包含改派与复核流转环节；2.0「整体差错率与结构趋势」图（673.30 / 742.75 / 800.42 / 510.99 万单）为去重净结案初审口径，两处共用同一人工差错率序列（[[1.055% → 1.008% → 1.118% → 0.788%]]）。"
          )}
        </p>
      </div>
    </div>
  );
};
