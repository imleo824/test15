import React from "react";
import {
  ReportSectionHeader,
  SectionTrail,
} from "../../ReportSections";
import { BREAKTHROUGH_DISCUSSION_NODES, highlightNumbers } from "./utils";

interface RiskObservationRow {
  groupId: "revenue" | "cost" | "loss";
  groupSpan?: number;
  operator?: string;
  dimensionTitle: string;
  relatedRole?: string;
  accentGroup?: boolean;
  subDimension?: string;
  subTag?: string;
  observation?: string;
  potentialImpact?: string;
  summaryNote?: string;
}

const riskObservationRows: RiskObservationRow[] = [
  {
    groupId: "revenue",
    groupSpan: 4,
    operator: "+",
    dimensionTitle: "收入",
    relatedRole: "所有业绩岗",
    accentGroup: false,
    subDimension: "01 行业新 · 平台新",
    subTag: "纯新增量",
    observation:
      "受外部政策、舆论及虚拟币交易、周边服务严管制约，**行业纯新增客户拓展难度上升**，进件占比相对有限。",
    potentialImpact:
      "外部纯拉新**增长与回暖节奏不确定**，短期获客成本偏高、投入产出比承压，**短期较难支撑规模化增量**。",
  },
  {
    groupId: "revenue",
    dimensionTitle: "收入",
    accentGroup: false,
    subDimension: "02 行业老 · 平台新",
    subTag: "存量迁移",
    observation:
      "从同业迁移而来的客户普遍熟悉行业机制，**在多平台间比价流转、对比优惠**的行为较为常见。",
    potentialImpact:
      "存量竞争下**客户黏性可能偏弱**，需投入更多成本维系与留存，**才留得住客户长期贡献**。",
  },
  {
    groupId: "revenue",
    dimensionTitle: "收入",
    accentGroup: false,
    subDimension: "03 平台老 · 单账号",
    subTag: "核心存量",
    observation:
      "持续在单一主账号稳定参与、记录清晰的老客户，是**日常业务中最核心的基本盘**。",
    potentialImpact:
      "该部分**来源清晰、留存与贡献相对确定**，需重点保障体验并把资源优先留给此类客户。",
  },
  {
    groupId: "revenue",
    dimensionTitle: "收入",
    accentGroup: false,
    subDimension: "04 平台老 · 多账号",
    subTag: "体系内循环",
    observation:
      "日常审核中常见老客在多站点间**反复开号、跨站领优惠**，部分涉及套利。",
    potentialImpact:
      "此类流转**对集团净新增收入具有不确定性**，同时重复消耗活动预算与业绩成本，并增加审核负荷。",
  },
  {
    groupId: "cost",
    groupSpan: 2,
    operator: "−",
    dimensionTitle: "成本",
    relatedRole: "所有职能岗",
    accentGroup: true,
    subDimension: "01 综合成本",
    subTag: "协作与多人配套",
    observation:
      "部分事项需多方**重复核对**、多人配套；冗余人员易生多余流程，看似多一人实则拉高**多方配套成本**。",
    potentialImpact:
      "需大量人力承接，推高**人力及场地管理等综合成本**且 ROI 偏低；极端迁场或无法现场办公时，更存**业务短期断层风险**。",
  },
  {
    groupId: "cost",
    dimensionTitle: "成本",
    accentGroup: true,
    subDimension: "02 红利成本",
    subTag: "补贴结构与分层",
    observation:
      "部分客户无有效流水却靠**移分对打套出补贴**，亦有账面负盈利实为返水消耗、未形成真实贡献。",
    potentialImpact:
      "若**补贴结构与客户价值分层对不上**，**红利投入难换来有效流水**，净利率会被持续拉低。",
  },
  {
    groupId: "loss",
    groupSpan: 1,
    operator: "−",
    dimensionTitle: "损失",
    relatedRole: "风控来兜底",
    accentGroup: true,
    summaryNote: "风控年度计划已设定具体目标来**持续提升质量**。",
  },
];

const mobileRiskGroups = [
  {
    groupId: "revenue",
    title: "+ 收入",
    relatedRole: "所有业绩岗",
    subtitle: "增量与来源结构",
    accent: false,
    items: riskObservationRows.filter((r) => r.groupId === "revenue"),
  },
  {
    groupId: "cost",
    title: "− 成本",
    relatedRole: "所有职能岗",
    subtitle: "综合成本与红利成本",
    accent: true,
    items: riskObservationRows.filter((r) => r.groupId === "cost"),
  },
  {
    groupId: "loss",
    title: "− 损失",
    relatedRole: "风控来兜底",
    subtitle: "异常损耗与口径",
    accent: true,
    items: riskObservationRows.filter((r) => r.groupId === "loss"),
  },
];

const relayStations = [
  {
    step: "01",
    role: "规则源头",
    action: "设定规则与特殊例外",
    boxX: 0,
    fill: "#f5f3ef",
    stroke: "#78736a",
    textColor: "#141413",
    problemTitle: "表面合理但易衍生人工配套",
    problem: "叠加例外与人工兜底后，需多层岗位协同承接。",
    accent: false,
  },
  {
    step: "02",
    role: "客户",
    action: "触发限制后发起咨询",
    boxX: 201,
    fill: "#fcfcfb",
    stroke: "#1a365d",
    textColor: "#1a365d",
    problemTitle: "优质客户体验较差",
    problem: "触发限制或补件时，等待与解释周期偏长。",
    accent: true,
  },
  {
    step: "03",
    role: "客服/维护/代理",
    action: "安抚沟通 · 转传核实",
    boxX: 402,
    fill: "#fcfcfb",
    stroke: "#141413",
    textColor: "#141413",
    problemTitle: "需进一步确认与授权",
    problem: "特殊规则一线无授权，需安抚后转传核实。",
    accent: false,
  },
  {
    step: "04",
    role: "运营",
    action: "汇总信息 · 跨组衔接",
    boxX: 603,
    fill: "#fcfcfb",
    stroke: "#141413",
    textColor: "#141413",
    problemTitle: "跨部门信息确认耗时",
    problem: "前后台反复汇总补信息，拉长跨组沟通耗时。",
    accent: false,
  },
  {
    step: "05",
    role: "风控+财务",
    action: "个案核对 · 逐级反馈",
    boxX: 804,
    fill: "#fcfcfb",
    stroke: "#1a365d",
    textColor: "#1a365d",
    problemTitle: "个案核对需投入工时",
    problem: "个案核对耗费工时，易挤占核心业务精力。",
    accent: true,
  },
];

