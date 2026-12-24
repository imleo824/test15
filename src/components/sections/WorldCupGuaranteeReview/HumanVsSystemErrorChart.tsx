import React from "react";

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
    colorTotal: "#1a365d",
    colorArbitrage: "url(#err-hatch-prussian)",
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
    colorTotal: "#141413",
    colorArbitrage: "#9c968c",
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
  return (
    <div className="h-full flex flex-col justify-between space-y-2.5">
      {/* 标题与图例 */}
      <div className="space-y-2.5">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h4 className="text-[17.5px] sm:text-[19px] font-bold text-[#141413] leading-snug">
            系统与人工差错率
          </h4>
          <p className="text-[14px] text-[#52504c]">
            以 11 月实测为例 · 含流水 vs 不含流水（%）
          </p>
        </div>

        {/* 紧凑单行图例 */}
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-[14px] text-[#262523]">
          <div className="flex items-center gap-1.5 font-semibold text-[#1a365d]">
            <span className="h-2.5 w-2.5 bg-[#1a365d] shrink-0" />
            <span>系统 · 含流水</span>
          </div>
          <div className="flex items-center gap-1.5 font-semibold text-[#1a365d]">
            <svg className="h-2.5 w-2.5 shrink-0" viewBox="0 0 10 10" aria-hidden="true">
              <defs>
                <pattern id="err-legend-hatch" width="4" height="4" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
                  <rect width="4" height="4" fill="#fcfcfb" />
                  <line x1="0" y1="0" x2="0" y2="4" stroke="#1a365d" strokeWidth="1.4" />
                </pattern>
              </defs>
              <rect x="0.5" y="0.5" width="9" height="9" fill="url(#err-legend-hatch)" stroke="#1a365d" strokeWidth="1" />
            </svg>
            <span>系统 · 不含流水</span>
          </div>
          <div className="flex items-center gap-1.5 font-semibold text-[#141413]">
            <span className="h-2.5 w-2.5 bg-[#141413] shrink-0" />
            <span>人工 · 含流水</span>
          </div>
          <div className="flex items-center gap-1.5 font-semibold text-[#52504c]">
            <span className="h-2.5 w-2.5 bg-[#9c968c] shrink-0" />
            <span>人工 · 不含流水</span>
          </div>
        </div>
      </div>

      {/* 主图表（静态全量展示，无需悬停交互） */}
      <div className="w-full flex flex-col gap-3">
        <svg
          viewBox={`0 0 ${SVG_WIDTH} ${SVG_HEIGHT}`}
          className="w-full max-h-[256px] h-auto select-none block overflow-visible"
          role="img"
          aria-label="以 11 月实测为例的系统与人工质检差错率对比图：系统含流水 0.071%、不含流水 0.051%；人工含流水 0.764%、不含流水 0.171%"
        >
          <defs>
            <pattern id="err-hatch-prussian" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
              <rect width="6" height="6" fill="#fcfcfb" />
              <line x1="0" y1="0" x2="0" y2="6" stroke="#1a365d" strokeWidth="1.6" />
            </pattern>
          </defs>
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
                  stroke={isZero ? "#c7c4bc" : "#e7e4de"}
                  strokeWidth={1}
                  strokeDasharray={isZero ? undefined : "3 3"}
                />
                <text
                  x={LEFT_X - 8}
                  y={y + 4}
                  textAnchor="end"
                  fill="#52504c"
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

            return (
              <g key={group.key}>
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
                  stroke="#fcfcfb"
                  strokeWidth={3.5}
                  strokeLinejoin="round"
                >
                  {group.totalLabel}
                </text>
                <text
                  x={bar1X + BAR_W / 2}
                  y={BASE_Y + 18}
                  textAnchor="middle"
                  fill="#52504c"
                  fontSize={14}
                  fontWeight={500}
                  fontFamily="var(--font-sans, sans-serif)"
                >
                  含流水
                </text>

                {/* 柱 2：不含流水 */}
                <rect
                  x={bar2X}
                  y={bar2Y}
                  width={BAR_W}
                  height={bar2H}
                  fill={group.colorArbitrage}
                  stroke={group.key === "system" ? "#1a365d" : "none"}
                  strokeWidth={group.key === "system" ? 1 : 0}
                />
                <text
                  x={bar2X + BAR_W / 2}
                  y={bar2Y - 9}
                  textAnchor="middle"
                  fill={group.key === "system" ? "#1a365d" : "#52504c"}
                  fontSize={14.5}
                  fontWeight={700}
                  fontFamily="var(--font-sans, sans-serif)"
                  paintOrder="stroke fill"
                  stroke="#fcfcfb"
                  strokeWidth={3.5}
                  strokeLinejoin="round"
                >
                  {group.arbitrageLabel}
                </text>
                <text
                  x={bar2X + BAR_W / 2}
                  y={BASE_Y + 18}
                  textAnchor="middle"
                  fill="#52504c"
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
                  strokeWidth={1}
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

        {/* 实测样本笔数直列展示（便于投屏汇报直接读取） */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-1.5 pt-2 border-t border-[#d6d3cc] text-[13.5px] text-[#52504c] tabular-nums">
          {novemberExampleData.map((group) => (
            <div key={`sample-${group.key}`} className="flex flex-wrap items-baseline justify-between gap-x-2">
              <span className="font-semibold" style={{ color: group.colorTotal }}>
                {group.label}样本（{group.orders.toLocaleString()} 单）
              </span>
              <span className="whitespace-nowrap">
                含流水 {group.totalErrors.toLocaleString()} / 不含 {group.arbitrageErrors.toLocaleString()}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
