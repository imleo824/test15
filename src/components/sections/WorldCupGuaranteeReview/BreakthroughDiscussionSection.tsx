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
    subTag: "纯增量",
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
    subDimension: "03 平台老",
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
    dimensionTitle: "经营损失",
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
    problem: "不少规则初衷合理，但叠加例外与人工兜底后，往往需多层岗位协同承接才能跑通。",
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
    problem: "遇到限制或需补充材料时，客户可能面临较长的等待与解释过程。",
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
    problem: "涉及多方口径的特殊规则在一线缺少直接授权，通常需安抚后转传核实。",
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
    problem: "需要在前台诉求与后台核查间汇总补充信息，增加跨部门沟通时间。",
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
    problem: "个案核对与口径解释需风控、财务投入工时，可能挤占复杂风险及核心业务精力。",
    accent: true,
    parallelPeers: [
      { label: "05 风控", sub: "核查风险并反馈" },
      { label: "05 财务", sub: "核对账款并反馈" },
    ],
  },
];

const discussionQuestions = [
  {
    code: "01",
    topic: "存在前提",
    question:
      "该规则及流程本身是否带来正向增益，还是并无增益甚至造成损益——首先应评估其是否应当存在（若不存在，下游配套人力亦随之免除）。",
    accent: false,
  },
  {
    code: "02",
    topic: "综合投入",
    question: "对确需保留的规则，将各环节人力与时间投入合并核算，整体投入产出是否匹配？",
    accent: false,
  },
  {
    code: "03",
    topic: "简化空间",
    question: "在保留前提下，哪些跨环节转呈与重复确认可以通过规则前置或流程调整适度简化？",
    accent: false,
  },
];

const optimizationApproachSteps = [
  {
    code: "01",
    title: "梳理现有流程",
    desc: "梳理高沟通事项及各环节实际流转路径，明确主要等待与人力密集节点。",
    accent: false,
  },
  {
    code: "02",
    title: "先判规则存废",
    desc: "结合历史背景、合规要求与实际损益，先评估规则是否应继续存在，再定保留环节。",
    accent: false,
  },
  {
    code: "03",
    title: "评估简化方案",
    desc: "对确认保留的规则，结合可行性与投入评估说明前置或工具辅助等简化方式。",
    accent: false,
  },
  {
    code: "04",
    title: "小步试行调整",
    desc: "选择条件成熟场景先行试行，并根据运行效果与反馈调整。",
    accent: false,
  },
];

