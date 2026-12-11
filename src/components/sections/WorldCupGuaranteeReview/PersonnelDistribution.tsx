import React from "react";
import { SummaryBox, highlightNumbers } from "./utils";
import {
  ReportKeyMetrics,
  ReportSectionHeader,
  ReportSubmoduleHeader,
  ReportTableFrame,
} from "../../ReportSections";

export const PersonnelDistribution: React.FC = () => {
  const policyGroups = [
    {
      category: "降本增效",
      items: [
        { index: "01", title: "人员优化", content: "系统自动审单替代人工，清退外包并精简总部人员。" },
        { index: "02", title: "考核优化", content: "按量化质量与效率指标末位淘汰，提升人均产值。" },
      ],
    },
    {
      category: "合规安全",
      items: [
        { index: "03", title: "场地优化", content: "结合职场承载力动态调配，分散属地集中度风险。" },
        { index: "04", title: "流程优化", content: "取消跨部门重复核对，压缩流转并落实安全合规。" },
      ],
    },
  ];

  return (
    <div className="report-chapter-content">
      {/* 1.1 组织优化：非对称 12 列（左 4 列导语，右 8 列分两组列表） */}
      <div className="report-module-stack">
        <ReportSectionHeader title="1.1 组织优化" />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-y-6 lg:gap-x-12 items-start pt-1">
          <div className="lg:col-span-4">
            <SummaryBox
              variant="module"
              lead="围绕[[人效提升与安全合规]]双主线：强化系统自动审单，持续压减人力规模并重构职场配置。"
            />
          </div>

          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-x-10 gap-y-6">
            {policyGroups.map((group, gIdx) => (
              <div
                key={group.category}
                className={`border-t-[1.5px] pt-3 ${
                  gIdx === 0 ? "border-t-[#141413]" : "border-t-[#1b3b82]"
                }`}
              >
                <div className={`text-sm font-semibold pb-2 ${gIdx === 0 ? "text-[#141413]" : "text-[#1b3b82]"}`}>
                  {group.category}
                </div>
                <div className="divide-y divide-[#edeae2]">
                  {group.items.map((item) => (
                    <div key={item.index} className="py-3 space-y-1">
                      <div className="font-bold text-[#141413] text-base tabular-nums">
                        <span className="text-[#1b3b82] mr-1.5">{item.index}</span>
                        {item.title}
                      </div>
                      <p className="text-sm sm:text-[15.5px] text-[#292524] leading-relaxed">
                        {item.content}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* 1.2 人员分布 */}
      <div className="report-module-stack">
        <ReportSectionHeader title="1.2 人员分布" />

        <SummaryBox
          variant="module"
          lead="远程（原 84 人）已于 26 Q2 清退、外包（原 133 人）现已[[全部清退为 0 人 0 订单]]并收回后台权限、IP 白名单、虚拟机及办公设备；场地现有 [[356 人]]（已净减 168 人 / -32.1%），26 Q4 目标压降至 [[288 人]]（-45.0%）。"
        />

        <div className="report-subsection-stack">
          <div className="report-module-stack">
            <ReportSubmoduleHeader
              title="人员趋势"
              rightContent={<span className="tabular-nums">2025 Q4 ➔ 当前 ➔ 2026 Q4（规划） · 单位：人</span>}
            />

            <ReportTableFrame>
              <table className="report-standard-table w-full text-left border-collapse min-w-[720px]">
                <thead>
                  <tr>
                    <th className="text-left">类型</th>
                    <th className="text-right text-[#57534e] font-medium tabular-nums">25 Q4</th>
                    <th className="text-right text-[#57534e] font-medium tabular-nums">26 Q1</th>
                    <th className="text-right text-[#57534e] font-medium tabular-nums">26 Q2</th>
                    <th className="text-right text-[#57534e] font-medium tabular-nums">26 Q3</th>
                    <th className="text-right text-[#1b3b82] font-semibold tabular-nums">当前</th>
                    <th className="text-right text-[#141413] font-semibold tabular-nums">26 Q4（规划）</th>
                    <th className="text-right">规划变动幅度</th>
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
                    <td className="align-middle text-right font-semibold text-[#141413]">0</td>
                    <td className="align-middle text-right font-semibold text-[#141413]">-100%</td>
                  </tr>
                  <tr>
                    <td className="align-middle font-semibold text-[#141413]">远程</td>
                    <td className="align-middle text-right text-[#57534e]">84</td>
                    <td className="align-middle text-right text-[#57534e]">19</td>
                    <td className="align-middle text-right font-semibold text-[#141413]">0</td>
                    <td className="align-middle text-right text-[#57534e]">0</td>
                    <td className="align-middle text-right font-semibold text-[#141413]">0</td>
                    <td className="align-middle text-right text-[#57534e]">0</td>
                    <td className="align-middle text-right font-semibold text-[#141413]">-100%</td>
                  </tr>
                  <tr>
                    <td className="align-middle font-semibold text-[#141413]">场地</td>
                    <td className="align-middle text-right text-[#57534e]">307</td>
                    <td className="align-middle text-right text-[#57534e]">365</td>
                    <td className="align-middle text-right text-[#57534e]">366</td>
                    <td className="align-middle text-right text-[#57534e]">356</td>
                    <td className="align-middle text-right font-semibold text-[#141413]">356</td>
                    <td className="align-middle text-right font-semibold text-[#141413]">288</td>
                    <td className="align-middle text-right">
                      <span className="text-[#141413] font-semibold">-19.1%</span>
                      <span className="text-sm text-[#57534e] ml-1">(较当前 356)</span>
                    </td>
                  </tr>
                </tbody>
                <tfoot className="font-semibold border-t-[1.5px] border-t-[#141413] text-[#141413] tabular-nums">
                  <tr>
                    <td className="align-middle font-semibold text-[#141413] text-base py-3">编制总计</td>
                    <td className="align-middle text-right text-[#141413] text-base py-3">524</td>
                    <td className="align-middle text-right text-[#141413] text-base py-3">515</td>
                    <td className="align-middle text-right text-[#141413] text-base py-3">487</td>
                    <td className="align-middle text-right text-[#141413] text-base py-3">456</td>
                    <td className="align-middle font-bold text-right text-[#1b3b82] text-base py-3">356</td>
                    <td className="align-middle text-right text-[#141413] text-base py-3">288</td>
                    <td className="align-middle text-right py-3">
                      <div className="flex flex-col items-end leading-snug gap-0.5">
                        <span className="text-[#1b3b82] font-bold text-base">-45.0% (-236人)</span>
                        <span className="text-sm text-[#57534e] font-normal">当前已压降 -32.1% (-168人)</span>
                      </div>
                    </td>
                  </tr>
                </tfoot>
              </table>
            </ReportTableFrame>
          </div>

          <div className="report-module-stack">
            <ReportSubmoduleHeader
              title="当前分布情况"
              rightContent={
                <span className="tabular-nums">
                  总计：<span className="font-semibold text-[#141413]">356 人</span> · 单位：人
                </span>
              }
            />

            <div className="space-y-2.5 pt-1">
              <div className="flex w-full h-2 overflow-hidden bg-[#edeae2]">
                <div style={{ width: "59.27%" }} className="bg-[#1b3b82]" title="S 职场 211 人 (59.3%)" />
                <div style={{ width: "32.30%" }} className="bg-[#141413]" title="D 职场 115 人 (32.3%)" />
                <div style={{ width: "6.74%" }} className="bg-[#78716c]" title="F 职场 24 人 (6.7%)" />
                <div style={{ width: "1.69%" }} className="bg-[#cfcbc2]" title="T 职场 6 人 (1.7%)" />
              </div>
              <div className="flex flex-wrap items-center gap-x-6 gap-y-1.5 text-sm text-[#57534e] tabular-nums">
                <span className="inline-flex items-center gap-2">
                  <span className="w-2.5 h-2.5 bg-[#1b3b82] shrink-0" />
                  <strong className="font-semibold text-[#141413]">S 职场</strong> 59.3%
                </span>
                <span className="inline-flex items-center gap-2">
                  <span className="w-2.5 h-2.5 bg-[#141413] shrink-0" />
                  <strong className="font-semibold text-[#141413]">D 职场</strong> 32.3%
                </span>
                <span className="inline-flex items-center gap-2">
                  <span className="w-2.5 h-2.5 bg-[#78716c] shrink-0" />
                  <strong className="font-semibold text-[#141413]">F 职场</strong> 6.7%
                </span>
                <span className="inline-flex items-center gap-2">
                  <span className="w-2.5 h-2.5 bg-[#cfcbc2] shrink-0" />
                  T 职场 1.7%
                </span>
                <span className="text-[#78716c]">外包 0% · 远程 0%</span>
              </div>
            </div>

            <ReportKeyMetrics
              columns={6}
              items={[
                { label: "T 职场", value: "6" },
                { label: "D 职场", value: "115" },
                { label: "S 职场", value: "211", emphasis: true },
                { label: "F 职场", value: "24" },
                { label: "远程", value: "0", muted: true },
                { label: "外包", value: "0", muted: true },
              ]}
            />
          </div>
        </div>
      </div>
    </div>
  );
};
