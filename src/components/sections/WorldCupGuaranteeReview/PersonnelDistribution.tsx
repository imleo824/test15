import React from "react";
import {
  ResponsiveContainer,
  BarChart,
  ComposedChart,
  Bar,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  LabelList,
} from "recharts";
import { ReportSubmoduleHeader, ReportChartLegend } from "../../ReportSections";
import { highlightNumbers } from "./utils";
import { chartAxisTick, chartColors, chartTooltipItemStyle, chartTooltipStyle } from "./chartStyles";

interface HeadcountTrendRow {
  period: string;
  site: number;
  outsource: number;
  remote: number;
  total: number;
  isCurrent?: boolean;
}

const headcountTrendData: HeadcountTrendRow[] = [
  { period: "26 Q1", site: 365, outsource: 131, remote: 19, total: 515 },
  { period: "26 Q2", site: 366, outsource: 121, remote: 0, total: 487 },
  { period: "26 Q3", site: 356, outsource: 100, remote: 0, total: 456 },
  { period: "26 Q4", site: 356, outsource: 0, remote: 0, total: 356, isCurrent: true },
];

const workplaceBreakdown = [
  {
    name: "S",
    q1: 215,
    q2: 216,
    q3: 212,
    q4: 211,
    share: "59.3%",
    emphasis: true,
  },
  {
    name: "D",
    q1: 118,
    q2: 119,
    q3: 114,
    q4: 115,
    share: "32.3%",
    emphasis: false,
  },
  {
    name: "F",
    q1: 25,
    q2: 25,
    q3: 24,
    q4: 24,
    share: "6.7%",
    emphasis: false,
  },
  {
    name: "T",
    q1: 7,
    q2: 6,
    q3: 6,
    q4: 6,
    share: "1.7%",
    emphasis: false,
  },
];

const QUARTER_COLORS = {
  q1: "#bfb7a8",
  q2: "#9c968c",
  q3: "#4f4a45",
  q4: "#1b3b82",
};

const CurvedTrendArrow: React.FC<{ direction: "up" | "down" }> = ({ direction }) => {
  const isUp = direction === "up";
  return (
    <svg
      className="w-4 h-4 shrink-0 text-[#1b3b82] ml-1 translate-y-[0.5px]"
      viewBox="0 0 18 18"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.4"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {isUp ? (
        <>
          <path d="M2.8 13.8Q7.5 6.5 14.6 4.7" />
          <path d="M10.3 2.5L14.8 4.7L11.9 8.7" />
        </>
      ) : (
        <>
          <path d="M2.8 4.2Q7.5 11.5 14.6 13.3" />
          <path d="M10.3 15.5L14.8 13.3L11.9 9.3" />
        </>
      )}
    </svg>
  );
};

