import React from "react";
import { ReportTableFrame } from "../../ReportSections";
import { SummaryBox, highlightNumbers } from "./utils";

export const FuturePlansSection: React.FC = () => {
  const plans: {
    index: string;
    title: string;
    status: string;
    targetClosure: string;
    highlights: { title: string; desc: string }[];
  }[] = [
    {
      index: "01",
      title: "优化会员云盾",
      status: "持续优化",
      targetClosure: "支撑 26 Q4 编制压降至 288 人（较 Q3 456 人净减 168 人）· 系统稳步向 75% 安全边界靠拢",
      highlights: [
        {
          title: "规则按周校准",
          desc: "结合实战拦截与复盘样本，[[按周动态校准]]特征与规则权重，保持策略有效性。",
        },
        {
          title: "稳步提升系统占比",
          desc: "在保持 25% 人工复核边界的前提下持续调优阈值，稳步向 75% [[安全边界]]靠拢。",
        },
      ],
    },
    {
      index: "02",
      title: "落地代理云盾",
      status: "线上问题处理中",
      targetClosure: "解决代理云盾上线初期线上问题 · 代理审核全面落实动态随机派单防廉洁风险",
      highlights: [
        {
          title: "代理云盾体系",
          desc: "构建[[专属风控特征集]]，整合**佣金审核**与**质量分数**两项模块；当前正处理上线初期的线上问题。",
        },
        {
          title: "动态随机派单",
          desc: "审核全面落实[[动态随机派单]]，避免审核员与代理固定对接带来的合规风险。",
        },
      ],
    },
  ];

  return (
    <div id="section-future-plans" className="report-chapter-content">
      <div className="report-module-stack">
        {/* 6.0 章节核心要点 */}
        <SummaryBox
          variant="chapter"
          lead={highlightNumbers(
            "下阶段围绕 **优化会员云盾**（按周校准向 [[75%]] 靠拢，承接 26 Q4 编制压降至 [[288 人]]）与 **落地代理云盾**（解决上线初期问题并全面实行[[动态随机派单]]防廉洁风险）两条主线推进；因跨站关联占比较高，策略准确判定高度依赖全量基础数据的覆盖范围、准确性、稳定性与时效性支撑。"
          )}
        />

        <ReportTableFrame>
          <table className="report-standard-table w-full text-left border-collapse min-w-[780px]">
            <thead>
              <tr className="border-b border-slate-300 bg-slate-50 text-slate-950 font-semibold text-sm sm:text-base">
                <th className="py-3.5 px-4 w-[17%]">工作主线</th>
                <th className="py-3.5 px-4 w-[14%] text-center">当前状态</th>
                <th className="py-3.5 px-4 w-[16%]">重点举措</th>
                <th className="py-3.5 px-4 w-[31%]">具体推进内容</th>
                <th className="py-3.5 px-4 w-[22%]">目标衔接与预期成效</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 bg-white text-sm sm:text-base tabular-nums">
              {plans.map((plan) =>
                plan.highlights.map((item, idx) => (
                  <tr key={`${plan.index}-${idx}`}>
                    {idx === 0 && (
                      <td
                        rowSpan={plan.highlights.length}
                        className="py-4 px-4 font-semibold text-slate-950 text-base sm:text-[17px] align-top border-r border-slate-200 bg-slate-50/40"
                      >
                        <span className="text-[#1e40af] mr-1.5">{plan.index}</span>
                        {plan.title}
                      </td>
                    )}
                    {idx === 0 && (
                      <td
                        rowSpan={plan.highlights.length}
                        className={`py-4 px-4 text-center align-top border-r border-slate-200 whitespace-nowrap ${
                          plan.index === "01"
                            ? "font-semibold text-[#1e40af]"
                            : "font-medium text-slate-700"
                        }`}
                      >
                        {plan.status}
                      </td>
                    )}
                    <td className="py-4 px-4 font-semibold text-slate-950 align-top">
                      {item.title}
                    </td>
                    <td className="py-4 px-4 text-slate-700 leading-relaxed align-top">
                      {highlightNumbers(item.desc)}
                    </td>
                    {idx === 0 && (
                      <td
                        rowSpan={plan.highlights.length}
                        className="py-4 px-4 text-slate-800 leading-relaxed align-top border-l border-slate-200 bg-slate-50/30 font-medium"
                      >
                        {highlightNumbers(plan.targetClosure)}
                      </td>
                    )}
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </ReportTableFrame>
      </div>
    </div>
  );
};
