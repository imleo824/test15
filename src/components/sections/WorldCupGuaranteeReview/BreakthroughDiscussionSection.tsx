import React from "react";
import {
  ReportBubbleList,
  ReportSectionHeader,
  ReportSubmoduleHeader,
  SectionTrail,
} from "../../ReportSections";
import { BREAKTHROUGH_DISCUSSION_NODES } from "./utils";

interface RiskObservationRow {
  groupId: "revenue" | "cost" | "loss";
  groupSpan?: number;
  operator?: string;
  dimensionTitle?: string;
  dimensionSub?: string;
  accentGroup?: boolean;
  subDimension?: string;
  observation: string;
  potentialImpact: string;
  toVerify: string;
}

const riskObservationRows: RiskObservationRow[] = [
  {
    groupId: "revenue",
    groupSpan: 1,
    operator: "+",
    dimensionTitle: "收入",
    dimensionSub: "增量与来源结构",
    accentGroup: false,
    subDimension: "客户新增与活动表现",
    observation:
      "受外部市场环境与存量竞争影响，部分客户存在在多个平台间重复活动、或在本体系内跨站迁移的情况，纯新客拓展难度上升。",
    potentialImpact:
      "表面流水与活跃度之下，有效净增量可能低于表面增长幅度，获客与维护的边际投入走高。",
    toVerify: "实际纯新增客户、跨平台迁移与体系内循环客户的真实占比。",
  },
  {
    groupId: "cost",
    groupSpan: 2,
    operator: "−",
    dimensionTitle: "成本",
    dimensionSub: "运营与补贴投入",
    accentGroup: true,
    subDimension: "01 综合成本",
    observation:
      "部分规则与业务事项需要客户、客服、运营及风控、财务等多个部门重复沟通与人工核对，且协作往往涉及多地团队配套承接。",
    potentialImpact:
      "随着业务规模扩大，跨环节协调耗时及相关场地、管理等综合成本可能同步增加，部分环节可能存在协作成本偏高的情况。",
    toVerify: "高频协同事项的发生频次、各环节实际耗时及既有规则的保留必要性。",
  },
  {
    groupId: "cost",
    accentGroup: true,
    subDimension: "02 红利成本",
    observation:
      "体验金、返水与活动补贴在实际发放中，不同价值客户群体的投入产出表现与现有规则的匹配度可能存在差异。",
    potentialImpact:
      "若红利发放结构与客户分层匹配不够精细，补贴投放可能对实际利润率产生一定影响。",
    toVerify: "按客户价值分层核算后的真实红利投入与净收益贡献。",
  },
  {
    groupId: "loss",
    groupSpan: 1,
    operator: "−",
    dimensionTitle: "经营损失",
    dimensionSub: "异常损耗与口径",
    accentGroup: true,
    subDimension: "业绩刷量与套利风险",
    observation:
      "日常审核中仍可见部分业绩刷量、多开合谋及代理/会员异常套利行为（常规风控防控见 2.0–5.0 章节）。",
    potentialImpact:
      "部分表面业绩可能包含无效增量，导致业务经营评价与实际净贡献之间出现一定偏差。",
    toVerify: "剔除无效增量与异常补贴后的真实业绩核算口径。",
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
    problemTitle: "前置说明与判定有限",
    problem:
      "当规则条款叠加或存在特殊例外时，前置产品说明与系统提示暂难完全覆盖，较易转入人工沟通确认。",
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
    problem:
      "遇到限制或需补充信息时，客户可能面临较长的等待与解释过程；而套利群体对流程更熟悉，配合度往往更高。",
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
    problem:
      "面对涉及多方口径的特殊规则，部分事项在一线缺少直接放行授权，通常需先安抚客户并向上转传核实。",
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
    problem:
      "需要在前台诉求与后台核查间汇总补充背景信息，跨部门信息确认可能增加沟通时间与跟进精力。",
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
    problem:
      "个案核对与口径解释需要风控、财务等相关部门投入一定工时，可能挤占处理复杂风险及核心业务的时间。",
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
    topic: "有效性",
    question: "当前安排是否仍能满足原有业务目标？",
    accent: false,
  },
  {
    code: "02",
    topic: "综合投入",
    question: "将各环节的时间与资源投入合并考虑，是否存在改善空间？",
    accent: false,
  },
  {
    code: "03",
    topic: "必要性",
    question: "在现有业务条件下，哪些环节需要保留，哪些可以进一步简化？",
    accent: true,
  },
];

