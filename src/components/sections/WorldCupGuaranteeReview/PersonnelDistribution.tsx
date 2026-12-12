import React from "react";
import { ReportSubmoduleHeader, ReportTableFrame } from "../../ReportSections";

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
  accent: boolean;
  rows: OrgMetricRow[];
}

export const PersonnelDistribution: React.FC = () => {
  const orgDirections: OrgDirection[] = [
    {
      index: "01",
      title: "人员优化",
      category: "降本增效",
      accent: true,
      rows: [
        { label: "远程人员", before: "84 人", after: "0 人", note: "取消", emphasis: true },
        { label: "外包人员", before: "133 人", after: "0 人", note: "取消", emphasis: true },
        { label: "总编制", before: "524 人", after: "356 人", note: "-32.1%" },
      ],
    },
    {
      index: "02",
      title: "考核优化",
      category: "降本增效",
      accent: true,
      rows: [
        { label: "考核方式", before: "单人考核", after: "按组竞争", emphasis: true },
        { label: "竞争机制", after: "按组比拼 · 末位淘汰" },
        { label: "人均月审单", before: "9,542", after: "17,361 单", note: "+81.9%", emphasis: true },
      ],
    },
    {
      index: "03",
      title: "场地优化",
      category: "合规安全",
      accent: false,
      rows: [
        { label: "职场结构", after: "S / D / F / T 四职场协同" },
        { label: "人力配置", after: "按承载力动态调配" },
        { label: "属地风险", after: "多点分散 · 降低集中度" },
      ],
    },
    {
      index: "04",
      title: "流程优化",
      category: "合规安全",
      accent: false,
      rows: [
        { label: "线下群聊", before: "20+ 群", after: "全面关停", emphasis: true },
        { label: "高敏流转", before: "群聊核对", after: "11 项全入工单" },
        { label: "无效咨询", after: "减少 15%–30%", note: "去重复核对" },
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
    <div className="report-subsection-stack">
      {/* 组织升级四维核心变化：指标 ➔ 量化/定性结果，去除冗余陈述 */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-7 gap-y-5 border-b border-b-[#cfcbc2] pb-5">
        {orgDirections.map((dir) => (
          <div
            key={dir.index}
            className={`border-t-[2px] pt-3 flex flex-col gap-2 ${
              dir.accent ? "border-t-[#1b3b82]" : "border-t-[#141413]"
            }`}
          >
            <div className="flex items-baseline justify-between gap-2 pb-1">
              <div className="font-bold text-[#141413] text-base tabular-nums">
                <span className="text-[#1b3b82] mr-1.5">{dir.index}</span>
                {dir.title}
              </div>
              <span
                className={`text-xs font-semibold shrink-0 ${
                  dir.accent ? "text-[#1b3b82]" : "text-[#57534e]"
                }`}
              >
                {dir.category}
              </span>
            </div>

            <div className="divide-y divide-[#edeae2] border-t border-[#e5e2da]">
              {dir.rows.map((row) => (
                <div key={row.label} className="py-2.5 space-y-0.5 tabular-nums">
                  <div className="text-xs font-medium text-[#57534e]">{row.label}</div>
                  <div className="flex flex-wrap items-baseline gap-x-1.5 text-[15px] leading-snug">
                    {row.before && (
                      <>
                        <span className="text-[#57534e] font-medium">{row.before}</span>
                        <span className="text-[#78716c] text-xs">➔</span>
                      </>
                    )}
                    <span
                      className={`font-bold ${
                        row.emphasis ? "text-[#1b3b82]" : "text-[#141413]"
                      }`}
                    >
                      {row.after}
                    </span>
                    {row.note && (
                      <span className="text-xs font-semibold text-[#57534e]">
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

      {/* 编制趋势 */}
      <div className="report-module-stack">
        <ReportSubmoduleHeader
          title="编制趋势"
          rightContent={<span className="tabular-nums">2025 Q4 ➔ 当前 · 单位：人</span>}
        />

        <ReportTableFrame>
          <table className="report-standard-table w-full text-left border-collapse min-w-[640px]">
            <thead>
              <tr>
                <th className="text-left">类型</th>
                <th className="text-right text-[#57534e] font-medium tabular-nums">25 Q4</th>
                <th className="text-right text-[#57534e] font-medium tabular-nums">26 Q1</th>
                <th className="text-right text-[#57534e] font-medium tabular-nums">26 Q2</th>
                <th className="text-right text-[#57534e] font-medium tabular-nums">26 Q3</th>
                <th className="text-right text-[#1b3b82] font-semibold tabular-nums">当前</th>
                <th className="text-right">较 25 Q4 变动</th>
              </tr>
            </thead>
            <tbody className="tabular-nums">
              <tr>
                <td className="align-middle font-semibold text-[#141413]">外包</td>
                <td className="align-middle text-right text-[#57534e]">133</td>
                <td className="align-middle text-right text-[#57534e]">131</td>
                <td className="align-middle text-right text-[#57534e]">121</td>
                <td className="align-middle text-right text-[#57534e]">100</td>
                <td className="align-middle text-right font-bold text-[#1b3b82]">0</td>
                <td className="align-middle text-right font-semibold text-[#141413]">-100%（-133人）</td>
              </tr>
              <tr>
                <td className="align-middle font-semibold text-[#141413]">远程</td>
                <td className="align-middle text-right text-[#57534e]">84</td>
                <td className="align-middle text-right text-[#57534e]">19</td>
                <td className="align-middle text-right font-semibold text-[#141413]">0</td>
                <td className="align-middle text-right text-[#57534e]">0</td>
                <td className="align-middle text-right font-semibold text-[#141413]">0</td>
                <td className="align-middle text-right font-semibold text-[#141413]">-100%（-84人）</td>
              </tr>
              <tr>
                <td className="align-middle font-semibold text-[#141413]">场地</td>
                <td className="align-middle text-right text-[#57534e]">307</td>
                <td className="align-middle text-right text-[#57534e]">365</td>
                <td className="align-middle text-right text-[#57534e]">366</td>
                <td className="align-middle text-right text-[#57534e]">356</td>
                <td className="align-middle text-right font-semibold text-[#141413]">356</td>
                <td className="align-middle text-right">
                  <span className="text-[#141413] font-semibold">+16.0%（+49人）</span>
                </td>
              </tr>
            </tbody>
            <tfoot className="font-semibold border-t-[1.5px] border-t-[#141413] text-[#141413] tabular-nums">
              <tr>
                <td className="align-middle font-semibold text-[#141413] text-[15px] py-2.5 pl-0">编制总计</td>
                <td className="align-middle text-right text-[#141413] text-[15px] py-2.5">524</td>
                <td className="align-middle text-right text-[#141413] text-[15px] py-2.5">515</td>
                <td className="align-middle text-right text-[#141413] text-[15px] py-2.5">487</td>
                <td className="align-middle text-right text-[#141413] text-[15px] py-2.5">456</td>
                <td className="align-middle font-bold text-right text-[#1b3b82] text-[15px] py-2.5">356</td>
                <td className="align-middle text-right py-2.5 pr-0">
                  <span className="text-[#1b3b82] font-bold text-[15px]">-32.1%（-168人）</span>
                </td>
              </tr>
            </tfoot>
          </table>
        </ReportTableFrame>
      </div>

      {/* 当前职场分布（比例条与人数合并展示，去除重复指标条） */}
      <div className="report-module-stack">
        <ReportSubmoduleHeader
          title="当前职场分布"
          rightContent={
            <span className="tabular-nums">
              在岗合计 <span className="font-semibold text-[#141413]">356 人</span> · 远程 0 · 外包 0
            </span>
          }
        />

        <div className="border-b border-[#cfcbc2] pb-4 space-y-3.5 pt-0.5">
          <div className="flex w-full h-2 overflow-hidden bg-[#edeae2]">
            {workplaceBreakdown.map((site) => (
              <div
                key={site.name}
                style={{ width: site.width }}
                className={site.color}
                title={`${site.name} ${site.count} 人 (${site.share})`}
              />
            ))}
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-3 items-baseline">
            {workplaceBreakdown.map((site) => (
              <div key={site.name} className="flex items-baseline justify-between gap-2 border-t border-[#edeae2] pt-2.5">
                <span className="inline-flex items-center gap-2 text-sm font-semibold text-[#141413]">
                  <span className={`w-2.5 h-2.5 shrink-0 ${site.color}`} />
                  {site.name}
                </span>
                <span className="tabular-nums flex items-baseline gap-1.5">
                  <strong className={`text-lg font-bold ${site.emphasis ? "text-[#1b3b82]" : "text-[#141413]"}`}>
                    {site.count}
                  </strong>
                  <span className="text-xs text-[#57534e]">人 · {site.share}</span>
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
