import React from "react";
import { ReportSectionHeader, ReportSubmoduleHeader, SectionTrail } from "../../ReportSections";
import { highlightNumbers, BREAKTHROUGH_DISCUSSION_NODES } from "./utils";

interface PnlMatrixRow {
  groupId: "revenue" | "cost" | "loss";
  groupSpan?: number;
  operator?: string;
  groupName?: string;
  owner?: string;
  leverTag?: string;
  accentGroup?: boolean;
  subItem: string;
  subTag: string;
  riskFinding: string;
  controllability: string;
  actionHint: string;
}

const pnlMatrixRows: PnlMatrixRow[] = [
  {
    groupId: "revenue",
    groupSpan: 3,
    operator: "+",
    groupName: "收入",
    owner: "业绩部门",
    leverTag: "开源路径",
    accentGroup: false,
    subItem: "01 行业新",
    subTag: "纯增量",
    riskFinding: "外部环境受大政策、国内舆论及出入境收紧制约，行业新增持续放缓、外部存量竞争日趋激烈，纯新客占比极有限，难成规模增量。",
    controllability: "外部约束强 · 周期与空间不确定",
    actionHint: "不宜单靠外部纯拉新作为主要抓手",
  },
  {
    groupId: "revenue",
    subItem: "02 行业老 · 平台新",
    subTag: "存量迁移",
    riskFinding: "熟悉行业机制、黏性偏弱，存量争夺激烈，可深挖的长期价值相对有限。",
    controllability: "存量竞争烈 · 获客边际收益走低",
    actionHint: "需警惕盲目补贴换取短期迁移",
  },
  {
    groupId: "revenue",
    subItem: "03 平台老",
    subTag: "体系内循环",
    riskFinding: "本体系老客在多平台反复开号寻找套利空间，无净增量且持续加重审核负荷。",
    controllability: "内生识别可见 · 无净收入贡献",
    actionHint: "减少无效内部消耗与重复优惠",
  },
  {
    groupId: "cost",
    groupSpan: 2,
    operator: "−",
    groupName: "成本",
    owner: "所有部门 · 含风控",
    leverTag: "节流路径",
    accentGroup: true,
    subItem: "01 综合成本",
    subTag: "对应人效",
    riskFinding: "对比行业竞争对手与其他主流平台，我方整体人力规模偏大、人均效能仍偏低，存在明显内生优化空间；且成本绝非“纯人头费”，人多并分散多地带来的场地、服务、管理乃至转移与签证等综合支出极高。",
    controllability: "内部相对可控 · 降本收益成倍放大",
    actionHint: "立体系、删冗环节，用系统替代人工（见 6.2 拆解）",
  },
  {
    groupId: "cost",
    accentGroup: true,
    subItem: "02 红利成本",
    subTag: "对应策略",
    riskFinding: "核心在红利结构——给什么客户发、发多发少、甚至不发，属精细化策略，直接影响最终真实利润率。",
    controllability: "策略弹性大 · 直接牵动利润率",
    actionHint: "按客户价值精细分层投放，核算真实利润率",
  },
  {
    groupId: "loss",
    groupSpan: 2,
    operator: "−",
    groupName: "损失",
    owner: "风控部门",
    leverTag: "前文已详述 · 持续压降",
    accentGroup: true,
    subItem: "01 业绩刷子",
    subTag: "防伪增量",
    riskFinding: "通过刷量、多开或合谋套取补贴与业绩提成，表面拉高收入与单量，实质侵蚀净收益。",
    controllability: "风控持续压降 · 详见 2.0–5.0",
    actionHint: "打通前端策略与审核还原真实业绩（前文已展开）",
  },
  {
    groupId: "loss",
    accentGroup: true,
    subItem: "02 玩家违规",
    subTag: "防套利漏损",
    riskFinding: "批量注册、代理打负及协议/AI 异常等违规获利，直接造成平台资金外流与红利漏损。",
    controllability: "风控持续压降 · 详见 2.0–5.0",
    actionHint: "会员/代理云盾、L0–L3 内控与 27 计划持续减损",
  },
];