const evaluationPriorityRules = [
  {
    rank: "第一",
    badge: "最优 · 直接做减法",
    title: "不应该存在",
    desc: "先评估规则本身是否带来正向增益；若无增益甚至净损益为负，**直接取消规则及下游配套流程**。",
    tone: "best" as const,
  },
  {
    rank: "第二",
    badge: "次优 · 系统直办",
    title: "应该存在，系统直接解决",
    desc: "确有必要保留的事项，优先由系统规则**自动判断、测算并执行**，替代人工传话与手工录入。",
    tone: "system" as const,
  },
  {
    rank: "第三",
    badge: "工单 · 线上化",
    title: "应该存在，系统工单解决",
    desc: "暂无法全自动完结的审批与核验，**统一转入后台工单**按标准流转，不再群聊派单、口头沟通。",
    tone: "workflow" as const,
  },
  {
    rank: "第四",
    badge: "最差兜底 · 严格受控",
    title: "应该存在，依赖人工",
    desc: "仅前三级均无法覆盖的高复杂或例外个案才交由人工介入，作为**最末位选择严控人力投入**。",
    tone: "fallback" as const,
  },
];

interface DiscussionExample {
  outcome: string;
  before: string;
  after: string;
}

interface DiscussionQuestionItem {
  code: string;
  topic: string;
  question: string;
  examples?: DiscussionExample[];
  manualStatus?: {
    label: string;
    items: { name: string; detail: string }[];
    remarkLabel: string;
    remark: string;
  };
  tone: "best" | "system" | "workflow" | "fallback";
}

const discussionQuestions: DiscussionQuestionItem[] = [
  {
    code: "01",
    topic: "存在前提",
    question: "是不是本来就不应该存在？",
    examples: [
      {
        outcome: "流程取消",
        before: "核实款项是否真实到账，需由风控跨部门找财务**人工逐笔确认**。",
        after: "已由支付系统**自动对账**覆盖，取消跨部门二次人工确认。",
      },
      {
        outcome: "流程取消",
        before: "大额额度代存，需由风控转交运营、再由运营向代理**逐层核实**。",
        after: "核对责任前移至入款前完成，**免除下游多环节拉群核验**。",
      },
    ],
    tone: "best",
  },
  {
    code: "02",
    topic: "系统替代",
    question: "必须存在是否可系统直接解决？",
    examples: [
      {
        outcome: "系统替代",
        before: "扣款需风控**人工发群**，下分组等待申请、测算后再手工录入执行。",
        after: "已改为**系统自动处理**，替代人工传话、测算与手工录入。",
      },
      {
        outcome: "系统替代",
        before: "体育内嵌玩非体育输光后**未自动解锁**，产生大量人工解锁申请。",
        after: "系统识别输光后**自动解锁**，压降约 **15%–20%** 无效单。",
      },
    ],
    tone: "system",
  },
  {
    code: "03",
    topic: "系统流程",
    question: "无法直办是否可走工单流转？",
    examples: [
      {
        outcome: "工单流转",
        before: "红利、上标下标与会员禁用等高敏操作，原先靠**外部群聊反复报单**与口头核对。",
        after: "已全部转入**后台工单分级审批**，通过后自动执行并 **100% 留痕**。",
      },
      {
        outcome: "工单流转",
        before: "实名资料审核与出款复审，原先需跨岗**群内传图传递**与人工盯办。",
        after: "统一走**后台工单流转**并自动标红高危备注，替代群聊传递。",
      },
    ],
    tone: "workflow",
  },
  {
    code: "04",
    topic: "依赖人工",
    question: "前三级暂无法覆盖时怎么处置？",
    manualStatus: {
      label: "现状",
      items: [
        {
          name: "风控扣款",
          detail: "决定**是否扣款**及**扣多少**，当前仍需人工综合判断并操作。",
        },
        {
          name: "账号禁用",
          detail: "决定**要不要禁用**，具体处置操作当前仍依赖人工执行。",
        },
      ],
      remarkLabel: "备注",
      remark: "**目标也是要通过系统完成**，只是阶段性还做不到，但**一定要做到系统处理**。",
    },
    tone: "fallback",
  },
];

