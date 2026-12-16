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
import { ReportSubmoduleHeader, ReportTableFrame, ReportChartLegend } from "../../ReportSections";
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
    name: "S 职场",
    count: 211,
    share: "59.3%",
    width: "59.27%",
    color: "bg-[#1b3b82]",
    role: "核心审单主力 · 承担高危初复审（与 D 职场按组竞争）",
    emphasis: true,
  },
  {
    name: "D 职场",
    count: 115,
    share: "32.3%",
    width: "32.30%",
    color: "bg-[#141413]",
    role: "主力协同 · 与 S 职场分组竞争、按组末位淘汰",
    emphasis: false,
  },
  {
    name: "F 职场",
    count: 24,
    share: "6.7%",
    width: "6.74%",
    color: "bg-[#78716c]",
    role: "专项支援与突发波峰弹性补位",
    emphasis: false,
  },
  {
    name: "T 职场",
    count: 6,
    share: "1.7%",
    width: "1.69%",
    color: "bg-[#cfcbc2]",
    role: "异地灾备保底 · 属地风险隔离防断档",
    emphasis: false,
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
    <div className="report-chapter-content">
      <div id="section-1.1" className="scroll-mt-14 flex flex-col gap-8">
        {/* 1. 一句话总结下方：三项核心压降与组织重构口径 */}
        <div className="grid grid-cols-1 md:grid-cols-3 border-t-[1.5px] border-t-[#141413] border-b border-b-[#e5e2da] divide-y md:divide-y-0 md:divide-x divide-[#e5e2da] tabular-nums">
          {/* 01 用工结构清零与编制压缩 */}
          <div className="py-5 md:pr-6 flex flex-col justify-between gap-2.5">
            <div className="space-y-1.5">
              <div className="text-xs font-medium text-[#57534e]">
                26 Q4 编制压降（年初峰值 524 人）
              </div>
              <div className="flex flex-wrap items-baseline gap-2.5">
                <strong className="text-[28px] sm:text-[30px] font-bold text-[#1b3b82] leading-none">
                  356 人
                </strong>
                <span className="text-sm font-semibold text-[#141413]">-32.1%</span>
                <span className="text-xs font-semibold text-[#0f766e]">· 外包/远程 0 人 0 订单</span>
              </div>
            </div>
            <p className="text-xs text-[#292524] leading-relaxed">
              {highlightNumbers(
                "用工结构清零：清退外包（[[133 人]]）与远程（[[84 人]]）共 [[217 人]]，统一转为 [[100% 场地全职]]，消除权限与质量波动。"
              )}
            </p>
          </div>

          {/* 02 考核重构与人机分流 */}
          <div className="py-5 md:px-6 flex flex-col justify-between gap-2.5">
            <div className="space-y-1.5">
              <div className="text-xs font-medium text-[#57534e]">
                人均月承载（按月 500 万总单量折算）与考核队列重构
              </div>
              <div className="flex flex-wrap items-baseline gap-2">
                <span className="text-base font-semibold text-[#78716c]">9,542 单</span>
                <span className="text-xs text-[#78716c]">➔</span>
                <strong className="text-2xl font-bold text-[#141413] leading-none">14,045 单</strong>
                <span className="text-xs font-semibold text-[#1b3b82] inline-flex items-center gap-0.5 ml-0.5">
                  +47.2%
                  <svg
                    className="w-3.5 h-3.5 text-[#0f766e] shrink-0"
                    viewBox="0 0 18 18"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M2.8 13.8Q7.5 6.5 14.6 4.7" />
                    <path d="M11.1 3.6L15 4.5L13.1 8" />
                  </svg>
                </span>
              </div>
            </div>
            <p className="text-xs text-[#292524] leading-relaxed">
              {highlightNumbers(
                "考核与队列重构：单人考核改为[[按组竞争与末位淘汰]]；系统直出简单单后人工缩量 [[38.7%]]，集中专攻高危疑难单。"
              )}
            </p>
          </div>

          {/* 03 多点协同与 Q4 实盘口径 */}
          <div className="py-5 md:pl-6 flex flex-col justify-between gap-2.5">
            <div className="space-y-1.5">
              <div className="text-xs font-medium text-[#57534e]">
                四职场协同布局与 26 Q4 实盘口径
              </div>
              <div className="text-sm font-semibold text-[#9a3412] leading-snug">
                {highlightNumbers("26 Q4 实际最终编制与人工单效【待补充】")}
              </div>
            </div>
            <p className="text-xs text-[#292524] leading-relaxed">
              S / D 主力承载、F / T 异地备援，按负荷动态调配并隔离属地风险，避免单职场停摆断档。
            </p>
          </div>
        </div>

        {/* 2. 左图右表：左侧季度人数柱状图 + 右侧 26 Q4 四职场兵力分布与协同定位 */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-stretch">
          {/* 左侧：季度编制收缩柱状图（无多余标题，保留图例） */}
          <div className="lg:col-span-5 bg-[#f3f1ec] px-5 py-5 sm:px-6 sm:py-6 flex flex-col justify-between gap-4">
            <div className="flex items-center justify-end">
              <ReportChartLegend
                items={[
                  { label: "场地全职", color: chartColors.ink },
                  { label: "外包人员", color: "#9c968c" },
                  { label: "远程人员", color: "#cfcbc2" },
                ]}
              />
            </div>

            <div className="flex-1 min-h-[250px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={headcountTrendData}
                  margin={{ top: 26, right: 8, left: 4, bottom: 4 }}
                  barCategoryGap="30%"
                >
                  <CartesianGrid vertical={false} strokeDasharray="3 3" stroke={chartColors.grid} />
                  <XAxis
                    dataKey="period"
                    tick={{ ...chartAxisTick, fontSize: 12.5 }}
                    axisLine={{ stroke: chartColors.line }}
                    tickLine={false}
                  />
                  <YAxis hide domain={[0, 610]} />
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
                            y={Number(y) - 7}
                            textAnchor="middle"
                            fill={row.isCurrent ? chartColors.blue : chartColors.ink}
                            fontSize={12.5}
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

            <p className="text-xs text-[#57534e] leading-relaxed tabular-nums">
              注：Q1–Q3 已清退外包 133 人（131➔121➔100➔0）与远程 84 人（19➔0）；26 Q4 暂按 356 人列示，Q4 最终真实编制数【待补充】。
            </p>
          </div>

          {/* 右侧：26 Q4 四职场兵力分布与协同定位 */}
          <div className="lg:col-span-7 flex flex-col justify-between gap-4 min-w-0">
            <ReportSubmoduleHeader
              title="人员分布"
            />

            <div className="bg-[#f3f1ec]/65 border-t-[1.5px] border-t-[#141413] px-5 pt-4 pb-3 space-y-2.5">
              <div className="flex w-full h-3.5 overflow-hidden bg-[#e5e2da]">
                {workplaceBreakdown.map((site) => (
                  <div
                    key={site.name}
                    style={{ width: site.width }}
                    className={site.color}
                    title={`${site.name} ${site.count} 人 (${site.share})`}
                  />
                ))}
              </div>
              <div className="flex flex-wrap items-center gap-x-5 gap-y-1.5 text-xs text-[#292524] tabular-nums">
                {workplaceBreakdown.map((site) => (
                  <span key={site.name} className="inline-flex items-center gap-1.5">
                    <span className={`w-2.5 h-2.5 shrink-0 ${site.color}`} />
                    <span className="font-semibold">{site.name}</span>
                    <span className="text-[#57534e]">{site.share}</span>
                  </span>
                ))}
              </div>
            </div>

            <ReportTableFrame className="flex-1">
              <table className="report-standard-table report-standard-table--compact w-full text-left border-collapse min-w-[480px] tabular-nums">
                <thead>
                  <tr>
                    <th className="w-[18%]">职场</th>
                    <th className="w-[15%] text-right">26 Q4 在职</th>
                    <th className="w-[13%] text-right pr-5">占比</th>
                    <th className="w-[54%]">职能定位与风控协同</th>
                  </tr>
                </thead>
                <tbody>
                  {workplaceBreakdown.map((site) => (
                    <tr key={site.name} className={site.emphasis ? "bg-[#f3f1ec]/55" : undefined}>
                      <td className="font-semibold text-[#141413] whitespace-nowrap">
                        <span className={`inline-block w-2 h-2 mr-2 ${site.color}`} />
                        {site.name}
                      </td>
                      <td
                        className={`text-right font-semibold ${
                          site.emphasis ? "text-[#1b3b82]" : "text-[#141413]"
                        }`}
                      >
                        {site.count} 人
                      </td>
                      <td className="text-right pr-5 text-[#57534e]">{site.share}</td>
                      <td className="text-[#292524]">{site.role}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </ReportTableFrame>
          </div>
        </div>
      </div>
    </div>
  );
};