const relayStations = [
  {
    step: "01",
    role: "规则源头",
    action: "设定复杂规则与例外",
    boxX: 0,
    fill: "#f5f3ef",
    stroke: "#8a867e",
    textColor: "#141413",
    problemTitle: "源头不清 · 难以直判",
    problem: "条款叠加、例外情形多，下游既看不懂，产品与系统也无法直接判定提示。",
    accent: false,
  },
  {
    step: "02",
    role: "客户",
    action: "正常使用触发限制",
    boxX: 201,
    fill: "#fcfcfb",
    stroke: "#1a365d",
    textColor: "#1a365d",
    problemTitle: "用户体验不好",
    problem: "面对“这不能、那不行、还要补这补那”，正常及潜力客户体验不好；套利者反而配合走完。",
    accent: true,
  },
  {
    step: "03",
    role: "客服 / 维护",
    action: "接单安抚 · 逐级上报",
    boxX: 402,
    fill: "#fcfcfb",
    stroke: "#141413",
    textColor: "#141413",
    problemTitle: "难解释 · 无权处理",
    problem: "面对特殊规则较难解释清楚，也缺少放行权限；多以转传沟通为主，需持续配人承接。",
    accent: false,
  },
  {
    step: "04",
    role: "运营",
    action: "汇总转单 · 跨组对接",
    boxX: 603,
    fill: "#fcfcfb",
    stroke: "#141413",
    textColor: "#141413",
    problemTitle: "口径反复对齐",
    problem: "较多精力消耗在派单跟进与跨组协调上，一定程度分散了客户经营与转化的精力。",
    accent: false,
  },
  {
    step: "05",
    role: "风控 · 财务",
    action: "逐笔核实 · 逐级回传",
    boxX: 804,
    fill: "#fcfcfb",
    stroke: "#1a365d",
    textColor: "#1a365d",
    problemTitle: "耗费风控与财务人力",
    problem: "人力较多消耗在规则解释、个案核查与账款核对上，挤占高风险识别及核心业务精力，推高多地综合成本。",
    accent: true,
    parallelPeers: [
      { label: "05 风控", sub: "核查风险并回传" },
      { label: "05 财务", sub: "核对账款并回传" },
    ],
  },
];

const inertiaAuditAxes = [
  {
    code: "01",
    name: "有效性",
    question: "放到今天条件下看，这条规则或配置是否还真能防范风险、产出实际价值？",
    accent: false,
  },
  {
    code: "02",
    name: "综合 ROI",
    question: "把跨地场地、服务、管理、签证与沟通耗时全算进去，投入产出还划不划算？",
    accent: false,
  },
  {
    code: "03",
    name: "必要性",
    question: "若以今天条件重新设计，这条规则、流转或人力配置是否仍有保留必要？",
    accent: true,
  },
];

const systemMethodologySteps = [
  {
    code: "01",
    title: "立体系、拆环节",
    desc: "不搞零敲碎打打补丁，先建全局流程体系，把各环节逐一拆解找准系统切入点。",
    accent: true,
  },
  {
    code: "02",
    title: "删不必要",
    desc: "经有效性、综合 ROI 与必要性重审，压根多余的规则和流转节点直接裁撤，不搬上系统。",
    accent: false,
  },
  {
    code: "03",
    title: "必要环节交系统",
    desc: "对确有必要保留的关键环节，不再靠堆人消化，优先用系统判定与流转取代人工。",
    accent: true,
  },
  {
    code: "04",
    title: "一步步推进建设",
    desc: "按高频痛点与可控度排出先后节奏，成熟一环替换一环，稳步完成能力切换。",
    accent: false,
  },
];