export const PersonnelDistribution: React.FC = () => {
  const SiteBarShape = (props: any) => {
    const { x, y, width, height, payload } = props;
    if (width <= 0 || height <= 0) return null;
    return (
      <rect
        x={x}
        y={y}
        width={width}
        height={height}
        fill={payload?.isCurrent ? chartColors.blue : chartColors.ink}
      />
    );
  };

  return (
    <div className="report-chapter-content flex-1 flex flex-col">
      <div id="section-1.1" className="scroll-mt-18 flex-1 flex flex-col justify-between gap-6 lg:gap-7">
        {/* 1. 三项核心组织重构指标（去框留白对照结构，强化投屏可读性） */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 tabular-nums shrink-0">
          {/* 01 减少人力 */}
          <div className="py-2 flex flex-col gap-3.5">
            <div className="space-y-3">
              <div className="flex items-baseline justify-between gap-2">
                <div className="text-[16.5px] font-bold text-[#141413]">
                  <span className="text-[#4f4a45] font-semibold mr-1.5">01</span>减少人力
                </div>
                <span className="inline-flex items-center text-[14.5px] font-bold text-[#1b3b82]">
                  -32.1%
                  <CurvedTrendArrow direction="down" />
                  <span className="text-[14px] font-medium text-[#423e3a] ml-1.5">净减 168 人</span>
                </span>
              </div>

              <div className="bg-[#efece4] px-4 py-3.5 min-h-[78px] grid grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-center gap-3">
                <div className="min-w-0">
                  <div className="text-[14px] font-medium text-[#423e3a] mb-0.5">年初峰值</div>
                  <div className="text-[20px] xl:text-[22px] font-semibold text-[#4f4a45] leading-none whitespace-nowrap">
                    524 人
                  </div>
                </div>
                <svg
                  className="w-5 h-3 text-[#4f4a45] shrink-0"
                  viewBox="0 0 24 12"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M1 6H22" />
                  <path d="M17.5 1.5L22 6L17.5 10.5" />
                </svg>
                <div className="min-w-0 text-right">
                  <div className="text-[14px] font-semibold text-[#1b3b82] mb-0.5">26 Q4 在职</div>
                  <div className="text-[24px] xl:text-[28px] font-bold text-[#1b3b82] leading-none tracking-tight whitespace-nowrap">
                    356 人
                  </div>
                </div>
              </div>
            </div>

            <p className="text-[15px] text-[#292524] leading-[1.72]">
              {highlightNumbers(
                "年内清退外包（[[133 人]]）与远程（[[84 人]]）共 [[217 人]]，现已全部转为场地全职，统一管理标准并降低泄密风险。"
              )}
            </p>
          </div>

          {/* 02 提升人效 */}
          <div className="py-2 flex flex-col gap-3.5">
            <div className="space-y-3">
              <div className="flex items-baseline justify-between gap-2">
                <div className="text-[16.5px] font-bold text-[#141413]">
                  <span className="text-[#4f4a45] font-semibold mr-1.5">02</span>提升人效
                </div>
                <span className="inline-flex items-center text-[14.5px] font-bold text-[#1b3b82]">
                  +47.2%
                  <CurvedTrendArrow direction="up" />
                  <span className="text-[14px] font-medium text-[#423e3a] ml-1.5">+4,400 单</span>
                </span>
              </div>

              <div className="bg-[#efece4] px-4 py-3.5 min-h-[78px] grid grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-center gap-3">
                <div className="min-w-0">
                  <div className="text-[14px] font-medium text-[#423e3a] mb-0.5">年初人均</div>
                  <div className="text-[20px] xl:text-[22px] font-semibold text-[#4f4a45] leading-none whitespace-nowrap">
                    9,323 单
                  </div>
                </div>
                <svg
                  className="w-5 h-3 text-[#4f4a45] shrink-0"
                  viewBox="0 0 24 12"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M1 6H22" />
                  <path d="M17.5 1.5L22 6L17.5 10.5" />
                </svg>
                <div className="min-w-0 text-right">
                  <div className="text-[14px] font-semibold text-[#1b3b82] mb-0.5">26 Q4 人均</div>
                  <div className="text-[24px] xl:text-[28px] font-bold text-[#1b3b82] leading-none tracking-tight whitespace-nowrap">
                    13,723 单
                  </div>
                </div>
              </div>
            </div>

            <p className="text-[15px] text-[#292524] leading-[1.72]">
              {highlightNumbers(
                "按 1–12 月月均 [[488.5 万]]总单 ÷ 总人数计算（12 月暂估，月底更新）；人数减少 [[168 人]]，整体人均承载升至 [[13,723 单]]（[[+47.2%]]）。"
              )}
            </p>
          </div>

          {/* 03 绩效改革 */}
          <div className="py-2 flex flex-col gap-3.5">
            <div className="space-y-3">
              <div className="flex items-baseline justify-between gap-2">
                <div className="text-[16.5px] font-bold text-[#141413]">
                  <span className="text-[#4f4a45] font-semibold mr-1.5">03</span>绩效改革
                </div>
                <span className="text-[14px] font-bold text-[#1b3b82]">
                  组长负责制 · 末位淘汰
                </span>
              </div>

              <div className="bg-[#efece4] px-4 py-3.5 min-h-[78px] grid grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-center gap-3">
                <div className="min-w-0">
                  <div className="text-[14px] font-medium text-[#423e3a] mb-0.5">原考核模式</div>
                  <div className="text-[19px] xl:text-[21px] font-semibold text-[#4f4a45] leading-none whitespace-nowrap">
                    单人 · 拦截额
                  </div>
                </div>
                <svg
                  className="w-5 h-3 text-[#4f4a45] shrink-0"
                  viewBox="0 0 24 12"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M1 6H22" />
                  <path d="M17.5 1.5L22 6L17.5 10.5" />
                </svg>
                <div className="min-w-0 text-right">
                  <div className="text-[14px] font-semibold text-[#1b3b82] mb-0.5">新考核机制</div>
                  <div className="text-[22px] xl:text-[25px] font-bold text-[#1b3b82] leading-none tracking-tight whitespace-nowrap">
                    按组 · 考质效
                  </div>
                </div>
              </div>
            </div>

            <p className="text-[15px] text-[#292524] leading-[1.72]">
              {highlightNumbers(
                "取消以拦截额为主导的考核，改为聚焦[[质量和效率]]、[[按组考核]]，实行[[组内质效排名]]与[[末位淘汰]]。"
              )}
            </p>
          </div>
        </div>

        {/* 1.5 年度编制变动瀑布桥图（524 → -133 外包 → -84 远程 → +49 场地全职 → 356） */}
        <div className="bg-[#efece4] px-5 py-4.5 sm:px-6 sm:py-5 border-t border-[#d9d2c5] space-y-3 tabular-nums">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <div className="flex items-baseline gap-2.5">
              <span className="text-[15.5px] sm:text-[16.5px] font-bold text-[#141413]">
                年度编制变动桥图（峰值 → Q4）
              </span>
              <span className="text-[13.5px] text-[#423e3a]">
                净减 168 人（-32.1%），结构由混合用工转为 100% 场地全职
              </span>
            </div>
            <div className="flex flex-wrap items-center gap-4 text-[13px] text-[#423e3a]">
              <span className="inline-flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 bg-[#4f4a45] inline-block" />
                总编制基期
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 bg-[#9a3412] inline-block" />
                清退减少
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 bg-[#0f766e] inline-block" />
                全职补强
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 bg-[#1b3b82] inline-block" />
                26 Q4 在职
              </span>
            </div>
          </div>

          <svg
            viewBox="0 0 920 190"
            className="w-full h-auto block select-none"
            role="img"
            aria-label="年度编制变动瀑布桥图：年初峰值524人，清退外包133人降至391人，清退远程84人降至307人，补强场地全职49人至26 Q4在职356人"
          >
            {/* 基准线 y=150 对应 0，y=30 对应 600（每 1 人 = 0.2px） */}
            <line x1="36" y1="150" x2="884" y2="150" stroke="#bfb7a8" strokeWidth="1.2" />

            {/* 524 年初峰值：y = 150 - 524*0.2 = 45.2, h = 104.8 */}
            <rect x="64" y="45.2" width="108" height="104.8" fill="#4f4a45" />
            <text x="118" y="37" textAnchor="middle" fill="#141413" fontSize="14.5" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
              524 人
            </text>
            <text x="118" y="170" textAnchor="middle" fill="#292524" fontSize="13.5" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">
              年初峰值
            </text>

            {/* 连接虚线 524 → 391 */}
            <line x1="172" y1="45.2" x2="238" y2="45.2" stroke="#6e675e" strokeWidth="1.1" strokeDasharray="3 3" />

            {/* -133 外包：524→391, y = 45.2, h = 26.6 */}
            <rect x="238" y="45.2" width="108" height="26.6" fill="#9a3412" />
            <text x="292" y="37" textAnchor="middle" fill="#9a3412" fontSize="14" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
              −133 人
            </text>
            <text x="292" y="88" textAnchor="middle" fill="#4f4a45" fontSize="12.5" fontWeight="500" fontFamily="var(--font-sans, sans-serif)">
              余 391 人
            </text>
            <text x="292" y="170" textAnchor="middle" fill="#292524" fontSize="13.5" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">
              清退外包
            </text>

            {/* 连接虚线 391 → 307 */}
            <line x1="346" y1="71.8" x2="412" y2="71.8" stroke="#6e675e" strokeWidth="1.1" strokeDasharray="3 3" />

            {/* -84 远程：391→307, y = 71.8, h = 16.8 */}
            <rect x="412" y="71.8" width="108" height="16.8" fill="#9a3412" opacity="0.82" />
            <text x="466" y="63.5" textAnchor="middle" fill="#9a3412" fontSize="14" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
              −84 人
            </text>
            <text x="466" y="105" textAnchor="middle" fill="#4f4a45" fontSize="12.5" fontWeight="500" fontFamily="var(--font-sans, sans-serif)">
              余 307 人
            </text>
            <text x="466" y="170" textAnchor="middle" fill="#292524" fontSize="13.5" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">
              清退远程
            </text>

            {/* 连接虚线 307 → +49 */}
            <line x1="520" y1="88.6" x2="586" y2="88.6" stroke="#6e675e" strokeWidth="1.1" strokeDasharray="3 3" />

            {/* +49 场地全职：307→356, y = 150 - 356*0.2 = 78.8, h = 9.8 */}
            <rect x="586" y="78.8" width="108" height="9.8" fill="#0f766e" />
            <text x="640" y="70.5" textAnchor="middle" fill="#0f766e" fontSize="14" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
              +49 人
            </text>
            <text x="640" y="105" textAnchor="middle" fill="#4f4a45" fontSize="12.5" fontWeight="500" fontFamily="var(--font-sans, sans-serif)">
              达 356 人
            </text>
            <text x="640" y="170" textAnchor="middle" fill="#292524" fontSize="13.5" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">
              补强全职
            </text>

            {/* 连接虚线 356 → 356 */}
            <line x1="694" y1="78.8" x2="760" y2="78.8" stroke="#1b3b82" strokeWidth="1.1" strokeDasharray="3 3" />

            {/* 356 26 Q4：y = 78.8, h = 71.2 */}
            <rect x="760" y="78.8" width="108" height="71.2" fill="#1b3b82" />
            <text x="814" y="70.5" textAnchor="middle" fill="#1b3b82" fontSize="14.5" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
              356 人
            </text>
            <text x="814" y="121" textAnchor="middle" fill="#faf9f6" fontSize="12.5" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">
              100% 全职
            </text>
            <text x="814" y="170" textAnchor="middle" fill="#1b3b82" fontSize="13.5" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
              26 Q4 在职
            </text>
          </svg>
        </div>

        {/* 2. 左图右表：人数变化 + 人员分布（等宽双栏，顶部标题与底部基线对齐） */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 xl:gap-8 items-stretch flex-1">
          {/* 左侧：人数变化（季度编制收缩堆叠柱状图） */}
          <div className="flex flex-col gap-3 min-w-0">
            <ReportSubmoduleHeader
              title="人数变化"
              rightContent={
                <ReportChartLegend
                  compact
                  items={[
                    { label: "场地全职", color: chartColors.ink },
                    { label: "外包", color: "#9c968c" },
                    { label: "远程", color: "#bfb7a8" },
                  ]}
                />
              }
            />

            <div className="bg-[#efece4] px-5 py-5 sm:px-6 sm:py-6 flex-1 flex flex-col justify-between gap-3">
              <div className="flex-1 min-h-[260px] lg:min-h-[300px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <ComposedChart
                    data={headcountTrendData}
                    margin={{ top: 56, right: 24, left: 12, bottom: 4 }}
                    barCategoryGap="24%"
                  >
                    <CartesianGrid vertical={false} strokeDasharray="3 3" stroke={chartColors.grid} />
                    <XAxis
                      dataKey="period"
                      tick={{ ...chartAxisTick, fontSize: 14, fontWeight: 600 }}
                      axisLine={{ stroke: chartColors.line }}
                      tickLine={false}
                    />
                    <YAxis hide domain={[0, 620]} />
                    <Tooltip
                      cursor={{ fill: "rgba(250, 249, 246, 0.7)" }}
                      contentStyle={chartTooltipStyle}
                      itemStyle={chartTooltipItemStyle}
                      labelFormatter={(label) =>
                        label === "26 Q4" ? "26 Q4（云盾审核启动）" : `${label}`
                      }
                      formatter={(val: any, name: any) => [`${val} 人`, name]}
                    />
                    <Bar
                      dataKey="site"
                      name="场地全职"
                      stackId="headcount"
                      shape={<SiteBarShape />}
                      isAnimationActive={false}
                    />
                    <Bar
                      dataKey="outsource"
                      name="外包"
                      stackId="headcount"
                      fill="#9c968c"
                      isAnimationActive={false}
                    />
                    <Bar
                      dataKey="remote"
                      name="远程"
                      stackId="headcount"
                      fill="#bfb7a8"
                      isAnimationActive={false}
                    />
                    <Line
                      dataKey="total"
                      name="总人数"
                      stroke="none"
                      dot={false}
                      activeDot={false}
                      legendType="none"
                      tooltipType="none"
                      isAnimationActive={false}
                      shape={(shapeProps: any) => {
                        const pts = (shapeProps?.points ?? []).filter(
                          (pt: any) =>
                            pt &&
                            typeof pt.x === "number" &&
                            typeof pt.y === "number" &&
                            !Number.isNaN(pt.x) &&
                            !Number.isNaN(pt.y)
                        );
                        if (pts.length === 0) return null;

                        const first = pts[0];
                        const last = pts[pts.length - 1];
                        const minY = Math.min(...pts.map((p: any) => p.y));
                        const railY = Math.max(18, minY - 46);
                        const midX = (first.x + last.x) / 2;
                        const delta = (last.payload?.total ?? 0) - (first.payload?.total ?? 0);
                        const pct = first.payload?.total
                          ? ((delta / first.payload.total) * 100).toFixed(1)
                          : "0.0";
                        const diffLabel = `Q1 → Q4：${delta} 人（${pct}%）`;
                        const tipW = 102;
                        const tipH = 24;
                        const tipY = Math.max(railY + 18, last.y - 62);
                        const tipX = last.x - tipW / 2;

                        return (
                          <g className="pointer-events-none select-none">
                            {/* Q1 -> Q4 变化连线及差值标注 */}
                            {pts.length >= 2 && (
                              <g>
                                <path
                                  d={`M ${first.x} ${first.y - 28} L ${first.x} ${railY} L ${last.x} ${railY} L ${last.x} ${last.y - 33}`}
                                  fill="none"
                                  stroke={chartColors.blue}
                                  strokeWidth={1.6}
                                  strokeDasharray="4 3"
                                />
                                <circle cx={first.x} cy={first.y - 28} r={2.5} fill={chartColors.blue} />
                                <polygon
                                  points={`${last.x - 4},${last.y - 37} ${last.x + 4},${last.y - 37} ${last.x},${last.y - 29}`}
                                  fill={chartColors.blue}
                                />
                                <rect
                                  x={midX - 88}
                                  y={railY - 12}
                                  width={176}
                                  height={24}
                                  fill="#faf9f6"
                                  stroke="#d9d2c5"
                                  strokeWidth={1}
                                />
                                <text
                                  x={midX}
                                  y={railY + 4.5}
                                  textAnchor="middle"
                                  fill={chartColors.blue}
                                  fontSize={13}
                                  fontWeight={700}
                                  fontFamily="var(--font-sans, sans-serif)"
                                >
                                  {diffLabel}
                                </text>

                                {/* 26 Q4 关键节点提示：云盾审核启动 */}
                                <rect
                                  x={tipX}
                                  y={tipY}
                                  width={tipW}
                                  height={tipH}
                                  fill="#faf9f6"
                                  stroke={chartColors.blue}
                                  strokeWidth={1}
                                />
                                <rect
                                  x={tipX}
                                  y={tipY}
                                  width={3}
                                  height={tipH}
                                  fill={chartColors.blue}
                                />
                                <text
                                  x={last.x + 1}
                                  y={tipY + 16.5}
                                  textAnchor="middle"
                                  fill={chartColors.blue}
                                  fontSize={13}
                                  fontWeight={700}
                                  fontFamily="var(--font-sans, sans-serif)"
                                >
                                  云盾审核启动
                                </text>
                              </g>
                            )}

                            {/* 每个季度柱顶总人数 */}
                            {pts.map((pt: any, idx: number) => {
                              const row = pt.payload as HeadcountTrendRow | undefined;
                              if (!row) return null;
                              return (
                                <text
                                  key={`total-label-${row.period}-${idx}`}
                                  x={pt.x}
                                  y={pt.y - 9}
                                  textAnchor="middle"
                                  fill={row.isCurrent ? chartColors.blue : chartColors.ink}
                                  fontSize={row.isCurrent ? 15 : 14.5}
                                  fontWeight={row.isCurrent ? 700 : 600}
                                  fontFamily="var(--font-sans, sans-serif)"
                                  stroke="#efece4"
                                  strokeWidth={4}
                                  paintOrder="stroke fill"
                                  strokeLinejoin="round"
                                >
                                  {row.total}人
                                </text>
                              );
                            })}
                          </g>
                        );
                      }}
                    />
                  </ComposedChart>
                </ResponsiveContainer>
              </div>

              <p className="report-no-underline text-[14px] text-[#423e3a] leading-relaxed pt-2 tabular-nums">
                注：年内累计清退外包 133 人与远程 84 人（共 217 人），同步补强场地全职 49 人，总编制由年初峰值 524 人净减 168 人至 26 Q4 的 356 人（100% 场地全职）；柱图 Q1 → Q4 净减 159 人（-30.9%）。
              </p>
            </div>
          </div>

          {/* 右侧：四职场分季度人员分布柱状图（每职场含 Q1–Q4 四柱，与左侧等宽等高） */}
          <div className="flex flex-col gap-3 min-w-0">
            <ReportSubmoduleHeader
              title="人员分布"
              rightContent={
                <ReportChartLegend
                  compact
                  items={[
                    { label: "26 Q1", color: QUARTER_COLORS.q1 },
                    { label: "26 Q2", color: QUARTER_COLORS.q2 },
                    { label: "26 Q3", color: QUARTER_COLORS.q3 },
                    { label: "26 Q4", color: QUARTER_COLORS.q4 },
                  ]}
                />
              }
            />

            <div className="bg-[#efece4] px-5 py-5 sm:px-6 sm:py-6 flex-1 flex flex-col justify-between gap-2.5">
              {/* 当前占比独立单行（无底部硬线，微白底条区分） */}
              <div className="bg-[#faf9f6]/70 px-2 py-1.5 grid grid-cols-4 text-center tabular-nums">
                {workplaceBreakdown.map((site) => (
                  <div key={site.name} className="whitespace-nowrap">
                    <span className="text-[14px] font-medium text-[#423e3a] mr-1">占比</span>
                    <span
                      className={`text-[14.5px] font-bold ${
                        site.emphasis ? "text-[#1b3b82]" : "text-[#141413]"
                      }`}
                    >
                      {site.share}
                    </span>
                  </div>
                ))}
              </div>

              <div className="flex-1 min-h-[236px] lg:min-h-[268px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart
                    data={workplaceBreakdown}
                    margin={{ top: 26, right: 8, left: 8, bottom: 4 }}
                    barCategoryGap="12%"
                    barGap={2}
                  >
                    <CartesianGrid vertical={false} strokeDasharray="3 3" stroke={chartColors.grid} />
                    <XAxis
                      dataKey="name"
                      tick={{ ...chartAxisTick, fontSize: 14, fontWeight: 600 }}
                      axisLine={{ stroke: chartColors.line }}
                      tickLine={false}
                    />
                    <YAxis hide domain={[0, 250]} />
                    <Tooltip
                      cursor={{ fill: "rgba(250, 249, 246, 0.7)" }}
                      contentStyle={chartTooltipStyle}
                      itemStyle={chartTooltipItemStyle}
                      formatter={(val: any, name: any, item: any) => [
                        name === "26 Q4"
                          ? `${val} 人（占 ${item?.payload?.share ?? ""}）`
                          : `${val} 人`,
                        name,
                      ]}
                    />
                    <Bar
                      dataKey="q1"
                      name="26 Q1"
                      fill={QUARTER_COLORS.q1}
                      minPointSize={5}
                      isAnimationActive={false}
                    >
                      <LabelList
                        dataKey="q1"
                        position="top"
                        content={({ x, y, width, value }: any) => {
                          if (typeof x !== "number" || typeof y !== "number" || typeof width !== "number") return null;
                          return (
                            <text
                              x={x + width / 2}
                              y={y - 6}
                              textAnchor="middle"
                              fill="#4f4a45"
                              fontSize={13}
                              fontWeight={500}
                              fontFamily="var(--font-sans, sans-serif)"
                            >
                              {value}
                            </text>
                          );
                        }}
                      />
                    </Bar>
                    <Bar
                      dataKey="q2"
                      name="26 Q2"
                      fill={QUARTER_COLORS.q2}
                      minPointSize={5}
                      isAnimationActive={false}
                    >
                      <LabelList
                        dataKey="q2"
                        position="top"
                        content={({ x, y, width, value }: any) => {
                          if (typeof x !== "number" || typeof y !== "number" || typeof width !== "number") return null;
                          return (
                            <text
                              x={x + width / 2}
                              y={y - 6}
                              textAnchor="middle"
                              fill="#423e3a"
                              fontSize={13}
                              fontWeight={500}
                              fontFamily="var(--font-sans, sans-serif)"
                            >
                              {value}
                            </text>
                          );
                        }}
                      />
                    </Bar>
                    <Bar
                      dataKey="q3"
                      name="26 Q3"
                      fill={QUARTER_COLORS.q3}
                      minPointSize={5}
                      isAnimationActive={false}
                    >
                      <LabelList
                        dataKey="q3"
                        position="top"
                        content={({ x, y, width, value }: any) => {
                          if (typeof x !== "number" || typeof y !== "number" || typeof width !== "number") return null;
                          return (
                            <text
                              x={x + width / 2}
                              y={y - 6}
                              textAnchor="middle"
                              fill="#292524"
                              fontSize={13}
                              fontWeight={600}
                              fontFamily="var(--font-sans, sans-serif)"
                            >
                              {value}
                            </text>
                          );
                        }}
                      />
                    </Bar>
                    <Bar
                      dataKey="q4"
                      name="26 Q4"
                      fill={QUARTER_COLORS.q4}
                      minPointSize={5}
                      isAnimationActive={false}
                    >
                      <LabelList
                        dataKey="q4"
                        position="top"
                        content={({ x, y, width, value }: any) => {
                          if (typeof x !== "number" || typeof y !== "number" || typeof width !== "number") return null;
                          return (
                            <text
                              x={x + width / 2}
                              y={y - 6}
                              textAnchor="middle"
                              fill={chartColors.blue}
                              fontSize={13.5}
                              fontWeight={700}
                              fontFamily="var(--font-sans, sans-serif)"
                            >
                              {value}
                            </text>
                          );
                        }}
                      />
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>

              <p className="report-no-underline text-[14px] text-[#423e3a] leading-relaxed pt-2 tabular-nums">
                注：26 Q4 合计 356 人（S+D 占 91.6%，F+T 占 8.4%）；Q1–Q3 分职场数按对应季末场地全职口径（365 / 366 / 356）统计。
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
