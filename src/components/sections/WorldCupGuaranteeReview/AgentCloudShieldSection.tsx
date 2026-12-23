import React from "react";
import {
  ReportSectionHeader,
  ReportSubsectionHeader,
  ReportSubmoduleHeader,
  ReportTableFrame,
  SectionTrail,
} from "../../ReportSections";
import {
  ChapterStructuredIntro,
  ChapterNextFocusSection,
  ConciseStageBlock,
} from "./ChapterStructuredIntro";
import { highlightNumbers, AGENT_CLOUD_SHIELD_NODES } from "./utils";

const agentProblems: ConciseStageBlock = {
  summary:
    "过去代理审核全链路依赖人工、线下汇总且跨站难关联，[[人为违规风险、多站重复凑数与隐蔽打负]]问题突出。",
  points: [
    {
      label: "依赖人工与线下操作",
      text: "几乎所有环节都是靠人，且大量操作都是在线下完成，[[违规风险高]]。",
    },
    {
      label: "多站重复凑数",
      text: "多站运营下，[[同一人可在多个站点被反复用来凑数]]（如凑新增、凑活跃）。",
    },
    {
      label: "隐蔽代理打负",
      text: "存在更加隐蔽的[[代理打负行为]]，跨站关联复杂、识别难度大。",
    },
  ],
};

const agentStrategies: ConciseStageBlock = {
  summary:
    "推进[[随机派单不连审、审核留痕线上化、机审规则建模]]三项改造，先规范人审流程，再以系统逐步替代常规人审。",
  points: [
    {
      label: "随机派单防连审",
      text: "取消线下人工分配，全部改为[[系统随机分配]]并强制「同代理不连审」，打断固定对应关系。",
    },
    {
      label: "人工留痕与补数线上化",
      text: "下级风控明细改由线上系统直接记录与留痕，补齐原始审核数据并统一接入线上，取消 Excel 导表汇总。",
    },
    {
      label: "机审建模与比对预警",
      text: "上线代理佣金 1.0 系统规则，围绕 [[6 个核心维度]]持续校准准确率，并预留机审与人审逐单比对预警机制。",
    },
  ],
};

const agentOutcomes: ConciseStageBlock = {
  summary:
    "流程层「[[01 人工派单]]」与「[[02 人工审核]]」已完成改造并日常运行，佣金机审 1.0 已上线 [[3 项基础维度]]，正攻关关联识别与打负模型。",
  points: [
    {
      label: "派单与留痕线上化",
      text: "系统随机分单与同代理不连审规则已全面运行，风控明细留痕及原始补数迁入线上，消除线下分单与汇总隐患。",
    },
    {
      label: "机审 1.0 上线运行",
      text: "具备基础机审能力，已完成[[成员风控、成员转代、凑新增活跃]] 3 项自动识别维度上线，支撑常规筛选。",
    },
    {
      label: "明确下一步门控目标",
      text: "先提升 [[03 系统审核]]准确率并联动 2.0 会员云盾结果，达标后再正式启用 [[04 违规预警]]与打负模型。",
    },
  ],
};

type ProcessStatus = "已解决" | "需完善" | "未解决";

interface ProcessTableRow {
  step: string;
  stage: string;
  status: ProcessStatus;
  shortNote: string;
  problems: string[];
  actions: string[];
  currentAndNext: string;
}

const STATUS_STYLE: Record<
  ProcessStatus,
  { text: string; surface: string; dot: string }
> = {
  已解决: {
    text: "text-[#0f766e]",
    surface: "bg-[#efece4]",
    dot: "bg-[#0f766e]",
  },
  需完善: {
    text: "text-[#1b3b82]",
    surface: "bg-[#efece4]",
    dot: "bg-[#1b3b82]",
  },
  未解决: {
    text: "text-[#9a3412]",
    surface: "bg-[#efece4]",
    dot: "bg-[#9a3412]",
  },
};

