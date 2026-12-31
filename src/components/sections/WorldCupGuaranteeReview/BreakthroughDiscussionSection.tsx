import React from "react";
import {
  ReportBubbleList,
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
  subDimension: string;
  subTag: string;
  observation: string;
  potentialImpact: string;
}

const riskObservationRows: RiskObservationRow[] = [
  {
    groupId: "revenue",
    groupSpan: 3,
    operator: "+",
    dimensionTitle: "收入",
    relatedRole: "业绩",
    accentGroup: false,
    subDimension: "01 行业新 · 平台新",
    subTag: "纯新增量",
    observation:
      "受外部政策、舆论以及虚拟币、行业上下游周边营销服务严管等环境制约，**行业纯新增客户拓展难度上升**，在日常进件中占比相对有限。",
    potentialImpact:
      "外部纯拉新的**增长空间、预期与行业回暖节奏存在不确定性**，短期获客边际成本可能相对偏高。",
  },
  {
    groupId: "revenue",
    dimensionTitle: "收入",
    accentGroup: false,
    subDimension: "02 行业老 · 平台新",
    subTag: "存量迁移",
    observation:
      "从同业迁移而来的客户普遍熟悉行业机制，**在不同平台间流转与对比优惠**的行为较为常见。",
    potentialImpact:
      "存量竞争下**客户黏性可能偏弱**，往往需要投入更多成本用于维护与转化留存，**才有机会兑现客户价值**。",
  },
  {
    groupId: "revenue",
    dimensionTitle: "收入",
    accentGroup: false,
    subDimension: "03 平台老 · 多账号",
    subTag: "体系内循环",
    observation:
      "日常审核中观察到部分本体系老客**在多站点间反复开号或跨站参与活动**，部分涉及优惠套利。",
    potentialImpact:
      "此类流转**较难产生集团净新增收入**，同时可能重复消耗活动预算、衍生业绩刷子提成成本，并增加审核工作量。",
  },
  {
    groupId: "cost",
    groupSpan: 2,
    operator: "−",
    dimensionTitle: "成本",
    relatedRole: "职能",
    accentGroup: true,
    subDimension: "01 综合成本",
    subTag: "协作与多地配套",
    observation:
      "部分规则与业务事项需要客户、客服、运营及风控、财务**多方重复沟通核对**，且涉及多地团队配套。",
    potentialImpact:
      "**跨环节协调耗时及场地、管理等综合成本**可能同步增加；此类隐性成本与效率投入**带来的业务增益有限，整体 ROI 偏低**。",
  },
  {
    groupId: "cost",
    dimensionTitle: "成本",
    accentGroup: true,
    subDimension: "02 红利成本",
    subTag: "补贴结构与分层",
    observation:
      "不同价值客户群体的补贴回报与规则匹配度存在差异；部分客户**几乎不产生有效流水，通过对打、移分套出补贴**，亦有账面负盈利账户**实际多为红利与返水消耗，未形成真实价值**。",
    potentialImpact:
      "若补贴结构与客户分层匹配不够精细，**实际利润率可能受到一定影响**。",
  },
  {
    groupId: "loss",
    groupSpan: 1,
    operator: "−",
    dimensionTitle: "损失",
    relatedRole: "风控",
    accentGroup: true,
    subDimension: "刷量与套利风险",
    subTag: "异常损耗与口径",
    observation:
      "日常审核中仍可见部分**业绩刷量、异常套利行为**（常规防控见 2.0–5.0 章节）。",
    potentialImpact:
      "部分表面业绩可能包含无效增量，使**经营评价与实际净贡献产生一定偏差**。",
  },
];

const mobileRiskGroups = [
  {
    groupId: "revenue",
    title: "+ 收入",
    relatedRole: "业绩",
    subtitle: "增量与来源结构",
    accent: false,
    items: riskObservationRows.filter((r) => r.groupId === "revenue"),
  },
  {
    groupId: "cost",
    title: "− 成本",
    relatedRole: "职能",
    subtitle: "综合成本与红利成本",
    accent: true,
    items: riskObservationRows.filter((r) => r.groupId === "cost"),
  },
  {
    groupId: "loss",
    title: "− 经营损失",
    relatedRole: "风控",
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
    stroke: "#8a867e",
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
    problemTitle: "等待与解释过程较长",
    problem: "触发限制或补件时，等待与解释周期偏长。",
    accent: true,
  },
  {
    step: "03",
    role: "客服 / 维护",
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
    role: "风控 · 财务",
    action: "个案核对 · 逐级反馈",
    boxX: 804,
    fill: "#fcfcfb",
    stroke: "#1a365d",
    textColor: "#1a365d",
    problemTitle: "个案核对需投入工时",
    problem: "个案核对耗费工时，易挤占核心业务精力。",
    accent: true,
    parallelPeers: [
      { label: "05 风控", sub: "核查风险并反馈" },
      { label: "05 财务", sub: "核对账款并反馈" },
    ],
  },
];