const optimizationApproachSteps = [
  {
    code: "01",
    title: "梳理现有流程",
    desc: "梳理当前涉及多方沟通的典型事项及实际处理路径，明确各环节的流转节点与等待位置。",
    accent: false,
  },
  {
    code: "02",
    title: "结合背景确认",
    desc: "充分结合历史业务背景、合规要求与客户承诺，与相关方共同确认各环节的保留必要性。",
    accent: false,
  },
  {
    code: "03",
    title: "评估简化与系统",
    desc: "针对具备调整条件的事项，评估简化前端规则提示或引入系统辅助判断的可行性与投入。",
    accent: true,
  },
  {
    code: "04",
    title: "小步试行调整",
    desc: "选择影响可控、条件相对成熟的场景先行试行，并根据实际运行效果与业务反馈逐步调整。",
    accent: true,
  },
];

const pendingVerificationItems = [
  {
    code: "01",
    label: "收入口径",
    content: "结合运营与市场数据，进一步核实实际新增客户与跨平台迁移、体系内重复活动的比例。",
  },
  {
    code: "02",
    label: "沟通频次",
    content: "补充统计高频跨部门确认事项的工单量、往返轮次与各环节实际工时，验证协作成本分布。",
  },
  {
    code: "03",
    label: "红利利润",
    content: "协同运营与财务团队，按客户分层核算补贴投入产出与真实利润率影响，确认策略调优空间。",
  },
  {
    code: "04",
    label: "试点边界",
    content: "结合业务优先级与产品排期，由相关部门共同评估并选定具备试行条件的流程优化场景。",
  },
];

