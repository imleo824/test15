import React from "react";
import { ReportSectionHeader } from "../../ReportSections";
import { highlightNumbers } from "./utils";

export const FuturePlansSection: React.FC = () => {
  const recentPlans: {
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
        "外包已清零（现 356 人），支撑 26 Q4 编制降至 288 人；系统直出向 75% 上限推进。",
      highlights: [
        {
          title: "规则按周校准",
          desc: "结合拦截与抽查案例[[按周校准]]特征与权重，保持策略有效。",
        },
        {
          title: "推高系统自动占比",
          desc: "守住 25% 人工复核底线，调优阈值逼近 75% [[系统上限]]。",
        },
      ],
    },
    {
      index: "02",
      title: "落地代理云盾",
      status: "线上问题处理中",
      targetClosure:
        "解决上线初期线上问题，全面推开动态随机派单防范廉洁风险。",
      highlights: [
        {
          title: "代理云盾体系",
          desc: "梳理[[代理专属特征集]]，将佣金审核与质量分数并入同一规则；正处理上线初期线上问题。",
        },
        {
          title: "动态随机派单",
          desc: "全面落实[[动态随机派单]]，杜绝审核员与代理固定对接风险。",
        },
      ],
    },
  ];

  return (
    <div id="section-future-plans" className="report-chapter-content">
      {/* 6.1 近期重点：双线并排对照 */}
      <div className="report-module-stack">
        <ReportSectionHeader
          title="6.1 近期重点：会员深化与代理落地"
          rightContent={
            <a
              href="#section-0.1-concept-3"
              className="text-xs sm:text-sm font-medium text-[#1b3b82] hover:underline underline-offset-4 whitespace-nowrap"
            >
              长期底层理念详见 0.1 理念 03 ↗
            </a>
          }
        />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
          {recentPlans.map((plan) => (
            <div
              key={plan.index}
              className="bg-[#f3f1ec] px-6 sm:px-7 py-6 flex flex-col justify-between gap-5"
            >
              <div className="space-y-5">
                <div className="flex flex-wrap items-baseline justify-between gap-3 border-b border-[#e5e2da] pb-3">
                  <h4 className="text-[19px] sm:text-[21px] font-semibold text-[#141413] tracking-tight tabular-nums">
                    <span className="text-[#78716c] font-medium text-base mr-2">{plan.index}</span>
                    {plan.title}
                  </h4>
                  <div
                    className={`text-[13.5px] ${
                      plan.index === "01"
                        ? "font-semibold text-[#1b3b82]"
                        : "font-medium text-[#57534e]"
                    }`}
                  >
                    {plan.status}
                  </div>
                </div>

                <div className="space-y-4">
                  {plan.highlights.map((item) => (
                    <div key={item.title} className="space-y-1">
                      <div className="text-[15px] font-semibold text-[#141413]">
                        {item.title}
                      </div>
                      <p className="text-[14px] sm:text-[14.5px] text-[#292524] leading-[1.72]">
                        {highlightNumbers(item.desc)}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-3 border-t border-[#e5e2da] space-y-1">
                <div className="text-[12.5px] font-semibold text-[#57534e]">预期结果</div>
                <p className="text-[14px] sm:text-[14.5px] text-[#141413] font-medium leading-[1.72] tabular-nums">
                  {highlightNumbers(plan.targetClosure)}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 6.2 Q4 目标收口与全篇闭环 */}
      <div className="report-module-stack">
        <ReportSectionHeader
          title="6.2 Q4 目标收口与全篇闭环"
          rightContent={
            <a
              href="#section-0.2"
              className="text-xs sm:text-sm font-medium text-[#1b3b82] hover:underline underline-offset-4 whitespace-nowrap"
            >
              回扣 0.2 年度核心目标 ↗
            </a>
          }
        />

        <div className="border-t border-b border-[#e5e2da] grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-[#e5e2da] tabular-nums">
          <div className="py-5 md:pr-6 space-y-1.5">
            <div className="text-[12.5px] font-semibold text-[#57534e]">组织编制收口</div>
            <div className="text-[20px] sm:text-[22px] font-bold text-[#141413] tracking-tight">
              524 ➔ 356 ➔ 288 人
            </div>
            <p className="text-[13.5px] text-[#292524] leading-[1.7]">
              外包全清零后依托云盾继续净压降，Q4 达成较年初 -45.0% 编制目标，人均月审单稳居高位。
            </p>
          </div>

          <div className="py-5 md:px-6 space-y-1.5">
            <div className="text-[12.5px] font-semibold text-[#1b3b82]">系统直出逼近上限</div>
            <div className="text-[20px] sm:text-[22px] font-bold text-[#1b3b82] tracking-tight">
              50.0% ➔ 65.0% ➔ 75.0%
            </div>
            <p className="text-[13.5px] text-[#292524] leading-[1.7]">
              规则按周校准与阈值调优并行，守住 25% 人工复核底线，误拦截率持续控在 &lt; 0.1%。
            </p>
          </div>

          <div className="py-5 md:pl-6 space-y-1.5">
            <div className="text-[12.5px] font-semibold text-[#57534e]">代理风控全量闭环</div>
            <div className="text-[20px] sm:text-[22px] font-bold text-[#141413] tracking-tight">
              代理云盾 + 随机派单
            </div>
            <p className="text-[13.5px] text-[#292524] leading-[1.7]">
              优先解决上线初期线上问题，并全面落地动态随机派单，彻底消除固定对接廉洁风险。
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