const evaluationPriorityRules = [
  {
    rank: "第一",
    badge: "最优 · 直接做减法",
    title: "不应该存在",
    desc: "先评估规则本身是否带来正向增益；若无增益甚至净损益为负，直接取消规则及下游配套流程。",
    tone: "best" as const,
  },
  {
    rank: "第二",
    badge: "次优 · 系统直办",
    title: "应该存在，系统直接解决",
    desc: "确有必要保留的事项，优先由系统规则自动判断、测算并执行，直接替代人工传话与手工录入。",
    tone: "system" as const,
  },
  {
    rank: "第三",
    badge: "过渡 · 线上留痕",
    title: "应该存在，系统工单解决",
    desc: "暂无法全自动完结的审批与核验，统一收敛至后台工单按标准流转，杜绝群聊派单与无痕沟通。",
    tone: "workflow" as const,
  },
  {
    rank: "第四",
    badge: "最差兜底 · 严格受控",
    title: "应该存在，依赖人工",
    desc: "仅前三级均无法覆盖的高复杂或例外个案才兜底交由人工介入，作为最末位选择严控人力投入。",
    tone: "fallback" as const,
  },
];

const discussionQuestions = [
  {
    code: "01",
    topic: "存在前提",
    question: "是不是本来就不应该存在？",
    examples: [
      {
        outcome: "流程取消",
        before: "核实款项是否真实到账，需由风控跨部门找财务人工确认。",
        after: "本不应存在，已取消跨部门确认动作。",
      },
      {
        outcome: "流程取消",
        before: "大额额度代存，需由风控转交运营、再由运营向代理逐层核实。",
        after: "本不应存在，已免除多环节往返核验。",
      },
    ],
    accent: false,
  },
  {
    code: "02",
    topic: "系统替代",
    question: "必须存在是否可系统直接解决？",
    examples: [
      {
        outcome: "系统替代",
        before: "扣款需风控人工发群，下分组等待申请、测算后再手工录入执行。",
        after: "已全面自动化处理，替代人工传话、测算与手工录入。",
      },
      {
        outcome: "系统替代",
        before: "体育内嵌玩非体育输光后未自动解锁，产生大量人工解锁申请。",
        after: "系统识别输光后自动解锁，压降约 15%–20% 无效单。",
      },
    ],
    accent: true,
  },
  {
    code: "03",
    topic: "系统流程",
    question: "无法直办是否可走工单流转？",
    examples: [
      {
        outcome: "工单流转",
        before: "红利、上标下标与会员禁用等高敏操作，原先靠 TG 群反复报单与口头核对。",
        after: "已全部转入后台工单分级审批，通过后自动执行并 100% 留痕。",
      },
      {
        outcome: "工单流转",
        before: "实名资料审核与出款复审，原先需跨岗群内传图传递与人工盯办。",
        after: "统一走后台工单流转并自动标红高危备注，替代群聊传递与人工催办。",
      },
    ],
    accent: false,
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

        <div className="border-t border-t-[#141413] border-b border-b-[#141413] bg-[#fcfcfb]">
          {/* 简化经营分析框架表头说明 */}
          <div className="py-4 border-b border-[#d6d3cc] flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1.5 tabular-nums">
            <div className="text-[16px] sm:text-[17px] font-bold text-[#141413] leading-relaxed">
              <span>简化经营分析框架：</span>
              <span className="whitespace-nowrap">净收益</span>
              <span className="mx-1.5 text-[#66635e] font-normal">=</span>
              <span className="whitespace-nowrap">收入</span>
              <span className="mx-1.5 text-[#66635e] font-normal">−</span>
              <span className="whitespace-nowrap text-[#1a365d]">
                成本
                <span className="text-[13px] font-medium ml-1">（综合成本 ＋ 红利成本）</span>
              </span>
              <span className="mx-1.5 text-[#1a365d] font-normal">−</span>
              <span className="whitespace-nowrap text-[#1a365d]">经营损失</span>
            </div>
            <span className="text-[12.5px] sm:text-[13px] text-[#52504c]">
              基于风控日常工作观察整理，具体经营影响待结合各部门数据核实
            </span>
          </div>

          {/* 桌面端：四列分组矩阵（关联角色作为标签并入观察维度列） */}
          <div className="hidden md:block overflow-x-auto">
            <table className="w-full border-collapse text-left text-[14.5px] tabular-nums">
              <thead>
                <tr className="border-b border-[#141413] text-[13px] font-semibold text-[#52504c]">
                  <th className="py-3 pl-0 pr-3 w-[10%] whitespace-nowrap">观察维度</th>
                  <th className="py-3 px-3 w-[17%]">细分维度</th>
                  <th className="py-3 px-4 w-[38%]">风控关注到的现象</th>
                  <th className="py-3 pl-4 pr-0 w-[35%]">可能的经营影响</th>
                </tr>
              </thead>
              <tbody>
                {riskObservationRows.map((row, idx) => {
                  const isGroupStart = Boolean(row.groupSpan);
                  const isFirst = idx === 0;
                  return (
                    <tr
                      key={`${row.groupId}-${row.subDimension}`}
                      className={
                        isGroupStart && !isFirst
                          ? "border-t border-[#141413]"
                          : "border-t border-[#ebe8e1]"
                      }
                    >
                      {isGroupStart && (
                        <td
                          rowSpan={row.groupSpan}
                          className="py-4 pl-0 pr-3 align-middle border-r border-[#ebe8e1] whitespace-nowrap"
                        >
                          <div className="flex flex-col items-start gap-1.5">
                            <div
                              className={`text-[14px] font-bold ${
                                row.accentGroup ? "text-[#1a365d]" : "text-[#141413]"
                              }`}
                            >
                              {row.operator && <span className="mr-1">{row.operator}</span>}
                              {row.dimensionTitle}
                            </div>
                            {row.relatedRole && (
                              <span
                                className={`inline-block px-1.5 py-0.5 text-[11.5px] font-semibold leading-tight border ${
                                  row.accentGroup
                                    ? "text-[#1a365d] border-[#1a365d]/30 bg-[#f6f8fb]"
                                    : "text-[#52504c] border-[#d6d3cc] bg-[#f5f3ef]"
                                }`}
                              >
                                {row.relatedRole}
                              </span>
                            )}
                          </div>
                        </td>
                      )}

                      <td className="py-4 px-3 align-top">
                        <div className="space-y-1">
                          <div className="text-[15px] font-bold text-[#141413] leading-snug">
                            {row.subDimension}
                          </div>
                          <div className="text-[12.5px] font-medium text-[#66635e]">
                            {row.subTag}
                          </div>
                        </div>
                      </td>

                      <td className="py-4 px-4 align-top text-[#262523] leading-[1.68]">
                        {highlightNumbers(row.observation)}
                      </td>

                      <td className="py-4 pl-4 pr-0 align-top text-[#262523] leading-[1.68]">
                        {highlightNumbers(row.potentialImpact)}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {/* 移动端：按收入、成本、经营损失分组纵向展示，免去横向滚动 */}
          <div className="md:hidden divide-y divide-[#141413]">
            {mobileRiskGroups.map((group) => (
              <div key={group.groupId} className="py-4 space-y-3">
                <div className="flex flex-wrap items-center gap-2">
                  <span
                    className={`text-[16px] font-bold ${
                      group.accent ? "text-[#1a365d]" : "text-[#141413]"
                    }`}
                  >
                    {group.title}
                  </span>
                  <span
                    className={`inline-block px-1.5 py-0.5 text-[11.5px] font-semibold leading-tight border ${
                      group.accent
                        ? "text-[#1a365d] border-[#1a365d]/30 bg-[#f6f8fb]"
                        : "text-[#52504c] border-[#d6d3cc] bg-[#f5f3ef]"
                    }`}
                  >
                    {group.relatedRole}
                  </span>
                </div>

                <div className="divide-y divide-[#ebe8e1] border-t border-[#ebe8e1]">
                  {group.items.map((item) => (
                    <div key={item.subDimension} className="py-3.5 space-y-2 text-[14px] leading-[1.66]">
                      <div className="flex items-baseline justify-between gap-2">
                        <span className="text-[15px] font-bold text-[#141413]">
                          {item.subDimension}
                        </span>
                        <span className="text-[12.5px] font-medium text-[#66635e]">
                          {item.subTag}
                        </span>
                      </div>
                      <div className="space-y-1.5">
                        <div>
                          <span className="font-bold text-[#52504c] mr-1.5">观察：</span>
                          <span className="text-[#262523]">{highlightNumbers(item.observation)}</span>
                        </div>
                        <div>
                          <span className="font-bold text-[#52504c] mr-1.5">可能影响：</span>
                          <span className="text-[#262523]">
                            {highlightNumbers(item.potentialImpact)}
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* 独立承上启下高亮块：为什么聚焦综合成本 */}
      <div className="my-1 border-l-[3px] border-[#1a365d] bg-[#fcfcfb] pl-5 sm:pl-6 py-2 space-y-2.5">
        <div className="text-[12.5px] font-bold tracking-[0.04em] text-[#1a365d]">
          为什么聚焦综合成本
        </div>
        <p className="text-[16px] sm:text-[17.5px] font-bold text-[#141413] leading-[1.58]">
          业务增量且回暖周期都具有不确定性，但成本却是刚性、持续要付出的——针对成本做出合适优化，就能及时产生实际价值。
        </p>
        <ReportBubbleList
          items={[
            {
              code: "01",
              label: "流程冗余",
              tone: "accent",
              content: (
                <>
                  内部本身存在较多<strong className="font-semibold text-[#141413]">冗余业务流程</strong>，具备直接优化空间。
                </>
              ),
            },
            {
              code: "02",
              label: "人效对比",
              tone: "accent",
              content: (
                <>
                  横向行业对比客观看，整体<strong className="font-semibold text-[#141413]">人效水平</strong>具有提升空间。
                </>
              ),
            },
          ]}
        />
      </div>

      {/* 6.2 应对思路（第二视觉中心：双向沟通链路图 ＋ 轻量结论与评估模块） */}
      <div id="section-6.2" className="report-module-stack scroll-mt-18">
        <ReportSectionHeader
          title="6.2 应对思路"
          rightContent={<SectionTrail nodes={BREAKTHROUGH_DISCUSSION_NODES} currentIndex={1} />}
        />

        {/* 视觉中心二：典型情景（双向链路图）＋ 观察导语 */}
        <div className="border-t border-t-[#141413] border-b border-b-[#141413] bg-[#fcfcfb] divide-y divide-[#d6d3cc]">
          <div className="py-4 sm:py-5 space-y-2">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <span className="text-[14px] font-bold text-[#141413]">
                典型业务情景 · 多角色链路上的信息往返
              </span>
              <span className="text-[12.5px] text-[#52504c]">
                典型情景示意，实际路径因事项而异
              </span>
            </div>
            <p className="text-[13.5px] text-[#52504c] leading-[1.68]">
              <span className="font-bold text-[#1a365d] mr-1">观察：</span>
              {highlightNumbers(
                "实际运行中，不少表面看似合理的规则为了落地与闭环，往往牵动前中后台协同承接，**最终可能出现几十上百人围绕相关规则与流程运转服务的情况**。若规则本身**未能带来正向增益甚至存在净损益**，首要评估的是**这些规则及流程是否应当存在**——剔除无增益规则或精简前置流程后，下游配套服务与沟通投入也有望同步缩减，实际效果待共同验证。"
              )}
            </p>
          </div>

          <div className="py-5 space-y-4">

            {/* 桌面端：高精度矢量链路（严格对齐下方 5 列 HTML 栏目：col 16.25% + gap 4.6875%） */}
            <div className="hidden lg:block space-y-2">
              <div className="flex items-center justify-end gap-5 text-[12px] text-[#52504c]">
                <span className="inline-flex items-center gap-1.5">
                  <span className="inline-block w-4 h-[2.5px] bg-[#141413]" />
                  去 · 逐级转呈
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="inline-block w-4 h-[2.5px] bg-[#1a365d]" />
                  回 · 逐级反馈
                </span>
              </div>
              <svg
                viewBox="-1 0 962 98"
                className="w-full h-auto block select-none"
                role="img"
                aria-label="典型沟通情景链路示意图：规则触发后在客户、客服维护、运营与并列的风控、财务之间双向确认"
              >
                <defs>
                  <marker
                    id="relay-go-arrow"
                    viewBox="0 0 10 10"
                    refX="7.5"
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
                    refX="7.5"
                    refY="5"
                    markerWidth="6.2"
                    markerHeight="6.2"
                    orient="auto"
                  >
                    <path d="M 1 1.5 L 8.5 5 L 1 8.5 z" fill="#1a365d" />
                  </marker>
                </defs>

                {relayStations.map((st, idx) => {
                  const centerX = st.boxX + 78;
                  const nextX = st.boxX + 156;
                  const gapEnd = nextX + 45;
                  const isFirstEdge = idx === 0;
                  const isMiddleEdge = idx === 1 || idx === 2;
                  const isParallelSplitEdge = idx === 3;
                  const isParallelNode = idx === 4;

                  return (
                    <g key={st.step}>
                      {isParallelNode ? (
                        <>
                          {/* 上：05 风控 */}
                          <rect
                            x={st.boxX}
                            y={4}
                            width={156}
                            height={34}
                            fill="#fcfcfb"
                            stroke="#1a365d"
                            strokeWidth={1.5}
                          />
                          <text
                            x={st.boxX + 11}
                            y={25.5}
                            fill="#1a365d"
                            fontSize="13.5"
                            fontWeight="700"
                            fontFamily="var(--font-sans, sans-serif)"
                          >
                            05 风控
                            <tspan fill="#52504c" fontSize="11.5" fontWeight="500">
                              {" "}· 核查风险
                            </tspan>
                          </text>

                          {/* 下：05 财务（与风控并列） */}
                          <rect
                            x={st.boxX}
                            y={44}
                            width={156}
                            height={34}
                            fill="#fcfcfb"
                            stroke="#1a365d"
                            strokeWidth={1.5}
                          />
                          <text
                            x={st.boxX + 11}
                            y={65.5}
                            fill="#1a365d"
                            fontSize="13.5"
                            fontWeight="700"
                            fontFamily="var(--font-sans, sans-serif)"
                          >
                            05 财务
                            <tspan fill="#52504c" fontSize="11.5" fontWeight="500">
                              {" "}· 核对账款
                            </tspan>
                          </text>
                        </>
                      ) : (
                        <>
                          <rect
                            x={st.boxX}
                            y={4}
                            width={156}
                            height={74}
                            fill={st.fill}
                            stroke={st.stroke}
                            strokeWidth={st.accent ? 1.5 : 1.15}
                          />
                          <text
                            x={st.boxX + 14}
                            y={33}
                            fill={st.textColor}
                            fontSize="14.5"
                            fontWeight="700"
                            fontFamily="var(--font-sans, sans-serif)"
                          >
                            {st.step} {st.role}
                          </text>
                          <text
                            x={st.boxX + 14}
                            y={56}
                            fill="#52504c"
                            fontSize="12"
                            fontWeight="500"
                            fontFamily="var(--font-sans, sans-serif)"
                          >
                            {st.action}
                          </text>
                        </>
                      )}

                      {/* 向下映射刻度线，对接下方 5 列关键观察 */}
                      <line
                        x1={centerX}
                        y1={78}
                        x2={centerX}
                        y2={98}
                        stroke={st.accent ? "#1a365d" : "#b8b4ac"}
                        strokeWidth="1.5"
                      />

                      {isFirstEdge && (
                        <line
                          x1={nextX + 4}
                          y1={41}
                          x2={gapEnd - 5}
                          y2={41}
                          stroke="#141413"
                          strokeWidth="3"
                          strokeLinecap="round"
                          markerEnd="url(#relay-go-arrow)"
                        />
                      )}

                      {isMiddleEdge && (
                        <>
                          <line
                            x1={nextX + 4}
                            y1={32}
                            x2={gapEnd - 5}
                            y2={32}
                            stroke="#141413"
                            strokeWidth="3"
                            strokeLinecap="round"
                            markerEnd="url(#relay-go-arrow)"
                          />
                          <line
                            x1={gapEnd - 4}
                            y1={50}
                            x2={nextX + 5}
                            y2={50}
                            stroke="#1a365d"
                            strokeWidth="3"
                            strokeLinecap="round"
                            markerEnd="url(#relay-back-arrow)"
                          />
                        </>
                      )}

                      {isParallelSplitEdge && (
                        <>
                          {/* 运营 ↔ 05 风控（并列上路） */}
                          <line
                            x1={nextX + 4}
                            y1={14}
                            x2={gapEnd - 5}
                            y2={14}
                            stroke="#141413"
                            strokeWidth="2.8"
                            strokeLinecap="round"
                            markerEnd="url(#relay-go-arrow)"
                          />
                          <line
                            x1={gapEnd - 4}
                            y1={28}
                            x2={nextX + 5}
                            y2={28}
                            stroke="#1a365d"
                            strokeWidth="2.8"
                            strokeLinecap="round"
                            markerEnd="url(#relay-back-arrow)"
                          />
                          {/* 运营 ↔ 05 财务（并列下路） */}
                          <line
                            x1={nextX + 4}
                            y1={54}
                            x2={gapEnd - 5}
                            y2={54}
                            stroke="#141413"
                            strokeWidth="2.8"
                            strokeLinecap="round"
                            markerEnd="url(#relay-go-arrow)"
                          />
                          <line
                            x1={gapEnd - 4}
                            y1={68}
                            x2={nextX + 5}
                            y2={68}
                            stroke="#1a365d"
                            strokeWidth="2.8"
                            strokeLinecap="round"
                            markerEnd="url(#relay-back-arrow)"
                          />
                        </>
                      )}
                    </g>
                  );
                })}
              </svg>

              {/* 精准对齐的 5 列关键观察（每列一句核心观察） */}
              <div className="grid grid-cols-5 gap-[4.6875%]">
                {relayStations.map((st) => (
                  <div
                    key={st.step}
                    className={`pt-2.5 border-t-[2px] space-y-1 ${
                      st.accent ? "border-[#1a365d]" : "border-[#b8b4ac]"
                    }`}
                  >
                    <div
                      className={`text-[12.5px] font-bold leading-snug ${
                        st.accent ? "text-[#1a365d]" : "text-[#141413]"
                      }`}
                    >
                      {st.problemTitle}
                    </div>
                    <p className="text-[12.5px] text-[#52504c] leading-[1.6]">{st.problem}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* 移动端响应式竖向链路 */}
            <div className="lg:hidden space-y-2.5">
              {relayStations.map((st, idx) => {
                const hasBidirectional = idx >= 1 && idx < relayStations.length - 1;
                return (
                  <div key={st.step} className="space-y-2">
                    <div
                      className={`p-3 border space-y-1.5 ${
                        st.accent
                          ? "border-[#1a365d] bg-[#fcfcfb]"
                          : st.step === "01"
                          ? "border-[#c7c4bc] bg-[#f5f3ef]"
                          : "border-[#8a867e] bg-[#fcfcfb]"
                      }`}
                    >
                      {"parallelPeers" in st && st.parallelPeers ? (
                        <div className="grid grid-cols-2 gap-2.5">
                          {st.parallelPeers.map((peer) => (
                            <div
                              key={peer.label}
                              className="px-2.5 py-2 border border-[#1a365d]/60 bg-[#fcfcfb]"
                            >
                              <div className="text-[13.5px] font-bold text-[#1a365d]">
                                {peer.label}
                              </div>
                              <div className="text-[11.5px] text-[#52504c] mt-0.5">
                                {peer.sub}
                              </div>
                            </div>
                          ))}
                        </div>
                      ) : (
                        <div className="flex items-baseline justify-between gap-2">
                          <span
                            className={`text-[14px] font-bold ${
                              st.accent ? "text-[#1a365d]" : "text-[#141413]"
                            }`}
                          >
                            {st.step} {st.role}
                          </span>
                          <span className="text-[12px] text-[#52504c]">{st.action}</span>
                        </div>
                      )}
                      <div className="pt-1.5 border-t border-[#ebe8e1] text-[12.5px] leading-[1.58]">
                        <span
                          className={`font-bold mr-1.5 ${
                            st.accent ? "text-[#1a365d]" : "text-[#141413]"
                          }`}
                        >
                          {st.problemTitle}：
                        </span>
                        <span className="text-[#52504c]">{st.problem}</span>
                      </div>
                    </div>

                    {idx < relayStations.length - 1 && (
                      <div
                        aria-hidden="true"
                        className="flex items-center justify-center gap-5 py-0.5"
                      >
                        <span className="inline-flex items-center gap-1 text-[11.5px] font-semibold text-[#141413]">
                          <svg viewBox="0 0 12 22" className="w-3 h-5 block">
                            <line
                              x1="6"
                              y1="1"
                              x2="6"
                              y2="14"
                              stroke="#141413"
                              strokeWidth="2.8"
                              strokeLinecap="round"
                            />
                            <polygon points="1.5,13 6,21 10.5,13" fill="#141413" />
                          </svg>
                          {idx === 0 ? "触发情景" : "去 · 逐级转呈"}
                        </span>
                        {hasBidirectional && (
                          <span className="inline-flex items-center gap-1 text-[11.5px] font-semibold text-[#1a365d]">
                            <svg viewBox="0 0 12 22" className="w-3 h-5 block">
                              <line
                                x1="6"
                                y1="8"
                                x2="6"
                                y2="21"
                                stroke="#1a365d"
                                strokeWidth="2.8"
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

        {/* 并列模块二：优化评估框架（职能侧四级优先级规则 ＋ 讨论依据三项风控经验例证） */}
        <div className="border-t border-t-[#141413] border-b border-b-[#141413] bg-[#fcfcfb] divide-y divide-[#d6d3cc]">
          <div className="py-4 sm:py-5 space-y-2">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <span className="text-[14px] font-bold text-[#141413]">
                优化评估
              </span>
              <span className="text-[12.5px] text-[#52504c]">
                供跨部门联合评估参考
              </span>
            </div>
            <p className="text-[13.5px] text-[#52504c] leading-[1.68]">
              先梳理高沟通流程，再结合合规与损益判定规则存废；确需保留的按职能侧四级优先级逐级评估处置方式，并选取成熟场景小步试行迭代。
            </p>
          </div>

          {/* 职能侧处置优先级规则（第一最优 → 第四最差兜底） */}
          <div className="py-4 sm:py-5 space-y-3">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <div className="text-[13.5px] font-bold text-[#141413]">
                职能侧处理优先级规则{" "}
                <span className="font-normal text-[#66635e] ml-1">· 依序评估，最差才落入人工</span>
              </div>
              <span className="text-[12px] font-medium text-[#52504c]">
                第一（最优） → 第四（兜底）
              </span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)_auto_minmax(0,1fr)_auto_minmax(0,1fr)] gap-y-1.5 lg:gap-x-2.5 lg:gap-y-0 tabular-nums">
              {evaluationPriorityRules.map((rule, idx) => {
                const isBest = rule.tone === "best";
                const isSystem = rule.tone === "system";
                const isFallback = rule.tone === "fallback";
                return (
                  <React.Fragment key={rule.rank}>
                    <div
                      className={`border p-3.5 flex flex-col justify-between gap-2 ${
                        isSystem
                          ? "border-[#1a365d]/45 bg-[#f6f8fb]"
                          : isBest
                            ? "border-[#141413]/40 bg-[#ffffff]"
                            : isFallback
                              ? "border-dashed border-[#c7c4bc] bg-[#f8f7f4]"
                              : "border-[#d6d3cc] bg-[#ffffff]"
                      }`}
                    >
                      <div className="space-y-1.5">
                        <div className="flex items-center justify-between gap-2">
                          <span
                            className={`text-[12px] font-bold ${
                              isSystem
                                ? "text-[#1a365d]"
                                : isFallback
                                  ? "text-[#66635e]"
                                  : "text-[#141413]"
                            }`}
                          >
                            {rule.rank}
                          </span>
                          <span
                            className={`text-[11.5px] font-medium px-1.5 py-0.5 border ${
                              isSystem
                                ? "border-[#1a365d]/30 text-[#1a365d] bg-[#ffffff]"
                                : isFallback
                                  ? "border-[#d6d3cc] text-[#66635e] bg-[#ffffff]"
                                  : "border-[#d6d3cc] text-[#52504c] bg-[#faf9f6]"
                            }`}
                          >
                            {rule.badge}
                          </span>
                        </div>
                        <div
                          className={`text-[14px] font-bold leading-snug ${
                            isFallback ? "text-[#52504c]" : "text-[#141413]"
                          }`}
                        >
                          {rule.title}
                        </div>
                      </div>
                      <p
                        className={`text-[12.5px] leading-[1.6] ${
                          isFallback ? "text-[#66635e]" : "text-[#52504c]"
                        }`}
                      >
                        {rule.desc}
                      </p>
                    </div>
                    {idx < evaluationPriorityRules.length - 1 && (
                      <div
                        aria-hidden="true"
                        className="flex items-center justify-center select-none text-[18px] lg:text-[22px] font-semibold leading-none text-[#52504c] py-0.5 lg:py-0"
                      >
                        <span className="inline-block rotate-90 lg:rotate-0">&gt;</span>
                      </div>
                    )}
                  </React.Fragment>
                );
              })}
            </div>
          </div>

          <div className="divide-y divide-[#ebe8e1]">
            <div className="pt-4 pb-5 space-y-3.5">
              <div className="text-[13.5px] font-bold text-[#141413]">
                讨论依据 <span className="font-normal text-[#66635e] ml-1">· 结合风控过往经验的三类典型例证</span>
              </div>
              <div className="grid grid-cols-1 lg:grid-cols-3 lg:divide-x divide-y lg:divide-y-0 divide-[#ebe8e1]">
                {discussionQuestions.map((item, idx) => (
                  <div
                    key={item.code}
                    className={`space-y-2.5 text-[13.5px] leading-[1.62] ${
                      idx === 0
                        ? "pb-5 lg:pb-0 lg:pr-6"
                        : idx === 1
                          ? "py-5 lg:py-0 lg:px-6"
                          : "pt-5 lg:pt-0 lg:pl-6"
                    }`}
                  >
                    <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5 leading-[1.5]">
                      <span
                        className={`text-[12px] font-bold tabular-nums shrink-0 ${
                          item.accent ? "text-[#1a365d]" : "text-[#66635e]"
                        }`}
                      >
                        {item.code}
                      </span>
                      <span className="font-bold text-[#141413] shrink-0">{item.topic}</span>
                      <span className="text-[#c7c4bc] shrink-0" aria-hidden="true">·</span>
                      <span className="text-[#262523] font-medium">{item.question}</span>
                    </div>
                    {item.examples && item.examples.length > 0 && (
                      <div className="space-y-2.5 pt-1">
                        {item.examples.map((example) => {
                          const isSystem = example.outcome === "系统替代";
                          const isWorkflow = example.outcome === "工单流转";
                          return (
                            <div
                              key={example.before}
                              className={`border-l-2 pl-3 pr-3 py-2.5 bg-[#f6f5f2] space-y-1.5 text-[12.5px] leading-[1.58] ${
                                isSystem
                                  ? "border-[#1a365d]"
                                  : isWorkflow
                                    ? "border-[#52504c]"
                                    : "border-[#141413]"
                              }`}
                            >
                              <div className="grid grid-cols-[32px_minmax(0,1fr)] gap-x-1.5 items-baseline">
                                <span className="font-semibold text-[#66635e]">原来</span>
                                <span className="text-[#52504c]">{example.before}</span>
                              </div>
                              <div className="grid grid-cols-[32px_minmax(0,1fr)] gap-x-1.5 items-baseline">
                                <span
                                  className={`font-bold ${
                                    isSystem
                                      ? "text-[#1a365d]"
                                      : isWorkflow
                                        ? "text-[#52504c]"
                                        : "text-[#141413]"
                                  }`}
                                >
                                  现在
                                </span>
                                <div className="text-[#141413] font-semibold leading-[1.6]">
                                  <span
                                    className={`inline-block align-baseline px-2 py-0.5 mr-2 text-[11.5px] font-bold tracking-[0.04em] leading-tight text-[#fcfcfb] ${
                                      isSystem
                                        ? "bg-[#1a365d]"
                                        : isWorkflow
                                          ? "bg-[#52504c]"
                                          : "bg-[#141413]"
                                    }`}
                                  >
                                    {example.outcome}
                                  </span>
                                  <span>{highlightNumbers(example.after)}</span>
                                </div>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>

            <div className="py-3.5 text-[12.5px] text-[#66635e] leading-[1.62]">
              注：既有规则与流程多形成于特定历史阶段，背后通常有当时的合规、承诺与成本背景；具体是否调整及推进节奏，由业务、产品、财务、风控等相关部门共同评估决定。
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
