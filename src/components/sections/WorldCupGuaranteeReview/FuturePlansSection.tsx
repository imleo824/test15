import React from "react";
import { ReportSectionHeader, ReportSubmoduleHeader } from "../../ReportSections";
import { highlightNumbers } from "./utils";

interface FutureStage {
  step: string;
  title: string;
  accent?: boolean;
  points: { label: string; detail: string }[];
}

const futureStages: FutureStage[] = [
  {
    step: "01",
    title: "数据质量与流程线上化",
    points: [
      { label: "非标转结构化", detail: "把聊天与人工判断经验拆进标准字段" },
      { label: "流程全线上化", detail: "关掉群对接与手工断层，全程留痕可查" },
      { label: "数据齐 · 准 · 快", detail: "补齐各端数据时效性与特征密度" },
    ],
  },
  {
    step: "02",
    title: "经营效率与抗突发灵活性",
    accent: true,
    points: [
      { label: "不止省人头", detail: "不止平时少人力成本与工资支出" },
      { label: "扛极端突发", detail: "政策变动、场地受限或风险冲击能顶住" },
      { label: "调规则变阵", detail: "弱化对特定人手依赖，策略快速切换" },
    ],
  },
  {
    step: "03",
    title: "利润率持续上升",
    accent: true,
    points: [
      { label: "少漏损保毛利", detail: "黑产套利少走一笔，直接守住毛利" },
      { label: "好玩家不流失", detail: "正常高价值会员秒放行，保住留存" },
      { label: "单量翻倍低人耗", detail: "业务放量时审核人力无需同步膨胀" },
    ],
  },
];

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
      {/* 6.1 长期方向 */}
      <div className="report-module-stack">
        <ReportSectionHeader title="6.1 长期方向：数据打底、抗压与利润率" />

        {/* 一、大环境与战略选择：增量 vs 存量 */}
        <div className="report-module-stack">
          <ReportSubmoduleHeader title="一、战略前提：增量承压，重心转向存量精细化节流" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-y-5 lg:gap-x-12 items-start">
            <div className="lg:col-span-5 border-t-[1.5px] border-t-[#cfcbc2] border-b border-b-[#e5e2da] py-4 space-y-2">
              <div className="text-[15.5px] font-bold text-[#141413]">
                增量端：空间受限，拉新投入大且不确定
              </div>
              <ul className="space-y-1.5 text-[14px] text-[#57534e] leading-relaxed">
                <li>
                  · <span className="font-semibold text-[#141413]">渗透见顶、老客洗牌：</span>
                  多年发展后行业难有大增量，新增多为老客反复洗牌，真新客很少
                </li>
                <li>
                  · <span className="font-semibold text-[#141413]">新地区暂无突破：</span>
                  新地区暂无增量空间，常规扩新短期受大环境制约
                </li>
                <li>
                  · <span className="font-semibold text-[#141413]">政策叠加收紧：</span>
                  目标区政策持续高压，拉新边际效应与 ROI 走低
                </li>
              </ul>
            </div>

            <div className="lg:col-span-7 border-t-[2px] border-t-[#1b3b82] border-b border-b-[#cfcbc2] py-4 space-y-2">
              <div className="text-[15.5px] font-bold text-[#1b3b82]">
                存量端：核心是节流的精细化方式，收益确定且为增量蓄力
              </div>
              <ul className="space-y-1.5 text-[14px] text-[#141413] leading-relaxed">
                <li>
                  · <span className="font-semibold text-[#141413]">存量核心在精细化节流：</span>
                  不依赖外部宽松，靠精细化风控与提效深挖现有盘子利润
                </li>
                <li>
                  · <span className="font-semibold text-[#141413]">确定收益并为增量留窗：</span>
                  高 ROI 增量路径未现前，节流收益确定，也为重启增量攒足时间与储备
                </li>
                <li>
                  · <span className="font-semibold text-[#1b3b82]">当下核心指向：</span>
                  {highlightNumbers("把能力留在系统、走通[[数据打底 ➔ 经营效率 ➔ 利润率]]，即存量精细化节流核心")}
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* 二、存量节流原则：把能力留在系统上，不赌在人身上 */}
        <div className="report-module-stack pt-1">
          <ReportSubmoduleHeader title="二、存量节流原则：把能力留在系统上，不赌在人身上" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-y-4 lg:gap-x-10 border-t-[1.5px] border-t-[#141413] border-b border-b-[#cfcbc2] py-3.5 items-start">
            <div className="lg:col-span-5 space-y-1">
              <div className="text-[15px] font-bold text-[#57534e]">
                赌在人身上：会波动，也会流失
              </div>
              <p className="text-[14px] text-[#57534e] leading-relaxed">
                人会离职、水平参差，经验随人走清零；且伴随刚性成本与泄密越权隐患，突发受限难补位。
              </p>
            </div>

            <div className="lg:col-span-7 space-y-1">
              <div className="text-[15px] font-bold text-[#1b3b82]">
                留在系统上：才是公司的硬资产
              </div>
              <p className="text-[14px] text-[#141413] leading-relaxed">
                规则、特征与线上流程留在公司账上，可复用、不离职；样本越跑越准，边际成本随单量摊薄。
              </p>
            </div>
          </div>
        </div>

        {/* 三、三阶演进路径：宏观因果图（左）+ 实务拆解（右），互不重复 */}
        <div className="report-module-stack pt-1">
          <ReportSubmoduleHeader title="三、三阶落地路径：数据质量 ➔ 经营效率 ➔ 利润率" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-y-6 lg:gap-x-10 items-stretch">
            {/* 左侧：纯粹的三阶因果骨架图 */}
            <div className="lg:col-span-5 flex items-center justify-center lg:justify-start">
              <svg
                viewBox="0 0 420 326"
                className="w-full h-auto select-none block"
                role="img"
                aria-label="长期演进三阶因果图：01 数据质量与流程线上化，才有 02 经营效率与抗突发灵活性，才有 03 利润率持续上升"
              >
                <defs>
                  <marker id="fp-step-arrow" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto">
                    <polygon points="0,0.5 7,3.5 0,6.5" fill="#1b3b82" />
                  </marker>
                </defs>

                {/* 01 -> 02 垂直连接 */}
                <line
                  x1="210"
                  y1="86"
                  x2="210"
                  y2="115"
                  stroke="#1b3b82"
                  strokeWidth="1.65"
                  markerEnd="url(#fp-step-arrow)"
                />
                <text
                  x="222"
                  y="107"
                  fill="#1b3b82"
                  fontSize="12"
                  fontWeight="700"
                  fontFamily="var(--font-sans, sans-serif)"
                >
                  才有
                </text>

                {/* 02 -> 03 垂直连接 */}
                <line
                  x1="210"
                  y1="202"
                  x2="210"
                  y2="231"
                  stroke="#1b3b82"
                  strokeWidth="1.65"
                  markerEnd="url(#fp-step-arrow)"
                />
                <text
                  x="222"
                  y="223"
                  fill="#1b3b82"
                  fontSize="12"
                  fontWeight="700"
                  fontFamily="var(--font-sans, sans-serif)"
                >
                  才有
                </text>

                {/* 层级 01：开放顶线 */}
                <g>
                  <rect x="6" y="6" width="408" height="80" fill="#f3f1ec" />
                  <line x1="6" y1="6" x2="414" y2="6" stroke="#141413" strokeWidth="2.5" />
                  <line x1="6" y1="86" x2="414" y2="86" stroke="#cfcbc2" strokeWidth="1" />
                  <text x="24" y="36" fill="#141413" fontSize="15" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                    01  数据质量与流程线上化
                  </text>
                  <text x="24" y="62" fill="#57534e" fontSize="13" fontFamily="var(--font-sans, sans-serif)">
                    先把苦活做实，系统才有米下锅
                  </text>
                </g>

                {/* 层级 02：开放顶线 */}
                <g>
                  <rect x="6" y="122" width="408" height="80" fill="#f3f1ec" />
                  <line x1="6" y1="122" x2="414" y2="122" stroke="#1b3b82" strokeWidth="2.5" />
                  <line x1="6" y1="202" x2="414" y2="202" stroke="#cfcbc2" strokeWidth="1" />
                  <text x="24" y="152" fill="#1b3b82" fontSize="15" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                    02  经营效率与抗突发灵活性
                  </text>
                  <text x="24" y="178" fill="#141413" fontSize="13" fontFamily="var(--font-sans, sans-serif)">
                    脱离对人海与特定人手的依赖，突发受限照样不断档
                  </text>
                </g>

                {/* 层级 03 */}
                <g>
                  <rect x="6" y="238" width="408" height="80" fill="#1b3b82" />
                  <text x="24" y="268" fill="#faf9f6" fontSize="15" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                    03  利润率持续上升
                  </text>
                  <text x="24" y="294" fill="#e5e2da" fontSize="13" fontFamily="var(--font-sans, sans-serif)">
                    风控从成本部门转化为利润保障
                  </text>
                </g>
              </svg>
            </div>

            {/* 右侧：与左侧三阶一一对齐的实务落点 */}
            <div className="lg:col-span-7 border-t-[1.5px] border-t-[#141413] border-b border-b-[#cfcbc2] divide-y divide-[#e5e2da] flex flex-col justify-between">
              {futureStages.map((stage) => (
                <div key={stage.step} className="py-3.5 flex-1 flex flex-col justify-center space-y-2">
                  <div className="text-[15.5px] sm:text-[16.5px] font-bold text-[#141413] tabular-nums">
                    <span className={stage.accent ? "text-[#1b3b82] mr-2" : "text-[#141413] mr-2"}>
                      {stage.step}
                    </span>
                    {stage.title}
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-x-5 gap-y-2">
                    {stage.points.map((pt) => (
                      <div key={pt.label} className="space-y-0.5">
                        <div className="text-[13.5px] font-semibold text-[#141413]">
                          {pt.label}
                        </div>
                        <div className="text-[13px] text-[#57534e] leading-snug">
                          {pt.detail}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* 6.2 近期重点 */}
      <div className="report-module-stack">
        <ReportSectionHeader title="6.2 近期重点：会员深化与代理落地" />

        <div className="border-t-[1.5px] border-t-[#141413] border-b border-b-[#cfcbc2] divide-y divide-[#e5e2da]">
          {recentPlans.map((plan) => (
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
    </div>
  );
};



