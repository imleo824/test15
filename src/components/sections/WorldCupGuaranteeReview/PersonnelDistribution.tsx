import React from "react";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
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

// 注：26 Q4 为当前实际数据；26 Q1–Q3 分职场历史明细暂缺，按各季场地全职总人数（365/366/356）暂行占位，待补充真实明细后替换
const workplaceBreakdown = [
  {
    name: "S 职场",
    q1: 216,
    q2: 217,
    q3: 211,
    q4: 211,
    share: "59.3%",
    emphasis: true,
  },
  {
    name: "D 职场",
    q1: 119,
    q2: 119,
    q3: 115,
    q4: 115,
    share: "32.3%",
    emphasis: false,
  },
  {
    name: "F 职场",
    q1: 24,
    q2: 24,
    q3: 24,
    q4: 24,
    share: "6.7%",
    emphasis: false,
  },
  {
    name: "T 职场",
    q1: 6,
    q2: 6,
    q3: 6,
    q4: 6,
    share: "1.7%",
    emphasis: false,
  },
];

const QUARTER_COLORS = {
  q1: "#cfcbc2",
  q2: "#a8a29e",
  q3: "#57534e",
  q4: "#1b3b82",
};

const CurvedTrendArrow: React.FC<{ direction: "up" | "down" }> = ({ direction }) => {
  const isUp = direction === "up";
  return (
    <svg
      className="w-4 h-4 shrink-0 text-[#0f766e] ml-1 translate-y-[0.5px]"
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
      <div id="section-1.1" className="scroll-mt-14 flex-1 flex flex-col justify-between gap-6 lg:gap-7">
        {/* 1. 三项核心组织重构指标（统一「从多少变为多少」对照结构，强化投屏辨识度） */}
        <div className="grid grid-cols-1 md:grid-cols-3 border-t-[2px] border-t-[#141413] border-b border-b-[#e5e2da] divide-y md:divide-y-0 md:divide-x divide-[#e5e2da] tabular-nums shrink-0">
          {/* 01 减少人力 */}
          <div className="py-4 lg:py-5 md:pr-6 lg:pr-7 flex flex-col justify-between gap-3">
            <div className="space-y-2.5">
              <div className="flex items-baseline justify-between gap-2">
                <div className="text-[14px] font-bold text-[#141413]">
                  <span className="text-[#78716c] font-semibold mr-1.5">01</span>减少人力
                </div>
                <span className="inline-flex items-center text-[13.5px] font-bold text-[#1b3b82]">
                  -32.1%
                  <CurvedTrendArrow direction="down" />
                  <span className="text-[12px] font-medium text-[#57534e] ml-1.5">净减 168 人</span>
                </span>
              </div>

              <div className="bg-[#f3f1ec] px-4 py-3 grid grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-center gap-3">
                <div className="min-w-0">
                  <div className="text-[11.5px] font-medium text-[#78716c] mb-0.5">年初峰值</div>
                  <div className="text-[20px] xl:text-[22px] font-semibold text-[#78716c] leading-none whitespace-nowrap">
                    524 人
                  </div>
                </div>
                <svg
                  className="w-5 h-3 text-[#78716c] shrink-0"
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
                  <div className="text-[11.5px] font-semibold text-[#1b3b82] mb-0.5">26 Q4 在职</div>
                  <div className="text-[24px] xl:text-[28px] font-bold text-[#1b3b82] leading-none tracking-tight whitespace-nowrap">
                    356 人
                  </div>
                </div>
              </div>
            </div>

            <p className="text-[13px] text-[#292524] leading-[1.6]">
              {highlightNumbers(
                "清退外包（[[133 人]]）与远程（[[84 人]]）共 [[217 人]]，全部转为 [[100% 场地全职]]，消除外部泄密隐患及审核标准偏差。"
              )}
            </p>
          </div>

          {/* 02 提升人效 */}
          <div className="py-4 lg:py-5 md:px-6 lg:px-7 flex flex-col justify-between gap-3">
            <div className="space-y-2.5">
              <div className="flex items-baseline justify-between gap-2">
                <div className="text-[14px] font-bold text-[#141413]">
                  <span className="text-[#78716c] font-semibold mr-1.5">02</span>提升人效
                </div>
                <span className="inline-flex items-center text-[13.5px] font-bold text-[#1b3b82]">
                  +47.2%
                  <CurvedTrendArrow direction="up" />
                  <span className="text-[12px] font-medium text-[#57534e] ml-1.5">+4,503 单</span>
                </span>
              </div>

              <div className="bg-[#f3f1ec] px-4 py-3 grid grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-center gap-3">
                <div className="min-w-0">
                  <div className="text-[11.5px] font-medium text-[#78716c] mb-0.5">年初人均</div>
                  <div className="text-[20px] xl:text-[22px] font-semibold text-[#78716c] leading-none whitespace-nowrap">
                    9,542 单
                  </div>
                </div>
                <svg
                  className="w-5 h-3 text-[#78716c] shrink-0"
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
                  <div className="text-[11.5px] font-semibold text-[#1b3b82] mb-0.5">26 Q4 人均</div>
                  <div className="text-[24px] xl:text-[28px] font-bold text-[#1b3b82] leading-none tracking-tight whitespace-nowrap">
                    14,045 单
                  </div>
                </div>
              </div>
            </div>

            <p className="text-[13px] text-[#292524] leading-[1.6]">
              {highlightNumbers(
                "系统策略分流常规提款后，人工审单量下降 [[38.7%]]，场地全职集中处理高危疑难订单（人均承载按月 [[500 万]]总单量折算）。"
              )}
            </p>
          </div>

          {/* 03 绩效改革 */}
          <div className="py-4 lg:py-5 md:pl-6 lg:pl-7 flex flex-col justify-between gap-3">
            <div className="space-y-2.5">
              <div className="flex items-baseline justify-between gap-2">
                <div className="text-[14px] font-bold text-[#141413]">
                  <span className="text-[#78716c] font-semibold mr-1.5">03</span>绩效改革
                </div>
                <span className="text-[12.5px] font-bold text-[#1b3b82]">
                  组长负责制 · 末位淘汰
                </span>
              </div>

              <div className="bg-[#f3f1ec] px-4 py-3 grid grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-center gap-3">
                <div className="min-w-0">
                  <div className="text-[11.5px] font-medium text-[#78716c] mb-0.5">原考核模式</div>
                  <div className="text-[19px] xl:text-[21px] font-semibold text-[#78716c] leading-none whitespace-nowrap">
                    单人 · 拦截额
                  </div>
                </div>
                <svg
                  className="w-5 h-3 text-[#78716c] shrink-0"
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
                  <div className="text-[11.5px] font-semibold text-[#1b3b82] mb-0.5">新考核机制</div>
                  <div className="text-[22px] xl:text-[25px] font-bold text-[#1b3b82] leading-none tracking-tight whitespace-nowrap">
                    按组 · 竞质效
                  </div>
                </div>
              </div>
            </div>

            <p className="text-[13px] text-[#292524] leading-[1.6]">
              {highlightNumbers(
                "不再按个人拦截金额考核，改盯[[质检差错率]]和[[审核时效]]，在 S / D 主力职场跨组赛马并执行末位淘汰。"
              )}
            </p>
          </div>
        </div>

        {/* 2. 左图右表：人数变化 + 人员分布（等宽双栏，顶部标题与底部基线对齐） */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 xl:gap-8 items-stretch flex-1">
          {/* 左侧：人数变化（季度编制收缩堆叠柱状图） */}
          <div className="flex flex-col gap-3 min-w-0">
            <ReportSubmoduleHeader
              title="人数变化"
              rightContent={
                <ReportChartLegend
                  className="!gap-x-3.5 !text-xs"
                  items={[
                    { label: "场地全职", color: chartColors.ink },
                    { label: "外包", color: "#9c968c" },
                    { label: "远程", color: "#cfcbc2" },
                  ]}
                />
              }
            />

            <div className="bg-[#f3f1ec] px-5 py-4 sm:px-6 sm:py-5 flex-1 flex flex-col justify-between gap-3">
              <div className="flex-1 min-h-[260px] lg:min-h-[300px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart
                    data={headcountTrendData}
                    margin={{ top: 32, right: 8, left: 8, bottom: 4 }}
                    barCategoryGap="24%"
                  >
                    <CartesianGrid vertical={false} strokeDasharray="3 3" stroke={chartColors.grid} />
                    <XAxis
                      dataKey="period"
                      tick={{ ...chartAxisTick, fontSize: 13, fontWeight: 600 }}
                      axisLine={{ stroke: chartColors.line }}
                      tickLine={false}
                    />
                    <YAxis hide domain={[0, 600]} />
                    <Tooltip
                      cursor={{ fill: "rgba(250, 249, 246, 0.7)" }}
                      contentStyle={chartTooltipStyle}
                      itemStyle={chartTooltipItemStyle}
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
                      name="外包人员"
                      stackId="headcount"
                      fill="#9c968c"
                      isAnimationActive={false}
                    />
                    <Bar
                      dataKey="remote"
                      name="远程人员"
                      stackId="headcount"
                      fill="#cfcbc2"
                      isAnimationActive={false}
                    >
                      <LabelList
                        dataKey="total"
                        position="top"
                        content={({ x, y, width, index }: any) => {
                          const row = headcountTrendData[index];
                          if (!row) return null;
                          return (
                            <text
                              x={Number(x) + Number(width) / 2}
                              y={Number(y) - 8}
                              textAnchor="middle"
                              fill={row.isCurrent ? chartColors.blue : chartColors.ink}
                              fontSize={13.5}
                              fontWeight={row.isCurrent ? 700 : 600}
                              fontFamily="var(--font-sans, sans-serif)"
                            >
                              {row.total}人
                            </text>
                          );
                        }}
                      />
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>

              <p className="text-[12.5px] text-[#57534e] leading-relaxed border-t border-[#e5e2da] pt-2.5 tabular-nums">
                注：Q1–Q3 清退外包 133 人（131 / 121 / 100 / 0）与远程 84 人（19 / 0）；26 Q4 暂按 356 人列示，最终实际人数【待补充】。
              </p>
            </div>
          </div>

          {/* 右侧：四职场分季度人员分布柱状图（每职场含 Q1–Q4 四柱，与左侧等宽等高） */}
          <div className="flex flex-col gap-3 min-w-0">
            <ReportSubmoduleHeader
              title="人员分布"
              rightContent={
                <ReportChartLegend
                  className="!gap-x-3 !text-xs"
                  items={[
                    { label: "26 Q1", color: QUARTER_COLORS.q1 },
                    { label: "26 Q2", color: QUARTER_COLORS.q2 },
                    { label: "26 Q3", color: QUARTER_COLORS.q3 },
                    { label: "26 Q4", color: QUARTER_COLORS.q4 },
                  ]}
                />
              }
            />

            <div className="bg-[#f3f1ec] px-5 py-4 sm:px-6 sm:py-5 flex-1 flex flex-col justify-between gap-2.5">
              {/* 当前占比独立单行（置于柱群上方同一水平线，与下方四职场柱群居中严格对齐） */}
              <div className="px-2 pt-0.5 pb-1 grid grid-cols-4 text-center tabular-nums border-b border-[#e5e2da]">
                {workplaceBreakdown.map((site) => (
                  <div key={site.name} className="whitespace-nowrap">
                    <span className="text-[11px] font-medium text-[#78716c] mr-1">占比</span>
                    <span
                      className={`text-[13.5px] font-bold ${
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
                      tick={{ ...chartAxisTick, fontSize: 13, fontWeight: 600 }}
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
                              fill="#78716c"
                              fontSize={11}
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
                              fill="#57534e"
                              fontSize={11}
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
                              fontSize={11}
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
                              fontSize={12}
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

              <p className="text-[12.5px] text-[#57534e] leading-relaxed border-t border-[#e5e2da] pt-2.5 tabular-nums">
                注：26 Q4 合计 356 人（S+D 占 91.6%，F+T 占 8.4%）；26 Q1–Q3 分职场历史明细【待补充】（暂按全职口径 365/366/356 示意占位）。
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
