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

// 2026年1月至9月系统出单趋势与错误率月度数据（提取自实际运营报表）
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
    monthLabel: "9.30全量",
    autoRate: 65.00,
    autoRateLabel: "65.00%",
    errorRate: 0.072,
    errorRateLabel: "0.072%",
    isSeptember: true,
  },
];

// 计算 1月峰值 0.324% 到 9.30全量 0.072% 的直线连接轨迹（直观表达变化趋势）
const totalMonths = monthlyTrendData.length;
const startRate = monthlyTrendData[0].errorRate; // 0.324
const endRate = monthlyTrendData[totalMonths - 1].errorRate; // 0.072

const monthlyTrendDataWithLinear = monthlyTrendData.map((d, i) => ({
  ...d,
  linearErrorRate: Number((startRate + ((endRate - startRate) * i) / (totalMonths - 1)).toFixed(4)),
}));

const renderBarLabel = ({ x, y, width, value, index }: any) => {
  if (typeof x !== "number" || typeof y !== "number" || typeof width !== "number" || value === undefined) {
    return null;
  }
  const isLast = index === monthlyTrendData.length - 1;
  const centerX = x + width / 2;

  return (
    <text
      x={centerX}
      y={y + 22}
      textAnchor="middle"
      fill={isLast ? "#ffffff" : "#0f172a"}
      fontSize={isLast ? 14.5 : 14}
      fontFamily="var(--font-sans, sans-serif)"
      fontWeight={600}
      paintOrder="stroke fill"
      stroke={isLast ? "#1e40af" : "#ffffff"}
      strokeWidth={isLast ? 1 : 2.5}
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
      y={y - 13}
      textAnchor="middle"
      fill={isLast ? "#0f172a" : "#b91c1c"}
      fontSize={isFirst || isLast ? 14.5 : 14}
      fontFamily="var(--font-sans, sans-serif)"
      fontWeight={600}
      paintOrder="stroke fill"
      stroke="#ffffff"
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
        fill="#0f172a"
        stroke="#ffffff"
        strokeWidth={2}
      />
    );
  }
  return (
    <circle
      key={`dot-${index}`}
      cx={cx}
      cy={cy}
      r={4}
      fill="#b91c1c"
      stroke="#ffffff"
      strokeWidth={1.5}
    />
  );
};

const renderCustomLegend = () => (
  <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 pt-3.5 text-sm sm:text-base text-slate-800">
    <div className="flex items-center gap-2 font-medium text-slate-700">
      <span className="h-3 w-3 bg-[#cbd5e1]" />
      <span>1~8月 出单比例 (%)</span>
    </div>
    <div className="flex items-center gap-2 font-semibold text-slate-900">
      <span className="h-3 w-3 bg-[#1e40af]" />
      <span>9.30全量 出单比例</span>
    </div>
    <div className="flex items-center gap-2 font-semibold text-red-800">
      <span className="h-0.5 w-4 bg-red-700 inline-block my-auto" />
      <span>实际月度质检率</span>
    </div>
    <div className="flex items-center gap-2 font-medium text-slate-600">
      <span className="w-4 border-t-2 border-dashed border-slate-400 inline-block my-auto" />
      <span>质检基线（1~8月 0.141% / 9.30 0.072%）</span>
    </div>
  </div>
);

