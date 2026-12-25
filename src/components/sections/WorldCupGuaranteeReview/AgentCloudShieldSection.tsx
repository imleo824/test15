import React from "react";
import {
  ReportSectionHeader,
  ReportSubmoduleHeader,
  ReportTableFrame,
  SectionTrail,
} from "../../ReportSections";
import {
  ChapterStructuredIntro,
  ChapterNextFocusSection,
  SubsectionBriefStrip,
  ConciseStageBlock,
} from "./ChapterStructuredIntro";
import { AgentCloudShieldArchitecture } from "./AgentCloudShieldArchitecture";
import { highlightNumbers, AGENT_CLOUD_SHIELD_NODES } from "./utils";

const agentProblems: ConciseStageBlock = {
  summary:
    "过去代理佣金审核各环节主要依赖[[人工逐条核对与线下表格汇总]]，多站重复凑数及隐蔽代理打负等跨站关联行为难以识破，[[廉洁与违规风险突出]]。",
  points: [
    {
      label: "依赖人工线下操作",
      text: "几乎所有环节都是靠人，且大量操作都是在线下完成，[[违规风险高]]。",
    },
    {
      label: "多站重复凑数",
      text: "多站运营下，同一人可在多站被[[反复用来凑数]]（如凑新增、凑活跃）。",
    },
    {
      label: "隐蔽代理打负",
      text: "存在更加隐蔽的[[代理打负行为]]，跨站关联复杂、识别难度大。",
    },
  ],
};

const agentStrategies: ConciseStageBlock = {
  summary:
    "同步推进[[系统随机派单]]、[[3 × 5 机审建模]]、[[审核留痕线上化]]三项改造，先从机制上规范分单与留痕，再由系统能力逐步替代常规人工审核。",
  points: [],
};