export const BreakthroughDiscussionSection: React.FC = () => {
  return (
    <div id="section-breakthrough-discussion" className="report-chapter-content">
      {/* 6.1 环境与风险：从损益账本识别可控风险点 */}
      <div id="section-6.1" className="report-module-stack scroll-mt-18">
        <ReportSectionHeader
          title="6.1 环境与风险：从损益账本识别可控风险点"
          rightContent={<SectionTrail nodes={BREAKTHROUGH_DISCUSSION_NODES} currentIndex={0} />}
        />

        {/* 平台净收益损益风险拆解矩阵（Booktabs 分组矩阵） */}
        <div className="border-t border-t-[#141413] border-b border-b-[#141413] bg-[#fcfcfb]">
          <div className="py-3.5 border-b border-[#d6d3cc] flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 tabular-nums">
            <div className="text-[15.5px] font-bold text-[#141413]">
              <span>平台经营账本：净收益</span>
              <span className="mx-2 text-[#66635e] font-normal">=</span>
              <span>收入</span>
              <span className="text-[12.5px] font-normal text-[#52504c] ml-1">（三类客户来源）</span>
              <span className="mx-2 text-[#66635e] font-normal">−</span>
              <span className="text-[#1a365d]">成本</span>
              <span className="text-[12.5px] font-normal text-[#1a365d] ml-1">（综合成本 ＋ 红利成本）</span>
              <span className="mx-2 text-[#1a365d] font-normal">−</span>
              <span className="text-[#1a365d]">损失</span>
              <span className="text-[12.5px] font-semibold text-[#1a365d] ml-1">（业绩刷子 ＋ 玩家违规）</span>
            </div>
            <span className="text-[12px] font-semibold text-[#1a365d]">
              风控贯穿三端：身处成本盘、守在损失端、替收入与红利去伪存真
            </span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[780px] border-collapse text-left text-[13px] tabular-nums">
              <thead>
                <tr className="border-b border-[#141413] text-[12px] font-semibold text-[#52504c]">
                  <th className="py-2.5 pl-0 pr-4 w-[18%]">损益大项与归口</th>
                  <th className="py-2.5 px-3 w-[17%]">核心构成</th>
                  <th className="py-2.5 px-3 w-[38%]">客观现状与风险识别</th>
                  <th className="py-2.5 pl-3 pr-0 w-[27%]">可控性与切入参考</th>
                </tr>
              </thead>
              <tbody>
                {pnlMatrixRows.map((row, idx) => {
                  const isGroupStart = Boolean(row.groupSpan);
                  const isFirst = idx === 0;
                  return (
                    <tr
                      key={`${row.groupId}-${row.subItem}`}
                      className={
                        isGroupStart && !isFirst
                          ? "border-t border-[#141413]"
                          : "border-t border-[#ebe8e1]"
                      }
                    >
                      {row.groupSpan ? (
                        <td
                          rowSpan={row.groupSpan}
                          className="py-3.5 pl-0 pr-4 align-top border-r border-[#ebe8e1]"
                        >
                          <div className="space-y-1">
                            <div
                              className={`text-[15.5px] font-bold leading-snug ${
                                row.accentGroup ? "text-[#1a365d]" : "text-[#141413]"
                              }`}
                            >
                              <span className="mr-1.5 text-[13.5px]">{row.operator}</span>
                              {row.groupName}
                            </div>
                            <div className="text-[12px] font-semibold text-[#52504c]">
                              {row.owner}
                            </div>
                            <div
                              className={`text-[12px] font-bold pt-1 ${
                                row.accentGroup ? "text-[#1a365d]" : "text-[#66635e]"
                              }`}
                            >
                              {row.leverTag}
                            </div>
                          </div>
                        </td>
                      ) : null}

                      <td className="py-3.5 px-3 align-top">
                        <div className="font-bold text-[#141413] leading-snug">
                          {row.subItem}
                        </div>
                        <div
                          className={`text-[11.5px] font-semibold mt-0.5 ${
                            row.accentGroup ? "text-[#1a365d]" : "text-[#66635e]"
                          }`}
                        >
                          {row.subTag}
                        </div>
                      </td>

                      <td className="py-3.5 px-3 align-top text-[#262523] leading-[1.6]">
                        {row.riskFinding}
                      </td>

                      <td className="py-3.5 pl-3 pr-0 align-top leading-[1.58]">
                        <div
                          className={`font-semibold ${
                            row.accentGroup ? "text-[#1a365d]" : "text-[#141413]"
                          }`}
                        >
                          {row.controllability}
                        </div>
                        <div className="text-[12px] text-[#52504c] mt-0.5">
                          {row.actionHint}
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          <div className="py-3.5 border-t border-[#d6d3cc] space-y-1.5">
            <p className="text-[13.5px] text-[#141413] leading-[1.64]">
              <strong className="text-[#1a365d] mr-2">风险研判结论：</strong>
              账本中的<span className="font-semibold text-[#141413]">损失端</span>（业绩刷子、玩家违规）如何持续压降已在前文 2.0–5.0 详述；相比结果难预估的外部开源，跨部门共担、当前更具确定优化空间的在于<span className="font-bold text-[#1a365d]">「− 成本 · 01 综合成本」</span>（下文 6.2 以常见沟通现象演示可优化空间及系统化改进路径）。
            </p>
            <p className="text-[12px] text-[#66635e] leading-[1.5]">
              注：本账本聚焦经营弹性与可控性最大的核心大项，常规通道、服务器等固定基建支出未单列。
            </p>
          </div>
        </div>
      </div>

      {/* 6.2 对应「− 成本 · 01 综合成本」：用一个常见现象展示可优化空间，并引出系统化优化路径 */}
      <div id="section-6.2" className="report-module-stack scroll-mt-18">
        <ReportSectionHeader
          title="6.2 聚焦综合成本：沟通模型与系统化优化路径"
          rightContent={<SectionTrail nodes={BREAKTHROUGH_DISCUSSION_NODES} currentIndex={1} />}
        />

        {/* 展示版块 A：统一“一去一回”角色链路模型 ＋ 现实常态 ＋ 源头参考 */}
        <div className="border-t border-t-[#141413] border-b border-b-[#141413] bg-[#fcfcfb] divide-y divide-[#d6d3cc]">
          <div className="py-5 space-y-4">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <span className="text-[14px] font-bold text-[#141413]">
                对应账本「− 成本 · 01 综合成本」 · 以沟通模型这一常见现象为例
              </span>
              <span className="text-[12px] text-[#52504c]">
                同一条角色链路上一去一回，直观展示综合成本的隐性优化空间
              </span>
            </div>

            {/* 桌面端：高精度矢量链路（严格对齐下方 5 列 HTML 栏目：col 16.25% + gap 4.6875%） */}
            <div className="hidden lg:block space-y-1">
              <svg
                viewBox="0 0 960 98"
                className="w-full h-auto block select-none"
                role="img"
                aria-label="规则源头向客户，并在客户、客服维护、运营与并列的风控、财务同一角色链路上逐级往返沟通的模型图"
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

                      {/* 向下映射刻度线，对接下方 5 列问题明细 */}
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

              {/* 精准对齐的 5 列开放式问题区（列宽 16.25% + 间距 4.6875% = SVG 几何 1:1） */}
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
                    <p className="text-[12.5px] text-[#52504c] leading-[1.6]">
                      {highlightNumbers(st.problem)}
                    </p>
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
                            <line x1="6" y1="1" x2="6" y2="14" stroke="#141413" strokeWidth="2.8" strokeLinecap="round" />
                            <polygon points="1.5,13 6,21 10.5,13" fill="#141413" />
                          </svg>
                          {idx === 0 ? "规则触达" : "去 · 逐级上报"}
                        </span>
                        {hasBidirectional && (
                          <span className="inline-flex items-center gap-1 text-[11.5px] font-semibold text-[#1a365d]">
                            <svg viewBox="0 0 12 22" className="w-3 h-5 block">
                              <line x1="6" y1="8" x2="6" y2="21" stroke="#1a365d" strokeWidth="2.8" strokeLinecap="round" />
                              <polygon points="1.5,9 6,1 10.5,9" fill="#1a365d" />
                            </svg>
                            回 · 逐级回传
                          </span>
                        )}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            {/* 图例说明 */}
            <div className="pt-2 flex flex-wrap items-center gap-x-5 gap-y-1.5 text-[12px] text-[#52504c]">
              <span className="inline-flex items-center gap-1.5">
                <svg viewBox="0 0 24 12" className="w-5 h-2.5 shrink-0" aria-hidden="true">
                  <line x1="1" y1="6" x2="15" y2="6" stroke="#141413" strokeWidth="2.8" strokeLinecap="round" />
                  <polygon points="14,1 23,6 14,11" fill="#141413" />
                </svg>
                <span><strong className="text-[#141413]">去</strong>（逐级上报）</span>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <svg viewBox="0 0 24 12" className="w-5 h-2.5 shrink-0" aria-hidden="true">
                  <line x1="9" y1="6" x2="23" y2="6" stroke="#1a365d" strokeWidth="2.8" strokeLinecap="round" />
                  <polygon points="10,1 1,6 10,11" fill="#1a365d" />
                </svg>
                <span><strong className="text-[#1a365d]">回</strong>（逐级回传）</span>
              </span>
              <span className="text-[#66635e]">· 每多一次往返，客户多一轮等待，多地人力成本随之叠加</span>
            </div>
          </div>

          {/* 一句话点明：不是个案，而是每时每刻都在发生 N 次的常态 */}
          <div className="py-3.5 text-[13.5px] text-[#141413] leading-[1.64]">
            <strong className="text-[#1a365d] mr-2">现实常态：</strong>
            {highlightNumbers(
              "这不是个案，而是真实存在、每时每刻都在发生的现象——[[1 条]]规则每天即可触发[[几百上千次]]一去一回；当扩展到 [[10 条]]、[[100 条]]同时运转时，每天便是 [[N 次]]叠加流转，容易在各环节逐步衍生出持续的跨地综合成本风险。"
            )}
          </div>

          {/* 源头对照研判 */}
          <div className="py-5 grid grid-cols-1 md:grid-cols-2 gap-y-4 md:gap-x-10 text-[13.5px] leading-[1.64]">
            <div className="pt-2.5 border-t-[2px] border-[#d6d3cc] space-y-1">
              <div className="font-bold text-[#141413]">延续现状的风险：下游持续承担冗余成本</div>
              <p className="text-[#52504c]">
                若源头规则与产品提示保持不变，下游仍需持续配人承接这 N 条规则产生的往返沟通，正常客户体验易受影响，综合成本也难以收敛。
              </p>
            </div>
            <div className="pt-2.5 border-t-[2px] border-[#1a365d] space-y-1">
              <div className="font-bold text-[#1a365d]">源头优化参考：下游冗余成本自然减少</div>
              <p className="text-[#141413]">
                {highlightNumbers(
                  "去掉不必要的、精简必要的，并结合产品做得[[更清晰、更透明、更智能]]——源头理顺后，后续为服务这「[[N 条]]」规则产生的冗余成本及其他衍生风险，自然随之减少。"
                )}
              </p>
            </div>
          </div>
        </div>

        {/* 展示版块 B：惯性风险评估标尺（“原来就是这样”） */}
        <div className="report-module-stack pt-1">
          <ReportSubmoduleHeader
            title="惯性风险评估 · 对“原来就是这样”的三维重审"
            rightContent="存在不一定合理，建议以今天条件重新评估"
          />

          <div className="border-t border-t-[#141413] border-b border-b-[#141413] bg-[#fcfcfb] divide-y divide-[#ebe8e1]">
            <div className="py-3.5 text-[13.5px] text-[#262523] leading-[1.64]">
              {highlightNumbers(
                "日常较常听到“[[原来就是这样]]”、“[[原来就有这规则流程]]”、“[[原来就需要 50 个人]]”的反馈。从风险评估视角出发，存在不一定合理，建议以三把尺子重新审视："
              )}
            </div>
            <div className="py-4 grid grid-cols-1 sm:grid-cols-3 gap-y-4 sm:gap-x-10 text-[13px] leading-[1.6]">
              {inertiaAuditAxes.map((axis) => (
                <div key={axis.code} className="space-y-1">
                  <div
                    className={`text-[14px] font-bold ${
                      axis.accent ? "text-[#1a365d]" : "text-[#141413]"
                    }`}
                  >
                    <span className="text-[12px] mr-1.5 tabular-nums">{axis.code}</span>
                    {axis.name}
                  </div>
                  <p className="text-[#52504c]">{axis.question}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* 展示版块 C：系统化优化路径 · 经三维重审后的四步推进方式 */}
        <div className="report-module-stack pt-1">
          <ReportSubmoduleHeader
            title="系统化方法 · 立体系拆环节、删冗余、分步建设"
            rightContent="先精简非必要环节，再用系统承接必要环节"
          />

          <div className="border-t border-t-[#141413] border-b border-b-[#141413] bg-[#fcfcfb] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:gap-x-7 divide-[#ebe8e1]">
            {systemMethodologySteps.map((step, idx) => (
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
                  {idx < systemMethodologySteps.length - 1 && (
                    <span className="hidden lg:inline text-[12px] text-[#78736a]" aria-hidden="true">→</span>
                  )}
                </div>
                <p className="text-[13px] text-[#52504c] leading-[1.6]">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