export const BreakthroughDiscussionSection: React.FC = () => {
  return (
    <div id="section-breakthrough-discussion" className="report-chapter-content">
      {/* 6.1 未来经营风险观察 */}
      <div id="section-6.1" className="report-module-stack scroll-mt-18">
        <ReportSectionHeader
          title="6.1 未来经营风险观察"
          rightContent={<SectionTrail nodes={BREAKTHROUGH_DISCUSSION_NODES} currentIndex={0} />}
        />

        {/* 简化经营分析框架表格（Booktabs 分组矩阵：明确观察 / 可能影响 / 待验证边界） */}
        <div className="border-t border-t-[#141413] border-b border-b-[#141413] bg-[#fcfcfb]">
          <div className="py-3.5 border-b border-[#d6d3cc] flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 tabular-nums">
            <div className="text-[15px] font-bold text-[#141413]">
              <span>简化经营分析框架：净收益</span>
              <span className="mx-2 text-[#66635e] font-normal">=</span>
              <span>收入</span>
              <span className="mx-2 text-[#66635e] font-normal">−</span>
              <span className="text-[#1a365d]">成本</span>
              <span className="text-[12.5px] font-normal text-[#1a365d] ml-1">（综合成本 ＋ 红利成本）</span>
              <span className="mx-2 text-[#1a365d] font-normal">−</span>
              <span className="text-[#1a365d]">经营损失</span>
            </div>
            <span className="text-[12px] text-[#52504c]">
              仅基于风控日常工作观察整理，具体经营影响待结合各部门数据核实
            </span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[780px] border-collapse text-left text-[13px] tabular-nums">
              <thead>
                <tr className="border-b border-[#141413] text-[12px] font-semibold text-[#52504c]">
                  <th className="py-2.5 pl-0 pr-4 w-[18%]">观察维度</th>
                  <th className="py-2.5 px-3 w-[31%]">
                    风控关注到的现象 <span className="font-normal text-[#78736a]">（观察）</span>
                  </th>
                  <th className="py-2.5 px-3 w-[27%]">
                    可能的经营影响 <span className="font-normal text-[#78736a]">（可能影响）</span>
                  </th>
                  <th className="py-2.5 pl-3 pr-0 w-[24%]">
                    值得进一步确认 <span className="font-normal text-[#78736a]">（待验证）</span>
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
                      <td className="py-3.5 pl-0 pr-4 align-top">
                        <div className="space-y-0.5">
                          <div
                            className={`text-[14.5px] font-bold leading-snug ${
                              row.accentGroup ? "text-[#1a365d]" : "text-[#141413]"
                            }`}
                          >
                            {row.operator && (
                              <span className="mr-1.5 text-[13px] font-semibold">{row.operator}</span>
                            )}
                            {row.dimensionTitle ?? row.subDimension}
                          </div>
                          {row.dimensionTitle && row.subDimension !== row.dimensionTitle && (
                            <div className="text-[12.5px] font-semibold text-[#141413]">
                              {row.subDimension}
                            </div>
                          )}
                          {row.dimensionSub && (
                            <div className="text-[11.5px] text-[#66635e]">{row.dimensionSub}</div>
                          )}
                        </div>
                      </td>

                      <td className="py-3.5 px-3 align-top text-[#262523] leading-[1.62]">
                        {row.observation}
                      </td>

                      <td className="py-3.5 px-3 align-top text-[#262523] leading-[1.62]">
                        {row.potentialImpact}
                      </td>

                      <td className="py-3.5 pl-3 pr-0 align-top text-[#52504c] leading-[1.62]">
                        {row.toVerify}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {/* 6.1 结尾：为什么关注综合成本 */}
          <div className="py-4 border-t border-[#d6d3cc] space-y-1.5">
            <p className="text-[13.5px] text-[#141413] leading-[1.68]">
              <strong className="text-[#1a365d] mr-2">为什么下文先以综合成本为例展开：</strong>
              从风控日常协作中观察到，部分业务事项涉及较多跨部门沟通与重复确认。随着业务规模扩大，这类沟通可能带来额外的时间与人力投入。考虑到其涉及多个业务环节，以下以综合成本为例，讨论可能的改善空间，具体影响仍需结合相关部门的数据进一步评估。
            </p>
          </div>
        </div>
      </div>

      {/* 6.2 综合成本观察与优化思路 */}
      <div id="section-6.2" className="report-module-stack scroll-mt-18">
        <ReportSectionHeader
          title="6.2 综合成本观察与优化思路"
          rightContent={<SectionTrail nodes={BREAKTHROUGH_DISCUSSION_NODES} currentIndex={1} />}
        />

        {/* 初段 & 中段：典型沟通情景（双向链路示意图） ＋ 可能产生的经营影响 */}
        <div className="border-t border-t-[#141413] border-b border-b-[#141413] bg-[#fcfcfb] divide-y divide-[#d6d3cc]">
          <div className="py-5 space-y-4">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <span className="text-[14px] font-bold text-[#141413]">
                典型沟通情景 · 多角色链路上的信息往返与等待环节示意
              </span>
              <span className="text-[12px] text-[#52504c]">
                展示角色方向与可能产生的协作等待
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

                      {/* 向下映射刻度线，对接下方 5 列观察明细 */}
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

              {/* 精准对齐的 5 列开放式情景观察区 */}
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

            {/* 图例与限定说明 */}
            <div className="pt-2 flex flex-wrap items-center justify-between gap-x-5 gap-y-1.5 text-[12px] text-[#52504c]">
              <div className="flex flex-wrap items-center gap-x-5 gap-y-1">
                <span className="inline-flex items-center gap-1.5">
                  <svg viewBox="0 0 24 12" className="w-5 h-2.5 shrink-0" aria-hidden="true">
                    <line
                      x1="1"
                      y1="6"
                      x2="15"
                      y2="6"
                      stroke="#141413"
                      strokeWidth="2.8"
                      strokeLinecap="round"
                    />
                    <polygon points="14,1 23,6 14,11" fill="#141413" />
                  </svg>
                  <span>
                    <strong className="text-[#141413]">去</strong>（信息转呈与确认）
                  </span>
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <svg viewBox="0 0 24 12" className="w-5 h-2.5 shrink-0" aria-hidden="true">
                    <line
                      x1="9"
                      y1="6"
                      x2="23"
                      y2="6"
                      stroke="#1a365d"
                      strokeWidth="2.8"
                      strokeLinecap="round"
                    />
                    <polygon points="10,1 1,6 10,11" fill="#1a365d" />
                  </svg>
                  <span>
                    <strong className="text-[#1a365d]">回</strong>（结论反馈与回复）
                  </span>
                </span>
              </div>
              <span className="text-[#66635e]">
                注：以下为典型情景示意，实际参与角色、往返次数及耗时因具体业务事项而异。
              </span>
            </div>
          </div>

          {/* 6.2 中段：可能产生的经营影响（简洁对照表） */}
          <div className="py-5 grid grid-cols-1 md:grid-cols-2 gap-y-4 md:gap-x-10 text-[13.5px] leading-[1.66]">
            <div className="pt-2.5 border-t-[2px] border-[#d6d3cc] space-y-1">
              <div className="font-bold text-[#141413]">若现有沟通模式延续 · 可能的经营影响</div>
              <p className="text-[#52504c]">
                单一事项的跨环节确认在日常中看似分散，但随着规则与业务量同步增长，各环节重复等待与人工核对时间可能逐步累积，部分场景下也可能涉及多地团队配套协作成本的增加；具体分布需结合工单与耗时数据进一步确认。
              </p>
            </div>
            <div className="pt-2.5 border-t-[2px] border-[#1a365d] space-y-1">
              <div className="font-bold text-[#1a365d]">若前置说明与流程改善 · 潜在优化空间</div>
              <p className="text-[#141413]">
                若前置规则说明与处理流程得到适当简化，并辅以系统提示或条件判定支持，后续跨部门沟通量有望下降。优化可能同时减少多个环节的重复投入，也有助于缩短客户等待时间，将更多工时释放至高价值服务与复杂风险处理。
              </p>
            </div>
          </div>
        </div>

        {/* 6.2 后段：可共同讨论的三个问题 */}
        <div className="report-module-stack pt-1">
          <ReportSubmoduleHeader
            title="可共同讨论的三个问题 · 结合业务背景评估现有安排"
            rightContent="既有规则与流程往往形成于不同的业务阶段"
          />

          <div className="border-t border-t-[#141413] border-b border-b-[#141413] bg-[#fcfcfb] divide-y divide-[#ebe8e1]">
            <div className="py-3.5 text-[13.5px] text-[#262523] leading-[1.66]">
              既有规则与流程安排，多形成于特定历史阶段，背后通常包含当时的风控考量、合规要求、客户承诺或实施条件约束。着眼于未来规模变化，以下三个问题建议由各相关部门共同评估讨论：
            </div>
            <div className="py-4 grid grid-cols-1 sm:grid-cols-3 gap-y-4 sm:gap-x-10 text-[13.5px] leading-[1.62]">
              {discussionQuestions.map((item) => (
                <div key={item.code} className="space-y-1">
                  <div
                    className={`text-[14px] font-bold ${
                      item.accent ? "text-[#1a365d]" : "text-[#141413]"
                    }`}
                  >
                    <span className="text-[12px] mr-1.5 tabular-nums">{item.code}</span>
                    {item.topic}
                  </div>
                  <p className="text-[#52504c]">{item.question}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* 6.2 结尾：可考虑的优化路径（四步示意） */}
        <div className="report-module-stack pt-1">
          <ReportSubmoduleHeader
            title="可考虑的优化路径 · 供相关部门协同评估参考"
            rightContent="实施需要业务、产品、财务、风控等相关部门共同评估"
          />

          <div className="border-t border-t-[#141413] border-b border-b-[#141413] bg-[#fcfcfb] divide-y divide-[#ebe8e1]">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:gap-x-7 divide-[#ebe8e1]">
              {optimizationApproachSteps.map((step, idx) => (
                <div
                  key={step.code}
                  className={`py-4 sm:py-5 space-y-1.5 ${
                    idx >= 2 ? "sm:border-t sm:border-[#ebe8e1] lg:border-t-0" : ""
                  }`}
                >
                  <div className="flex items-baseline justify-between">
                    <span
                      className={`text-[15px] font-bold ${
                        step.accent ? "text-[#1a365d]" : "text-[#141413]"
                      }`}
                    >
                      <span className="text-[12.5px] mr-1.5 tabular-nums">{step.code}</span>
                      {step.title}
                    </span>
                    {idx < optimizationApproachSteps.length - 1 && (
                      <span className="hidden lg:inline text-[12px] text-[#78736a]" aria-hidden="true">
                        →
                      </span>
                    )}
                  </div>
                  <p className="text-[13px] text-[#52504c] leading-[1.6]">{step.desc}</p>
                </div>
              ))}
            </div>

            <div className="py-3 text-[12.5px] text-[#52504c] leading-[1.6]">
              说明：上述思路仅作为跨部门沟通的参考框架；具体事项是否调整、采取何种方式以及推进节奏，仍需由业务、产品、财务与风控等相关部门结合业务收益及实施条件共同评估决定。
            </div>
          </div>
        </div>

        {/* 全章结尾：待确认事项（简短清单） */}
        <div className="report-module-stack pt-1">
          <ReportSubmoduleHeader
            title="全章待确认事项 · 后续需跨部门联合核实的信息"
            rightContent="作为下一阶段交流与评估的数据基础"
          />

          <ReportBubbleList items={pendingVerificationItems} />
        </div>
      </div>
    </div>
  );
};
