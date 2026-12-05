import React from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Legend,
  ResponsiveContainer,
  Tooltip,
  LabelList,
} from "recharts";
import { ReportChartCard } from "../../ReportSections";
import { highlightNumbers } from "./utils";
import {
  chartAxisTick,
  chartColors,
  chartTooltipStyle,
} from "./chartStyles";

interface MonthlyShareItem {
  period: string;
  system: number;
  hq: number;
  outsource: number;
  isMilestone?: boolean;
}

const monthlyShareData: MonthlyShareItem[] = [
  { period: "1月", system: 52.66, hq: 37.55, outsource: 9.80 },
  { period: "2月", system: 45.61, hq: 45.36, outsource: 9.04 },
  { period: "3月", system: 50.47, hq: 37.60, outsource: 11.93 },
  { period: "4月", system: 50.33, hq: 38.64, outsource: 11.03 },
  { period: "5月", system: 54.47, hq: 35.14, outsource: 10.39 },
  { period: "6月", system: 48.25, hq: 44.02, outsource: 7.73 },
  { period: "7月", system: 48.01, hq: 42.85, outsource: 9.14 },
  { period: "8月", system: 48.37, hq: 39.71, outsource: 11.92 },
  { period: "9月", system: 55.77, hq: 37.24, outsource: 6.99 },
  { period: "9.30全量", system: 65.00, hq: 34.37, outsource: 0.63, isMilestone: true },
];

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    const ordered = [...payload].reverse();
    return (
      <div style={chartTooltipStyle} className="p-3 space-y-2 min-w-[210px]">
        <div className="border-b border-slate-200 pb-1.5 font-semibold text-slate-950 text-sm">
          {label} · 审单主体结构
        </div>
        <div className="space-y-1 text-sm tabular-nums">
          {ordered.map((item: any) => (
            <div key={item.dataKey} className="flex items-center justify-between gap-4">
              <span className="flex items-center gap-1.5 text-slate-700">
                <span
                  className="w-2.5 h-2.5 shrink-0"
                  style={{ backgroundColor: item.color }}
                />
                <span>{item.name}</span>
              </span>
              <span className={`font-semibold ${item.dataKey === "system" ? "text-[#1e40af]" : "text-slate-900"}`}>
                {Number(item.value).toFixed(2)}%
              </span>
            </div>
          ))}
        </div>
      </div>
    );
  }
  return null;
};

const renderInnerStackLabel =
  (minHeight: number, fill: string, showDecimalOnMilestone = false) =>
  (props: any) => {
    const { x, y, width, height, value, index } = props;
    if (
      typeof x !== "number" ||
      typeof y !== "number" ||
      typeof width !== "number" ||
      typeof height !== "number" ||
      height < minHeight
    ) {
      return null;
    }
    const num = Number(value);
    const isLast = index === monthlyShareData.length - 1;
    const text = isLast || showDecimalOnMilestone ? `${num.toFixed(2)}%` : `${num.toFixed(1)}%`;

    return (
      <text
        x={x + width / 2}
        y={y + height / 2 + 5}
        textAnchor="middle"
        fill={fill}
        fontSize={isLast ? 14 : 14}
        fontWeight={isLast ? 700 : 600}
        fontFamily="var(--font-sans, sans-serif)"
      >
        {text}
      </text>
    );
  };

const renderOutsourceTopLabel = (props: any) => {
  const { x, y, width, height, value, index } = props;
  if (
    typeof x !== "number" ||
    typeof y !== "number" ||
    typeof width !== "number" ||
    typeof height !== "number"
  ) {
    return null;
  }
  const num = Number(value);
  const isLast = index === monthlyShareData.length - 1;
  const centerX = x + width / 2;

  if (isLast) {
    return (
      <text
        x={centerX}
        y={y - 8}
        textAnchor="middle"
        fill="#0f172a"
        fontSize={14}
        fontWeight={700}
        fontFamily="var(--font-sans, sans-serif)"
      >
        {num.toFixed(2)}%
      </text>
    );
  }

  if (height < 20) return null;
  return (
    <text
      x={centerX}
      y={y + height / 2 + 4.5}
      textAnchor="middle"
      fill="#334155"
      fontSize={14}
      fontWeight={600}
      fontFamily="var(--font-sans, sans-serif)"
    >
      {num.toFixed(1)}%
    </text>
  );
};

