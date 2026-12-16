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

interface OrgMetricRow {
  label: string;
  before?: string;
  after: string;
  note?: string;
  emphasis?: boolean;
}

interface OrgDirection {
  index: string;
  title: string;
  rows: OrgMetricRow[];
}

interface HeadcountTrendRow {
  period: string;
  site: number;
  outsource: number;
  remote: number;
  total: number;
  isCurrent?: boolean;
  isTarget?: boolean;
}

const headcountTrendData: HeadcountTrendRow[] = [
  { period: "26 Q1", site: 365, outsource: 131, remote: 19, total: 515 },
  { period: "26 Q2", site: 366, outsource: 121, remote: 0, total: 487 },
  { period: "26 Q3", site: 356, outsource: 100, remote: 0, total: 456 },
  { period: "当前", site: 356, outsource: 0, remote: 0, total: 356, isCurrent: true },
  { period: "26 Q4", site: 288, outsource: 0, remote: 0, total: 288, isTarget: true },
];

export const PersonnelDistribution: React.FC = () => {
  const orgDirections: OrgDirection[] = [
    {
      index: "01",
      title: "用工结构清零",
      rows: [
        { label: "远程与外包清退", before: "217 人存量", after: "0 人 / 0 订单", note: "全部清退", emphasis: true },
        { label: "用工性质统一", before: "混合混审", after: "100% 场地全职", note: "消除权限与质量波动" },
      ],
    },
    {
      index: "02",
      title: "考核与队列重构",
      rows: [
        { label: "考核机制", before: "单人考核", after: "按组竞争", note: "按组排名与末位淘汰", emphasis: true },
        { label: "审核分工", before: "全量混审", after: "人机分流", note: "人工只攻高危疑难单" },
      ],
    },
    {
      index: "03",
      title: "职场多点协同",
      rows: [
        { label: "四点布局", after: "S / D 主力 · F / T 备援", note: "按承载动态调配", emphasis: true },
        { label: "灾备抗压", after: "属地风险隔离", note: "避免单职场停摆断档" },
      ],
    },
  ];

  const workplaceBreakdown = [
    { name: "S 职场", count: 211, share: "59.3%", width: "59.27%", color: "bg-[#1b3b82]", role: "核心审单主力 · 承担高危初复审", emphasis: true },
    { name: "D 职场", count: 115, share: "32.3%", width: "32.30%", color: "bg-[#141413]", role: "主力协同 · 与 S 职场按组竞争", emphasis: false },
    { name: "F 职场", count: 24, share: "6.7%", width: "6.74%", color: "bg-[#78716c]", role: "专项支援与突发波峰弹性补位", emphasis: false },
    { name: "T 职场", count: 6, share: "1.7%", width: "1.69%", color: "bg-[#cfcbc2]", role: "异地灾备保底 · 分散属地风险", emphasis: false },
  ];

  const TargetOutlineBarShape = (props: any) => {
    const { x, y, width, height, payload } = props;
    if (width <= 0 || height <= 0) return null;
    if (payload?.isTarget) {
      return (
        <rect
          x={x + 1}
          y={y + 1}
          width={Math.max(width - 2, 0)}
          height={Math.max(height - 2, 0)}
          fill="rgba(15, 118, 110, 0.14)"
          stroke="#0f766e"
          strokeWidth={1.8}
          strokeDasharray="4 3"
        />
      );
    }
    return <rect x={x} y={y} width={width} height={height} fill={payload?.isCurrent ? chartColors.blue : chartColors.ink} />;
  };

  return (
    <div className="report-chapter-content">
      <div
        id="section-1.1"
        className="scroll-mt-14 flex flex-col gap-7"
      >
        {/* 1. 非对称编制收缩总览：左 7 栏堆叠收缩桥图 + 右 5 栏核心收缩口径 */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-stretch">
          <div className="lg:col-span-7 bg-[#f3f1ec] px-6 py-5 sm:px-7 sm:py-6 flex flex-col justify-between gap-4">
            <div className="flex flex-wrap items-baseline justify-between gap-3">
              <h4 className="text-[16px] sm:text-[18px] font-bold text-[#141413]">
                编制清退与结构收缩路径（26 Q1 – Q4 目标）
              </h4>
              <ReportChartLegend
                items={[
                  { label: "场地全职", color: chartColors.ink },
                  { label: "外包人员", color: "#9c968c" },
                  { label: "远程人员", color: "#cfcbc2" },
                  { label: "Q4 目标(虚框)", color: "#0f766e" },
                ]}
              />
            </div>

            <div className="h-[225px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={headcountTrendData} margin={{ top: 26, right: 12, left: 4, bottom: 4 }} barCategoryGap="32%">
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
                    shape={<TargetOutlineBarShape />}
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
                            fill={row.isTarget ? "#0f766e" : row.isCurrent ? chartColors.blue : chartColors.ink}
                            fontSize={12.5}
                            fontWeight={row.isCurrent || row.isTarget ? 700 : 600}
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
          </div>

          <div className="lg:col-span-5 border-t-[1.5px] border-t-[#141413] border-b border-b-[#e5e2da] py-5 flex flex-col justify-between gap-5 tabular-nums">
            <div className="space-y-4">
              <div className="pb-3 border-b border-[#e5e2da]">
                <div className="text-xs font-medium text-[#57534e]">实盘编制净压降（年初峰值 524 人）</div>
                <div className="flex flex-wrap items-baseline gap-2.5 mt-1">
                  <strong className="text-3xl sm:text-[32px] font-bold text-[#1b3b82] leading-none">
                    356 人
                  </strong>
                  <span className="text-sm font-semibold text-[#141413]">-32.1%</span>
                  <span className="text-xs text-[#0f766e] font-semibold">· Q4 目标 288 人</span>
                </div>
                <div className="text-xs text-[#57534e] mt-1">
                  外包（133 人）与远程（84 人）存量均已清零，转为 100% 场地全职
                </div>
              </div>

              <div className="pb-3 border-b border-[#e5e2da]">
                <div className="text-xs font-medium text-[#57534e]">按月 500 万总单量折算人均月承载</div>
                <div className="flex flex-wrap items-baseline gap-2 mt-1">
                  <span className="text-base font-semibold text-[#78716c]">9,542 单</span>
                  <strong className="text-xl font-bold text-[#141413] ml-1">17,361 单</strong>
                  <span className="text-xs font-semibold text-[#1b3b82] inline-flex items-center gap-1 ml-1">
                    <span className="inline-flex items-center justify-center w-4 h-4 rounded-full bg-[#e6f4f1] text-[#0f766e]">
                      <svg className="w-3 h-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M4 18C4 12 10 6 18 6M12 6H18V12"/></svg>
                    </span>
                    +81.9%
                  </span>
                </div>
                <div className="text-xs text-[#0f766e] font-medium mt-1">
                  若按 Q4 目标 288 人收口，全盘承载达 17,361 单/人（+81.9%）
                </div>
              </div>

              <div>
                <div className="text-xs font-medium text-[#57534e]">Q4 末实盘编制与人工单效验证</div>
                <div className="text-sm font-semibold text-[#9a3412] mt-0.5">
                  {highlightNumbers("26 Q4 实际期末编制与人工复核单效【待补充】")}
                </div>
              </div>
            </div>

            <p className="text-xs text-[#57534e] leading-relaxed">
              9 月云盾上线后简单单由系统直出，人工审单缩量 38.7%，剩余编制聚焦复杂疑难单。
            </p>
          </div>
        </div>

        {/* 2. 三维组织机制变革：取消与 3.0/5.2 重叠的流程卡片及重复数字 */}
        <div className="grid grid-cols-1 md:grid-cols-3 border-t-[1.5px] border-t-[#141413] border-b border-b-[#e5e2da] divide-y md:divide-y-0 md:divide-x divide-[#e5e2da]">
          {orgDirections.map((dir) => (
            <div
              key={dir.index}
              className="py-5 md:px-6 first:md:pl-0 last:md:pr-0 flex flex-col justify-between gap-4"
            >
              <div className="font-bold text-[#141413] text-[16px] tabular-nums">
                <span className="text-[#1b3b82] font-semibold text-xs mr-1.5">{dir.index}</span>
                {dir.title}
              </div>

              <div className="flex-1 flex flex-col justify-between gap-3">
                {dir.rows.map((row) => (
                  <div key={row.label} className="space-y-0.5 tabular-nums">
                    <div className="text-xs font-medium text-[#57534e]">{row.label}</div>
                    <div className="flex flex-wrap items-baseline gap-x-1.5 text-[14px] leading-snug">
                      {row.before && (
                        <span className="text-[#57534e] font-medium mr-1.5">{row.before} ➔</span>
                      )}
                      <span
                        className={`font-semibold ${
                          row.emphasis ? "text-[#1b3b82]" : "text-[#141413]"
                        }`}
                      >
                        {row.after}
                      </span>
                      {row.note && (
                        <span className="text-xs font-medium text-[#57534e]">
                          （{row.note}）
                        </span>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* 3. 下部：四职场人数占比条 + 分工职责对照（取代原重复的季度编制表） */}
        <div className="flex flex-col gap-3 min-w-0">
          <ReportSubmoduleHeader title="当前四职场兵力分布与协同定位（356 人）" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-stretch">
            <div className="lg:col-span-5 bg-[#f3f1ec] p-6 flex flex-col justify-between gap-5">
              <div className="space-y-2.5">
                <div className="text-xs font-semibold text-[#1b3b82] tabular-nums">
                  S+D 主力集中 91.6%（326 人）
                </div>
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
              </div>

              <div className="grid grid-cols-2 gap-x-6 gap-y-4">
                {workplaceBreakdown.map((site) => (
                  <div key={site.name} className="space-y-1 border-t border-[#e5e2da] pt-3">
                    <span className="inline-flex items-center gap-2 text-xs font-medium text-[#57534e]">
                      <span className={`w-2 h-2 shrink-0 ${site.color}`} />
                      {site.name}
                    </span>
                    <div className="tabular-nums flex items-baseline gap-1.5">
                      <strong className={`text-2xl font-bold ${site.emphasis ? "text-[#1b3b82]" : "text-[#141413]"}`}>
                        {site.count}
                      </strong>
                      <span className="text-xs text-[#57534e]">人 · {site.share}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-7 flex flex-col justify-between gap-3">
              <ReportTableFrame>
                <table className="report-standard-table report-standard-table--compact w-full text-left border-collapse min-w-[420px] tabular-nums">
                  <thead>
                    <tr>
                      <th className="w-[18%]">职场</th>
                      <th className="w-[14%] text-right">在职</th>
                      <th className="w-[14%] text-right pr-5">占比</th>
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
                        <td className={`text-right font-semibold ${site.emphasis ? "text-[#1b3b82]" : "text-[#141413]"}`}>
                          {site.count} 人
                        </td>
                        <td className="text-right pr-5 text-[#57534e]">{site.share}</td>
                        <td className="text-[#292524]">{site.role}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </ReportTableFrame>
              <p className="text-xs text-[#57534e] leading-relaxed tabular-nums">
                注：Q1–Q3 已清退外包 133 人（131➔121➔100➔0）与远程 84 人（19➔0）；26 Q4（288 人）为收口目标，实际期末编制【待补充】。
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
