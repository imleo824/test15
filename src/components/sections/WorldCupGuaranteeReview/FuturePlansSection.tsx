import React from "react";
import { highlightNumbers } from "./utils";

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
      targetClosure:
        "外包已清退为 0（当前 356 人），支撑 26 Q4 编制最终压降至 288 人 · 系统稳步向 75% 安全边界靠拢",
      highlights: [
        {
          title: "规则按周校准",
          desc: "结合实战拦截与抽查案例，[[按周动态校准]]特征与规则权重，保持策略有效性。",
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
      targetClosure:
        "解决代理云盾上线初期线上问题 · 代理审核全面落实动态随机派单防廉洁风险",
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
      {/* 非对称 12 列双行编辑规划表 */}
      <div className="border-t-[2px] border-t-[#141413] border-b border-b-[#cfcbc2] divide-y divide-[#e5e2da]">
        {plans.map((plan) => (
          <div
            key={plan.index}
            className="grid grid-cols-1 lg:grid-cols-12 gap-y-5 lg:gap-x-10 py-6 items-start"
          >
            <div className="lg:col-span-3 space-y-1.5">
              <h3 className="text-xl sm:text-[22px] font-semibold text-[#141413] tracking-tight tabular-nums">
                <span className="text-[#1b3b82] mr-2">{plan.index}</span>
                {plan.title}
              </h3>
              <div
                className={`text-sm ${
                  plan.index === "01"
                    ? "font-semibold text-[#1b3b82]"
                    : "font-medium text-[#57534e]"
                }`}
              >
                {plan.status}
              </div>
            </div>

            <div className="lg:col-span-5 space-y-4">
              {plan.highlights.map((item) => (
                <div key={item.title} className="space-y-1">
                  <div className="text-base font-semibold text-[#141413]">
                    {item.title}
                  </div>
                  <p className="text-sm sm:text-[15.5px] text-[#292524] leading-relaxed">
                    {highlightNumbers(item.desc)}
                  </p>
                </div>
              ))}
            </div>

            <div className="lg:col-span-4 border-t border-[#e5e2da] lg:border-t-0 pt-3 lg:pt-0 space-y-1">
              <div className="text-sm font-semibold text-[#57534e]">预期结果</div>
              <p className="text-sm sm:text-[15.5px] text-[#141413] font-medium leading-relaxed tabular-nums">
                {highlightNumbers(plan.targetClosure)}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