const agentOutcomes: ConciseStageBlock = {
  summary:
    "「01 派单」与「03 人审」已日常运行，02 机审建成「3 类 × 5 项」矩阵（上线 [[3 项过程 / 2 类结果]]），正补齐关联与打负建模，达标后启用 [[04 预警]]。",
  points: [
    {
      label: "派单与留痕线上化",
      text: "[[随机分单与同代理不连审]]已稳定运行，明细留痕迁入线上。",
    },
    {
      label: "过程与结果能力上线",
      text: "已上线[[成员风控、转代与拼凑数据]]，支持两类刷子自动筛选。",
    },
    {
      label: "明确下一步门控目标",
      text: "持续[[提升机审准确率]]并完善打负模型，达标后启用 [[04 预警]]。",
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

const STATUS_STYLE: Record<ProcessStatus, { text: string }> = {
  已解决: { text: "text-[#1a365d]" },
  需完善: { text: "text-[#52504c]" },
  未解决: { text: "text-[#52504c]" },
};

const processRows: ProcessTableRow[] = [
  {
    step: "01",
    stage: "系统派单",
    status: "已解决",
    shortNote: "系统随机 · 限权留痕",
    problems: [
      "线下人工分配易形成固定人员长期对接固定代理线，且改派缺少留痕与权限约束，存在熟人照顾与廉洁风险。",
    ],
    actions: [
      "全部改为[[系统随机分配]]并执行[[同代理不连审]]规则，严格控制[[修改审核人权限]]，派单及修改操作[[线上全程留痕]]。",
    ],
    currentAndNext: "系统派单、权限控制与修改留痕均已上线，按现有规则日常运行。",
  },
  {
    step: "02",
    stage: "系统审核",
    status: "需完善",
    shortNote: "基础上线 · 需继续优化",
    problems: [
      "过去佣金审核依赖人工逐条核对，耗时且不同人员的把握尺度不一致。",
    ],
    actions: [
      "已具备基础机审能力，当前持续优化规则权重与特征维度，提升判定准确率。",
    ],
    currentAndNext:
      "继续校准规则权重与特征维度，提升机审判定准确率；待与人工审核口径对齐后，逐步替代常规人工审核。",
  },
  {
    step: "03",
    stage: "人工审核",
    status: "已解决",
    shortNote: "线上留痕 · 补齐数据",
    problems: [
      "① 线下逐个记录每个代理下级的风控明细，月底依赖人工汇总，耗时长且难回查；",
      "② 线上已有审核数据不全，需另用 Excel 补充核验所需的原始数据。",
    ],
    actions: [
      "① 下级风控明细改由[[线上系统直接记录与留痕]]，减少月底人工汇总；",
      "② 补齐审核所需原始数据并[[统一接入线上页面]]，不再依赖 Excel 导表补数。",
    ],
    currentAndNext: "明细记录与基础数据缺失两项问题已完成改造。",
  },
  {
    step: "04",
    stage: "违规预警",
    status: "未解决",
    shortNote: "依赖 02 达标后启用",
    problems: [
      "漏审、错放或人为违规放行等问题，仅依赖人工抽查难以及时发现。",
    ],
    actions: [
      "预留[[机审与人审比对机制]]：将系统判定结论与人工实际结果逐单比对，系统判高危而人工放行的标记预警并复核。",
    ],
    currentAndNext:
      "当前系统审核准确率尚不足以直接定性违规审核，待「02 系统审核」[[与人工口径对齐]]后正式启用。",
  },
];

const dispatchComparisonRows = [
  {
    id: "01",
    item: "分单方式",
    before: "线下人工分配，容易出现固定人员长期对接固定代理线的情况",
    now: "全部改为[[系统随机分配]]，取消人工指定与线下分单",
  },
  {
    id: "02",
    item: "连审隔离",
    before: "无连续派单限制，存在熟人照顾与廉洁隐患",
    now: "强制执行[[同代理不连审]]规则（同一代理不连续派给同一个人审核），打断固定对应关系",
  },
  {
    id: "03",
    item: "修改留痕",
    before: "派单调整、更换审核人或状态修改多在群聊口头处理，缺少统一权限限制与依据记录，事后难溯源",
    now: "[[严格控制修改审核人权限]]（仅限授权管理角色），所有派单调整、改派与参数修改[[线上全程留痕]]，强制记录原/新审核人、修改人、时间及原因",
  },
];

const dispatchBeforeAfterExamples = [
  {
    scene: "例 1 · 固定代理线月度佣金",
    context: "代理 AG_102（月佣金 28.5 万）连续 3 个结算期提交佣金审核",
    before: "由专岗甲连续 3 期固定对接审核，易形成熟人对应关系，存在放松审核尺度的隐患。",
    now: "系统在专岗池（甲/乙/丙/丁）内[[随机分配]]并屏蔽上期经办人，3 期依次派至[[甲 → 丙 → 乙]]，打断固定对应。",
  },
  {
    scene: "例 2 · 同代理短时连续申审",
    context: "代理 AG_215 15 分钟内连续提交 2 笔佣金/奖励单，第 1 笔刚由专岗甲审结",
    before: "按原对接范围或人工顺延继续分给专岗甲连续处理，同人连审缺乏交叉制约。",
    now: "第 2 笔触发[[同代理不连审]]规则，系统自动跳过甲，在其余合格在岗人员中随机派给[[专岗丙]]独立核验。",
  },
  {
    scene: "例 3 · 月初集中出单分流",
    context: "月初结算高峰 6 人在线，代理 AG_309 涉及跨站成员关联复核",
    before: "线下群聊或表格点名派单，易集中派向个别熟手或原对接人，流转与经办记录难追溯。",
    now: "取消群内点名，由系统从合格池随机派单并[[跳过上轮审核人丁]]，派单轨迹与经办记录[[线上全程留痕]]。",
  },
  {
    scene: "例 4 · 异常离岗改派审核人",
    context: "专岗丙突发离岗，需将其名下待审代理单 AG_418 变更审核人",
    before: "组内私下在群里转单或随意口头更换审核人，无权限校验，变更轨迹无留痕可查。",
    now: "普通岗位无权更改审核人；由授权管理岗在后台提交改派并填写原因，系统重派并[[同步留痕原/新审核人及修改人]]。",
  },
];

const manualAuditComparisonRows = [
  {
    id: "01",
    item: "下级风控明细",
    before: "线下逐个记录每个代理下级的风控明细，月底依赖人工汇总，耗时长且难回查",
    now: "改由[[线上系统直接记录与留痕]]，取消月底人工汇总，支持随时回查",
  },
  {
    id: "02",
    item: "核验原始数据",
    before: "线上已有审核数据不全，需另用 Excel 补充核验所需的原始数据",
    now: "补齐审核所需原始数据并[[统一接入线上页面]]，不再依赖 Excel 导表补数",
  },
];

type AgentCoverageStatus = "none" | "pending" | 1 | 2;

type AgentProcessKey =
  | "risk"
  | "transfer"
  | "dataStitching"
  | "memberLink"
  | "agentLink";

interface AgentProcessCol {
  key: AgentProcessKey;
  step: string;
  title: string;
  group: "supported" | "pending";
  status: Exclude<AgentCoverageStatus, "none">;
  statusTag: string;
  desc: string;
}

const agentProcessCols: AgentProcessCol[] = [
  {
    key: "risk",
    step: "01",
    title: "成员风控",
    group: "supported",
    status: 2,
    statusTag: "已上线",
    desc: "接入下级会员风控结果，剔除套利及违规成员异常数据。",
  },
  {
    key: "transfer",
    step: "02",
    title: "成员转代",
    group: "supported",
    status: 2,
    statusTag: "已上线",
    desc: "排查老会员或异常账号转入代理线的虚增业绩与奖励。",
  },
  {
    key: "dataStitching",
    step: "03",
    title: "拼凑数据",
    group: "supported",
    status: 2,
    statusTag: "已上线",
    desc: "识别小额凑单、突击注册及跨站重复凑数等拼凑行为。",
  },
  {
    key: "memberLink",
    step: "04",
    title: "成员关联",
    group: "pending",
    status: 1,
    statusTag: "补齐中",
    desc: "排查下级设备、IP、收款及行为关联特征，定位团伙串联。",
  },
  {
    key: "agentLink",
    step: "05",
    title: "代理关联",
    group: "pending",
    status: 1,
    statusTag: "补齐中",
    desc: "排查代理间及上下级隐性关联链路，防范多线利益输送。",
  },
];

interface AgentOutcomeRow {
  id: string;
  step: string;
  label: string;
  statusTag: string;
  statusTone: "active" | "hard";
  cells: Record<AgentProcessKey, AgentCoverageStatus>;
}

const agentOutcomeMatrixRows: AgentOutcomeRow[] = [
  {
    id: "brushing",
    step: "01",
    label: "业绩刷子",
    statusTag: "已上线 · 剔除虚假新增与活跃",
    statusTone: "active",
    cells: {
      risk: 2,
      transfer: 2,
      dataStitching: 2,
      memberLink: 1,
      agentLink: 1,
    },
  },
  {
    id: "reward_brushing",
    step: "02",
    label: "奖励刷子",
    statusTag: "已上线 · 拦截刷奖与人头费",
    statusTone: "active",
    cells: {
      risk: 2,
      transfer: 2,
      dataStitching: 2,
      memberLink: 1,
      agentLink: 1,
    },
  },
  {
    id: "negative_play",
    step: "03",
    label: "代理打负",
    statusTag: "专项建模 · 跨站对冲套佣",
    statusTone: "hard",
    cells: {
      risk: 1,
      transfer: "none",
      dataStitching: "none",
      memberLink: "pending",
      agentLink: "pending",
    },
  },
];

const AgentHarveyBall: React.FC<{ status: AgentCoverageStatus; size?: number }> = ({
  status,
  size = 15,
}) => {
  if (status === 2) {
    return (
      <svg width={size} height={size} viewBox="0 0 16 16" aria-hidden="true" className="shrink-0">
        <circle cx="8" cy="8" r="6" fill="currentColor" />
      </svg>
    );
  }
  if (status === 1) {
    return (
      <svg width={size} height={size} viewBox="0 0 16 16" aria-hidden="true" className="shrink-0">
        <circle cx="8" cy="8" r="5.5" fill="none" stroke="currentColor" strokeWidth="1.5" />
        <path d="M8 2.5 A5.5 5.5 0 0 1 8 13.5 Z" fill="currentColor" />
      </svg>
    );
  }
  if (status === "pending") {
    return (
      <svg width={size} height={size} viewBox="0 0 16 16" aria-hidden="true" className="shrink-0">
        <circle
          cx="8"
          cy="8"
          r="5.5"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeDasharray="2.8 2"
        />
      </svg>
    );
  }
  return <span className="text-[14px] text-[#66635e] select-none">—</span>;
};

const renderAgentMatrixCell = (status: AgentCoverageStatus) => {
  if (status === "none") {
    return (
      <div className="h-full w-full flex items-center justify-center text-[#66635e]">
        <span className="text-[14px] select-none">—</span>
      </div>
    );
  }
  if (status === "pending") {
    return (
      <div className="h-full w-full bg-[#fcfcfb] border border-dashed border-[#66635e] text-[#141413] flex items-center justify-center gap-1.5 py-1.5 px-2">
        <AgentHarveyBall status="pending" size={14} />
        <span className="text-[12.5px] font-bold leading-none whitespace-nowrap">待增</span>
      </div>
    );
  }
  if (status === 1) {
    return (
      <div className="h-full w-full bg-[#fcfcfb] border border-[#1a365d] text-[#1a365d] flex items-center justify-center gap-1.5 py-1.5 px-2">
        <AgentHarveyBall status={1} size={14} />
        <span className="text-[12.5px] font-semibold leading-none whitespace-nowrap">可优</span>
      </div>
    );
  }
  return (
    <div className="h-full w-full bg-[#1a365d] border border-[#1a365d] text-[#fcfcfb] flex items-center justify-center gap-1.5 py-1.5 px-2">
      <AgentHarveyBall status={2} size={14} />
      <span className="text-[12.5px] font-semibold leading-none whitespace-nowrap">支持</span>
    </div>
  );
};

const negativePlayScenarios = [
  {
    id: "场景一",
    title: "站内站外之间",
    tag: "跨平台隐蔽度高",
    accent: "text-[#52504c]",
    topBorder: "border-t border-t-[#141413]",
    memberNode: "内部站点赢钱",
    agentNode: "外部站点拿佣金",
    agentTone: "text-[#141413]",
    arrowColor: "bg-[#52504c]",
    boundary: "外部佣金流向不可直视 · 需靠站内关联与异动反推",
    desc: "涉及外部站点佣金流向，跨平台取证受限，识别隐蔽度高。",
  },
  {
    id: "场景二",
    title: "站内站点之间",
    tag: "跨站可关联溯源",
    accent: "text-[#1a365d]",
    topBorder: "border-t border-t-[#141413]",
    memberNode: "内部 A 站赢钱",
    agentNode: "内部 B 站拿佣金",
    agentTone: "text-[#1a365d]",
    arrowColor: "bg-[#1a365d]",
    boundary: "A/B 两站同属内部体系 · 可关联设备/IP/资金核查",
    desc: "赢钱与拿佣均发生于内部不同站点，可依托跨站全量数据溯源。",
  },
  {
    id: "场景三",
    title: "同站两条代理线",
    tag: "单站可全量直查",
    accent: "text-[#1a365d]",
    topBorder: "border-t border-t-[#141413]",
    memberNode: "同站 A 线赢钱",
    agentNode: "同站 B 线拿佣金",
    agentTone: "text-[#1a365d]",
    arrowColor: "bg-[#1a365d]",
    boundary: "双代理线同处单站内 · 可直接比对同场对打与关联",
    desc: "同一站点内借由两条代理线分别承接赢钱与负盈利套佣，账变与注单口径完全一致。",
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
      {/* 3.0 章节开头结构：01 面临问题 → 02 解决策略（含三层架构图）→ 03 阶段成果 → 04 详细说明 */}
      <ChapterStructuredIntro
        sectionIdPrefix="3.0"
        problems={agentProblems}
        strategies={agentStrategies}
        strategyChildren={<AgentCloudShieldArchitecture />}
        outcomes={agentOutcomes}
        detailSummary="围绕「01 系统派单 → 02 系统审核 → 03 人工审核 → 04 违规预警」四环节链路，下面分节详述 [[3.1–3.5]] 的改造对比、矩阵覆盖与当前推进状态。"
        detailLinks={[
          { label: "3.1 代理审核流程", href: "#section-3.1" },
          { label: "3.2 系统派单", href: "#section-3.2" },
          { label: "3.3 系统审核", href: "#section-3.3" },
          { label: "3.4 人工审核", href: "#section-3.4" },
          { label: "3.5 违规预警", href: "#section-3.5" },
        ]}
      />

      {/* ==================== 3.1 代理审核流程（流程图 + 四环节对照表） ==================== */}
      <section id="section-3.1" className="report-module-stack scroll-mt-18">
        <ReportSectionHeader
          title="3.1 代理审核流程"
          rightContent={<SectionTrail nodes={AGENT_CLOUD_SHIELD_NODES} currentIndex={0} />}
        />

        {/* 流程图画幅（参照 2.1 会员云盾流程图视觉语法） */}
        <div className="space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-3 shrink-0">
            <span className="text-[16px] font-bold text-[#141413] tracking-tight">
              代理审核流程图（01 系统派单 → 04 违规预警）
            </span>
            <div className="hidden lg:flex items-center gap-5 text-[14px] text-[#52504c] font-medium">
              <span className="inline-flex items-center gap-1.5">
                <span className="w-4 h-[1px] bg-[#52504c] inline-block" />
                <span>业务主流程</span>
              </span>
              <span className="inline-flex items-center gap-1.5 text-[#1a365d]">
                <span className="w-3 h-3 border border-[#1a365d] bg-[#fcfcfb] rotate-45 inline-block scale-75" />
                <span>比对判定网关</span>
              </span>
              <span className="inline-flex items-center gap-1.5 text-[#52504c]">
                <span className="w-4 border-t border-dashed border-[#52504c] inline-block" />
                <span>待 02 达标后启用</span>
              </span>
            </div>
          </div>

          <div className="w-full flex flex-col justify-between min-h-0 bg-transparent border-t border-t-[#141413] border-b border-[#d6d3cc] py-4 lg:py-5 gap-3">

          {/* 桌面端：1260x350 零交叉流程图 */}
          <div className="hidden lg:flex items-center justify-center min-h-0">
            <svg
              viewBox="0 0 1260 350"
              className="w-full h-full select-none block"
              preserveAspectRatio="xMidYMid meet"
              role="img"
              aria-label="代理审核流程图：01系统派单随机分配且同代理不连审，02系统审核基于三类定性结果与五项识别过程交叉矩阵自动识别，03人工审核线上留痕并补齐原始数据，经机审人审比对网关判断，结果一致正常出佣归档，系统判高危而人工放行则在02达标后触发04违规预警与复核；下方比对偏差样本持续校准规则权重与特征维度"
            >
              {/* 01 系统派单 (x=24..214, cy=146) */}
              <g>
                <rect x="24" y="96" width="190" height="100" fill="#fcfcfb" stroke="#1a365d" strokeWidth="1" />
                <text x="119" y="128" textAnchor="middle" fill="#1a365d" fontSize="13" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                  01 · 已解决
                </text>
                <text x="119" y="155" textAnchor="middle" fill="#141413" fontSize="16.5" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                  系统派单
                </text>
                <text x="119" y="178" textAnchor="middle" fill="#52504c" fontSize="13" fontFamily="var(--font-sans, sans-serif)">
                  随机 · 不连审 · 限权留痕
                </text>
              </g>

              {/* 01 -> 02 */}
              <line x1="214" y1="146" x2="254" y2="146" stroke="#52504c" strokeWidth="1" />
              <polygon points="253.5,143 260,146 253.5,149" fill="#52504c" />

              {/* 02 系统审核 (x=260..470, cy=146) */}
              <g>
                <rect x="260" y="96" width="210" height="100" fill="#fcfcfb" stroke="#1a365d" strokeWidth="1" />
                <text x="365" y="128" textAnchor="middle" fill="#1a365d" fontSize="13" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                  02 · 需完善（核心门控）
                </text>
                <text x="365" y="155" textAnchor="middle" fill="#141413" fontSize="16.5" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                  系统审核
                </text>
                <text x="365" y="178" textAnchor="middle" fill="#52504c" fontSize="13" fontFamily="var(--font-sans, sans-serif)">
                  3 类结果 × 5 项过程矩阵
                </text>
              </g>

              {/* 02 远期高准确率后直出目标线（上轨虚线） */}
              <path d="M 365 96 V 42 H 996" fill="none" stroke="#1a365d" strokeWidth="1" strokeDasharray="5 4" />
              <polygon points="995.5,39 1002,42 995.5,45" fill="#1a365d" />
              <rect x="444" y="30" width="290" height="22" fill="#fcfcfb" />
              <text x="589" y="46" textAnchor="middle" fill="#1a365d" fontSize="12.5" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">
                远期目标：高精度达标后逐步替代常规人审
              </text>

              {/* 02 -> 03 */}
              <line x1="470" y1="146" x2="516" y2="146" stroke="#52504c" strokeWidth="1" />
              <polygon points="515.5,143 522,146 515.5,149" fill="#52504c" />
              <text x="496" y="135" textAnchor="middle" fill="#52504c" fontSize="12" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">
                复核
              </text>

              {/* 03 人工审核 (x=522..722, cy=146) */}
              <g>
                <rect x="522" y="96" width="200" height="100" fill="#fcfcfb" stroke="#1a365d" strokeWidth="1" />
                <text x="622" y="128" textAnchor="middle" fill="#1a365d" fontSize="13" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                  03 · 已解决
                </text>
                <text x="622" y="155" textAnchor="middle" fill="#141413" fontSize="16.5" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                  人工审核
                </text>
                <text x="622" y="178" textAnchor="middle" fill="#52504c" fontSize="13" fontFamily="var(--font-sans, sans-serif)">
                  线上留痕 · 补齐原始数据
                </text>
              </g>

              {/* 03 -> 比对网关 */}
              <line x1="722" y1="146" x2="768" y2="146" stroke="#52504c" strokeWidth="1" />
              <polygon points="767.5,143 774,146 767.5,149" fill="#52504c" />

              {/* 比对网关钻石 (cx=852, cy=146) */}
              <g>
                <polygon
                  points="852,92 930,146 852,200 774,146"
                  fill="#fcfcfb"
                  stroke="#1a365d"
                  strokeWidth="1"
                />
                <text x="852" y="141" textAnchor="middle" fill="#1a365d" fontSize="13.5" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                  机审人审
                </text>
                <text x="852" y="159" textAnchor="middle" fill="#1a365d" fontSize="13.5" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                  逐单比对
                </text>
              </g>

              {/* 网关(结果一致) -> 正常归档 (上右 x=1002, y=18..76) */}
              <path d="M 852 92 V 56 H 996" fill="none" stroke="#52504c" strokeWidth="1" />
              <polygon points="995.5,53 1002,56 995.5,59" fill="#52504c" />
              <text x="926" y="72" textAnchor="middle" fill="#52504c" fontSize="12" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">
                判定一致
              </text>

              <g>
                <rect x="1002" y="20" width="234" height="66" fill="#fcfcfb" stroke="#141413" strokeWidth="1" />
                <text x="1119" y="48" textAnchor="middle" fill="#141413" fontSize="15.5" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                  正常出佣归档
                </text>
                <text x="1119" y="70" textAnchor="middle" fill="#52504c" fontSize="12.5" fontFamily="var(--font-sans, sans-serif)">
                  线上明细留痕可回查
                </text>
              </g>

              {/* 网关(系统高危 / 人工放行) -> 04 违规预警 (虚线，待 02 达标启用) */}
              <line x1="930" y1="146" x2="996" y2="146" stroke="#52504c" strokeWidth="1" strokeDasharray="5 3" />
              <polygon points="995.5,143 1002,146 995.5,149" fill="#52504c" />
              <text x="963" y="135" textAnchor="middle" fill="#52504c" fontSize="12" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                偏差
              </text>

              <g>
                <rect x="1002" y="96" width="234" height="100" fill="#fcfcfb" stroke="#52504c" strokeWidth="1" strokeDasharray="5 3" />
                <text x="1119" y="128" textAnchor="middle" fill="#52504c" fontSize="13" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                  04 · 未解决（待解锁）
                </text>
                <text x="1119" y="155" textAnchor="middle" fill="#141413" fontSize="16.5" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                  违规预警
                </text>
                <text x="1119" y="178" textAnchor="middle" fill="#52504c" fontSize="12.5" fontFamily="var(--font-sans, sans-serif)">
                  系统高危 · 人工放行 → 复核
                </text>
              </g>

              {/* 底部反馈闭环：校准 02 系统审核规则 */}
              <path d="M 1119 196 V 230 H 365 V 202" fill="none" stroke="#c7c4bc" strokeWidth="1" strokeDasharray="4 3" />
              <polygon points="362,203 365,196 368,203" fill="#9c968c" />
              <g>
                <rect x="24" y="256" width="1212" height="68" fill="#fcfcfb" stroke="#141413" strokeWidth="1" />
                <text x="46" y="295" textAnchor="start" fill="#1a365d" fontSize="15" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                  持续校准与策略迭代
                </text>
                <text x="232" y="295" textAnchor="start" fill="#141413" fontSize="14" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">
                  比对偏差样本用于特征调优 → 持续校准 02 规则权重与特征维度
                </text>
                <text x="760" y="295" textAnchor="start" fill="#141413" fontSize="13.5" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                  → 准确率达标后解锁 04 违规预警
                </text>
              </g>
            </svg>
          </div>

          {/* 移动端 / 平板端纵向流程图 */}
          <div className="lg:hidden bg-[#fcfcfb] divide-y divide-[#eeebe4] text-[14px]">
            {processRows.map((row) => {
              const st = STATUS_STYLE[row.status];
              return (
                <div key={`mobile-flow-${row.step}`} className="py-3.5 px-1 flex items-baseline justify-between gap-3">
                  <div>
                    <span className={`font-bold mr-2 tabular-nums ${st.text}`}>{row.step}</span>
                    <span className="font-bold text-[#141413]">{row.stage}</span>
                    <span className="block text-[13px] text-[#52504c] mt-0.5">{row.shortNote}</span>
                  </div>
                  <span className={`text-[12.5px] font-semibold whitespace-nowrap ${st.text}`}>
                    {row.status}
                  </span>
                </div>
              );
            })}
          </div>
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
                return (
                  <tr key={row.step}>
                    <td className="align-top whitespace-nowrap">
                      <span className={`text-[13.5px] font-bold mr-1.5 ${st.text}`}>
                        {row.step}
                      </span>
                      <span className="text-[16px] font-bold text-[#141413]">
                        {row.stage}
                      </span>
                    </td>

                    <td className="align-top text-[14.5px] text-[#52504c] leading-[1.68] space-y-1.5">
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

                    <td className="align-top text-[14.5px] text-[#262523] leading-[1.68]">
                      {highlightNumbers(row.currentAndNext)}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </ReportTableFrame>
      </section>

      {/* ==================== 3.2 系统派单 ==================== */}
      <section id="section-3.2" className="report-module-stack scroll-mt-18">
        <ReportSectionHeader
          title="3.2 系统派单"
          rightContent={<SectionTrail nodes={AGENT_CLOUD_SHIELD_NODES} currentIndex={1} />}
        />

        <SubsectionBriefStrip
          problems={{
            summary: "过去佣金单靠[[线下人工分配]]且支持随意改派，长期易形成[[审核人与代理固定对应关系]]，且后台缺少改派留痕与权限约束，存在廉洁隐患。",
            points: [],
          }}
          strategies={{
            summary: "改为[[系统随机分配]]并强制[[同代理不可连续两次由同一人审核]]，同步严控修改审核人权限、强制填写改派原因，实现[[派单与改派全程可追溯]]。",
            points: [],
          }}
          outcomes={{
            summary: "[[已解决]]：系统随机分单、同代理不连审、改派权限收敛及操作留痕均已上线日常运行，彻底消除固定对接并实现全程可追溯。",
            points: [],
          }}
        />

        <ReportTableFrame>
          <table className="report-standard-table report-standard-table--compact w-full text-left border-collapse min-w-[680px] tabular-nums">
            <thead>
              <tr>
                <th className="w-[18%]">改造项</th>
                <th className="w-[38%]">原来做法</th>
                <th className="w-[44%]">现在机制</th>
              </tr>
            </thead>
            <tbody>
              {dispatchComparisonRows.map((row) => (
                <tr key={row.id}>
                  <td className="align-top font-bold text-[#141413] whitespace-nowrap">
                    <span className="text-[#1a365d] text-[13px] font-bold mr-1.5">{row.id}</span>
                    {row.item}
                  </td>
                  <td className="align-top text-[#52504c] leading-[1.65]">{row.before}</td>
                  <td className="align-top text-[#141413] leading-[1.65]">{highlightNumbers(row.now)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </ReportTableFrame>

        {/* 派单前后对比示例 */}
        <div className="space-y-3">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h5 className="report-exhibit-title">
              派单机制前后对比示例
            </h5>
            <span className="text-[13px] sm:text-[13.5px] text-[#52504c]">
              脱敏示意 · 对比「线下人工分单」与「系统随机 + 权限留痕」
            </span>
          </div>

          <ReportTableFrame>
            <table className="report-standard-table report-standard-table--compact w-full text-left border-collapse min-w-[820px] tabular-nums">
              <thead>
                <tr>
                  <th className="w-[18%]">对比场景</th>
                  <th className="w-[24%]">代理与审核情境</th>
                  <th className="w-[27%]">原来做法（线下人工分配）</th>
                  <th className="w-[31%]">现在机制（系统随机 + 不连审）</th>
                </tr>
              </thead>
              <tbody>
                {dispatchBeforeAfterExamples.map((ex) => (
                  <tr key={ex.scene}>
                    <td className="align-top font-bold text-[#141413] whitespace-nowrap">
                      {ex.scene}
                    </td>
                    <td className="align-top text-[#262523] leading-[1.65]">
                      {highlightNumbers(ex.context)}
                    </td>
                    <td className="align-top text-[#52504c] leading-[1.65]">
                      {highlightNumbers(ex.before)}
                    </td>
                    <td className="align-top text-[#141413] leading-[1.65]">
                      {highlightNumbers(ex.now)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </ReportTableFrame>
        </div>
      </section>

      {/* ==================== 3.3 系统审核（含 3×5 结果×过程矩阵 + 代理打负专项） ==================== */}
      <section id="section-3.3" className="report-module-stack scroll-mt-18">
        <ReportSectionHeader
          title="3.3 系统审核"
          rightContent={<SectionTrail nodes={AGENT_CLOUD_SHIELD_NODES} currentIndex={2} />}
        />

        <SubsectionBriefStrip
          problems={{
            summary: "过去代理佣金全靠[[人工逐条核对]]，耗时极长且[[不同审核员把握尺度不一致]]；同时面对多站凑数与隐蔽代理打负等跨站关联行为，人工极难识破。",
            points: [
              { label: "多站拼凑数据", text: "同一人可在多个站点被反复拼凑新增与活跃数据（如小额凑单、突击注册）。" },
              { label: "隐蔽代理打负", text: "跨站关联复杂、隐蔽度高，传统人工方式识别难度大。" },
            ],
          }}
          strategies={{
            summary: "围绕「[[3 类定性结果]] × [[5 项识别过程]]」搭建交叉能力矩阵，先行上线 3 项过程特征自动判定刷子，并持续补充跨站关联规则与打负模型。",
            points: [
              { label: "过程与结果已上线", text: "过程端已上线成员风控、成员转代、拼凑数据 3 项，自动判定[[业绩刷子、奖励刷子]]。" },
              { label: "关联与打负补齐", text: "过程端补齐成员关联、代理关联 2 项规则，结果端推进[[代理打负]]专项建模。" },
            ],
          }}
          outcomes={{
            summary: "[[需完善（核心门控）]]：已上线 [[11 项]]识别能力可自动筛出两类刷子，待与人审口径对齐并补齐打负后，逐步替代人审并解锁 [[04 预警]]。",
            points: [],
          }}
        />

        {/* 上半部分：3×5 交叉矩阵（纵轴：3 类定性结果 × 横轴：01–05 识别过程） */}
            <div className="report-exhibit-band space-y-2.5 bg-[#fcfcfb] tabular-nums">
              <div className="space-y-1.5">
                <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-2">
                  <h5 className="report-exhibit-title">
                    表 3.3 · 佣金审核能力覆盖矩阵
                  </h5>
                  <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-[13px] font-medium text-[#262523]">
                    <span className="inline-flex items-center gap-1.5 text-[#1a365d]">
                      <AgentHarveyBall status={2} size={13} />
                      <span>支持</span>
                    </span>
                    <span className="inline-flex items-center gap-1.5 text-[#141413]">
                      <AgentHarveyBall status={1} size={13} />
                      <span>可优</span>
                    </span>
                    <span className="inline-flex items-center gap-1.5 text-[#52504c]">
                      <AgentHarveyBall status="pending" size={13} />
                      <span>待增</span>
                    </span>
                    <span className="inline-flex items-center gap-1.5 text-[#66635e]">
                      <span>—</span>
                      <span>暂不涉及</span>
                    </span>
                  </div>
                </div>
                <p className="text-[14px] text-[#52504c] leading-[1.6]">
                  {highlightNumbers(
                    "3 × 5 矩阵已上线 [[11 项]]能力（支持 6 / 可优 5），两类刷子可依托 01–03 特征自动识别、[[常规刷量难绕过]]，剩余 [[2 处]]待增聚焦关联特征与「[[代理打负]]」，是提质增效的核心底座。"
                  )}
                </p>
              </div>

              <div className="border-t border-t-[#141413] border-b border-b-[#141413] pb-4 pt-2">

              <div className="overflow-x-auto">
                <table className="w-full min-w-[900px] border-collapse table-fixed tabular-nums">
                  <colgroup>
                    <col className="w-[216px]" />
                    {agentProcessCols.map((col) => (
                      <col key={`ag-cg-${col.step}`} />
                    ))}
                  </colgroup>
                  <thead>
                    <tr className="border-b border-[#141413] bg-transparent">
                      <th
                        className="py-2 pl-0 pr-3 align-bottom text-left text-[13px] font-bold text-[#52504c] border-r border-r-[#ebe8e1]"
                      >
                        定性结果 ╲ 识别过程
                      </th>
                      {agentProcessCols.map((col, idx) => {
                        const padClass =
                          idx === 0
                            ? "pl-2.5 pr-1.5"
                            : idx === 3
                            ? "pl-3 pr-1.5 border-l border-l-[#d6d3cc]"
                            : idx === agentProcessCols.length - 1
                            ? "pl-1.5 pr-0"
                            : "px-1.5";
                        return (
                          <th key={col.step} className={`py-2.5 ${padClass} text-center`}>
                            <div className="text-[12px] font-semibold text-[#66635e] leading-none">
                              {col.step}
                            </div>
                            <div className="text-[15px] font-bold text-[#141413] mt-1 leading-tight whitespace-nowrap">
                              {col.title}
                            </div>
                          </th>
                        );
                      })}
                    </tr>
                  </thead>
                  <tbody>
                    {agentOutcomeMatrixRows.map((row, rIdx) => {
                      const rowVals = Object.values(row.cells);
                      const applicable = rowVals.filter((s) => s !== "none").length;
                      const stable = rowVals.filter((s) => s === 2).length;
                      const rowDivider =
                        rIdx === agentOutcomeMatrixRows.length - 1
                          ? "border-b border-[#d6d3cc]"
                          : "";

                      return (
                        <tr key={row.id} className="h-[58px]">
                          <td
                            className={`py-2 pl-0 pr-3 border-r border-r-[#ebe8e1] align-middle ${rowDivider}`}
                          >
                            <div className="flex items-baseline justify-between gap-2 whitespace-nowrap">
                              <div className="flex items-baseline gap-2">
                                <span
                                  className={`text-[12px] font-bold ${
                                    row.statusTone === "active" ? "text-[#1a365d]" : "text-[#52504c]"
                                  }`}
                                >
                                  {row.step}
                                </span>
                                <span className="text-[15px] font-bold text-[#141413]">
                                  {row.label}
                                </span>
                              </div>
                              <span className="text-[11.5px] font-semibold text-[#52504c] tabular-nums">
                                支持 {stable}/{applicable}
                              </span>
                            </div>
                            <div className="text-[12px] text-[#52504c] leading-tight mt-0.5 whitespace-nowrap">
                              {row.statusTag}
                            </div>
                          </td>
                          {agentProcessCols.map((col, idx) => {
                            const padClass =
                              idx === 0
                                ? "pl-2.5 pr-1.5"
                                : idx === 3
                                ? "pl-3 pr-1.5 border-l border-l-[#d6d3cc]"
                                : idx === agentProcessCols.length - 1
                                ? "pl-1.5 pr-0"
                                : "px-1.5";
                            return (
                              <td
                                key={`${row.id}-${col.key}`}
                                className={`py-1.5 ${padClass} h-[58px] align-middle ${rowDivider}`}
                              >
                                {renderAgentMatrixCell(row.cells[col.key])}
                              </td>
                            );
                          })}
                        </tr>
                      );
                    })}
                    <tr>
                      <td className="py-3 pl-0 pr-3 font-bold text-[13.5px] text-[#52504c] whitespace-nowrap border-r border-r-[#ebe8e1] align-top">
                        过程口径
                      </td>
                      {agentProcessCols.map((col, idx) => {
                        const padClass =
                          idx === 0
                            ? "pl-2.5 pr-2"
                            : idx === 3
                            ? "pl-3 pr-2 border-l border-l-[#d6d3cc]"
                            : idx === agentProcessCols.length - 1
                            ? "pl-2 pr-0 border-l border-l-[#ebe8e1]"
                            : "px-2 border-l border-l-[#ebe8e1]";
                        return (
                          <td
                            key={`desc-${col.step}`}
                            className={`py-3 ${padClass} align-top text-[12.5px] text-[#52504c] leading-[1.58]`}
                          >
                            {col.desc}
                          </td>
                        );
                      })}
                    </tr>
                  </tbody>
                </table>
              </div>
              </div>
              <p className="report-no-underline text-[13.5px] text-[#52504c] leading-relaxed tabular-nums">
                {highlightNumbers(
                  "注：横轴 01–05 为识别过程信号，纵轴为三类最终定性结果；「业绩刷子、奖励刷子」已依托 01–03 过程稳定自动判定，04–05 关联特征补齐中；「代理打负」隐蔽性强，已转入下方五维专项建模。"
                )}
              </p>
            </div>

        {/* 下半部分：结果 03「代理打负」专项展开 */}
        <div className="report-module-stack">
          <ReportSubmoduleHeader
            title={
              <span className="inline-flex flex-wrap items-baseline gap-x-2.5 gap-y-1">
                <span className="text-[#141413] font-bold">结果专项</span>
                <span>研究「代理打负」识别模型</span>
              </span>
            }
            rightContent={
              <span className="text-[13.5px] text-[#52504c]">
                定性结果最隐蔽项 · 依托前置过程信号单独建模
              </span>
            }
          />

          <div className="space-y-2.5">
            <div className="text-[14px] font-semibold text-[#52504c]">
              三类重点研究场景
            </div>
            <div className="border-t border-t-[#141413] grid grid-cols-1 lg:grid-cols-3 divide-y lg:divide-y-0 lg:divide-x divide-[#ebe8e1] items-stretch">
              {negativePlayScenarios.map((sc) => (
                <div
                  key={sc.id}
                  className="py-5 lg:px-6 first:lg:pl-0 last:lg:pr-0 flex flex-col justify-between gap-3.5"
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

                    <div className="bg-transparent py-2 flex items-center justify-between gap-3 text-[14.5px]">
                      <div className="min-w-0">
                        <div className="text-[12.5px] text-[#52504c]">会员端 · 赢利侧</div>
                        <div className="font-bold text-[#141413] mt-0.5 leading-snug">
                          {sc.memberNode}
                        </div>
                      </div>

                      <div className="flex-1 flex flex-col items-center gap-0.5 min-w-[44px] max-w-[100px]" aria-hidden="true">
                        <span className={`text-[12px] font-semibold ${sc.accent}`}>对冲流向</span>
                        <div className="w-full flex items-center gap-1">
                          <span className={`h-[1px] flex-1 ${sc.arrowColor}`} />
                          <span className={`text-[14px] leading-none font-bold ${sc.accent}`}>
                            ›
                          </span>
                        </div>
                      </div>

                      <div className="min-w-0 text-right">
                        <div className="text-[12.5px] text-[#52504c]">代理端 · 佣金侧</div>
                        <div className={`font-bold mt-0.5 leading-snug ${sc.agentTone}`}>
                          {sc.agentNode}
                        </div>
                      </div>
                    </div>

                    <p className="text-[14px] text-[#262523] leading-[1.64]">
                      {sc.desc}
                    </p>
                  </div>

                  <div className="pt-1 text-[13px] text-[#52504c]">
                    <span className={`font-semibold mr-1.5 ${sc.accent}`}>取证边界</span>
                    <span>{sc.boundary}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-2.5 tabular-nums">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <span className="text-[14.5px] font-bold text-[#141413]">
                打负识别模型的核心维度（五维信号汇聚判定）
              </span>
              <span className="text-[13.5px] text-[#52504c]">
                单一特征易误杀，须五维特征交叉印证
              </span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_264px] items-stretch border-t border-t-[#141413] border-b border-[#d6d3cc] bg-transparent">
              <div className="divide-y divide-[#eeebe4] lg:pr-7">
                {negativePlayDimensions.map((dim) => (
                  <div
                    key={dim.step}
                    className="grid grid-cols-1 sm:grid-cols-[204px_minmax(0,1fr)] gap-x-4 gap-y-1 py-3 items-baseline"
                  >
                    <div className="flex items-baseline gap-2 whitespace-nowrap">
                      <span className="text-[#141413] font-bold text-[13px]">
                        {dim.step}
                      </span>
                      <span className="text-[14.5px] font-bold text-[#141413]">
                        {dim.title}
                      </span>
                      <span className="text-[12.5px] font-medium text-[#66635e]">
                        · {dim.role}
                      </span>
                    </div>
                    <p className="text-[14px] text-[#262523] leading-[1.6]">
                      {dim.desc}
                    </p>
                  </div>
                ))}
              </div>

              <div className="bg-transparent py-5 lg:pl-7 flex flex-col justify-center gap-2.5 border-t lg:border-t-0 lg:border-l lg:border-[#ebe8e1] border-[#d6d3cc]">
                <div className="flex items-center justify-between text-[13px] font-bold text-[#141413]">
                  <span>五维汇聚 → 交叉判定</span>
                </div>
                <div className="text-[17px] font-bold text-[#141413] leading-snug">
                  代理打负异常评分
                </div>
                <p className="text-[13.5px] text-[#52504c] leading-[1.64]">
                  高置信组合转入人工专审复核，并用于特征权重校准，达标后启用违规预警。
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ==================== 3.4 人工审核 ==================== */}
      <section id="section-3.4" className="report-module-stack scroll-mt-18">
        <ReportSectionHeader
          title="3.4 人工审核"
          rightContent={<SectionTrail nodes={AGENT_CLOUD_SHIELD_NODES} currentIndex={3} />}
        />

        <SubsectionBriefStrip
          problems={{
            summary: "过去审核员需[[线下逐个记录下级风控明细]]并于月底手工汇总，且后台核验所需的[[会员与佣金原始数据不全]]，长期依赖导出 Excel 表格人工补数。",
            points: [],
          }}
          strategies={{
            summary: "推进[[风控明细线上结构化留痕]]与[[审核原始数据全量补齐]]双线改造，将记录动作直接嵌入系统审单页面，彻底消除线下导表补数与手工汇总环节。",
            points: [],
          }}
          outcomes={{
            summary: "[[已解决]]：下级风控明细线上留痕与核验原始数据补齐两项改造均已落地运行，实现审单过程[[系统直查、留痕可查]]，告别手工汇总。",
            points: [],
          }}
        />

        <ReportTableFrame>
          <table className="report-standard-table report-standard-table--compact w-full text-left border-collapse min-w-[680px] tabular-nums">
            <thead>
              <tr>
                <th className="w-[18%]">改造项</th>
                <th className="w-[38%]">原来做法</th>
                <th className="w-[44%]">现在机制</th>
              </tr>
            </thead>
            <tbody>
              {manualAuditComparisonRows.map((row) => (
                <tr key={row.id}>
                  <td className="align-top font-bold text-[#141413] whitespace-nowrap">
                    <span className="text-[#1a365d] text-[13px] font-bold mr-1.5">{row.id}</span>
                    {row.item}
                  </td>
                  <td className="align-top text-[#52504c] leading-[1.65]">{row.before}</td>
                  <td className="align-top text-[#141413] leading-[1.65]">{highlightNumbers(row.now)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </ReportTableFrame>
      </section>

      {/* ==================== 3.5 违规预警 ==================== */}
      <section id="section-3.5" className="report-module-stack scroll-mt-18">
        <ReportSectionHeader
          title="3.5 违规预警"
          rightContent={<SectionTrail nodes={AGENT_CLOUD_SHIELD_NODES} currentIndex={4} />}
        />

        <SubsectionBriefStrip
          problems={{
            summary: "佣金审核中潜在的[[漏审、错放或人为违规放行]]等问题较为隐蔽，仅依赖事后有限的人工抽查[[难以做到全量覆盖与及时发现]]，存在滞后性。",
            points: [],
          }}
          strategies={{
            summary: "提前预留[[机审与人审逐单比对预警机制]]：系统判定为高危刷子但人工选择直接放行的订单，将自动打标触发预警并流转至独立复核队列复查。",
            points: [],
          }}
          outcomes={{
            summary: "[[未解决 · 前置锁定]]：因当前 02 系统审核准确率尚不足以直接定性人审违规，已设定门控条件，待 [[02 机审]]达标后正式解锁启用。",
            points: [],
          }}
        />

        <div className="border-t border-t-[#141413] grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-[#ebe8e1] tabular-nums">
          <div className="py-4.5 md:pr-6 space-y-1">
            <div className="text-[12.5px] font-bold text-[#1a365d]">输入一 · 系统侧</div>
            <div className="text-[16px] font-bold text-[#141413]">02 系统审核判定</div>
            <p className="text-[13.5px] text-[#52504c] leading-[1.65]">
              输出每笔佣金单机审结论，覆盖 5 项过程与 3 类结果。
            </p>
          </div>
          <div className="py-4.5 md:px-6 space-y-1">
            <div className="text-[12.5px] font-bold text-[#1a365d]">输入二 · 人工侧</div>
            <div className="text-[16px] font-bold text-[#141413]">03 人工审核结果</div>
            <p className="text-[13.5px] text-[#52504c] leading-[1.65]">
              与系统结论逐单比对，识别「判高危却放行」的偏差单。
            </p>
          </div>
          <div className="py-4.5 md:pl-6 space-y-1">
            <div className="text-[12.5px] font-bold text-[#52504c]">启用门控 · 待解锁</div>
            <div className="text-[16px] font-bold text-[#141413]">标记预警并复核</div>
            <p className="text-[13.5px] text-[#52504c] leading-[1.65]">
              待 02 系统审核达标后正式启用，防范漏审与违规放行。
            </p>
          </div>
        </div>
      </section>

      {/* 05 后续重点 */}
      <ChapterNextFocusSection
        sectionId="section-3.0-next-focus"
        summary="下一阶段重点聚焦 02 系统审核[[准确率提升与口径对齐]]：补齐跨站成员与代理关联特征，推进「[[代理打负]]」专项建模；达标后正式解锁 [[04 违规预警]]。"
      />
    </div>
  );
};
