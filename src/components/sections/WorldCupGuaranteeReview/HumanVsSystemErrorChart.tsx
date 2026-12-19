import React, { useState } from "react";

interface GroupItem {
  key: "system" | "human";
  label: string;
  colorTotal: string;
  colorArbitrage: string;
  totalRate: number;
  totalLabel: string;
  totalErrors: number;
  arbitrageRate: number;
  arbitrageLabel: string;
  arbitrageErrors: number;
  orders: number;
}

const novemberExampleData: GroupItem[] = [
  {
    key: "system",
    label: "系统",
    colorTotal: "#1b3b82",
    colorArbitrage: "#7b93c4",
    totalRate: 0.071,
    totalLabel: "0.071%",
    totalErrors: 2124,
    arbitrageRate: 0.051,
    arbitrageLabel: "0.051%",
    arbitrageErrors: 1541,
    orders: 2999356,
  },
  {
    key: "human",
    label: "人工",
    colorTotal: "#9a3412",
    colorArbitrage: "#d68c72",
    totalRate: 0.764,
    totalLabel: "0.764%",
    totalErrors: 12852,
    arbitrageRate: 0.171,
    arbitrageLabel: "0.171%",
    arbitrageErrors: 2879,
    orders: 1682981,
  },
];

const SVG_WIDTH = 460;
const SVG_HEIGHT = 265;
const LEFT_X = 52;
const RIGHT_X = 442;
const TOP_Y = 26;
const BASE_Y = 198;
const PLOT_H = BASE_Y - TOP_Y; // 172
const MAX_RATE = 1.0;

const BAR_W = 54;
const PAIR_GAP = 14;
const GROUP_GAP = 64;
const PAIR_W = BAR_W * 2 + PAIR_GAP; // 122
const TOTAL_CONTENT_W = PAIR_W * 2 + GROUP_GAP; // 308
const START_X = LEFT_X + (RIGHT_X - LEFT_X - TOTAL_CONTENT_W) / 2; // 93

const Y_TICKS = [0, 0.25, 0.5, 0.75, 1.0];

const getBarY = (rate: number) => BASE_Y - (rate / MAX_RATE) * PLOT_H;
const getBarH = (rate: number) => Math.max(4, (rate / MAX_RATE) * PLOT_H);

