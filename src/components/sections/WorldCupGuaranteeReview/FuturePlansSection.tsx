import React from "react";
import { ReportSectionHeader, ReportSubmoduleHeader } from "../../ReportSections";
import { highlightNumbers } from "./utils";

interface FutureStage {
  step: string;
  tag: string;
  title: string;
  accent?: boolean;
  points: { k: string; v: string }[];
  purpose: string;
}

const futureStages: FutureStage[] = [
  {
    step: "01",
    tag: "先啃苦活 / 脏活 · 补齐基础",
    title: "全局数据质量 × 流程线上化",
    points: [
      { k: "非标转结构化", v: "把聊天、人工经验拆进标准字段" },
      { k: "流程全线上化", v: "关掉群对接与手工断层，全程留痕" },
      { k: "数据齐 · 准 · 快", v: "补齐全局各端数据时效性与丰富度" },
    ],
    purpose: "目的：苦活不做，全局系统就是空架子。",
  },
  {
    step: "02",
    tag: "练出真本事 · 极端也能扛",
    title: "经营效率 × 高灵活性",
    accent: true,
    points: [
      { k: "不止省工资", v: "不只是平时少几个人头与人力成本" },
      { k: "扛极端突发", v: "遇政策变动、场地受限、不可抗力能顶住" },
      { k: "去人力依赖", v: "人手不足时照样转，调规则就能变阵" },
    ],
    purpose: "目的：人不行了或场地受限时，业务不断档。",
  },
  {
    step: "03",
    tag: "落到账面 · 看最终结果",
    title: "利润率上升",
    accent: true,
    points: [
      { k: "少漏损", v: "黑产与套利少套走一笔，直接保住毛利" },
      { k: "少误伤", v: "正常高价值玩家秒放行、不流失" },
      { k: "低人耗", v: "单量翻倍时人头不用跟着往上涨" },
    ],
    purpose: "目的：风控从成本部门变成赚钱保障。",
  },
];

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
        "外包已清退为 0（当前 356 人），支撑 26 Q4 编制压降至 288 人 · 系统占比继续向 75% 上限推进",
      highlights: [
        {
          title: "规则按周校准",
          desc: "结合实战拦截与抽查案例，[[按周动态校准]]特征与规则权重，保持策略有效性。",
        },
        {
          title: "推高系统自动占比",
          desc: "在守住 25% 人工复核底线的前提下调优阈值，逐步接近 75% [[系统上限]]。",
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
          desc: "梳理[[代理专属特征集]]，把佣金审核与质量分数并入同一套规则；当前正处理上线初期的线上问题。",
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
      {/* 6.1 近期重点落地 */}
      <div className="report-module-stack">
        <ReportSectionHeader
          title="6.1 近期重点落地"
          rightContent="会员云盾深化 × 代理云盾推全"
        />

        {/* 非对称 12 列双行编辑规划表 */}
        <div className="border-t-[1.5px] border-t-[#141413] border-b border-b-[#cfcbc2] divide-y divide-[#e5e2da]">
          {plans.map((plan) => (
            <div
              key={plan.index}
              className="grid grid-cols-1 lg:grid-cols-12 gap-y-4 lg:gap-x-8 py-4.5 items-start"
            >
              <div className="lg:col-span-3 space-y-1">
                <h3 className="text-[19px] sm:text-[21px] font-semibold text-[#141413] tracking-tight tabular-nums">
                  <span className="text-[#1b3b82] mr-2">{plan.index}</span>
                  {plan.title}
                </h3>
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

              <div className="lg:col-span-5 space-y-3">
                {plan.highlights.map((item) => (
                  <div key={item.title} className="space-y-0.5">
                    <div className="text-[15px] font-semibold text-[#141413]">
                      {item.title}
                    </div>
                    <p className="text-sm text-[#292524] leading-relaxed">
                      {highlightNumbers(item.desc)}
                    </p>
                  </div>
                ))}
              </div>

              <div className="lg:col-span-4 border-t border-[#e5e2da] lg:border-t-0 pt-2.5 lg:pt-0 space-y-0.5">
                <div className="text-[13px] font-semibold text-[#57534e]">预期结果</div>
                <p className="text-sm sm:text-[15px] text-[#141413] font-medium leading-relaxed tabular-nums">
                  {highlightNumbers(plan.targetClosure)}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 6.2 未来持续方向：开放式三阶因果 + 资产对照 */}
      <div className="report-module-stack">
        <ReportSectionHeader
          title="6.2 未来持续方向"
          rightContent="全局打底 ➔ 人不行时系统顶上 ➔ 最终拉高利润率"
        />

        {/* 三阶演进因果：无框线顶栏分列 + 清晰因果连接 */}
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_28px_1fr_28px_1fr] gap-y-5 gap-x-2 items-stretch border-b border-[#cfcbc2] pb-5">
          {futureStages.map((stage, idx) => (
            <React.Fragment key={stage.step}>
              {idx > 0 && (
                <div className="hidden lg:flex flex-col items-center justify-center pt-5 text-[#1b3b82] select-none">
                  <span className="text-[11px] font-semibold leading-none mb-1">才有</span>
                  <span className="text-sm font-bold leading-none">➔</span>
                </div>
              )}

              <div
                className={`border-t-[2px] pt-3 flex flex-col justify-between gap-3 ${
                  stage.accent ? "border-t-[#1b3b82]" : "border-t-[#141413]"
                }`}
              >
                <div className="space-y-2.5">
                  <div className="space-y-0.5">
                    <div
                      className={`text-[13px] font-semibold tabular-nums ${
                        stage.accent ? "text-[#1b3b82]" : "text-[#57534e]"
                      }`}
                    >
                      {stage.step} · {stage.tag}
                    </div>
                    <h4 className="text-[17px] sm:text-lg font-bold text-[#141413] tracking-tight">
                      {stage.title}
                    </h4>
                  </div>

                  <div className="divide-y divide-[#edeae2] border-t border-[#e5e2da]">
                    {stage.points.map((pt) => (
                      <div key={pt.k} className="py-1.5 flex items-baseline gap-2.5 text-sm">
                        <span className="font-semibold text-[#141413] shrink-0 w-[82px]">
                          {pt.k}
                        </span>
                        <span className="text-[#57534e] leading-snug">{pt.v}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div
                  className={`pt-2 border-t border-[#e5e2da] text-[13.5px] font-semibold ${
                    stage.accent ? "text-[#1b3b82]" : "text-[#141413]"
                  }`}
                >
                  {stage.purpose}
                </div>
              </div>
            </React.Fragment>
          ))}
        </div>

        {/* 资产属性对照：非对称 5/7 编辑对比 */}
        <div className="report-module-stack pt-1">
          <ReportSubmoduleHeader
            title="核心认知对照：为什么必须把能力沉淀在系统上"
            rightContent={<span>人会波动与流失 · 系统资产可沉淀复用</span>}
          />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-x-8 gap-y-4">
            <div className="lg:col-span-5 border-t-[1.5px] border-t-[#cfcbc2] pt-2.5 space-y-1">
              <div className="flex items-baseline justify-between gap-2">
                <span className="text-[15px] font-bold text-[#141413]">
                  人：是资产，也不是资产
                </span>
                <span className="text-[13px] font-medium text-[#57534e] shrink-0">
                  不稳 · 易成负资产
                </span>
              </div>
              <p className="text-sm text-[#292524] leading-relaxed">
                {highlightNumbers(
                  "人说走就走、水平参差不齐，经验装在脑子里离职即清零；同时伴随刚性人力成本与泄密、越权、误判风险——遇政策或场地突发受限，人手更难即时顶上。"
                )}
              </p>
            </div>

            <div className="lg:col-span-7 border-t-[2px] border-t-[#1b3b82] pt-2.5 space-y-1">
              <div className="flex items-baseline justify-between gap-2">
                <span className="text-[15px] font-bold text-[#141413]">
                  以系统为核心的自动化：一定是硬资产
                </span>
                <span className="text-[13px] font-semibold text-[#1b3b82] shrink-0">
                  可沉淀 · 可升级
                </span>
              </div>
              <p className="text-sm text-[#292524] leading-relaxed">
                {highlightNumbers(
                  "规则、特征、模型与线上流程沉淀在公司账上，不会离职、可复用、可持续升级，越跑越准；啃完[[全局数据与线上化的苦活]]，系统平时省人效、突发时顶上不断档，最终兑现[[利润率上升]]。"
                )}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};