export const BreakthroughDiscussionSection: React.FC = () => {
  return (
    <div id="section-breakthrough-discussion" className="report-chapter-content">
      {/* 6.1 风险观察（全章主视觉中心之一） */}
      <div id="section-6.1" className="report-module-stack scroll-mt-18">
        <ReportSectionHeader
          title="6.1 风险观察"
          rightContent={<SectionTrail nodes={BREAKTHROUGH_DISCUSSION_NODES} currentIndex={0} />}
        />

        <div className="bg-[#fcfcfb] pt-2 sm:pt-3">
          {/* 简化经营分析框架表头说明：纯排版公式带 */}
          <div className="px-6 py-7 bg-[#faf9f6] border-b border-[#e5e1d8] flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 tabular-nums">
            <div className="space-y-3">
              <div className="text-[14px] font-medium tracking-[0.06em] text-[#66635e]">
                简化经营分析框架
              </div>
              <div className="flex flex-wrap items-baseline gap-x-3.5 gap-y-2 leading-none">
                <span className="text-[22px] sm:text-[26px] font-bold tracking-[-0.025em] text-[#141413] pb-1 border-b-[2px] border-[#141413] whitespace-nowrap">
                  净收益
                </span>
                <span className="text-[20px] font-light text-[#66635e] px-0.5">=</span>
                <span className="text-[20px] sm:text-[22px] font-bold tracking-[-0.015em] text-[#141413] whitespace-nowrap">
                  收入
                </span>
                <span className="text-[20px] font-medium text-[#1a365d] px-0.5">−</span>
                <span className="inline-flex items-baseline gap-2 whitespace-nowrap">
                  <span className="text-[20px] sm:text-[22px] font-bold tracking-[-0.015em] text-[#1a365d]">
                    成本
                  </span>
                  <span className="text-[14px] font-medium text-[#45648e]">
                    （综合 ＋ 红利）
                  </span>
                </span>
                <span className="text-[20px] font-medium text-[#1a365d] px-0.5">−</span>
                <span className="text-[20px] sm:text-[22px] font-bold tracking-[-0.015em] text-[#1a365d] whitespace-nowrap">
                  经营损失
                </span>
              </div>
            </div>
            <span className="text-[14px] font-normal text-[#66635e] lg:text-right lg:max-w-[290px] leading-[1.64]">
              基于风控日常工作观察整理，具体经营影响待结合各部门数据核实
            </span>
          </div>

          {/* 桌面端：四列分组矩阵（关联角色作为标签并入观察维度列） */}
          <div className="hidden md:block">
            <div className="report-table-hint" aria-hidden="true">
              <span>可左右滑动查看完整列 →</span>
            </div>
            <div role="region" aria-label="潜在风险观察矩阵" tabIndex={0} className="report-table-frame overflow-x-auto overscroll-x-contain">
              <table className="report-standard-table report-standard-table--compact !border-t-0 !border-b-[1.5px] !border-b-[#141413] w-full min-w-[880px] border-collapse text-left tabular-nums">
                <thead>
                  <tr className="bg-[#fcfcfb] border-b-[1.5px] border-[#141413] text-[#141413]">
                    <th className="report-sticky-col w-[14.5%] whitespace-nowrap py-4 pl-6 pr-4 text-[14px] font-bold tracking-[0.02em]">观察维度</th>
                    <th className="py-4 px-4 w-[18.5%] text-[14px] font-bold tracking-[0.02em]">细分维度</th>
                    <th className="py-4 px-5 w-[32.5%] text-[14px] font-bold tracking-[0.02em]">现象说明</th>
                    <th className="py-4 pl-5 pr-6 w-[34.5%] text-[14px] font-bold tracking-[0.02em]">潜在影响</th>
                  </tr>
                </thead>
                <tbody>
                  {riskObservationRows.map((row, idx) => {
                    const isGroupStart = Boolean(row.groupSpan);
                    const isFirst = idx === 0;
                    const groupCellTone = row.accentGroup
                      ? "bg-[#f4f7fa] border-r border-[#d4dde8]"
                      : "bg-[#faf9f6] border-r border-[#e5e1d8]";
                    return (
                      <tr
                        key={`${row.groupId}-${row.subDimension ?? idx}`}
                        className={
                          isGroupStart && !isFirst
                            ? "border-t-[1.5px] border-[#141413]"
                            : "border-t border-[#ebe8e1]"
                        }
                      >
                        {isGroupStart && (
                          <td
                            rowSpan={row.groupSpan}
                            className={`py-6 pl-6 pr-4 align-middle whitespace-nowrap ${groupCellTone}`}
                          >
                            <div className="flex flex-col items-start gap-2.5">
                              <div
                                className={`text-[21px] sm:text-[22px] font-bold tracking-[-0.02em] leading-none ${
                                  row.accentGroup ? "text-[#1a365d]" : "text-[#141413]"
                                }`}
                              >
                                {row.operator && (
                                  <span className="mr-1.5 font-semibold">{row.operator}</span>
                                )}
                                {row.dimensionTitle}
                              </div>
                              {row.relatedRole && (
                                <span
                                  className={`text-[14px] font-medium leading-none ${
                                    row.accentGroup ? "text-[#45648e]" : "text-[#66635e]"
                                  }`}
                                >
                                  {row.relatedRole}
                                </span>
                              )}
                            </div>
                          </td>
                        )}

                        {row.summaryNote ? (
                          <td
                            colSpan={3}
                            className="py-6 pl-5 pr-6 align-middle text-[15px] text-[#2b2a27] leading-[1.72] bg-[#faf9f6]"
                          >
                            {highlightNumbers(row.summaryNote)}
                          </td>
                        ) : (
                          <>
                            <td className="py-5 px-4 align-top">
                              <div className="space-y-1.5">
                                <div className="text-[16px] font-bold text-[#141413] leading-[1.4] tracking-[-0.01em]">
                                  {row.subDimension}
                                </div>
                                <span
                                  className={`block text-[14px] font-medium leading-[1.45] ${
                                    row.accentGroup ? "text-[#45648e]" : "text-[#66635e]"
                                  }`}
                                >
                                  {row.subTag}
                                </span>
                              </div>
                            </td>

                            <td className="py-5 px-5 align-top text-[15px] text-[#2b2a27] leading-[1.72]">
                              {highlightNumbers(row.observation ?? "")}
                            </td>

                            <td className="py-5 pl-5 pr-6 align-top text-[15px] text-[#2b2a27] leading-[1.72]">
                              {highlightNumbers(row.potentialImpact ?? "")}
                            </td>
                          </>
                        )}
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>

          {/* 移动端：按收入、成本、经营损失分组开放式条带展示 */}
          <div className="md:hidden py-6 space-y-6 bg-[#fcfcfb]">
            {mobileRiskGroups.map((group) => (
              <div
                key={group.groupId}
                className={`border-t-[2px] border-b px-5 py-5 space-y-4 ${
                  group.accent
                    ? "bg-[#f4f7fa] border-t-[#1a365d] border-b-[#d4dde8]"
                    : "bg-[#faf9f6] border-t-[#141413] border-b-[#e5e1d8]"
                }`}
              >
                <div className="flex flex-wrap items-baseline justify-between gap-2 pb-3 border-b border-[#e5e1d8]">
                  <span
                    className={`text-[21px] font-bold tracking-[-0.02em] leading-none ${
                      group.accent ? "text-[#1a365d]" : "text-[#141413]"
                    }`}
                  >
                    {group.title}
                  </span>
                  <span
                    className={`text-[14px] font-medium leading-none ${
                      group.accent ? "text-[#45648e]" : "text-[#66635e]"
                    }`}
                  >
                    {group.relatedRole}
                  </span>
                </div>

                <div className="divide-y divide-[#e5e1d8]">
                  {group.items.map((item, itemIdx) => (
                    <div
                      key={item.subDimension ?? `${group.groupId}-${itemIdx}`}
                      className="py-4 first:pt-0 last:pb-0 space-y-2.5 text-[15px] leading-[1.7]"
                    >
                      {item.summaryNote ? (
                        <div className="text-[#2b2a27]">{highlightNumbers(item.summaryNote)}</div>
                      ) : (
                        <>
                          <div className="flex flex-wrap items-baseline justify-between gap-2">
                            <span className="text-[16px] font-bold text-[#141413]">
                              {item.subDimension}
                            </span>
                            <span
                              className={`text-[14px] font-medium leading-none ${
                                group.accent ? "text-[#45648e]" : "text-[#66635e]"
                              }`}
                            >
                              {item.subTag}
                            </span>
                          </div>
                          <div className="space-y-2 pt-1">
                            <div className="grid grid-cols-[68px_minmax(0,1fr)] gap-x-2.5 items-baseline">
                              <span className="text-[14px] font-semibold text-[#66635e] whitespace-nowrap">
                                现象
                              </span>
                              <span className="text-[#2b2a27]">
                                {highlightNumbers(item.observation ?? "")}
                              </span>
                            </div>
                            <div className="grid grid-cols-[68px_minmax(0,1fr)] gap-x-2.5 items-baseline">
                              <span
                                className={`text-[14px] font-semibold whitespace-nowrap ${
                                  group.accent ? "text-[#1a365d]" : "text-[#141413]"
                                }`}
                              >
                                潜在影响
                              </span>
                              <span className="text-[#2b2a27]">
                                {highlightNumbers(item.potentialImpact ?? "")}
                              </span>
                            </div>
                          </div>
                        </>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* 6.2 切入方向（降本增效引论 ＋ 典型业务情景 · 多角色链路上的信息往返） */}
      <div id="section-6.2" className="report-module-stack scroll-mt-18">
        <ReportSectionHeader
          title="6.2 切入方向"
          rightContent={<SectionTrail nodes={BREAKTHROUGH_DISCUSSION_NODES} currentIndex={1} />}
        />

        {/* 切入方向引论带：顶部精炼墨色细线 ＋ 三列核心论据卡 */}
        <div className="bg-[#fcfcfb]">
          <div className="pt-2 pb-6 sm:pt-3 sm:pb-8 space-y-8">
            <div className="bg-[#f6f8fb] border-l-[1.5px] border-l-[#9cb0ca] pl-5 pr-4 py-4 space-y-3">
              <p className="text-[15px] sm:text-[16px] text-[#2b2a27] leading-[1.78]">
                业务增量与回暖周期均具有不确定性，但成本是刚性且持续的——针对成本做出合理优化来提升组织效率，可及时兑现实际价值。因此，长期有效的方式是
                <strong className="font-semibold text-[#1a365d]">先聚焦降本增效，同步等待市场回暖</strong>。
              </p>
              <p className="pt-3 border-t border-[#d4dde8] text-[14px] sm:text-[15px] text-[#52504c] leading-[1.72]">
                <span className="font-semibold text-[#1a365d] mr-1.5">注：</span>
                {highlightNumbers(
                  "降本增效并非简单粗暴地削减人力，而是在充分理解自身业务的基础上衡量**资源投入 ROI**——**人效正是组织管理能力最核心的指标**。同等业务别人用 **10 人**、我们用 **100 人**，在行业高速增长期或许感触不深；一旦步入**存量市场搏杀**阶段，**人效就是最关键的存活保障**。"
                )}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-7 lg:gap-9 items-stretch tabular-nums">
              {[
                {
                  code: "01",
                  title: "流程冗余",
                  cardClass: "bg-[#faf9f6] border-t-[2px] border-t-[#141413] border-b border-b-[#e5e1d8]",
                  codeClass: "text-[#66635e]",
                  titleClass: "text-[#141413]",
                  dividerClass: "border-[#e5e1d8]",
                  content: (
                    <>
                      内部本身存在较多<strong className="font-semibold text-[#141413]">冗余业务流程</strong>，具备优化空间。
                    </>
                  ),
                },
                {
                  code: "02",
                  title: "人效对比",
                  cardClass: "bg-[#faf9f6] border-t-[2px] border-t-[#141413] border-b border-b-[#e5e1d8]",
                  codeClass: "text-[#66635e]",
                  titleClass: "text-[#141413]",
                  dividerClass: "border-[#e5e1d8]",
                  content: (
                    <>
                      行业横向对比看，整体<strong className="font-semibold text-[#141413]">人效水平</strong>具有提升空间。
                    </>
                  ),
                },
                {
                  code: "03",
                  title: "组织形态",
                  cardClass: "bg-[#faf9f6] border-t-[2px] border-t-[#141413] border-b border-b-[#e5e1d8]",
                  codeClass: "text-[#66635e]",
                  titleClass: "text-[#141413]",
                  dividerClass: "border-[#e5e1d8]",
                  content: (
                    <>
                      客观看，未来组织形式必然趋向
                      <strong className="font-semibold text-[#141413]">远程为主</strong>
                      ；若人员规模依然偏大，不仅带来
                      <strong className="font-semibold text-[#141413]">较高综合成本与运行风险</strong>，也对
                      <strong className="font-semibold text-[#141413]">组织管理能力提出更高要求</strong>。
                    </>
                  ),
                },
              ].map((card) => (
                <div
                  key={card.code}
                  className={`px-5 py-6 sm:px-6 sm:py-7 flex flex-col gap-5 ${card.cardClass}`}
                >
                  <div className={`flex items-baseline gap-2 pb-3.5 border-b ${card.dividerClass}`}>
                    <span className={`text-[14px] font-semibold tracking-[0.04em] leading-none ${card.codeClass}`}>
                      {card.code}
                    </span>
                    <span className={`text-[18px] sm:text-[19px] font-bold tracking-[-0.01em] leading-[1.45] ${card.titleClass}`}>
                      {card.title}
                    </span>
                  </div>
                  <p className="text-[15px] text-[#2b2a27] leading-[1.76]">
                    {card.content}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* 视觉中心二：典型情景（双向链路图）＋ 观察导语 */}
          <div className="pt-4 pb-6 sm:pt-6 sm:pb-8 space-y-7">
            <div className="space-y-4">
              <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                <span className="report-exhibit-title">
                  典型业务情景 · 多角色链路上的信息往返
                </span>
                <span className="text-[14px] text-[#66635e]">
                  典型情景示意，实际路径因事项而异
                </span>
              </div>
              <div className="bg-[#faf9f6] border-l-[1.5px] border-l-[#c7c4bc] pl-5 pr-4 py-4 space-y-3">
                <p className="text-[15px] sm:text-[16px] text-[#2b2a27] leading-[1.78]">
                  <span className="font-semibold text-[#1a365d] mr-1.5">观察：</span>
                  {highlightNumbers(
                    "实际运行中，不少表面看似合理的规则为了跑通流程，常牵动前中后台一起配合，最后变成**数十至百人围绕同一规则来回衔接**。若规则本身**没有正向收益甚至亏本**，先该问它该不该存在——删掉无增益规则或精简前置步骤后，下游配套与沟通人力也能同步减下来。"
                  )}
                </p>
                <p className="pt-3 border-t border-[#e5e1d8] text-[14px] sm:text-[15px] text-[#52504c] leading-[1.72]">
                  <span className="font-semibold text-[#66635e] mr-1.5">注：</span>
                  {highlightNumbers(
                    "规则过分复杂，对两类客群往往产生相反效应：**套利客户**无所谓繁琐，要求什么便配合什么，甚至流程越复杂越利于其寻租钻空；**优质客户**受损最大，本为正常体验而来却被反复核验与繁琐要求劝退，直接损伤平台品牌口碑。长期下来，反而「**养肥了套利，伤害了优质客户**」。"
                  )}
                </p>
              </div>
            </div>

            <div className="space-y-5">
              <div className="hidden lg:flex items-center justify-end gap-5 text-[14px] font-medium">
                <span className="inline-flex items-center gap-2 text-[#2b2a27]">
                  <span className="inline-block w-5 h-[2px] bg-[#141413]" />
                  去 · 逐级转呈
                </span>
                <span className="inline-flex items-center gap-2 text-[#1a365d]">
                  <span className="inline-block w-5 h-[2px] bg-[#1a365d]" />
                  回 · 逐级反馈
                </span>
              </div>

              {/* 桌面端：高精度矢量链路（严格对齐下方 5 列 HTML 栏目：col 16.25% + gap 4.6875%） */}
              <div className="hidden lg:block space-y-2.5">
                <svg
                  viewBox="-1 0 962 178"
                  className="w-full h-auto block select-none"
                  role="img"
                  aria-label="典型沟通情景往返示意图：规则触发后，上方弧线逐级转呈至风控与财务，下方弧线逐级反馈回客户"
                >
                  <defs>
                    <marker
                      id="relay-go-arrow"
                      viewBox="0 0 10 10"
                      refX="7"
                      refY="5"
                      markerWidth="6.2"
                      markerHeight="6.2"
                      orient="auto"
                    >
                      <path d="M 1 1.5 L 8.5 5 L 1 8.5 z" fill="#141413" />
                    </marker>
                    <marker
                      id="relay-back-arrow"
                      viewBox="0 0 10 10"
                      refX="7"
                      refY="5"
                      markerWidth="6.2"
                      markerHeight="6.2"
                      orient="auto"
                    >
                      <path d="M 1 1.5 L 8.5 5 L 1 8.5 z" fill="#1a365d" />
                    </marker>
                  </defs>

                  {/* 向下映射刻度线（置于底层，连接各站点与下方 5 列观察） */}
                  {relayStations.map((st) => {
                    const centerX = st.boxX + 78;
                    return (
                      <g key={`tick-${st.step}`}>
                        <line
                          x1={centerX}
                          y1={120}
                          x2={centerX}
                          y2={174}
                          stroke={st.accent ? "#1a365d" : "#c7c4bc"}
                          strokeWidth="1.2"
                          strokeOpacity={st.step === "01" || st.step === "05" ? 0.85 : 0.6}
                          strokeDasharray={st.step === "01" || st.step === "05" ? undefined : "2.5 2.5"}
                        />
                        <circle
                          cx={centerX}
                          cy={174}
                          r="2.1"
                          fill={st.accent ? "#1a365d" : "#8c877d"}
                        />
                      </g>
                    );
                  })}

                  {/* 站点矩形（y = 46..120） */}
                  {relayStations.map((st) => (
                    <g key={st.step}>
                      <rect
                        x={st.boxX}
                        y={46}
                        width={156}
                        height={74}
                        fill={st.accent ? "#f4f7fa" : st.step === "01" ? "#faf9f6" : "#fcfcfb"}
                        stroke={st.accent ? "#9cb0ca" : "#d6d3cc"}
                        strokeWidth={1.25}
                      />
                      <rect
                        x={st.boxX}
                        y={46}
                        width={156}
                        height={3}
                        fill={st.accent ? "#1a365d" : st.step === "01" ? "#8c877d" : "#141413"}
                      />
                      <text
                        x={st.boxX + 12}
                        y={77}
                        fill={st.textColor}
                        fontSize="14"
                        fontWeight="700"
                        fontFamily="var(--font-sans, sans-serif)"
                      >
                        {st.step} {st.role}
                      </text>
                      <text
                        x={st.boxX + 12}
                        y={100}
                        fill="#52504c"
                        fontSize="13"
                        fontWeight="500"
                        fontFamily="var(--font-sans, sans-serif)"
                      >
                        {st.action}
                      </text>
                    </g>
                  ))}

                  {/* 上方弧形箭头：去 · 逐级转呈 */}
                  {[0, 1, 2, 3].map((idx) => {
                    const startX = relayStations[idx].boxX + 78 + 14;
                    const endX = relayStations[idx + 1].boxX + 78 - 14;
                    const midX = (startX + endX) / 2;
                    return (
                      <g key={`arc-go-${idx}`}>
                        <circle cx={startX} cy={46} r="2.6" fill="#141413" />
                        <path
                          d={`M ${startX} 44 Q ${midX} 2 ${endX} 41`}
                          fill="none"
                          stroke="#141413"
                          strokeWidth="2.1"
                          strokeLinecap="round"
                          markerEnd="url(#relay-go-arrow)"
                        />
                      </g>
                    );
                  })}

                  {/* 下方弧形箭头：回 · 逐级反馈 */}
                  {[4, 3, 2].map((idx) => {
                    const startX = relayStations[idx].boxX + 78 - 14;
                    const endX = relayStations[idx - 1].boxX + 78 + 14;
                    const midX = (startX + endX) / 2;
                    return (
                      <g key={`arc-back-${idx}`}>
                        <circle cx={startX} cy={120} r="2.6" fill="#1a365d" />
                        <path
                          d={`M ${startX} 122 Q ${midX} 164 ${endX} 125`}
                          fill="none"
                          stroke="#1a365d"
                          strokeWidth="2.1"
                          strokeLinecap="round"
                          markerEnd="url(#relay-back-arrow)"
                        />
                      </g>
                    );
                  })}
                </svg>

                {/* 精准对齐的 5 列开放式关键观察栏 */}
                <div className="grid grid-cols-5 gap-[4.6875%] items-stretch">
                  {relayStations.map((st) => (
                    <div
                      key={st.step}
                      className={`px-3.5 py-4 border-t-[2px] border-b flex flex-col gap-2 ${
                        st.accent
                          ? "bg-[#f4f7fa] border-t-[#1a365d] border-b-[#d4dde8]"
                          : "bg-[#faf9f6] border-t-[#8c877d] border-b-[#e5e1d8]"
                      }`}
                    >
                      <div
                        className={`text-[15px] font-bold leading-[1.42] tracking-[-0.01em] ${
                          st.accent ? "text-[#1a365d]" : "text-[#141413]"
                        }`}
                      >
                        {st.problemTitle}
                      </div>
                      <p className="text-[15px] text-[#2b2a27] leading-[1.7]">
                        {highlightNumbers(st.problem)}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* 移动端响应式竖向链路 */}
              <div className="lg:hidden space-y-4">
                {relayStations.map((st, idx) => {
                  const hasBidirectional = idx >= 1 && idx < relayStations.length - 1;
                  return (
                    <div key={st.step} className="space-y-2.5">
                      <div
                        className={`px-5 py-5 border-t-[2px] border-b space-y-3 ${
                          st.accent
                            ? "border-t-[#1a365d] border-b-[#d4dde8] bg-[#f4f7fa]"
                            : "border-t-[#8c877d] border-b-[#e5e1d8] bg-[#faf9f6]"
                        }`}
                      >
                        <div className="flex flex-wrap items-baseline justify-between gap-2 pb-2.5 border-b border-[#e5e1d8]">
                          <span
                            className={`text-[16px] font-bold tracking-[-0.01em] ${
                              st.accent ? "text-[#1a365d]" : "text-[#141413]"
                            }`}
                          >
                            {st.step} {st.role}
                          </span>
                          <span className="text-[14px] text-[#52504c]">{st.action}</span>
                        </div>
                        <div className="space-y-1.5 text-[15px] leading-[1.68]">
                          <div
                            className={`font-bold ${
                              st.accent ? "text-[#1a365d]" : "text-[#141413]"
                            }`}
                          >
                            {st.problemTitle}
                          </div>
                          <p className="text-[#2b2a27]">{st.problem}</p>
                        </div>
                      </div>

                      {idx < relayStations.length - 1 && (
                        <div
                          aria-hidden="true"
                          className="flex items-center justify-center gap-5 py-0.5"
                        >
                          <span className="inline-flex items-center gap-1.5 text-[14px] font-medium text-[#2b2a27]">
                            <svg viewBox="0 0 12 22" className="w-3 h-5 block" aria-hidden="true">
                              <line
                                x1="6"
                                y1="1"
                                x2="6"
                                y2="14"
                                stroke="#141413"
                                strokeWidth="2.4"
                                strokeLinecap="round"
                              />
                              <polygon points="1.5,13 6,21 10.5,13" fill="#141413" />
                            </svg>
                            {idx === 0 ? "触发情景" : "去 · 逐级转呈"}
                          </span>
                          {hasBidirectional && (
                            <span className="inline-flex items-center gap-1.5 text-[14px] font-medium text-[#1a365d]">
                              <svg viewBox="0 0 12 22" className="w-3 h-5 block" aria-hidden="true">
                                <line
                                  x1="6"
                                  y1="8"
                                  x2="6"
                                  y2="21"
                                  stroke="#1a365d"
                                  strokeWidth="2.4"
                                  strokeLinecap="round"
                                />
                                <polygon points="1.5,9 6,1 10.5,9" fill="#1a365d" />
                              </svg>
                              回 · 逐级反馈
                            </span>
                          )}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 6.3 应对思路（职能侧四级优先级规则 ＋ 讨论依据四项风控经验例证） */}
      <div id="section-6.3" className="report-module-stack scroll-mt-18">
        <ReportSectionHeader
          title="6.3 应对思路"
          rightContent={<SectionTrail nodes={BREAKTHROUGH_DISCUSSION_NODES} currentIndex={2} />}
        />

        {/* 并列模块：优化评估框架（导语 ＋ 职能侧四级优先级规则 ＋ 讨论依据四项风控经验例证） */}
        <div className="bg-[#fcfcfb]">
          <div className="pt-2 pb-6 sm:pt-3 sm:pb-8 space-y-8">
            <div className="bg-[#f6f8fb] border-l-[1.5px] border-l-[#9cb0ca] pl-5 pr-4 py-3.5 sm:py-4">
              <p className="text-[15px] sm:text-[16px] text-[#2b2a27] leading-[1.78]">
                {highlightNumbers(
                  "先梳理高沟通流程，再结合**合规与损益**判定规则存废；确需保留的按下列四级优先级**依序评估处置方式**，仅前三级均无法覆盖时才落入**依赖人工**兜底，并选取成熟场景**小步试行迭代**。"
                )}
              </p>
            </div>

            <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 pt-1">
              <div className="report-exhibit-title">
                核心评估原则 · 处置方式四级优先级
              </div>
              <span className="text-[14px] text-[#66635e]">
                按序逐级评估，前一级可解决则不再下沉
              </span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)_auto_minmax(0,1fr)_auto_minmax(0,1fr)] gap-y-4 lg:gap-x-3 xl:gap-x-4 lg:gap-y-0 items-stretch tabular-nums">
              {evaluationPriorityRules.map((rule, idx) => {
                const isBest = rule.tone === "best";
                const isSystem = rule.tone === "system";
                const isWorkflow = rule.tone === "workflow";
                const isFallback = rule.tone === "fallback";

                const cardClass = isBest
                  ? "bg-[#f4f7fa] border-t-[2px] border-t-[#1a365d] border-b border-b-[#d4dde8]"
                  : isSystem
                    ? "bg-[#faf9f6] border-t-[2px] border-t-[#141413] border-b border-b-[#e5e1d8]"
                    : isWorkflow
                      ? "bg-[#faf9f6] border-t-[2px] border-t-[#45648e] border-b border-b-[#e5e1d8]"
                      : "bg-[#f5f3ef] border-t-[2px] [border-top-style:dashed] border-t-[#9c978d] border-b border-b-[#e5e1d8]";

                const rankClass = isBest
                  ? "text-[#1a365d]"
                  : isSystem
                    ? "text-[#141413]"
                    : isWorkflow
                      ? "text-[#45648e]"
                      : "text-[#66635e]";

                const badgeClass = isBest
                  ? "bg-[#1a365d] text-[#fcfcfb]"
                  : isSystem
                    ? "bg-[#141413] text-[#fcfcfb]"
                    : isWorkflow
                      ? "bg-[#f4f7fa] text-[#1a365d]"
                      : "text-[#66635e]";

                const titleClass = isBest
                  ? "text-[#1a365d]"
                  : isSystem
                    ? "text-[#141413]"
                    : isWorkflow
                      ? "text-[#141413]"
                      : "text-[#52504c]";

                const dividerClass = isBest ? "border-[#d4dde8]" : "border-[#e5e1d8]";
                const descClass = isFallback ? "text-[#52504c]" : "text-[#2b2a27]";

                const chevronClass = isBest
                  ? "text-[#1a365d]"
                  : isSystem
                    ? "text-[#66635e]"
                    : "text-[#c7c4bc]";

                return (
                  <React.Fragment key={rule.rank}>
                    <div
                      className={`px-5 py-6 flex flex-col gap-4 ${cardClass}`}
                    >
                      <div className="flex flex-col items-start gap-2.5">
                        <span
                          className={`text-[28px] sm:text-[30px] font-bold tracking-[-0.03em] leading-none ${rankClass}`}
                        >
                          {rule.rank}
                        </span>
                        <span
                          className={`inline-block py-[4px] ${isFallback ? "px-0" : "px-2.5"} text-[14px] font-medium leading-[1.3] whitespace-nowrap ${badgeClass}`}
                        >
                          {rule.badge}
                        </span>
                      </div>
                      <div
                        className={`pt-4 border-t ${dividerClass} text-[18px] sm:text-[19px] font-bold leading-[1.45] tracking-[-0.01em] ${titleClass}`}
                      >
                        {rule.title}
                      </div>
                      <p className={`text-[15px] leading-[1.74] ${descClass}`}>
                        {highlightNumbers(rule.desc)}
                      </p>
                    </div>
                    {idx < evaluationPriorityRules.length - 1 && (
                      <div
                        aria-hidden="true"
                        className={`flex items-center justify-center select-none py-0.5 lg:py-0 ${chevronClass}`}
                      >
                        <svg
                          viewBox="0 0 12 22"
                          className="w-3 h-5 rotate-90 lg:rotate-0"
                          fill="none"
                          aria-hidden="true"
                        >
                          <polyline
                            points="2.5,3 9.5,11 2.5,19"
                            stroke="currentColor"
                            strokeWidth="1.75"
                            strokeLinecap="square"
                            strokeLinejoin="miter"
                          />
                        </svg>
                      </div>
                    )}
                  </React.Fragment>
                );
              })}
            </div>
          </div>

          <div className="pt-4 pb-6 sm:pt-6 sm:pb-8 space-y-8">
            <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
              <div className="report-exhibit-title">
                结合风控过往经验的四类典型例证
              </div>
              <span className="text-[14px] text-[#66635e]">
                上下对应四级优先级 · 含阶段性仍依赖人工事项
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 xl:gap-6 items-stretch tabular-nums">
              {discussionQuestions.map((item) => {
                const isFirst = item.tone === "best";
                const isSystem = item.tone === "system";
                const isFallback = item.tone === "fallback";

                const cardClass = isFirst
                  ? "bg-[#f4f7fa] border-t-[2px] border-t-[#1a365d] border-b border-b-[#d4dde8]"
                  : isSystem
                    ? "bg-[#faf9f6] border-t-[2px] border-t-[#141413] border-b border-b-[#e5e1d8]"
                    : isFallback
                      ? "bg-[#f5f3ef] border-t-[2px] [border-top-style:dashed] border-t-[#9c978d] border-b border-b-[#e5e1d8]"
                      : "bg-[#faf9f6] border-t-[2px] border-t-[#45648e] border-b border-b-[#e5e1d8]";

                const codeClass = isFirst
                  ? "text-[#1a365d]"
                  : isSystem
                    ? "text-[#66635e]"
                    : isFallback
                      ? "text-[#66635e]"
                      : "text-[#45648e]";

                const badgeLabel = isFirst
                  ? "第一 · 流程取消"
                  : isSystem
                    ? "第二 · 系统替代"
                    : isFallback
                      ? "第四 · 依赖人工"
                      : "第三 · 工单流转";

                const badgeClass = isFirst
                  ? "text-[14px] font-semibold text-[#1a365d] whitespace-nowrap"
                  : isSystem
                    ? "text-[14px] font-medium text-[#52504c] whitespace-nowrap"
                    : isFallback
                      ? "text-[14px] font-medium text-[#66635e] whitespace-nowrap"
                      : "text-[14px] font-medium text-[#45648e] whitespace-nowrap";

                const topicClass = isFirst
                  ? "text-[#1a365d]"
                  : isFallback
                    ? "text-[#52504c]"
                    : "text-[#141413]";

                const dividerClass = isFirst ? "border-[#d4dde8]" : "border-[#e5e1d8]";
                const nowTextClass = isFirst
                  ? "text-[#1a365d]"
                  : isSystem
                    ? "text-[#141413]"
                    : "text-[#45648e]";

                return (
                  <div
                    key={item.code}
                    className={`px-4 py-5 xl:px-5 xl:py-6 flex flex-col gap-4 ${cardClass}`}
                  >
                    <div className="space-y-3.5">
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <span
                          className={`text-[14px] font-semibold tracking-[0.04em] leading-none ${codeClass}`}
                        >
                          {item.code}
                        </span>
                        <span className={badgeClass}>
                          {badgeLabel}
                        </span>
                      </div>
                      <div className={`pt-3.5 border-t ${dividerClass} space-y-2`}>
                        <div
                          className={`text-[18px] xl:text-[19px] font-bold leading-[1.42] tracking-[-0.01em] ${topicClass}`}
                        >
                          {item.topic}
                        </div>
                        <div className="text-[14px] xl:text-[15px] text-[#52504c] font-medium leading-[1.64]">
                          {item.question}
                        </div>
                      </div>
                    </div>

                    {item.examples && item.examples.length > 0 && (
                      <div className={`divide-y ${dividerClass} border-t ${dividerClass} flex-1 flex flex-col lg:grid lg:grid-rows-2`}>
                        {item.examples.map((example) => (
                          <div
                            key={example.before}
                            className="py-4 xl:py-5 first:pt-4 xl:first:pt-5 last:pb-0 flex flex-col justify-start gap-2.5"
                          >
                            <div className="grid grid-cols-[40px_minmax(0,1fr)] gap-x-2 items-baseline">
                              <span className="text-[14px] font-semibold text-[#66635e] whitespace-nowrap">
                                原来
                              </span>
                              <span className="text-[14px] xl:text-[15px] text-[#52504c] leading-[1.68]">
                                {highlightNumbers(example.before)}
                              </span>
                            </div>
                            <div className="grid grid-cols-[40px_minmax(0,1fr)] gap-x-2 items-baseline">
                              <span
                                className={`text-[14px] font-bold whitespace-nowrap ${nowTextClass}`}
                              >
                                现在
                              </span>
                              <div className="text-[14px] xl:text-[15px] text-[#141413] font-medium leading-[1.7]">
                                {highlightNumbers(example.after)}
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}

                    {item.manualStatus && (
                      <div className={`divide-y ${dividerClass} border-t ${dividerClass} flex-1 flex flex-col lg:grid lg:grid-rows-2`}>
                        <div className="py-4 xl:py-5 first:pt-4 xl:first:pt-5 flex flex-col justify-start gap-2.5">
                          <div className="grid grid-cols-[40px_minmax(0,1fr)] gap-x-2 items-baseline">
                            <span className="text-[14px] font-semibold text-[#66635e] whitespace-nowrap">
                              {item.manualStatus.label}
                            </span>
                            <div className="space-y-3">
                              {item.manualStatus.items.map((entry) => (
                                <div key={entry.name} className="space-y-0.5">
                                  <div className="text-[14px] xl:text-[15px] font-bold text-[#141413] leading-[1.45]">
                                    {entry.name}
                                  </div>
                                  <p className="text-[14px] xl:text-[15px] text-[#52504c] leading-[1.68]">
                                    {highlightNumbers(entry.detail)}
                                  </p>
                                </div>
                              ))}
                            </div>
                          </div>
                        </div>

                        <div className="py-4 xl:py-5 last:pb-0 flex flex-col justify-start gap-2.5">
                          <div className="grid grid-cols-[40px_minmax(0,1fr)] gap-x-2 items-baseline">
                            <span className="text-[14px] font-bold text-[#1a365d] whitespace-nowrap">
                              {item.manualStatus.remarkLabel}
                            </span>
                            <div className="text-[14px] xl:text-[15px] text-[#141413] font-medium leading-[1.7]">
                              {highlightNumbers(item.manualStatus.remark)}
                            </div>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            <p className="pt-2 text-[13px] text-[#66635e] leading-[1.68]">
              注：既有规则与流程多形成于特定历史阶段，具体是否调整及推进节奏，由业务、产品、财务、风控等相关部门各自评估决定。
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