export const HumanVsSystemErrorChart: React.FC = () => {
  const [hoveredGroup, setHoveredGroup] = useState<"system" | "human" | null>(null);
  const activeItem = hoveredGroup
    ? novemberExampleData.find((d) => d.key === hoveredGroup) ?? null
    : null;

  return (
    <div className="h-full flex flex-col justify-between space-y-2.5">
      {/* 标题与图例 */}
      <div className="space-y-2.5">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h4 className="text-[17.5px] sm:text-[19px] font-bold text-[#141413] leading-snug">
            系统与人工差错率
          </h4>
          <p className="text-[14px] text-[#423e3a]">
            以 11 月实测为例 · 含流水 vs 不含流水（%）
          </p>
        </div>

        {/* 紧凑单行图例 */}
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-[14px] text-[#292524]">
          <div className="flex items-center gap-1.5 font-semibold text-[#1b3b82]">
            <span className="h-2.5 w-2.5 bg-[#1b3b82] shrink-0" />
            <span>系统 · 含流水</span>
          </div>
          <div className="flex items-center gap-1.5 font-semibold text-[#355594]">
            <span className="h-2.5 w-2.5 bg-[#7b93c4] shrink-0" />
            <span>系统 · 不含流水</span>
          </div>
          <div className="flex items-center gap-1.5 font-semibold text-[#9a3412]">
            <span className="h-2.5 w-2.5 bg-[#9a3412] shrink-0" />
            <span>人工 · 含流水</span>
          </div>
          <div className="flex items-center gap-1.5 font-semibold text-[#9a3412]">
            <span className="h-2.5 w-2.5 bg-[#d68c72] shrink-0" />
            <span>人工 · 不含流水</span>
          </div>
        </div>
      </div>

      {/* 主图表（限制高度与比例，避免过度拉伸） */}
      <div className="relative w-full flex items-center">
        <svg
          viewBox={`0 0 ${SVG_WIDTH} ${SVG_HEIGHT}`}
          className="w-full max-h-[270px] h-auto select-none block overflow-visible"
          role="img"
          aria-label="以 11 月实测为例的系统与人工质检错误率对比图：系统含流水 0.071%、不含流水 0.051%；人工含流水 0.764%、不含流水 0.171%"
        >
          {/* 水平网格线与 Y 轴刻度 */}
          {Y_TICKS.map((tick) => {
            const y = getBarY(tick);
            const isZero = tick === 0;
            return (
              <g key={tick}>
                <line
                  x1={LEFT_X}
                  y1={y}
                  x2={RIGHT_X}
                  y2={y}
                  stroke={isZero ? "#bfb7a8" : "#e5dfd4"}
                  strokeWidth={1}
                  strokeDasharray={isZero ? undefined : "3 3"}
                />
                <text
                  x={LEFT_X - 8}
                  y={y + 4}
                  textAnchor="end"
                  fill="#423e3a"
                  fontSize={14}
                  fontWeight={500}
                  fontFamily="var(--font-sans, sans-serif)"
                >
                  {tick.toFixed(2)}%
                </text>
              </g>
            );
          })}

          {novemberExampleData.map((group, idx) => {
            const groupStart = START_X + idx * (PAIR_W + GROUP_GAP);
            const bar1X = groupStart;
            const bar2X = groupStart + BAR_W + PAIR_GAP;
            const groupCenter = groupStart + PAIR_W / 2;

            const bar1Y = getBarY(group.totalRate);
            const bar1H = getBarH(group.totalRate);
            const bar2Y = getBarY(group.arbitrageRate);
            const bar2H = getBarH(group.arbitrageRate);

            const isHovered = hoveredGroup === group.key;

            return (
              <g
                key={group.key}
                onMouseEnter={() => setHoveredGroup(group.key)}
                onMouseLeave={() => setHoveredGroup(null)}
                className="cursor-pointer"
              >
                {/* 组别悬浮背景区 */}
                <rect
                  x={groupStart - 12}
                  y={TOP_Y - 14}
                  width={PAIR_W + 24}
                  height={BASE_Y - TOP_Y + 76}
                  fill={isHovered ? "#faf9f6" : "transparent"}
                  fillOpacity={isHovered ? 0.8 : 0}
                />

                {/* 柱 1：含流水 */}
                <rect x={bar1X} y={bar1Y} width={BAR_W} height={bar1H} fill={group.colorTotal} />
                <text
                  x={bar1X + BAR_W / 2}
                  y={bar1Y - 9}
                  textAnchor="middle"
                  fill={group.colorTotal}
                  fontSize={14.5}
                  fontWeight={700}
                  fontFamily="var(--font-sans, sans-serif)"
                  paintOrder="stroke fill"
                  stroke="#efece4"
                  strokeWidth={3.5}
                  strokeLinejoin="round"
                >
                  {group.totalLabel}
                </text>
                <text
                  x={bar1X + BAR_W / 2}
                  y={BASE_Y + 18}
                  textAnchor="middle"
                  fill="#423e3a"
                  fontSize={14}
                  fontWeight={500}
                  fontFamily="var(--font-sans, sans-serif)"
                >
                  含流水
                </text>

                {/* 柱 2：不含流水 */}
                <rect x={bar2X} y={bar2Y} width={BAR_W} height={bar2H} fill={group.colorArbitrage} />
                <text
                  x={bar2X + BAR_W / 2}
                  y={bar2Y - 9}
                  textAnchor="middle"
                  fill={group.key === "system" ? "#355594" : "#9a3412"}
                  fontSize={14.5}
                  fontWeight={700}
                  fontFamily="var(--font-sans, sans-serif)"
                  paintOrder="stroke fill"
                  stroke="#efece4"
                  strokeWidth={3.5}
                  strokeLinejoin="round"
                >
                  {group.arbitrageLabel}
                </text>
                <text
                  x={bar2X + BAR_W / 2}
                  y={BASE_Y + 18}
                  textAnchor="middle"
                  fill="#423e3a"
                  fontSize={14}
                  fontWeight={500}
                  fontFamily="var(--font-sans, sans-serif)"
                >
                  不含流水
                </text>

                {/* 分组括号线与“系统”/“人工”标签 */}
                <line
                  x1={bar1X}
                  y1={BASE_Y + 29}
                  x2={bar2X + BAR_W}
                  y2={BASE_Y + 29}
                  stroke={group.colorTotal}
                  strokeWidth={1.5}
                  strokeOpacity={0.55}
                />
                <text
                  x={groupCenter}
                  y={BASE_Y + 52}
                  textAnchor="middle"
                  fill={group.colorTotal}
                  fontSize={15.5}
                  fontWeight={700}
                  fontFamily="var(--font-sans, sans-serif)"
                >
                  {group.label}
                </text>
              </g>
            );
          })}
        </svg>

        {/* 悬浮明细框 */}
        {activeItem && (
          <div className="hidden md:block absolute top-1 right-1 z-20 bg-[#faf9f6] border border-[#d9d2c5] p-3 text-[13.5px] tabular-nums min-w-[240px] pointer-events-none">
            <div className="border-b border-[#d9d2c5] pb-1.5 mb-1.5 font-bold text-[#141413]">
              {activeItem.label}质检明细（11 月实测）
            </div>
            <div className="space-y-1">
              <div
                className="flex items-center justify-between gap-3 font-semibold"
                style={{ color: activeItem.colorTotal }}
              >
                <span>含流水</span>
                <span>
                  {activeItem.totalLabel}（{activeItem.totalErrors.toLocaleString()} /{" "}
                  {activeItem.orders.toLocaleString()}）
                </span>
              </div>
              <div
                className="flex items-center justify-between gap-3 font-semibold"
                style={{ color: activeItem.key === "system" ? "#355594" : "#9a3412" }}
              >
                <span>不含流水</span>
                <span>
                  {activeItem.arbitrageLabel}（{activeItem.arbitrageErrors.toLocaleString()} /{" "}
                  {activeItem.orders.toLocaleString()}）
                </span>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