export const SystemAuditMonthlyTrendChart: React.FC = () => {
  return (
    <ReportChartCard
      title="系统出单趋势对比"
      subtitle="单位：出单比例（%） / 质检率（%） · 2026 年 1 月 – 9.30 全量"
      badge={
        <span className="text-sm sm:text-base font-semibold text-[#1e40af] tabular-nums">
          出单 +30.60%（65.00%） · 质检 -48.94%（0.072%）
        </span>
      }
      description={highlightNumbers(
        "2026 年 1–9 月，系统出单比例由均值 49.77% 升至 9.30 的 [[65.00%]]，质检差错率由 0.141%（1 月峰值 0.324%）压降至 [[0.072%]]。"
      )}
      bodyHeight="h-auto"
      footnote="注：左 Y 轴为系统出单比例；右 Y 轴为质检率，两条水平虚线分别为 1–8 月均值（0.141%）与 9.30 全量（0.072%）基准。"
    >
      <div className="flex flex-col h-full justify-between">
        {/* 双轴图表 */}
        <div className="h-[395px] pt-1">
          <ResponsiveContainer width="100%" height="100%">
            <ComposedChart
              data={monthlyTrendDataWithLinear}
              barSize={48}
              margin={{ top: 42, right: 20, left: 10, bottom: 8 }}
            >
              <CartesianGrid vertical={false} strokeDasharray="3 3" stroke={chartColors.grid} />
              <XAxis
                dataKey="monthLabel"
                stroke={chartColors.line}
                tick={{ ...chartAxisTick, fontSize: 14, fontFamily: "var(--font-sans, sans-serif)" }}
              />
              
              {/* 左 Y 轴：系统出单比例 (%) - 与右轴同为 5 等分网格 */}
              <YAxis
                yAxisId="left"
                width={54}
                stroke={chartColors.blue}
                tick={{ ...chartAxisTick, fill: "#1e40af", fontSize: 14, fontWeight: 600, fontFamily: "var(--font-sans, sans-serif)" }}
                tickFormatter={(val) => `${val}%`}
                domain={[0, 75]}
                ticks={[0, 15, 30, 45, 60, 75]}
              />

              {/* 右 Y 轴：系统质检率 (%) - 均匀 5 等分刻度 [0, 0.08, ..., 0.40]，与左轴网格线 1:1 对齐 */}
              <YAxis
                yAxisId="right"
                orientation="right"
                width={64}
                stroke="#b91c1c"
                tick={{ ...chartAxisTick, fill: "#b91c1c", fontSize: 14, fontWeight: 600, fontFamily: "var(--font-sans, sans-serif)" }}
                tickFormatter={(val) => `${Number(val).toFixed(2)}%`}
                domain={[0, 0.40]}
                ticks={[0, 0.08, 0.16, 0.24, 0.32, 0.40]}
              />

              <Tooltip
                contentStyle={chartTooltipStyle}
                formatter={(val: any, name: string) => {
                  if (name === "系统出单比例") return [`${val}%`, "系统出单比例"];
                  if (name === "系统质检率" || name === "实际月度质检率") return [`${val}%`, "系统质检率"];
                  if (name === "0.324% ➔ 0.072% 直线连接") return [`${val}%`, "直线基准"];
                  return [val, name];
                }}
                labelFormatter={(label) => `2026年 ${label}`}
              />

              <Legend content={renderCustomLegend} />

              {/* 柱状图：系统出单比例 (9.30全量使用统一高亮蓝，1-8月统一为灰系) */}
              <Bar
                yAxisId="left"
                dataKey="autoRate"
                name="系统出单比例"
                radius={chartBarRadius.standard}
                isAnimationActive={false}
              >
                {monthlyTrendDataWithLinear.map((entry, index) => (
                  <Cell
                    key={`cell-${index}`}
                    fill={entry.isSeptember ? "#1e40af" : "#cbd5e1"}
                  />
                ))}
                <LabelList dataKey="autoRateLabel" content={renderBarLabel} />
              </Bar>

              {/* 1~8月系统均值 0.141% 基线参考线 */}
              <ReferenceLine
                y={0.141}
                yAxisId="right"
                stroke="#94a3b8"
                strokeDasharray="3 3"
                strokeWidth={1.5}
                isFront={true}
              />

              {/* 9月 0.072% 目标基准参考线 */}
              <ReferenceLine
                y={0.072}
                yAxisId="right"
                stroke="#64748b"
                strokeDasharray="4 3"
                strokeWidth={1.5}
                isFront={true}
              />

              {/* 0.324% (1月) ➔ 0.072% (9.30) 两点直线连接 */}
              <Line
                yAxisId="right"
                type="linear"
                dataKey="linearErrorRate"
                name="0.324% ➔ 0.072% 直线连接"
                legendType="none"
                stroke="#64748b"
                strokeWidth={2}
                strokeDasharray="4 3"
                dot={(props: any) => {
                  const { cx, cy, index } = props;
                  if (typeof cx !== "number" || typeof cy !== "number") return <g key={`linear-empty-${index}`} />;
                  if (index === 0 || index === monthlyTrendDataWithLinear.length - 1) {
                    return (
                      <circle
                        key={`linear-dot-${index}`}
                        cx={cx}
                        cy={cy}
                        r={4.5}
                        fill="#64748b"
                        stroke="#ffffff"
                        strokeWidth={1.5}
                      />
                    );
                  }
                  return <g key={`linear-empty-${index}`} />;
                }}
                isAnimationActive={false}
              />

              {/* 折线图：实际月度系统质检率 */}
              <Line
                yAxisId="right"
                type="monotone"
                dataKey="errorRate"
                name="实际月度质检率"
                stroke="#b91c1c"
                strokeWidth={3}
                dot={renderCustomDot}
                activeDot={{ r: 7 }}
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
