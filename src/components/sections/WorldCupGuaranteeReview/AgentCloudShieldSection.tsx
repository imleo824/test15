import React from "react";
import { ReportSectionHeader, SectionTrail } from "../../ReportSections";
import { highlightNumbers, AGENT_CLOUD_SHIELD_NODES } from "./utils";
import {
  ChapterStructuredIntro,
  ChapterNextFocusSection,
  ConciseStageBlock,
  ConcisePointItem,
} from "./ChapterStructuredIntro";

const agentProblems: ConciseStageBlock = {
  summary:
    "过去代理审核主要靠固定人盯、线下表格和纯人工核查，[[廉洁隐患、留痕缺失与人力依赖]]突出。",
  points: [
    {
      label: "固定对接派单",
      text: "依赖固定对接或人工分派，易形成人情关系，[[存在廉洁风险]]。",
    },
    {
      label: "审核数据留在线下",
      text: "审核记录散在表格和群聊中，难检索、[[难留痕追溯]]，也无法支撑自动规则运行。",
    },
    {
      label: "全靠人工逐项核查",
      text: "代理与佣金审核完全依赖人力与个人经验，[[标准难统一、且难及时发现违规审核]]。",
    },
  ],
};

const agentStrategies: ConciseStageBlock = {
  summary:
    "先补齐[[派单、线上数据、自动审核]]三项基础条件，再按[[会员先行、代理并行打基础]]推进自动佣金审核。",
  points: [
    {
      label: "改为随机派单",
      text: "取消固定对接与人工分派，统一切换为随机派单，[[打断固定对应关系]]。",
    },
    {
      label: "数据全部移到线上",
      text: "把线下分散的审核数据全部迁入线上系统统一管理，[[全程留痕]]并沉淀可用数据。",
    },
    {
      label: "上线自动审核并分步联动",
      text: "先上线自动审核 [[1.0 版]]跑通机制，等会员云盾完全可用后，引入下级会员结果作为佣金审核输入。",
    },
  ],
};

const agentOutcomes: ConciseStageBlock = {
  summary:
    "代理云盾已完成[[随机派单、数据全量线上化、自动审核 1.0 上线]]三项基础切换，进入持续迭代阶段。",
  points: [
    {
      label: "基础机制已跑通",
      text: "已阻断固定对接与人情隐患，线下审核数据已全部迁到线上留痕可查。",
    },
    {
      label: "系统迈出第一步",
      text: "系统自动审核 [[1.0 版]]已上线，具备边运行边迭代策略、后续接入会员结果的线上条件。",
    },
  ],
};

const agentNextFocusPoints: ConcisePointItem[] = [
  {
    label: "自动佣金审核对齐人工标准",
    text: "持续迭代佣金审核策略，目标与人的标准[[达到一致]]，逐步减少对人力规模和经验的依赖。",
  },
  {
    label: "交叉比对防违规审核",
    text: "用系统结果常态比对人工审核结果，对偏离规则的订单快速定位，[[及时发现人的违规审核]]。",
  },
  {
    label: "等待会员结果稳定后接入",
    text: "代理佣金来自下级会员，待 [[2.0 会员云盾审核]]完全可用后，引入其违规结果作为佣金审核输入。",
  },
];

interface BreakthroughItem {
  index: string;
  title: string;
  status: string;
  before: string;
  now: string;
  value: string;
}

const breakthroughs: BreakthroughItem[] = [
  {
    index: "01",
    title: "改为随机派单",
    status: "已上线",
    before: "固定对接或人工分派，易形成人情关系",
    now: "切换为随机派单，打断固定对应关系",
    value: "阻断人情与廉洁隐患，让代理审核回到统一规则下。",
  },
  {
    index: "02",
    title: "线下数据全部移到线上",
    status: "已完成",
    before: "审核记录散在表格与群聊，难检索、难留痕",
    now: "线下审核数据全部迁入线上系统统一管理",
    value: "全程留痕可追溯，为后续自动审核策略提供可用数据。",
  },
  {
    index: "03",
    title: "系统自动审核 1.0 上线",
    status: "已上线",
    before: "佣金与代理审核全靠人工逐项核查",
    now: "上线系统自动审核 1.0 版，先跑通线上机制",
    value: "迈出系统替代人工的第一步，进入边运行边迭代阶段。",
  },
];

