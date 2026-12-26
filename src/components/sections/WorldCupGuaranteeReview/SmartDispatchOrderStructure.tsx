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
}

const monthlyShareData: MonthlyShareItem[] = [
  { period: "1月", system: 50.71, hq: 39.09, outsource: 10.20 },
  { period: "2月", system: 45.63, hq: 45.33, outsource: 9.03 },
  { period: "3月", system: 50.47, hq: 37.60, outsource: 11.93 },
  { period: "4月", system: 49.87, hq: 38.76, outsource: 11.38 },
  { period: "5月", system: 53.87, hq: 35.52, outsource: 10.61 },
  { period: "6月", system: 44.37, hq: 48.14, outsource: 7.49 },
  { period: "7月", system: 43.17, hq: 46.84, outsource: 9.99 },
  { period: "8月", system: 44.55, hq: 42.64, outsource: 12.80 },
  { period: "9月", system: 55.59, hq: 37.45, outsource: 6.96 },
  { period: "10月", system: 59.97, hq: 40.03, outsource: 0.00 },
  { period: "11月", system: 64.06, hq: 35.94, outsource: 0.00 },
  { period: "12月", system: 65.00, hq: 35.00, outsource: 0.00 },
];

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    const ordered = [...payload].reverse();
    return (
      <div style={chartTooltipStyle} className="p-3.5 space-y-2 min-w-[220px]">
        <div className="border-b border-[#d6d3cc] pb-1.5 font-semibold text-[#141413] text-[15px]">
          {label} · 审单主体结构
        </div>
        <div className="space-y-1 text-[14px] tabular-nums">
          {ordered.map((item: any) => (
            <div key={item.dataKey} className="flex items-center justify-between gap-4">
              <span className="flex items-center gap-1.5 text-[#262523]">
                <span
                  className="w-2.5 h-2.5 shrink-0"
                  style={{ backgroundColor: item.color }}
                />
                <span>{item.name}</span>
              </span>
              <span className={`font-semibold ${item.dataKey === "system" ? "text-[#1a365d]" : "text-[#141413]"}`}>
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
  (minHeight: number, fill: string) =>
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
    const text = isLast ? `${num.toFixed(2)}%` : `${num.toFixed(1)}%`;

    return (
      <text
        x={x + width / 2}
        y={y + height / 2 + 5}
        textAnchor="middle"
        fill={fill}
        fontSize={13}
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
        fill="#141413"
        fontSize={13}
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
      fill="#262523"
      fontSize={13}
      fontWeight={600}
      fontFamily="var(--font-sans, sans-serif)"
    >
      {num.toFixed(1)}%
    </text>
  );
};

const renderStackedLegend = () => (
  <div className="flex flex-wrap items-center justify-start gap-x-5 gap-y-1.5 pt-2.5 text-[13px] sm:text-[13.5px] text-[#262523]">
    <div className="flex items-center gap-1.5 font-semibold text-[#141413]">
      <span className="h-2.5 w-2.5 bg-[#1a365d] shrink-0" />
      <span>系统审核（1–8 月加权均值 47.56% → 12 月 65.00%）</span>
    </div>
    <div className="flex items-center gap-1.5 font-medium text-[#52504c]">
      <span className="h-2.5 w-2.5 bg-[#52504c] shrink-0" />
      <span>场地全职审核（1–8 月加权均值 42.11% → 12 月 35.00%）</span>
    </div>
    <div className="flex items-center gap-1.5 font-medium text-[#52504c]">
      <span className="h-2.5 w-2.5 bg-[#c7c4bc] shrink-0" />
      <span>外包审核（1–8 月加权均值 10.33% → 12 月 0.00%）</span>
    </div>
  </div>
);

export const SmartDispatchOrderStructure: React.FC = () => {
  return (
    <ReportChartCard
      title="审单主体结构变化（系统 / 场地全职 / 外包）"
      description={highlightNumbers(
        "9 月起上线云盾并分批清退外包，[[10 月起外包清零]]，12 月人工审单占比降至 [[35.00%]]。"
      )}
      bodyHeight="h-auto"
    >
      <div className="flex flex-col h-full justify-between">
        <div className="relative h-[340px] pt-1">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={monthlyShareData}
              barSize={36}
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
              <Tooltip cursor={{ fill: "rgba(20, 20, 19, 0.04)" }} content={<CustomTooltip />} />
              <Legend content={renderStackedLegend} />

              <Bar
                dataKey="system"
                name="系统审核"
                stackId="share"
                fill="#1a365d"
                isAnimationActive={false}
              >
                <LabelList dataKey="system" content={renderInnerStackLabel(28, "#fcfcfb")} />
              </Bar>
              <Bar
                dataKey="hq"
                name="场地全职审核"
                stackId="share"
                fill="#52504c"
                isAnimationActive={false}
              >
                <LabelList dataKey="hq" content={renderInnerStackLabel(28, "#fcfcfb")} />
              </Bar>
              <Bar
                dataKey="outsource"
                name="外包审核"
                stackId="share"
                fill="#c7c4bc"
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