const renderStackedLegend = () => (
  <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 pt-3.5 text-sm sm:text-base text-slate-800">
    <div className="flex items-center gap-2 font-semibold text-slate-950">
      <span className="h-3 w-3 bg-[#1e40af] shrink-0" />
      <span>系统审核（1~8月均值 49.77% ➔ 9.30 65.00%）</span>
    </div>
    <div className="flex items-center gap-2 font-medium text-slate-700">
      <span className="h-3 w-3 bg-[#64748b] shrink-0" />
      <span>总部审核（1~8月均值 40.11% ➔ 9.30 34.37%）</span>
    </div>
    <div className="flex items-center gap-2 font-medium text-slate-700">
      <span className="h-3 w-3 bg-[#cbd5e1] shrink-0" />
      <span>外包审核（1~8月均值 10.12% ➔ 9.30 0.63%）</span>
    </div>
  </div>
);

export const SmartDispatchOrderStructure: React.FC = () => {
  return (
    <ReportChartCard
      title="出单结构趋势对比"
      subtitle="100% 堆叠结构演进（1 月 – 9.30 全量） · 单位：占比（%）"
      badge={
        <span className="text-sm sm:text-base font-semibold text-[#1e40af] tabular-nums">
          系统 49.77% ➔ 65.00% · 外包 10.12% ➔ 0.63%
        </span>
      }
      description={highlightNumbers(
        "1–8 月至 9.30 全量节点，系统审单占比由 49.77% 升至 [[65.00%]]，外包由 10.12% 压降至 [[0.63%]]，总部精简至 34.37%。"
      )}
      bodyHeight="h-auto"
      footnote="注：100% 堆叠柱状图呈现三类审单主体份额此消彼长，每月合计数对齐 100%。"
    >
      <div className="flex flex-col h-full justify-between">
        {/* 图表展示区：100% 堆叠结构图 */}
        <div className="relative h-[395px] pt-1">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={monthlyShareData}
              barSize={44}
              margin={{ top: 28, right: 20, left: 6, bottom: 8 }}
            >
              <CartesianGrid vertical={false} strokeDasharray="3 3" stroke={chartColors.grid} />
              <XAxis
                dataKey="period"
                stroke={chartColors.line}
                tick={{ ...chartAxisTick, fontSize: 14, fontWeight: 600, fontFamily: "var(--font-sans, sans-serif)" }}
                tickLine={false}
              />
              <YAxis
                width={52}
                stroke={chartColors.line}
                tick={{ ...chartAxisTick, fontFamily: "var(--font-sans, sans-serif)" }}
                tickFormatter={(val) => `${val}%`}
                domain={[0, 100]}
                ticks={[0, 25, 50, 75, 100]}
                axisLine={false}
                tickLine={false}
              />
              <Tooltip cursor={{ fill: "rgba(241, 245, 249, 0.55)" }} content={<CustomTooltip />} />
              <Legend content={renderStackedLegend} />

              <Bar
                dataKey="system"
                name="系统审核"
                stackId="share"
                fill="#1e40af"
                isAnimationActive={false}
              >
                <LabelList dataKey="system" content={renderInnerStackLabel(28, "#ffffff")} />
              </Bar>
              <Bar
                dataKey="hq"
                name="总部审核"
                stackId="share"
                fill="#64748b"
                isAnimationActive={false}
              >
                <LabelList dataKey="hq" content={renderInnerStackLabel(28, "#ffffff")} />
              </Bar>
              <Bar
                dataKey="outsource"
                name="外包审核"
                stackId="share"
                fill="#cbd5e1"
                isAnimationActive={false}
              >
                <LabelList dataKey="outsource" content={renderOutsourceTopLabel} />
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </ReportChartCard>
  );
};