export const BreakthroughDiscussionSection: React.FC = () => {
  return (
    <div id="section-breakthrough-discussion" className="report-chapter-content">
      {/* 6.1 未来经营风险观察（全章主视觉中心之一） */}
      <div id="section-6.1" className="report-module-stack scroll-mt-18">
        <ReportSectionHeader
          title="6.1 未来经营风险观察"
          rightContent={<SectionTrail nodes={BREAKTHROUGH_DISCUSSION_NODES} currentIndex={0} />}
        />

        <div className="border-t border-t-[#141413] border-b border-b-[#141413] bg-[#fcfcfb]">
          {/* 简化经营分析框架表头说明 */}
          <div className="py-4 border-b border-[#d6d3cc] flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1.5 tabular-nums">
            <div className="text-[16px] sm:text-[17px] font-bold text-[#141413]">
              <span>简化经营分析框架：净收益</span>
              <span className="mx-2 text-[#66635e] font-normal">=</span>
              <span>收入</span>
              <span className="mx-2 text-[#66635e] font-normal">−</span>
              <span className="text-[#1a365d]">成本</span>
              <span className="text-[13.5px] font-medium text-[#1a365d] ml-1">（综合成本 ＋ 红利成本）</span>
              <span className="mx-2 text-[#1a365d] font-normal">−</span>
              <span className="text-[#1a365d]">经营损失</span>
            </div>
            <span className="text-[12.5px] sm:text-[13px] text-[#52504c]">
              基于风控日常工作观察整理，具体经营影响待结合各部门数据核实
            </span>
          </div>

          {/* 桌面端：四列分组矩阵（含关联部门角色） */}
          <div className="hidden md:block overflow-x-auto">
            <table className="w-full border-collapse text-left text-[14.5px] tabular-nums">
              <thead>
                <tr className="border-b border-[#141413] text-[13px] font-semibold text-[#52504c]">
                  <th className="py-3 pl-0 pr-4 w-[20%]">观察维度</th>
                  <th className="py-3 px-3 w-[13%]">关联部门角色</th>
                  <th className="py-3 px-4 w-[35%]">
                    风控关注到的现象 <span className="font-normal text-[#78736a]">（观察）</span>
                  </th>
                  <th className="py-3 pl-4 pr-0 w-[32%]">
                    可能的经营影响 <span className="font-normal text-[#78736a]">（可能影响）</span>
                  </th>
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
                      <td className="py-4 pl-0 pr-4 align-top">
                        <div className="space-y-1">
                          {isGroupStart && (
                            <div
                              className={`text-[13px] font-bold tracking-[0.02em] pb-0.5 ${
                                row.accentGroup ? "text-[#1a365d]" : "text-[#52504c]"
                              }`}
                            >
                              {row.operator && <span className="mr-1">{row.operator}</span>}
                              {row.dimensionTitle}
                            </div>
                          )}
                          <div className="text-[15.5px] font-bold text-[#141413] leading-snug">
                            {row.subDimension}
                          </div>
                          <div className="text-[12.5px] font-medium text-[#66635e]">
                            {row.subTag}
                          </div>
                        </div>
                      </td>

                      {isGroupStart && (
                        <td
                          rowSpan={row.groupSpan}
                          className="py-4 px-3 align-top border-l border-r border-[#ebe8e1] text-[13.5px] font-semibold leading-[1.6]"
                        >
                          <span className={row.accentGroup ? "text-[#1a365d]" : "text-[#141413]"}>
                            {row.relatedRole}
                          </span>
                        </td>
                      )}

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
                <div className="flex flex-wrap items-baseline justify-between gap-x-2 gap-y-0.5">
                  <span
                    className={`text-[16px] font-bold ${
                      group.accent ? "text-[#1a365d]" : "text-[#141413]"
                    }`}
                  >
                    {group.title}
                  </span>
                  <span className="text-[12.5px] font-semibold text-[#52504c]">
                    关联：{group.relatedRole}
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
      <div className="my-2 border-l-[3px] border-[#1a365d] bg-[#f6f8fb] px-5 sm:px-6 py-4 sm:py-5 space-y-2">
        <div className="text-[12.5px] font-bold tracking-[0.04em] text-[#1a365d]">
          为什么聚焦综合成本
        </div>
        <p className="text-[16px] sm:text-[17.5px] font-bold text-[#141413] leading-[1.58]">
          增量具有不确定性，但成本却是刚性、持续要付出的——针对成本做出合适优化，就能及时产生实际价值。
        </p>
        <p className="text-[14px] text-[#52504c] leading-[1.66]">
          {highlightNumbers(
            "日常协作中涉及**多部门重复确认**的事项会随业务规模扩大累积时间与人力投入；下文 [[6.2]] 以综合成本为例展开观察并讨论优化思路，具体影响仍待结合各部门数据核实。"
          )}
        </p>
      </div>

      {/* 6.2 综合成本观察与优化思路（第二视觉中心：双向沟通链路图 ＋ 轻量结论与评估模块） */}
      <div id="section-6.2" className="report-module-stack scroll-mt-18">
        <ReportSectionHeader
          title="6.2 综合成本观察与优化思路"
          rightContent={<SectionTrail nodes={BREAKTHROUGH_DISCUSSION_NODES} currentIndex={1} />}
        />

        {/* 视觉中心二：典型情景（双向链路图）＋ 精简双栏经营影响 */}
        <div className="border-t border-t-[#141413] border-b border-b-[#141413] bg-[#fcfcfb] divide-y divide-[#d6d3cc]">
          <div className="py-5 space-y-4">
            {/* 标题附近前置情景限定说明 */}
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <span className="text-[14px] font-bold text-[#141413]">
                典型业务情景 · 多角色链路上的信息往返与等待环节
              </span>
              <span className="text-[12.5px] text-[#52504c]">
                典型情景示意，实际路径因事项而异
              </span>
            </div>

            {/* 桌面端：高精度矢量链路（严格对齐下方 5 列 HTML 栏目：col 16.25% + gap 4.6875%） */}
            <div className="hidden lg:block space-y-1">
              <svg
                viewBox="0 0 960 98"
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

          {/* 情景延伸观察：规则存废与下游服务人力之间的因果关系 */}
          <div className="py-3.5 text-[13.5px] leading-[1.68] text-[#262523]">
            <span className="font-bold text-[#1a365d] mr-2">情景延伸观察：</span>
            {highlightNumbers(
              "实际运行中，不少表面看似合理的规则为了落地与闭环，往往牵动前中后台协同承接，**最终可能出现几十上百人围绕相关规则与流程运转服务的情况**。若规则本身**未能带来正向增益甚至存在净损益**，首要评估的是**这些规则及流程是否应当存在**——源头若无存在必要，下游围绕其运转的大规模服务投入也将随之免除。"
            )}
          </div>

          {/* 中性等权双栏对照（不预设优劣结论） */}
          <div className="py-4 grid grid-cols-1 md:grid-cols-2 gap-y-3 md:gap-x-10 text-[13.5px] leading-[1.64]">
            <div className="flex items-baseline gap-2.5">
              <span className="font-bold text-[#141413] shrink-0">现有模式延续</span>
              <span className="text-[#52504c]">
                即便单条规则看似合理，业务量增长仍可能持续固化跨环节人力、等待与协作成本。
              </span>
            </div>
            <div className="flex items-baseline gap-2.5">
              <span className="font-bold text-[#141413] shrink-0">评估取舍或简化后</span>
              <span className="text-[#52504c]">
                若剔除无增益规则或精简前置流程，下游配套服务与沟通投入有望同步缩减，实际效果待共同验证。
              </span>
            </div>
          </div>
        </div>

        {/* 轻量合一收束模块：左侧讨论依据 ＋ 右侧可选推进方式 */}
        <div className="border-t border-t-[#d6d3cc] border-b border-b-[#d6d3cc] bg-[#fcfcfb] divide-y divide-[#ebe8e1]">
          <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,42%)_minmax(0,58%)] lg:divide-x divide-y lg:divide-y-0 divide-[#ebe8e1]">
            {/* 左：讨论依据 */}
            <div className="py-4 lg:pr-8 space-y-2.5">
              <div className="text-[13.5px] font-bold text-[#141413]">
                讨论依据 <span className="font-normal text-[#66635e] ml-1">· 可共同讨论的三个问题</span>
              </div>
              <dl className="divide-y divide-[#ebe8e1] text-[13.5px] leading-[1.62]">
                {discussionQuestions.map((item) => (
                  <div
                    key={item.code}
                    className="py-2.5 first:pt-1 last:pb-0 grid grid-cols-[84px_minmax(0,1fr)] gap-x-3 items-baseline"
                  >
                    <dt className="font-bold whitespace-nowrap text-[#141413]">
                      <span className="text-[12px] mr-1 tabular-nums text-[#66635e]">
                        {item.code}
                      </span>
                      {item.topic}
                    </dt>
                    <dd className="text-[#52504c]">{item.question}</dd>
                  </div>
                ))}
              </dl>
            </div>

            {/* 右：可选推进方式 */}
            <div className="py-4 lg:pl-8 space-y-2.5">
              <div className="text-[13.5px] font-bold text-[#141413]">
                可选推进方式 <span className="font-normal text-[#66635e] ml-1">· 可考虑的优化路径</span>
              </div>
              <ol className="divide-y divide-[#ebe8e1] text-[13.5px] leading-[1.62]">
                {optimizationApproachSteps.map((step) => (
                  <li
                    key={step.code}
                    className="py-2 first:pt-1 last:pb-0 grid grid-cols-[112px_minmax(0,1fr)] gap-x-3 items-baseline"
                  >
                    <span className="font-bold whitespace-nowrap text-[#141413]">
                      <span className="text-[12px] mr-1 tabular-nums text-[#66635e]">
                        {step.code}
                      </span>
                      {step.title}
                    </span>
                    <span className="text-[#52504c]">{step.desc}</span>
                  </li>
                ))}
              </ol>
            </div>
          </div>

          <div className="py-3 text-[12.5px] text-[#66635e] leading-[1.6]">
            注：既有规则与流程多形成于特定历史阶段，背后通常有当时的合规、承诺与成本背景；具体是否调整及推进节奏，由业务、产品、财务、风控等相关部门共同评估决定。
          </div>
        </div>
      </div>
    </div>
  );
};