const processRows: ProcessTableRow[] = [
  {
    step: "01",
    stage: "人工派单",
    status: "已解决",
    shortNote: "系统随机 · 不连审",
    problems: [
      "线下人工分配易形成固定人员长期对接固定代理线，存在熟人照顾与廉洁风险。",
    ],
    actions: [
      "全部改为[[系统随机分配]]，并加入[[同代理不连审]]规则（同一代理不连续派给同一个人审核），打断固定对应关系。",
    ],
    currentAndNext: "人工派单风险已解决，按现有规则日常运行。",
  },
  {
    step: "02",
    stage: "人工审核",
    status: "已解决",
    shortNote: "线上留痕 · 补齐数据",
    problems: [
      "① 线下逐个记录每个代理下级的风控明细，月底依赖人工汇总，耗时长且难回查；",
      "② 线上已有审核数据不全，需另用 Excel 补充核验所需的原始数据。",
    ],
    actions: [
      "① 下级风控明细改由线上系统直接记录与留痕，减少月底人工汇总；",
      "② 补齐审核所需原始数据并统一接入线上页面，不再依赖 Excel 导表补数。",
    ],
    currentAndNext: "明细记录与基础数据缺失两项问题已完成改造。",
  },
  {
    step: "03",
    stage: "系统审核",
    status: "需完善",
    shortNote: "1.0 上线 · 需继续优化",
    problems: [
      "过去佣金审核依赖人工逐条核对，耗时且不同人员的把握尺度不一致。",
    ],
    actions: [
      "已具备基础机审能力，当前持续优化规则权重与特征维度，提升判定准确率。",
    ],
    currentAndNext:
      "继续校准规则，并在 [[2.0 会员云盾]] 稳定后接入下级违规结果；待准确率达到高精度标准后，逐步替代常规人工审核。",
  },
  {
    step: "04",
    stage: "违规预警",
    status: "未解决",
    shortNote: "依赖 03 达标后启用",
    problems: [
      "漏审、错放或人为违规放行等问题，仅依赖人工抽查难以及时发现。",
    ],
    actions: [
      "预留机审与人审比对机制：将系统判定结论与人工实际结果逐单比对，系统判高危而人工放行的标记预警并复核。",
    ],
    currentAndNext:
      "当前 1.0 系统审核准确率尚不足以直接定性违规审核，待「03 系统审核」准确率提升至高精度标准后正式启用。",
  },
];

interface CommissionDim {
  step: string;
  title: string;
  desc: string;
}

const commissionLanes: {
  key: string;
  title: string;
  count: string;
  accent: string;
  border: string;
  subtitle: string;
  items: CommissionDim[];
  footnote?: string;
}[] = [
  {
    key: "supported",
    title: "已支持",
    count: "3 项",
    accent: "text-[#0f766e]",
    border: "border-[#0f766e]",
    subtitle: "已纳入 1.0 系统规则运行",
    items: [
      {
        step: "01",
        title: "成员风控",
        desc: "接入下级会员风控结果，自动识别套利、异常投注等违规成员带来的无效数据。",
      },
      {
        step: "02",
        title: "成员转代",
        desc: "排查老会员或异常账号转入代理线的情况，剔除异常转代产生的虚增业绩。",
      },
      {
        step: "03",
        title: "凑新增活跃",
        desc: "识别小额凑单、突击注册等凑活跃人数行为，自动剔除虚假新增与无效活跃。",
      },
    ],
  },
  {
    key: "pending",
    title: "待完善",
    count: "2 项",
    accent: "text-[#1b3b82]",
    border: "border-[#1b3b82]",
    subtitle: "规则补齐中，稳步提升判定准确率",
    items: [
      {
        step: "04",
        title: "成员关联",
        desc: "识别下级会员之间的设备、IP、收款及行为关联，拦截团伙刷量与自充套佣。",
      },
      {
        step: "05",
        title: "代理关联",
        desc: "排查代理之间、代理与下级会员之间的隐性关联，防范多线套佣与利益输送。",
      },
    ],
    footnote: "待 2.0 会员云盾稳定后，引入下级违规结果作为输入。",
  },
  {
    key: "hard",
    title: "难点专项",
    count: "1 项",
    accent: "text-[#9a3412]",
    border: "border-[#9a3412]",
    subtitle: "逻辑较复杂，单独开展建模",
    items: [
      {
        step: "06",
        title: "代理打负",
        desc: "逻辑较复杂、识别难度较高，需单独研究打负识别模型。",
      },
    ],
    footnote: "相对前 5 项隐蔽性更强，下方拆解两类场景与 5 维识别模型。",
  },
];

