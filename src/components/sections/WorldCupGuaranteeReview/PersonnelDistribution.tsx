import React from "react";
import {
  ResponsiveContainer,
  ComposedChart,
  Bar,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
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

const reductionDrivers = [
  { label: "清退外包", delta: "−131 人", share: "占净减 82.4%", color: "#9a3412" },
  { label: "清退远程", delta: "−19 人", share: "Q2 全面收口", color: "#c05621" },
  { label: "清退低效", delta: "−9 人", share: "Q3 末位淘汰", color: "#4f4a45" },
];

const workplaceBreakdown = [
  {
    name: "S",
    role: "主力场地",
    q1: 215,
    q2: 216,
    q3: 212,
    q4: 211,
    share: "59.3%",
    pct: 59.3,
    emphasis: true,
    color: "#1b3b82",
  },
  {
    name: "D",
    role: "主力场地",
    q1: 118,
    q2: 119,
    q3: 114,
    q4: 115,
    share: "32.3%",
    pct: 32.3,
    emphasis: false,
    color: "#0f766e",
  },
  {
    name: "F",
    role: "辅助场地",
    q1: 25,
    q2: 25,
    q3: 24,
    q4: 24,
    share: "6.7%",
    pct: 6.7,
    emphasis: false,
    color: "#6e675e",
  },
  {
    name: "T",
    role: "机动点位",
    q1: 7,
    q2: 6,
    q3: 6,
    q4: 6,
    share: "1.7%",
    pct: 1.7,
    emphasis: false,
    color: "#bfb7a8",
  },
];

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
        {/* 1. 三项核心组织重构指标（统一暖纸面分栏带） */}
        <div className="bg-[#efece4] border-t-2 border-t-[#1b3b82] grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-[#d9d2c5] items-stretch tabular-nums shrink-0">
          {/* 01 减少人力 */}
          <div className="p-5 sm:p-6 flex flex-col gap-4">
            <div className="flex items-baseline justify-between gap-2">
              <div className="text-[16.5px] font-bold text-[#141413]">
                <span className="text-[#1b3b82] font-semibold mr-1.5">01</span>减少人力
              </div>
              <span className="text-[14.5px] font-bold text-[#1b3b82] whitespace-nowrap">
                -32.1%
                <span className="text-[13.5px] font-medium text-[#423e3a] ml-1.5">净减 168 人</span>
              </span>
            </div>

            <div className="py-2 border-y border-[#d9d2c5] min-h-[76px] grid grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-center gap-3">
              <div className="min-w-0">
                <div className="text-[13.5px] font-medium text-[#423e3a] mb-0.5">年初峰值</div>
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
                <div className="text-[13.5px] font-semibold text-[#1b3b82] mb-0.5">26 Q4 在职</div>
                <div className="text-[25px] xl:text-[29px] font-bold text-[#1b3b82] leading-none tracking-tight whitespace-nowrap">
                  356 人
                </div>
              </div>
            </div>

            <p className="text-[14.5px] text-[#292524] leading-[1.68] flex-1">
              {highlightNumbers(
                "Q1 → Q4 净减 [[159 人]]：清退外包 [[131 人]]、远程 [[19 人]]、低效 [[9 人]]；年初峰值至 Q4 净减 [[168 人]]，当前 [[100%]] 为场地全职。"
              )}
            </p>
          </div>

          {/* 02 提升人效 */}
          <div className="p-5 sm:p-6 flex flex-col gap-4">
            <div className="flex items-baseline justify-between gap-2">
              <div className="text-[16.5px] font-bold text-[#141413]">
                <span className="text-[#1b3b82] font-semibold mr-1.5">02</span>提升人效
              </div>
              <span className="text-[14.5px] font-bold text-[#1b3b82] whitespace-nowrap">
                +47.2%
                <span className="text-[13.5px] font-medium text-[#423e3a] ml-1.5">+4,400 单</span>
              </span>
            </div>

            <div className="py-2 border-y border-[#d9d2c5] min-h-[76px] grid grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-center gap-3">
              <div className="min-w-0">
                <div className="text-[13.5px] font-medium text-[#423e3a] mb-0.5">年初人均</div>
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
                <div className="text-[13.5px] font-semibold text-[#1b3b82] mb-0.5">26 Q4 人均</div>
                <div className="text-[25px] xl:text-[29px] font-bold text-[#1b3b82] leading-none tracking-tight whitespace-nowrap">
                  13,723 单
                </div>
              </div>
            </div>

            <p className="text-[14.5px] text-[#292524] leading-[1.68] flex-1">
              {highlightNumbers(
                "按 1–12 月月均 [[488.5 万]]总单 ÷ 总人数计算（12 月暂估，月底更新）；人数减少 [[168 人]]，整体人均承载升至 [[13,723 单]]（[[+47.2%]]）。"
              )}
            </p>
          </div>

          {/* 03 绩效改革：机制转向（旧规则 → 新规则），区别于前两栏的量化差值 */}
          <div className="p-5 sm:p-6 flex flex-col gap-4">
            <div className="flex items-baseline justify-between gap-2">
              <div className="text-[16.5px] font-bold text-[#141413]">
                <span className="text-[#1b3b82] font-semibold mr-1.5">03</span>绩效改革
              </div>
              <span className="text-[13.5px] font-bold text-[#1b3b82]">
                组长负责制 · 末位淘汰
              </span>
            </div>

            <div className="py-2 border-y border-[#d9d2c5] min-h-[76px] grid grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-center gap-3">
              <div className="min-w-0">
                <div className="text-[13px] font-medium text-[#6e675e] mb-0.5">原考核规则</div>
                <div className="text-[17px] xl:text-[18.5px] font-medium text-[#6e675e] leading-tight whitespace-nowrap line-through decoration-[#bfb7a8]">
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
                <div className="text-[13px] font-semibold text-[#1b3b82] mb-0.5">新考核机制</div>
                <div className="text-[19px] xl:text-[21px] font-bold text-[#1b3b82] leading-tight tracking-tight whitespace-nowrap">
                  按组 · 考质效
                </div>
              </div>
            </div>

            <p className="text-[14.5px] text-[#292524] leading-[1.68] flex-1">
              {highlightNumbers(
                "取消以拦截额为主导的考核，改为聚焦[[质量和效率]]、[[按组考核]]，实行[[组内质效排名]]与[[末位淘汰]]。"
              )}
            </p>
          </div>
        </div>

        {/* 2. 左图右表：人数变化（含三维度清退去向） + 人员分布（100% 集中度构成 + 季度编制明细） */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 xl:gap-8 items-stretch flex-1">
          {/* 左侧：人数变化（6/12 栏） */}
          <div className="lg:col-span-6 flex flex-col gap-3 min-w-0">
            <ReportSubmoduleHeader
              title="人数变化与清退结构"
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

            <div className="border-t-2 border-t-[#141413] border-b border-[#d9d2c5] py-5 flex-1 flex flex-col justify-between gap-4">
              <div className="flex-1 min-h-[250px] lg:min-h-[280px] w-full">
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
                      cursor={{ fill: "rgba(239, 236, 228, 0.7)" }}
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
                        const railY = Math.max(20, minY - 42);
                        const midX = (first.x + last.x) / 2;
                        const delta = (last.payload?.total ?? 0) - (first.payload?.total ?? 0);
                        const pct = first.payload?.total
                          ? ((delta / first.payload.total) * 100).toFixed(1)
                          : "0.0";
                        const diffLabel = `Q1 → Q4：${delta} 人（${pct}%）`;

                        return (
                          <g className="pointer-events-none select-none">
                            {pts.length >= 2 && (
                              <g>
                                <path
                                  d={`M ${first.x} ${first.y - 28} L ${first.x} ${railY} L ${last.x} ${railY} L ${last.x} ${last.y - 33}`}
                                  fill="none"
                                  stroke={chartColors.blue}
                                  strokeWidth={1.5}
                                  strokeDasharray="4 3"
                                />
                                <circle cx={first.x} cy={first.y - 28} r={2.5} fill={chartColors.blue} />
                                <polygon
                                  points={`${last.x - 4},${last.y - 37} ${last.x + 4},${last.y - 37} ${last.x},${last.y - 29}`}
                                  fill={chartColors.blue}
                                />
                                <text
                                  x={midX}
                                  y={railY - 7}
                                  textAnchor="middle"
                                  fill={chartColors.blue}
                                  fontSize={13.5}
                                  fontWeight={700}
                                  fontFamily="var(--font-sans, sans-serif)"
                                  stroke="#faf9f6"
                                  strokeWidth={5}
                                  paintOrder="stroke fill"
                                  strokeLinejoin="round"
                                >
                                  {diffLabel}
                                </text>

                                {/* 26 Q4 关键节点直标：无外框遮挡，直接悬浮于柱顶差值标签上方 */}
                                <text
                                  x={last.x}
                                  y={Math.max(railY + 18, last.y - 47)}
                                  textAnchor="middle"
                                  fill={chartColors.blue}
                                  fontSize={12.5}
                                  fontWeight={700}
                                  fontFamily="var(--font-sans, sans-serif)"
                                  stroke="#faf9f6"
                                  strokeWidth={4}
                                  paintOrder="stroke fill"
                                  strokeLinejoin="round"
                                >
                                  云盾审核启动
                                </text>
                              </g>
                            )}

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
                                  stroke="#faf9f6"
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

              {/* 净减 159 人清退分解细带（无嵌套边框，暖纸底色直陈三类清退去向） */}
              <div className="bg-[#efece4] border-t border-[#d9d2c5] grid grid-cols-3 divide-x divide-[#d9d2c5] tabular-nums">
                {reductionDrivers.map((d) => (
                  <div key={d.label} className="px-3.5 py-2.5">
                    <div className="text-[12.5px] font-medium text-[#423e3a]">{d.label}</div>
                    <div className="text-[16px] font-bold leading-tight mt-0.5" style={{ color: d.color }}>
                      {d.delta}
                    </div>
                    <div className="text-[12px] text-[#6e675e] mt-0.5">{d.share}</div>
                  </div>
                ))}
              </div>

              <p className="report-no-underline text-[13.5px] text-[#423e3a] leading-relaxed tabular-nums">
                {highlightNumbers("注：Q1 → Q4 为 515 → 356 人，净减 159 人（-30.9%）；年度峰值口径为 524 → 356 人（净减 168 人），当前 100% 场地全职。")}
              </p>
            </div>
          </div>

          {/* 右侧：人员分布——100% 场地集中度构成尺 + 季度稳定性明细表（6/12 栏） */}
          <div className="lg:col-span-6 flex flex-col gap-3 min-w-0">
            <ReportSubmoduleHeader
              title="人员分布"
              rightContent="S+D 两主力场地合计占 91.6%"
            />

            <div className="border-t-2 border-t-[#1b3b82] border-b border-[#d9d2c5] py-5 flex-1 flex flex-col justify-between gap-4 tabular-nums">
              {/* 顶部：356 人 100% 横向比例尺（直观凸显 91.6% 集中度） */}
              <div className="space-y-2.5">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <span className="text-[14px] font-bold text-[#141413]">
                    26 Q4 场地全职构成（356 人）
                  </span>
                  <span className="text-[13.5px] font-semibold text-[#1b3b82]">
                    S+D = 326 人（91.6%）
                  </span>
                </div>

                <div className="w-full h-9 flex overflow-hidden border border-[#d9d2c5]" aria-label="26 Q4 各场地人员占比构成条">
                  {workplaceBreakdown.map((site) => (
                    <div
                      key={`bar-${site.name}`}
                      style={{ width: `${site.pct}%`, backgroundColor: site.color }}
                      className="h-full flex items-center justify-center text-[13px] font-bold text-[#faf9f6] border-r border-[#faf9f6]/35 last:border-r-0 overflow-hidden whitespace-nowrap"
                      title={`${site.name} 场地：${site.q4} 人（${site.share}）`}
                    >
                      {site.pct >= 12 ? `${site.name} ${site.share}` : site.pct >= 5 ? site.name : ""}
                    </div>
                  ))}
                </div>
              </div>

              {/* 中部：Q1–Q4 分场地全职稳定留存对照表 + 同尺占比条 */}
              <div className="border-t border-[#d9d2c5] overflow-x-auto flex-1 flex flex-col justify-center">
                <table className="w-full border-collapse text-[14px] tabular-nums">
                  <thead>
                    <tr className="bg-[#efece4] border-b border-[#d9d2c5] text-[#423e3a]">
                      <th className="py-2.5 px-3.5 text-left font-bold">职场</th>
                      <th className="py-2.5 px-2.5 text-right font-semibold">Q1</th>
                      <th className="py-2.5 px-2.5 text-right font-semibold">Q2</th>
                      <th className="py-2.5 px-2.5 text-right font-semibold">Q3</th>
                      <th className="py-2.5 px-3 text-right font-bold text-[#1b3b82]">Q4 在职</th>
                      <th className="py-2.5 px-3.5 text-right font-bold">占比</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#e5dfd4]">
                    {workplaceBreakdown.map((site) => (
                      <tr key={site.name} className={site.emphasis ? "bg-[#eff2f7]/55" : ""}>
                        <td className="py-3 px-3.5 text-left">
                          <div className="flex items-center gap-2">
                            <span
                              className="w-2.5 h-2.5 shrink-0 inline-block"
                              style={{ backgroundColor: site.color }}
                            />
                            <span className="font-bold text-[#141413] text-[15px]">{site.name}</span>
                            <span className="text-[12.5px] text-[#6e675e] hidden sm:inline">
                              {site.role}
                            </span>
                          </div>
                        </td>
                        <td className="py-3 px-2.5 text-right text-[#4f4a45]">{site.q1}</td>
                        <td className="py-3 px-2.5 text-right text-[#423e3a]">{site.q2}</td>
                        <td className="py-3 px-2.5 text-right text-[#292524]">{site.q3}</td>
                        <td className="py-3 px-3 text-right font-bold text-[#1b3b82] text-[15px]">
                          {site.q4} 人
                        </td>
                        <td className="py-3 px-3.5 text-right">
                          <div className="flex items-center justify-end gap-2">
                            <div className="w-16 h-2 bg-[#efece4] hidden sm:block overflow-hidden">
                              <div
                                className="h-full"
                                style={{ width: `${Math.min(100, (site.pct / 60) * 100)}%`, backgroundColor: site.color }}
                              />
                            </div>
                            <span
                              className={`font-bold min-w-[46px] ${
                                site.emphasis ? "text-[#1b3b82]" : "text-[#141413]"
                              }`}
                            >
                              {site.share}
                            </span>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                  <tfoot>
                    <tr className="border-t border-[#141413] bg-[#efece4]/70 font-bold text-[#141413]">
                      <td className="py-2.5 px-3.5 text-left">场地全职合计</td>
                      <td className="py-2.5 px-2.5 text-right text-[#4f4a45]">365</td>
                      <td className="py-2.5 px-2.5 text-right text-[#423e3a]">366</td>
                      <td className="py-2.5 px-2.5 text-right text-[#292524]">356</td>
                      <td className="py-2.5 px-3 text-right text-[#1b3b82]">356 人</td>
                      <td className="py-2.5 px-3.5 text-right">100.0%</td>
                    </tr>
                  </tfoot>
                </table>
              </div>

              <p className="report-no-underline text-[13.5px] text-[#423e3a] leading-relaxed tabular-nums">
                注：26 Q4 合计 356 人（S+D 占 91.6%，F+T 占 8.4%）；Q1–Q3 分职场数按对应季末场地全职口径（365 / 366 / 356）统计，核心职场编制全年保持稳定。
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
