import React from "react";
import { ReportSubmoduleHeader, ReportTableFrame } from "../../ReportSections";
import { highlightNumbers } from "./utils";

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
  category: string;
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
  { period: "26 Q4(目标)", site: 288, outsource: 0, remote: 0, total: 288, isTarget: true },
];

export const PersonnelDistribution: React.FC = () => {
  const orgDirections: OrgDirection[] = [
    {
      index: "01",
      title: "人员优化",
      category: "降本增效",
      rows: [
        { label: "远程人员", before: "84 人", after: "0 人", note: "累计清退", emphasis: true },
        { label: "外包人员", before: "133 人", after: "0 人", note: "累计清退", emphasis: true },
        { label: "总编制", before: "524 人", after: "356 人", note: "-32.1%" },
      ],
    },
    {
      index: "02",
      title: "考核优化",
      category: "降本增效",
      rows: [
        { label: "考核方式", before: "单人考核", after: "按组竞争", emphasis: true },
        { label: "竞争机制", after: "按组排名与末位淘汰" },
        { label: "人均月审单", before: "9,542 单", after: "17,361 单", note: "+81.9%", emphasis: true },
      ],
    },
    {
      index: "03",
      title: "场地优化",
      category: "合规安全",
      rows: [
        { label: "职场结构", after: "S / D / F / T 四职场分工" },
        { label: "人力配置", after: "按承载力动态调配" },
        { label: "属地风险", after: "多点分散，降低单点风险" },
      ],
    },
    {
      index: "04",
      title: "流程优化",
      category: "合规安全",
      rows: [
        { label: "线下群聊", before: "20+ 群", after: "全面关停", emphasis: true },
        { label: "高敏流转", before: "群聊核对", after: "11 项全入工单" },
        { label: "无效咨询", after: "减少 15%–30%", note: "去掉重复核对" },
      ],
    },
  ];

  const workplaceBreakdown = [
    { name: "S 职场", count: 211, share: "59.3%", width: "59.27%", color: "bg-[#1b3b82]", emphasis: true },
    { name: "D 职场", count: 115, share: "32.3%", width: "32.30%", color: "bg-[#141413]", emphasis: false },
    { name: "F 职场", count: 24, share: "6.7%", width: "6.74%", color: "bg-[#78716c]", emphasis: false },
    { name: "T 职场", count: 6, share: "1.7%", width: "1.69%", color: "bg-[#cfcbc2]", emphasis: false },
  ];

  return (
    <div className="report-chapter-content">
      <div
        id="section-1.1"
        className="scroll-mt-14 flex flex-col gap-7"
      >
        {/* 1. 总览指标条 */}
        <div className="bg-[#f3f1ec] px-6 py-5 sm:px-8 sm:py-6 space-y-3.5">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-x-10 gap-y-4 items-start tabular-nums">
            <div className="space-y-1.5">
              <div className="text-xs font-semibold tracking-wider text-[#57534e]">
                全年编制收缩路径
              </div>
              <div className="flex flex-wrap items-baseline gap-2">
                <span className="text-2xl sm:text-[28px] font-bold text-[#78716c]">524</span>
                <span className="text-sm text-[#78716c]">➔</span>
                <span className="text-3xl sm:text-[34px] font-bold text-[#1b3b82] tracking-tight leading-none">
                  356
                </span>
                <span className="text-sm font-semibold text-[#141413]">人(现)</span>
                <span className="text-xs text-[#78716c]">➔ 目标 288</span>
              </div>
            </div>

            <div className="space-y-1">
              <div className="text-xs font-medium text-[#57534e]">外包与远程（累计清退）</div>
              <div className="text-2xl sm:text-[28px] font-bold text-[#141413] leading-none">0 人</div>
              <div className="text-xs text-[#57534e] pt-0.5">累计清退外包 133 人 · 远程 84 人</div>
            </div>

            <div className="space-y-1">
              <div className="text-xs font-medium text-[#57534e]">人均月审单</div>
              <div className="text-2xl sm:text-[28px] font-bold text-[#1b3b82] leading-none">+81.9%</div>
              <div className="text-xs text-[#57534e] pt-0.5">9,542 ➔ 17,361 单（按组竞争拉动）</div>
            </div>
          </div>

          <p className="text-[13px] sm:text-[13.5px] text-[#57534e] leading-relaxed border-t border-[#e5e2da] pt-3 tabular-nums">
            {highlightNumbers(
              "口径说明：年初编制峰值为 524 人（截至当前已净压降 -32.1% 至 356 人）；下表季度趋势以 26 Q1 在岗均值 515 人为起点。"
            )}
          </p>
        </div>

        {/* 2. 四维变革台账：用编辑横线排版替代 4 个卡片框 */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 border-t-[1.5px] border-t-[#141413] border-b border-b-[#e5e2da] divide-y md:divide-y-0 md:divide-x divide-[#e5e2da]">
          {orgDirections.map((dir) => (
            <div
              key={dir.index}
              className="py-5 md:px-5 first:md:pl-0 last:md:pr-0 flex flex-col justify-between gap-4"
            >
              <div className="flex items-baseline justify-between gap-2">
                <div className="font-bold text-[#141413] text-[16px] tabular-nums">
                  <span className="text-[#1b3b82] font-semibold text-xs mr-1.5">{dir.index}</span>
                  {dir.title}
                </div>
                <span className="text-xs font-medium text-[#78716c] shrink-0">
                  {dir.category}
                </span>
              </div>

              <div className="flex-1 flex flex-col justify-between gap-3">
                {dir.rows.map((row) => (
                  <div key={row.label} className="space-y-0.5 tabular-nums">
                    <div className="text-xs font-medium text-[#57534e]">{row.label}</div>
                    <div className="flex flex-wrap items-baseline gap-x-1.5 text-[14px] leading-snug">
                      {row.before && (
                        <>
                          <span className="text-[#57534e] font-medium">{row.before}</span>
                          <span className="text-[#78716c] text-xs">➔</span>
                        </>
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

        {/* 3. 下部：编制结构季度演进表格 + 当前四职场分布（等宽双栏） */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-7 items-stretch">
          <div className="flex flex-col gap-3 min-w-0">
            <ReportSubmoduleHeader
              title="人员变化"
            />

            <div className="flex-1 flex flex-col justify-between gap-3">
              <ReportTableFrame>
                <table className="report-standard-table report-standard-table--compact w-full text-left border-collapse min-w-[420px] tabular-nums">
                  <thead>
                    <tr>
                      <th className="w-[24%]">阶段</th>
                      <th className="w-[19%] text-right">场地全职</th>
                      <th className="w-[19%] text-right">外包人员</th>
                      <th className="w-[19%] text-right">远程人员</th>
                      <th className="w-[19%] text-right">总编制</th>
                    </tr>
                  </thead>
                  <tbody>
                    {headcountTrendData.map((row) => (
                      <tr
                        key={row.period}
                        className={row.isCurrent ? "bg-[#f3f1ec]/70" : undefined}
                      >
                        <td
                          className={`font-semibold whitespace-nowrap ${
                            row.isTarget
                              ? "text-[#1b3b82]"
                              : row.isCurrent
                                ? "text-[#141413]"
                                : "text-[#292524]"
                          }`}
                        >
                          {row.period}
                        </td>
                        <td className="text-right font-medium text-[#141413]">
                          {row.site}
                        </td>
                        <td
                          className={`text-right ${
                            row.outsource === 0 ? "text-[#78716c]" : "text-[#292524]"
                          }`}
                        >
                          {row.outsource}
                        </td>
                        <td
                          className={`text-right ${
                            row.remote === 0 ? "text-[#78716c]" : "text-[#292524]"
                          }`}
                        >
                          {row.remote}
                        </td>
                        <td
                          className={`text-right font-bold ${
                            row.isTarget
                              ? "text-[#1b3b82]"
                              : row.isCurrent
                                ? "text-[#141413]"
                                : "text-[#292524]"
                          }`}
                        >
                          {row.total}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </ReportTableFrame>

              <p className="text-xs text-[#57534e] leading-relaxed tabular-nums">
                注：外包与远程全部清零，在岗架构转为全职集中办公；26 Q4（288 人）为依托云盾提效后的编制收口目标，实际期末编制【待补充】。
              </p>
            </div>
          </div>

          <div className="flex flex-col gap-3 min-w-0">
            <ReportSubmoduleHeader
              title="人员分布"
            />

            <div className="flex-1 bg-[#f3f1ec] p-6 flex flex-col justify-between gap-6">
              <div className="space-y-2.5">
                <div className="flex items-baseline justify-between text-xs text-[#57534e]">
                  <span>多点集中与分散比例</span>
                  <span className="font-semibold text-[#1b3b82] tabular-nums">S+D 占 91.6%</span>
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

              <div className="grid grid-cols-2 gap-x-6 gap-y-5">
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

              <p className="text-xs text-[#57534e] leading-relaxed">
                S/D 承担主力审核并按组竞争，F/T 作为异地备援降低属地单点风险。
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