const negativePlayScenarios = [
  {
    id: "场景一",
    title: "站内站外之间",
    tag: "跨平台隐蔽度高",
    accent: "text-[#9a3412]",
    topBorder: "border-t-2 border-t-[#9a3412]",
    memberNode: "内部站点赢钱",
    agentNode: "外部站点拿佣金",
    agentTone: "text-[#9a3412]",
    arrowColor: "bg-[#9a3412]",
    boundary: "外部佣金流向不可直视 · 需靠站内关联与异动反推",
    desc: "涉及外部站点佣金流向，跨平台取证受限，识别隐蔽度高。",
  },
  {
    id: "场景二",
    title: "站内站点之间",
    tag: "同平台可完整溯源",
    accent: "text-[#1b3b82]",
    topBorder: "border-t-2 border-t-[#1b3b82]",
    memberNode: "内部 A 站点赢钱",
    agentNode: "内部 B 站点拿佣金",
    agentTone: "text-[#1b3b82]",
    arrowColor: "bg-[#1b3b82]",
    boundary: "A/B 两站同属内部体系 · 可直接穿透设备/IP/资金核查",
    desc: "赢钱与拿佣均发生于内部站点，可依托站内全量数据完整溯源。",
  },
];

const negativePlayDimensions = [
  {
    step: "01",
    role: "趋势基线",
    title: "历史佣金",
    desc: "对比代理过往佣金走势、负盈利波动与结转节奏，识别突增或长期反常特征。",
  },
  {
    step: "02",
    role: "线体画像",
    title: "成员结构",
    desc: "分析有效会员数、充值分布、大额占比及新老客结构，识别异常代理线组成。",
  },
  {
    step: "03",
    role: "同伙聚类",
    title: "成员关联情况",
    desc: "排查下级会员及跨站账号的设备、IP、资金与行为重合度，定位同一团伙痕迹。",
  },
  {
    step: "04",
    role: "对冲特征",
    title: "成员对打行为",
    desc: "结合下注时机、盘口与反向投注特征，识别同场或跨站对打制造负盈利的行为。",
  },
  {
    step: "05",
    role: "自建关联",
    title: "代理成员关联",
    desc: "排查代理本人及其关联账号与赢钱会员之间的设备、IP、资金或身份关联，识别自建号对打套佣。",
  },
];

