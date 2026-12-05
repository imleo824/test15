import React from "react";
import { SummaryBox, highlightNumbers } from "./utils";
import {
  ReportKeyMetrics,
  ReportSectionHeader,
  ReportSubmoduleHeader,
  ReportTableFrame,
} from "../../ReportSections";

export const PersonnelDistribution: React.FC = () => {
  const policyItems = [
    {
      index: "01",
      title: "人员优化",
      category: "降本增效",
      content: "以[[系统自动审单]]替代人工，压降外包及总部人员，提升人效与时效。",
    },
    {
      index: "02",
      title: "考核优化",
      category: "降本增效",
      content: "落实量化考核与[[末位淘汰]]机制，精简低效人员，提高团队人均效能。",
    },
    {
      index: "03",
      title: "场地优化",
      category: "合规安全",
      content: "结合各职场承载力动态调配，分散集中度以控制[[属地合规风险]]。",
    },
    {
      index: "04",
      title: "流程优化",
      category: "合规安全",
      content: "精简跨部门[[冗余流转节点]]，缩短协同流程，落实安全合规要求。",
    },
  ];

  return (
    <div className="report-chapter-content">
      {/* 1.1 组织优化举措 */}
      <div className="report-module-stack">
        <ReportSectionHeader title="1.1 组织优化" />

        <SummaryBox
          variant="module"
          lead="聚焦[[人效提升与合规安全]]：强化系统策略职能，压降人工审核规模，持续优化各职场人员与场地配置。"
        />

        <ReportTableFrame>
          <table className="report-standard-table w-full text-left border-collapse min-w-[640px]">
            <thead>
              <tr>
                <th className="w-[22%]">优化维度</th>
                <th className="w-[18%]">目标导向</th>
                <th className="w-[60%]">核心举措</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-slate-200">
              {policyItems.map((item) => (
                <tr key={item.index}>
                  <td className="font-semibold text-slate-950 tabular-nums align-top">
                    <span className="text-[#1e40af] mr-1.5">{item.index}</span>
                    {item.title}
                  </td>
                  <td className="font-medium text-slate-700 align-top">
                    {item.category}
                  </td>
                  <td className="text-slate-700 leading-relaxed align-top">
                    {highlightNumbers(item.content)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </ReportTableFrame>
      </div>

      {/* 1.2 各职场人员分布与变动明细 */}
      <div className="report-module-stack">
        <ReportSectionHeader title="1.2 人员分布" />

        <SummaryBox
          variant="module"
          lead="大盘总编制由 524 人压降至 456 人（净减 68 人，-13.0%），**26 Q4** 清退外包后目标压降至 [[288 人]]（规划累计压降 -45.0% / 净减 236 人）。"
        >
          <p className="text-base sm:text-[17px] text-slate-800 font-normal leading-relaxed">
            {highlightNumbers(
              "其中：远程（原 84 人）已于 [[26 Q2 全部清退]]；外包人力已压减 24.8% 至 100 人、9 月起审单占比降至 1% 以下，26 Q4 清退后同步[[收回后台权限、IP 白名单、虚拟机账号及办公设备]]；场地侧依托绩效考核与系统替代持续精简低效人力。"
            )}
          </p>
        </SummaryBox>

        <div className="report-subsection-stack">
          {/* 第一部分：历年各阶段人员动态优化趋势 */}
          <div className="report-module-stack">
            <ReportSubmoduleHeader
              title={
                <>
                  <span>人员趋势</span>
                  <span className="text-sm sm:text-base font-normal text-slate-600">
                    2025 Q4 ➔ 2026 Q3 (当前) ➔ 2026 Q4 (规划)
                  </span>
                </>
              }
              rightContent={<span className="tabular-nums">单位：人</span>}
            />

            <ReportTableFrame>
              <table className="report-standard-table w-full text-left border-collapse min-w-[680px]">
                <thead>
                  <tr>
                    <th className="text-left">类型</th>
                    <th className="text-right text-slate-600 font-medium tabular-nums">25 Q4</th>
                    <th className="text-right text-slate-600 font-medium tabular-nums">26 Q1</th>
                    <th className="text-right text-slate-600 font-medium tabular-nums">26 Q2</th>
                    <th className="text-right text-slate-950 bg-slate-100/80 font-semibold tabular-nums">
                      26 Q3（当前）
                    </th>
                    <th className="text-right text-slate-900 bg-slate-50 font-semibold tabular-nums">
                      26 Q4（规划）
                    </th>
                    <th className="text-right">规划变动幅度</th>
                  </tr>
                </thead>
                <tbody className="tabular-nums bg-white">
                  <tr>
                    <td className="align-middle font-semibold text-slate-900">外包</td>
                    <td className="align-middle text-right text-slate-600">133</td>
                    <td className="align-middle text-right text-slate-600">131</td>
                    <td className="align-middle text-right text-slate-600">121</td>
                    <td className="align-middle text-right font-semibold text-slate-950 bg-slate-50/70">
                      100
                    </td>
                    <td className="align-middle text-right bg-slate-50/35">
                      <span className="font-semibold text-slate-900">0</span>
                      <span className="text-sm text-slate-600 ml-1">(清零)</span>
                    </td>
                    <td className="align-middle text-right">
                      <span className="text-slate-950 font-semibold">-100%</span>
                      <span className="text-sm text-slate-600 ml-1">(全部清退)</span>
                    </td>
                  </tr>
                  <tr>
                    <td className="align-middle font-semibold text-slate-900">远程</td>
                    <td className="align-middle text-right text-slate-600">84</td>
                    <td className="align-middle text-right text-slate-600">19</td>
                    <td className="align-middle text-right">
                      <span className="font-semibold text-slate-900">0</span>
                      <span className="text-sm text-slate-600 ml-1">(已清零)</span>
                    </td>
                    <td className="align-middle text-right font-semibold text-slate-950 bg-slate-50/70">
                      0
                    </td>
                    <td className="align-middle text-right text-slate-600 bg-slate-50/35">0</td>
                    <td className="align-middle text-right">
                      <span className="text-slate-950 font-semibold">-100%</span>
                      <span className="text-sm text-slate-600 ml-1">(已出清)</span>
                    </td>
                  </tr>
                  <tr>
                    <td className="align-middle font-semibold text-slate-900">场地</td>
                    <td className="align-middle text-right text-slate-600">307</td>
                    <td className="align-middle text-right text-slate-600">365</td>
                    <td className="align-middle text-right text-slate-600">366</td>
                    <td className="align-middle text-right font-semibold text-slate-950 bg-slate-50/70">
                      356
                    </td>
                    <td className="align-middle text-right bg-slate-50/35">
                      <span className="font-semibold text-slate-900">288</span>
                    </td>
                    <td className="align-middle text-right">
                      <span className="text-slate-950 font-semibold">-19.1%</span>
                      <span className="text-sm text-slate-600 ml-1">(较峰值 366 人)</span>
                    </td>
                  </tr>
                </tbody>
                <tfoot className="bg-slate-100/80 font-semibold border-t-[1.5px] border-t-slate-400 text-slate-950 tabular-nums">
                  <tr>
                    <td className="align-middle font-semibold text-slate-950 text-base">
                      编制总计
                    </td>
                    <td className="align-middle text-right text-slate-950 text-base">
                      524
                    </td>
                    <td className="align-middle text-right text-slate-950 text-base">
                      515
                    </td>
                    <td className="align-middle text-right text-slate-950 text-base">
                      487
                    </td>
                    <td className="align-middle font-bold text-right text-[#1e40af] bg-slate-200/55 text-base">
                      456
                    </td>
                    <td className="align-middle text-right text-slate-950 bg-slate-100/80 text-base">
                      288
                    </td>
                    <td className="align-middle text-right">
                      <div className="flex flex-col items-end leading-snug gap-0.5">
                        <span className="text-[#1e40af] font-bold text-base">
                          -45.0% (-236人)
                        </span>
                        <span className="text-sm text-slate-600 font-normal">
                          当前已压降 -13.0% (-68人)
                        </span>
                      </div>
                    </td>
                  </tr>
                </tfoot>
              </table>
            </ReportTableFrame>
          </div>

          {/* 第二部分：各场地属地分布明细 */}
          <div className="report-module-stack">
            <ReportSubmoduleHeader
              title="当前分布情况"
              rightContent={
                <span className="tabular-nums">
                  <span>总计：</span>
                  <span className="font-semibold text-slate-950">456 人</span>
                  <span className="text-slate-400 mx-2">·</span>
                  <span>单位：人</span>
                </span>
              }
            />

            <ReportKeyMetrics
              columns={6}
              items={[
                { label: "T 职场", value: "6" },
                { label: "D 职场", value: "115" },
                { label: "S 职场", value: "211", emphasis: true },
                { label: "F 职场", value: "24" },
                { label: "远程", value: "0", muted: true },
                { label: "外包", value: "100" },
              ]}
            />
          </div>
        </div>
      </div>
    </div>
  );
};
