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
        { label: "竞争机制", after: "按组排名与末位淘汰" },
        { label: "人均月审单", before: "9,542 单", after: "17,361 单", note: "+81.9%", emphasis: true },
      ],
    },
    {
      index: "03",
      title: "场地优化",
      category: "合规安全",
      accent: false,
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
      accent: false,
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
      {/* 1.0 组织升级整体一屏：上部总览指标条 -> 中部四维变革 -> 下部编制趋势与当前职场分布并排 */}
      <div
        id="section-1.1"
        className="scroll-mt-14 lg:min-h-[calc(100svh-180px)] flex flex-col justify-between gap-5 lg:gap-6"
      >
        {/* 1. 总览指标条 */}
        <div className="bg-[#f3f1ec] px-6 py-5 sm:px-8 sm:py-6 space-y-3.5">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-x-10 gap-y-4 items-start tabular-nums">
            <div className="space-y-1.5">
              <div className="text-xs font-semibold tracking-wider text-[#57534e]">
                全年编制收缩与人均提效
              </div>
              <div className="flex items-baseline gap-2.5">
                <span className="text-2xl sm:text-[30px] font-bold text-[#78716c]">524</span>
                <span className="text-base text-[#78716c]">➔</span>
                <span className="text-3xl sm:text-[36px] font-bold text-[#1b3b82] tracking-tight leading-none">
                  356
                </span>
                <span className="text-sm font-semibold text-[#141413]">人</span>
              </div>
            </div>

            <div className="space-y-1">
              <div className="text-xs font-medium text-[#57534e]">外包与远程</div>
              <div className="text-2xl sm:text-[28px] font-bold text-[#141413] leading-none">0 人</div>
              <div className="text-xs text-[#57534e] pt-0.5">217 人全面清退</div>
            </div>

            <div className="space-y-1">
              <div className="text-xs font-medium text-[#57534e]">人均月审单</div>
              <div className="text-2xl sm:text-[28px] font-bold text-[#1b3b82] leading-none">+81.9%</div>
              <div className="text-xs text-[#57534e] pt-0.5">9,542 ➔ 17,361 单</div>
            </div>
          </div>

          <p className="text-[13.5px] sm:text-sm text-[#57534e] leading-relaxed border-t border-[#e5e2da] pt-3">
            总编制净压降 <strong className="text-[#141413]">-32.1%</strong>（Q4 目标 288 人），在岗架构全面转向精干专职化。
          </p>
        </div>

        {/* 2. 四维变革明细 */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-5 items-stretch">
          {orgDirections.map((dir) => (
            <div
              key={dir.index}
              className="bg-[#f3f1ec]/65 p-4.5 sm:p-5 flex flex-col justify-between gap-3.5"
            >
              <div className="flex items-baseline justify-between gap-2 border-b border-[#e5e2da] pb-2.5">
                <div className="font-bold text-[#141413] text-[15.5px] sm:text-base tabular-nums">
                  <span className="text-[#78716c] font-medium text-xs mr-1.5">{dir.index}</span>
                  {dir.title}
                </div>
                <span className="text-xs font-medium text-[#78716c] shrink-0">
                  {dir.category}
                </span>
              </div>

              <div className="flex-1 flex flex-col justify-between gap-2.5">
                {dir.rows.map((row) => (
                  <div key={row.label} className="space-y-0.5 tabular-nums">
                    <div className="text-xs font-medium text-[#57534e]">{row.label}</div>
                    <div className="flex flex-wrap items-baseline gap-x-1.5 text-[14px] sm:text-[14.5px] leading-snug">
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

        {/* 3. 下部并排：编制趋势 + 当前职场分布 */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-7 items-stretch">
          <div className="lg:col-span-7 flex flex-col gap-3">
            <ReportSubmoduleHeader
              title="编制趋势"
              rightContent={<span>单位：人</span>}
            />

            <ReportTableFrame className="flex-1">
              <table className="report-standard-table report-standard-table--compact w-full h-full text-left border-collapse min-w-[460px]">
                <thead>
                  <tr>
                    <th className="text-left">类型</th>
                    <th className="text-right text-[#57534e] font-medium tabular-nums">26 Q1</th>
                    <th className="text-right text-[#57534e] font-medium tabular-nums">26 Q2</th>
                    <th className="text-right text-[#57534e] font-medium tabular-nums">26 Q3</th>
                    <th className="text-right text-[#1b3b82] font-semibold tabular-nums">当前</th>
                    <th className="text-right">较 26 Q1</th>
                  </tr>
                </thead>
                <tbody className="tabular-nums text-[14px]">
                  <tr>
                    <td className="align-middle font-semibold text-[#141413]">外包</td>
                    <td className="align-middle text-right text-[#57534e]">131</td>
                    <td className="align-middle text-right text-[#57534e]">121</td>
                    <td className="align-middle text-right text-[#57534e]">100</td>
                    <td className="align-middle text-right font-bold text-[#1b3b82]">0</td>
                    <td className="align-middle text-right font-semibold text-[#141413]">-100%（-131人）</td>
                  </tr>
                  <tr>
                    <td className="align-middle font-semibold text-[#141413]">远程</td>
                    <td className="align-middle text-right text-[#57534e]">19</td>
                    <td className="align-middle text-right font-semibold text-[#141413]">0</td>
                    <td className="align-middle text-right text-[#57534e]">0</td>
                    <td className="align-middle text-right font-semibold text-[#141413]">0</td>
                    <td className="align-middle text-right font-semibold text-[#141413]">-100%（-19人）</td>
                  </tr>
                  <tr>
                    <td className="align-middle font-semibold text-[#141413]">场地</td>
                    <td className="align-middle text-right text-[#57534e]">365</td>
                    <td className="align-middle text-right text-[#57534e]">366</td>
                    <td className="align-middle text-right text-[#57534e]">356</td>
                    <td className="align-middle text-right font-semibold text-[#141413]">356</td>
                    <td className="align-middle text-right">
                      <span className="text-[#141413] font-semibold">-2.5%（-9人）</span>
                    </td>
                  </tr>
                </tbody>
                <tfoot className="bg-[#f3f1ec] font-semibold text-[#141413] tabular-nums">
                  <tr>
                    <td className="align-middle font-semibold text-[#141413] text-[14.5px] py-2.5 pl-2.5!">编制总计</td>
                    <td className="align-middle text-right text-[#141413] text-[14.5px] py-2.5">515</td>
                    <td className="align-middle text-right text-[#141413] text-[14.5px] py-2.5">487</td>
                    <td className="align-middle text-right text-[#141413] text-[14.5px] py-2.5">456</td>
                    <td className="align-middle font-bold text-right text-[#1b3b82] text-[14.5px] py-2.5">356</td>
                    <td className="align-middle text-right py-2.5 pr-2.5!">
                      <span className="text-[#1b3b82] font-bold text-[14.5px]">-30.9%（-159人）</span>
                    </td>
                  </tr>
                </tfoot>
              </table>
            </ReportTableFrame>
          </div>

          <div className="lg:col-span-5 flex flex-col gap-3">
            <ReportSubmoduleHeader
              title="当前职场分布"
              rightContent={
                <span className="tabular-nums">
                  在岗 <span className="font-semibold text-[#141413]">356 人</span>
                </span>
              }
            />

            <div className="flex-1 bg-[#f3f1ec] p-5 sm:p-6 flex flex-col justify-between gap-5">
              <div className="flex w-full h-3 overflow-hidden bg-[#e5e2da]">
                {workplaceBreakdown.map((site) => (
                  <div
                    key={site.name}
                    style={{ width: site.width }}
                    className={site.color}
                    title={`${site.name} ${site.count} 人 (${site.share})`}
                  />
                ))}
              </div>

              <div className="grid grid-cols-2 gap-x-6 gap-y-4">
                {workplaceBreakdown.map((site) => (
                  <div key={site.name} className="space-y-1">
                    <span className="inline-flex items-center gap-2 text-xs font-medium text-[#57534e]">
                      <span className={`w-2 h-2 shrink-0 ${site.color}`} />
                      {site.name}
                    </span>
                    <div className="tabular-nums flex items-baseline gap-1.5">
                      <strong className={`text-xl font-bold ${site.emphasis ? "text-[#1b3b82]" : "text-[#141413]"}`}>
                        {site.count}
                      </strong>
                      <span className="text-xs text-[#57534e]">人 · {site.share}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