export const AgentCloudShieldSection: React.FC = () => {
  return (
    <div id="section-agent-cloud-shield" className="report-chapter-content">
      {/* 3.0 章节开头结构：01 面临问题 → 02 解决策略 → 03 阶段成果 → 04 详细说明 */}
      <ChapterStructuredIntro
        sectionIdPrefix="3.0"
        problems={agentProblems}
        strategies={agentStrategies}
        outcomes={agentOutcomes}
        detailSummary="以下按[[3.1 代理审核流程]]（4 环节门控与改造对照）及[[3.2 佣金系统审核]]（6 维特征与代理打负建模）依次展开说明。"
        detailLinks={[
          { label: "3.1 代理审核流程", href: "#section-3.1" },
          { label: "3.2 佣金系统审核（后续重点）", href: "#section-3.2" },
        ]}
      />

      {/* 3.1 代理审核流程：先看四步进展总览，再看逐环节对照表 */}
      <section id="section-3.1" className="report-module-stack scroll-mt-18">
        <ReportSectionHeader
          title="3.1 代理审核流程"
          rightContent={<SectionTrail nodes={AGENT_CLOUD_SHIELD_NODES} currentIndex={0} />}
        />

        {/* 四环节紧凑门控进度条（平铺于明细表上方，清晰标注 03 瓶颈锁死 04） */}
        <div className="border-t-2 border-t-[#141413] border-b border-[#d9d2c5] py-3.5 space-y-2.5 tabular-nums">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <span className="text-[14.5px] font-bold text-[#141413]">
              流程推进门控链（03 达标方可解锁 04）
            </span>
            <span className="text-[13.5px] text-[#423e3a]">
              <span className="text-[#0f766e] font-semibold">2 项已解决</span>
              <span className="mx-2 text-[#bfb7a8]">/</span>
              <span className="text-[#1b3b82] font-semibold">1 项瓶颈待优</span>
              <span className="mx-2 text-[#bfb7a8]">/</span>
              <span className="text-[#9a3412] font-semibold">1 项前置锁定</span>
            </span>
          </div>

          <div className="border-t border-[#e5dfd4] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-[#e5dfd4]">
            {processRows.map((row) => {
              const st = STATUS_STYLE[row.status];
              const isSolved = row.status === "已解决";
              const isBottleneck = row.step === "03";
              const isBlocked = row.step === "04";
              return (
                <div
                  key={`strip-${row.step}`}
                  className={`px-4 py-3 flex items-baseline justify-between gap-2 ${
                    isSolved
                      ? "bg-[#faf9f6] border-t-2 border-t-[#0f766e]"
                      : isBottleneck
                        ? "bg-[#eff2f7]/65 border-t-2 border-t-[#1b3b82]"
                        : "bg-[#f9e7dc]/45 border-t-2 border-t-[#9a3412]"
                  }`}
                >
                  <div className="flex items-baseline gap-1.5 min-w-0">
                    <span className={`text-[13px] font-bold shrink-0 ${st.text}`}>
                      {row.step}
                    </span>
                    <span className="text-[15px] font-bold text-[#141413] truncate">
                      {row.stage}
                    </span>
                  </div>
                  <span className={`text-[12.5px] font-bold whitespace-nowrap shrink-0 ${st.text}`}>
                    {isBottleneck ? "精度待优 → 解锁 04" : isBlocked ? "前置锁定 · 等 03" : row.status}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* 逐环节对照总表 */}
        <ReportTableFrame>
          <table className="report-standard-table w-full text-left border-collapse min-w-[900px] tabular-nums">
            <thead>
              <tr>
                <th className="w-[14%]">环节</th>
                <th className="w-[25%]">原问题</th>
                <th className="w-[29%]">改造后</th>
                <th className="w-[9%]">状态</th>
                <th className="w-[23%]">当前进展与下一步</th>
              </tr>
            </thead>
            <tbody>
              {processRows.map((row) => {
                const st = STATUS_STYLE[row.status];
                const isOpen = row.status !== "已解决";
                return (
                  <tr
                    key={row.step}
                    className={isOpen ? "bg-[#f3f0e8]" : undefined}
                  >
                    <td className="align-top whitespace-nowrap">
                      <span className={`text-[13.5px] font-bold mr-1.5 ${st.text}`}>
                        {row.step}
                      </span>
                      <span className="text-[16px] font-bold text-[#141413]">
                        {row.stage}
                      </span>
                    </td>

                    <td className="align-top text-[14.5px] text-[#423e3a] leading-[1.68] space-y-1.5">
                      {row.problems.map((p, i) => (
                        <p key={i}>{highlightNumbers(p)}</p>
                      ))}
                    </td>

                    <td className="align-top text-[14.5px] text-[#141413] leading-[1.68] space-y-1.5">
                      {row.actions.map((a, i) => (
                        <p key={i}>{highlightNumbers(a)}</p>
                      ))}
                    </td>

                    <td className="align-top whitespace-nowrap">
                      <span className={`text-[14.5px] font-bold ${st.text}`}>
                        {row.status}
                      </span>
                    </td>

                    <td className="align-top text-[14.5px] text-[#292524] leading-[1.68]">
                      {highlightNumbers(row.currentAndNext)}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </ReportTableFrame>
      </section>

      {/* 05 后续重点：3.2 佣金系统审核（三阶成熟度看板 + 维度 06「代理打负」对称专项展开） */}
      <ChapterNextFocusSection
        sectionId="section-3.0-next-focus"
        summary="围绕下级会员数据，从 [[6 个核心维度]]自动识别无效数据，提升系统审核准确率，达到高精度标准后启用违规预警（待 [[2.0 会员云盾]] 稳定后引入下级违规结果作为输入）。"
      >
        <div id="section-3.2" className="report-module-stack scroll-mt-18">
          <ReportSubsectionHeader
            title="3.2 佣金系统审核 · 六维识别与代理打负建模"
            rightContent={<SectionTrail nodes={AGENT_CLOUD_SHIELD_NODES} currentIndex={1} />}
          />

        {/* 上半部分：6 大核心维度按成熟度分层横向展开（3 项 → 2 项 → 1 项难点专项自然引出下方建模） */}
        <div className="border-y border-[#d9d2c5] divide-y divide-[#d9d2c5] tabular-nums">
          {commissionLanes.map((lane) => {
            const isHard = lane.key === "hard";
            const itemGridClass =
              lane.items.length === 3
                ? "grid-cols-1 md:grid-cols-3"
                : lane.items.length === 2
                  ? "grid-cols-1 md:grid-cols-2"
                  : "grid-cols-1";

            return (
              <div
                key={lane.key}
                className={`${
                  isHard ? "bg-[#f3f0e8]" : "bg-[#faf9f6]"
                } grid grid-cols-1 lg:grid-cols-[190px_minmax(0,1fr)]`}
              >
                {/* 左侧成熟度轨道标识 */}
                <div
                  className={`px-5 py-4.5 lg:py-5 border-b lg:border-b-0 lg:border-r border-[#e5dfd4] flex flex-row lg:flex-col items-baseline lg:items-start justify-between gap-2 ${
                    isHard ? "border-t-2 lg:border-t-0 border-t-[#9a3412]" : ""
                  }`}
                >
                  <div className="space-y-0.5">
                    <div className={`text-[16px] font-bold ${lane.accent}`}>
                      {lane.title}
                    </div>
                    <div className="text-[13px] text-[#4f4a45] leading-snug">
                      {lane.subtitle}
                    </div>
                  </div>
                  <span className={`text-[18px] font-bold whitespace-nowrap ${lane.accent}`}>
                    {lane.count}
                  </span>
                </div>

                {/* 右侧等宽维度明细 */}
                <div className="flex flex-col">
                  <div
                    className={`grid ${itemGridClass} divide-y md:divide-y-0 md:divide-x divide-[#e5dfd4]`}
                  >
                    {lane.items.map((dim) => (
                      <div
                        key={dim.step}
                        className="px-5 py-4.5 lg:py-5 flex flex-col gap-1.5"
                      >
                        <div className="flex flex-wrap items-baseline justify-between gap-2">
                          <div className="text-[15.5px] font-bold text-[#141413] leading-snug">
                            <span className={`${lane.accent} text-[13.5px] font-semibold mr-1.5`}>
                              {dim.step}
                            </span>
                            {dim.title}
                          </div>
                          {isHard && (
                            <span className="text-[13px] font-semibold text-[#9a3412] whitespace-nowrap">
                              详见下方两类场景与 5 维模型 ↓
                            </span>
                          )}
                        </div>
                        <p className="text-[14px] text-[#292524] leading-[1.66]">
                          {dim.desc}
                        </p>
                      </div>
                    ))}
                  </div>
                  {lane.footnote && (
                    <div className="px-5 py-2.5 border-t border-[#e5dfd4] bg-[#efece4] text-[13.5px] text-[#423e3a]">
                      {lane.footnote}
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* 下半部分：维度 06「代理打负」专项展开（两类场景示意图 → 五维交叉对称矩阵） */}
        <div className="report-module-stack pt-4">
          <ReportSubmoduleHeader
            title={
              <span className="inline-flex flex-wrap items-baseline gap-x-2.5 gap-y-1">
                <span className="text-[#9a3412] font-bold">维度 06 专项</span>
                <span>研究「代理打负」识别模型</span>
              </span>
            }
            rightContent={
              <span className="text-[13.5px] text-[#423e3a]">
                相对前 5 项逻辑更复杂 · 隐蔽性更强 · 需单独建模
              </span>
            }
          />

          {/* 第一层：两类重点研究场景（对冲闭环 + 取证边界对照，无盒子嵌盒子） */}
          <div className="space-y-2.5">
            <div className="text-[14px] font-semibold text-[#423e3a]">
              两类重点研究场景
            </div>
            <div className="border-b border-[#d9d2c5] grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-[#e5dfd4] items-stretch">
              {negativePlayScenarios.map((sc) => (
                <div
                  key={sc.id}
                  className={`${sc.topBorder} py-5 md:px-6 first:md:pl-0 last:md:pr-0 flex flex-col justify-between gap-3.5`}
                >
                  <div className="space-y-3.5">
                    <div className="flex items-baseline justify-between gap-2">
                      <div className="flex items-baseline gap-2">
                        <span className={`text-[13.5px] font-bold ${sc.accent}`}>
                          {sc.id}
                        </span>
                        <span className="text-[17px] font-bold text-[#141413]">
                          {sc.title}
                        </span>
                      </div>
                      <span className={`text-[13px] font-semibold ${sc.accent}`}>
                        {sc.tag}
                      </span>
                    </div>

                    {/* 单层暖纸对冲路径：会员端赢钱 ⇄ 代理端拿佣金 */}
                    <div className="bg-[#efece4] px-4 py-3 flex items-center justify-between gap-3 text-[14.5px]">
                      <div className="min-w-0">
                        <div className="text-[12.5px] text-[#4f4a45]">会员端 · 赢利侧</div>
                        <div className="font-bold text-[#141413] mt-0.5 leading-snug">
                          {sc.memberNode}
                        </div>
                      </div>

                      <div className="flex-1 flex flex-col items-center gap-0.5 min-w-[44px] max-w-[100px]" aria-hidden="true">
                        <span className={`text-[11.5px] font-semibold ${sc.accent}`}>对冲流向</span>
                        <div className="w-full flex items-center gap-1">
                          <span className={`h-[1.5px] flex-1 ${sc.arrowColor}`} />
                          <span className={`text-[14px] leading-none font-bold ${sc.accent}`}>
                            ›
                          </span>
                        </div>
                      </div>

                      <div className="min-w-0 text-right">
                        <div className="text-[12.5px] text-[#4f4a45]">代理端 · 佣金侧</div>
                        <div className={`font-bold mt-0.5 leading-snug ${sc.agentTone}`}>
                          {sc.agentNode}
                        </div>
                      </div>
                    </div>

                    <p className="text-[14px] text-[#292524] leading-[1.64]">
                      {sc.desc}
                    </p>
                  </div>

                  <div className="pt-2.5 border-t border-[#e5dfd4] text-[13px] text-[#423e3a]">
                    <span className={`font-semibold mr-1.5 ${sc.accent}`}>取证边界</span>
                    <span>{sc.boundary}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* 第二层：五维特征汇聚判定模型（两区直连，消除窄中间列割裂感） */}
          <div className="space-y-2.5 pt-2 tabular-nums">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <span className="text-[14.5px] font-bold text-[#141413]">
                打负识别模型的核心维度（五维信号汇聚判定）
              </span>
              <span className="text-[13.5px] text-[#4f4a45]">
                单一特征易误杀，须五维特征交叉印证
              </span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_248px] items-stretch border-y border-[#d9d2c5] bg-[#faf9f6]">
              {/* 左侧：5 项信号精简行表（编号 · 信号类型 · 维度 · 说明） */}
              <div className="divide-y divide-[#e5dfd4]">
                {negativePlayDimensions.map((dim) => (
                  <div
                    key={dim.step}
                    className="grid grid-cols-1 sm:grid-cols-[204px_minmax(0,1fr)] gap-x-4 gap-y-1 px-4 py-3 items-baseline"
                  >
                    <div className="flex items-baseline gap-2 whitespace-nowrap">
                      <span className="text-[#9a3412] font-bold text-[13px]">
                        {dim.step}
                      </span>
                      <span className="text-[14.5px] font-bold text-[#141413]">
                        {dim.title}
                      </span>
                      <span className="text-[12.5px] font-medium text-[#6e675e]">
                        · {dim.role}
                      </span>
                    </div>
                    <p className="text-[14px] text-[#292524] leading-[1.6]">
                      {dim.desc}
                    </p>
                  </div>
                ))}
              </div>

              {/* 右侧：综合判定输出节点 */}
              <div className="bg-[#efece4] px-5 py-5 flex flex-col justify-center gap-2.5 border-t lg:border-t-0 lg:border-l border-[#d9d2c5]">
                <div className="flex items-center justify-between text-[13px] font-bold text-[#9a3412]">
                  <span>五维汇聚 → 交叉判定</span>
                </div>
                <div className="text-[17px] font-bold text-[#141413] leading-snug">
                  代理打负异常评分
                </div>
                <p className="text-[13.5px] text-[#423e3a] leading-[1.64]">
                  高置信组合转入人工专审复核，并与 2.0 会员云盾结果联动校验，达标后启用违规预警。
                </p>
              </div>
            </div>
          </div>
        </div>
        </div>
      </ChapterNextFocusSection>
    </div>
  );
};