const rhythmStages = [
  {
    step: "阶段 01",
    role: "会员先行",
    tone: "text-[#1b3b82]",
    title: "先打磨稳会员云盾审核",
    desc: "持续校准会员侧规则与策略，确保下级会员违规判定的准确性与稳定性。",
  },
  {
    step: "阶段 02",
    role: "代理并行打基础",
    tone: "text-[#141413]",
    title: "同步完善代理侧基础条件",
    desc: "并行运行随机派单、线上数据归集和自动审核 1.0，先把基础条件与规则框架跑顺。",
  },
  {
    step: "阶段 03",
    role: "输入联动合流",
    tone: "text-[#0f766e]",
    title: "接入会员结果做佣金审核",
    desc: "待会员云盾审核完全可用后，直接引入下级会员违规结果作为代理佣金自动审核输入。",
  },
];

export const AgentCloudShieldSection: React.FC = () => {
  return (
    <div id="section-agent-cloud-shield" className="report-chapter-content">
      {/* 3.0 章节开头结构：01 面临问题 ➔ 02 解决策略 ➔ 03 阶段成果 ➔ 04 详细说明 */}
      <ChapterStructuredIntro
        sectionIdPrefix="3.0"
        problems={agentProblems}
        strategies={agentStrategies}
        outcomes={agentOutcomes}
        detailSummary="围绕已落地的三项基础突破、自动佣金审核重点，以及与 [[2.0 会员云盾]]的依赖与推进节奏展开说明。"
        detailLinks={[
          { label: "3.1 核心突破", href: "#section-3.1" },
          { label: "3.2 自动佣金审核", href: "#section-3.2" },
          { label: "3.3 依赖与节奏", href: "#section-3.3" },
        ]}
      />

      {/* 3.1 核心突破：三项基础切换 */}
      <section id="section-3.1" className="report-module-stack scroll-mt-18">
        <ReportSectionHeader
          title="3.1 核心突破：完成三项基础切换"
          rightContent={<SectionTrail nodes={AGENT_CLOUD_SHIELD_NODES} currentIndex={0} />}
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 items-stretch tabular-nums">
          {breakthroughs.map((item) => (
            <div
              key={item.index}
              className="bg-[#efece4] p-5 sm:p-6 flex flex-col gap-3.5"
            >
              <div className="flex items-baseline justify-between gap-2">
                <div className="text-[17.5px] font-bold text-[#141413]">
                  <span className="text-[#1b3b82] font-semibold text-[14.5px] mr-2">
                    {item.index}
                  </span>
                  {item.title}
                </div>
                <span className="text-[13.5px] font-semibold text-[#1b3b82] whitespace-nowrap shrink-0">
                  {item.status}
                </span>
              </div>

              <div className="bg-[#faf9f6] px-4 py-3 space-y-2 text-[14.5px] leading-[1.6]">
                <div>
                  <span className="text-[#4f4a45] font-semibold mr-1.5">原状</span>
                  <span className="text-[#423e3a]">{item.before}</span>
                </div>
                <div className="pt-1.5 border-t border-[#e5dfd4]">
                  <span className="text-[#1b3b82] font-semibold mr-1.5">现在</span>
                  <span className="text-[#141413] font-medium">{item.now}</span>
                </div>
              </div>

              <p className="text-[15px] text-[#292524] leading-[1.7]">
                {item.value}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 3.2 自动佣金审核：策略对齐与交叉比对 */}
      <section id="section-3.2" className="report-module-stack scroll-mt-18">
        <ReportSectionHeader
          title="3.2 系统自动佣金审核：策略对齐与交叉比对"
          rightContent={<SectionTrail nodes={AGENT_CLOUD_SHIELD_NODES} currentIndex={1} />}
        />

        <div className="report-thesis-rule">
          <p className="text-[16px] sm:text-[17px] text-[#141413] leading-relaxed font-medium">
            {highlightNumbers(
              "在 1.0 上线基础上持续迭代策略，核心目标是[[与人工审核标准保持一致]]、逐步减少对人力的依赖；同时用系统结果反向比对人工，[[及时发现违规审核]]。"
            )}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 items-stretch">
          <div className="bg-[#efece4] p-5 sm:p-6 flex flex-col gap-3">
            <div className="text-[14px] font-bold text-[#1b3b82] tracking-wide">
              01 · 策略对齐与减依赖
            </div>
            <h4 className="text-[19px] font-bold text-[#141413] leading-snug">
              持续迭代策略，对齐人的审核标准
            </h4>
            <p className="text-[15.5px] text-[#292524] leading-[1.72]">
              {highlightNumbers(
                "围绕代理佣金审核规则反复校准，让系统判定口径逐步[[与人工标准达到一致]]；规则稳住后，稳步承接常规核验工作，减少对人力规模和个人经验的依赖。"
              )}
            </p>
          </div>

          <div className="bg-[#efece4] p-5 sm:p-6 flex flex-col gap-3">
            <div className="text-[14px] font-bold text-[#9a3412] tracking-wide">
              02 · 双向比对与防违规
            </div>
            <h4 className="text-[19px] font-bold text-[#141413] leading-snug">
              比对人工审核结果，及时发现异常放行
            </h4>
            <p className="text-[15.5px] text-[#292524] leading-[1.72]">
              {highlightNumbers(
                "把系统自动审核结论与人工结论做常态交叉比对；对明显偏离规则的订单快速定位复核，[[及时发现并拦截人的违规审核]]，收紧廉洁与操作风险。"
              )}
            </p>
          </div>
        </div>
      </section>

      {/* 3.3 依赖关系与推进节奏 */}
      <section id="section-3.3" className="report-module-stack scroll-mt-18">
        <ReportSectionHeader
          title="3.3 整体节奏：依赖会员云盾审核结果"
          rightContent={<SectionTrail nodes={AGENT_CLOUD_SHIELD_NODES} currentIndex={2} />}
        />

        <div className="bg-[#efece4] p-5 sm:p-7 space-y-6">
          {/* 上半部分：简洁清晰的依赖链路图 */}
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_auto_1fr_auto_1fr] items-stretch gap-3 lg:gap-4 tabular-nums">
            <div className="bg-[#faf9f6] p-4 sm:p-5 flex flex-col gap-1.5 border-t-2 border-[#1b3b82]">
              <div className="text-[13.5px] font-bold text-[#1b3b82]">前置依赖 · 2.0 会员云盾</div>
              <div className="text-[17px] font-bold text-[#141413]">下级会员审核结果与策略</div>
              <p className="text-[14.5px] text-[#423e3a] leading-relaxed">
                判定代理下级会员是否违规、是否存在套利异常。
              </p>
            </div>

            <div className="flex items-center justify-center text-[#1b3b82] font-bold text-[18px] py-1 lg:py-0" aria-hidden="true">
              <span className="lg:hidden">↓</span>
              <span className="hidden lg:inline">→</span>
            </div>

            <div className="bg-[#faf9f6] p-4 sm:p-5 flex flex-col gap-1.5 border-t-2 border-[#141413]">
              <div className="text-[13.5px] font-bold text-[#423e3a]">数据归集 · 代理佣金来源</div>
              <div className="text-[17px] font-bold text-[#141413]">汇总下级会员佣金数据</div>
              <p className="text-[14.5px] text-[#423e3a] leading-relaxed">
                代理佣金全部来自下级会员，须基于会员侧结论计算核验。
              </p>
            </div>

            <div className="flex items-center justify-center text-[#0f766e] font-bold text-[18px] py-1 lg:py-0" aria-hidden="true">
              <span className="lg:hidden">↓</span>
              <span className="hidden lg:inline">→</span>
            </div>

            <div className="bg-[#faf9f6] p-4 sm:p-5 flex flex-col gap-1.5 border-t-2 border-[#0f766e]">
              <div className="text-[13.5px] font-bold text-[#0f766e]">目标应用 · 3.0 代理云盾</div>
              <div className="text-[17px] font-bold text-[#141413]">代理佣金自动审核输入</div>
              <p className="text-[14.5px] text-[#423e3a] leading-relaxed">
                会员完全可用后引入作为输入，支撑佣金审核策略稳定判定。
              </p>
            </div>
          </div>

          {/* 下半部分：三阶段推进节奏 */}
          <div className="pt-4 border-t border-[#d9d2c5] grid grid-cols-1 md:grid-cols-3 gap-5">
            {rhythmStages.map((stage) => (
              <div key={stage.step} className="space-y-1.5">
                <div className="flex items-baseline gap-2 text-[14px] tabular-nums">
                  <span className={`font-bold ${stage.tone}`}>{stage.step}</span>
                  <span className="text-[#4f4a45]">·</span>
                  <span className="font-semibold text-[#423e3a]">{stage.role}</span>
                </div>
                <div className="text-[16.5px] font-bold text-[#141413]">
                  {stage.title}
                </div>
                <p className="text-[14.5px] text-[#292524] leading-[1.7]">
                  {stage.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 05 后续重点 */}
      <ChapterNextFocusSection
        sectionId="section-3.0-next-focus"
        summary="下一阶段集中推进[[系统自动佣金审核]]，并行完善代理侧基础条件，待会员云盾完全可用后合流（同步纳入 5.3 统筹）。"
        points={agentNextFocusPoints}
      />
    </div>
  );
};
