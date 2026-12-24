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
    "过去代理审核全链路依赖人工、线下数据汇总，[[人为违规风险、多站重复凑数与隐蔽打负]]问题突出。",
  points: [
    {
      label: "依赖人工线下操作",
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
    "推进[[随机派单不连审、机审规则建模、审核留痕线上化]]三项改造，先规范系统分单与人审留痕，再以系统逐步替代常规人审。",
  points: [],
};

const agentOutcomes: ConciseStageBlock = {
  summary:
    "流程层「[[01 系统派单]]」与「[[03 人工审核]]」已完成改造并日常运行，[[02 系统审核]]佣金系统审核已上线 [[3 项基础维度]]，正攻关关联识别与打负模型。",
  points: [
    {
      label: "派单与留痕线上化",
      text: "系统随机分单与同代理不连审规则已全面运行，风控明细留痕及原始补数迁入线上，消除线下分单与汇总隐患。",
    },
    {
      label: "基础识别维度上线",
      text: "具备基础自动识别能力，已完成[[成员风控、成员转代、凑新增活跃]] 3 项自动识别维度上线，支撑常规筛选。",
    },
    {
      label: "明确下一步门控目标",
      text: "先提升 [[02 系统审核]]准确率并联动 2.0 会员云盾结果，达标后再正式启用 [[04 违规预警]]与打负模型。",
    },
  ],
};

type ProcessStatus = "已解决" | "需完善" | "待补充";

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
  待补充: { text: "text-[#8c2d19]" },
};

const processRows: ProcessTableRow[] = [
  {
    step: "01",
    stage: "系统派单",
    status: "已解决",
    shortNote: "系统随机 · 不连审",
    problems: [
      "线下人工分配易形成固定人员长期对接固定代理线，存在熟人照顾与廉洁风险。",
    ],
    actions: [
      "全部改为[[系统随机分配]]，并加入[[同代理不连审]]规则（同一代理不连续派给同一个人审核），打断固定对应关系。",
    ],
    currentAndNext: "系统派单风险已解决，按现有规则日常运行。",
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
      "继续校准规则，并在 [[2.0 会员云盾]] 稳定后接入下级违规结果；待准确率达到高精度标准后，逐步替代常规人工审核。",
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
      "① 下级风控明细改由线上系统直接记录与留痕，减少月底人工汇总；",
      "② 补齐审核所需原始数据并统一接入线上页面，不再依赖 Excel 导表补数。",
    ],
    currentAndNext: "明细记录与基础数据缺失两项问题已完成改造。",
  },
  {
    step: "04",
    stage: "违规预警",
    status: "待补充",
    shortNote: "依赖 02 达标后启用",
    problems: [
      "漏审、错放或人为违规放行等问题，仅依赖人工抽查难以及时发现。",
    ],
    actions: [
      "预留机审与人审比对机制：将系统判定结论与人工实际结果逐单比对，系统判高危而人工放行的标记预警并复核。",
    ],
    currentAndNext:
      "当前系统审核准确率尚不足以直接定性违规审核，待「02 系统审核」准确率提升至高精度标准后正式启用。",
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
];

const manualAuditComparisonRows = [
  {
    id: "01",
    item: "下级风控明细",
    before: "线下逐个记录每个代理下级的风控明细，月底依赖人工汇总，耗时长且难回查",
    now: "改由线上系统直接记录与留痕，取消月底人工汇总，支持随时回查",
  },
  {
    id: "02",
    item: "核验原始数据",
    before: "线上已有审核数据不全，需另用 Excel 补充核验所需的原始数据",
    now: "补齐审核所需原始数据并统一接入线上页面，不再依赖 Excel 导表补数",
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
  subtitle: string;
  items: CommissionDim[];
  footnote?: string;
}[] = [
  {
    key: "supported",
    title: "已支持",
    count: "3 项",
    accent: "text-[#1a365d]",
    subtitle: "已纳入系统规则运行",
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
    accent: "text-[#1a365d]",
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
    accent: "text-[#8c2d19]",
    subtitle: "逻辑较复杂，单独开展建模",
    items: [
      {
        step: "06",
        title: "代理打负",
        desc: "逻辑较复杂、识别难度较高，需单独研究打负识别模型。",
      },
    ],
    footnote: "隐蔽性高于前 5 项。",
  },
];

const negativePlayScenarios = [
  {
    id: "场景一",
    title: "站内站外之间",
    tag: "跨平台隐蔽度高",
    accent: "text-[#8c2d19]",
    topBorder: "border-t border-t-[#141413]",
    memberNode: "内部站点赢钱",
    agentNode: "外部站点拿佣金",
    agentTone: "text-[#8c2d19]",
    arrowColor: "bg-[#8c2d19]",
    boundary: "外部佣金流向不可直视 · 需靠站内关联与异动反推",
    desc: "涉及外部站点佣金流向，跨平台取证受限，识别隐蔽度高。",
  },
  {
    id: "场景二",
    title: "站内站点之间",
    tag: "同平台可完整溯源",
    accent: "text-[#1a365d]",
    topBorder: "border-t border-t-[#141413]",
    memberNode: "内部 A 站点赢钱",
    agentNode: "内部 B 站点拿佣金",
    agentTone: "text-[#1a365d]",
    arrowColor: "bg-[#1a365d]",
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
      {/* 3.0 章节开头结构：01 面临问题 → 02 解决策略（含三层架构图）→ 03 阶段成果 → 04 详细说明 */}
      <ChapterStructuredIntro
        sectionIdPrefix="3.0"
        problems={agentProblems}
        strategies={agentStrategies}
        strategyChildren={<AgentCloudShieldArchitecture />}
        outcomes={agentOutcomes}
        detailSummary="按代理审核流程及四个独立环节逐项展开 3.1–3.5 运行机制与推进状态。"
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
        <div className="w-full flex flex-col justify-between min-h-0 bg-transparent border-t border-t-[#141413] border-b border-[#d6d3cc] py-4 lg:py-5 gap-3">
          <div className="flex flex-wrap items-center justify-between gap-3 pb-1 shrink-0">
            <span className="text-[16px] font-bold text-[#141413] tracking-tight">
              代理审核流程图（01 系统派单 → 04 违规预警）
            </span>
            <div className="hidden lg:flex items-center gap-5 text-[14px] text-[#52504c] font-medium">
              <span className="inline-flex items-center gap-1.5">
                <span className="w-4 h-[1.5px] bg-[#52504c] inline-block" />
                <span>业务主流程</span>
              </span>
              <span className="inline-flex items-center gap-1.5 text-[#1a365d]">
                <span className="w-3 h-3 border-[1.5px] border-[#1a365d] bg-[#fcfcfb] rotate-45 inline-block scale-75" />
                <span>比对判定网关</span>
              </span>
              <span className="inline-flex items-center gap-1.5 text-[#8c2d19]">
                <span className="w-4 border-t-[1.5px] border-dashed border-[#8c2d19] inline-block" />
                <span>待 02 达标后启用</span>
              </span>
            </div>
          </div>

          {/* 桌面端：1260x350 零交叉流程图 */}
          <div className="hidden lg:flex items-center justify-center min-h-0">
            <svg
              viewBox="0 0 1260 350"
              className="w-full h-full select-none block"
              preserveAspectRatio="xMidYMid meet"
              role="img"
              aria-label="代理审核流程图：01系统派单随机分配且同代理不连审，02系统审核基于佣金系统审核六维自动识别，03人工审核线上留痕并补齐原始数据，经机审人审比对网关判断，结果一致正常出佣归档，系统判高危而人工放行则在02达标后触发04违规预警与复核；下方持续校准并联动2.0会员云盾结果"
            >
              {/* 01 系统派单 (x=24..214, cy=146) */}
              <g>
                <rect x="24" y="96" width="190" height="100" fill="#fcfcfb" stroke="#1a365d" strokeWidth="1.2" />
                <text x="119" y="128" textAnchor="middle" fill="#1a365d" fontSize="13" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                  01 · 已解决
                </text>
                <text x="119" y="155" textAnchor="middle" fill="#141413" fontSize="16.5" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                  系统派单
                </text>
                <text x="119" y="178" textAnchor="middle" fill="#52504c" fontSize="13" fontFamily="var(--font-sans, sans-serif)">
                  随机分配 · 同代理不连审
                </text>
              </g>

              {/* 01 -> 02 */}
              <line x1="214" y1="146" x2="254" y2="146" stroke="#52504c" strokeWidth="1.25" />
              <polygon points="253.5,143 260,146 253.5,149" fill="#52504c" />

              {/* 02 系统审核 (x=260..470, cy=146) */}
              <g>
                <rect x="260" y="96" width="210" height="100" fill="#fcfcfb" stroke="#1a365d" strokeWidth="1.4" />
                <text x="365" y="128" textAnchor="middle" fill="#1a365d" fontSize="13" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                  02 · 需完善（核心门控）
                </text>
                <text x="365" y="155" textAnchor="middle" fill="#141413" fontSize="16.5" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                  系统审核
                </text>
                <text x="365" y="178" textAnchor="middle" fill="#52504c" fontSize="13" fontFamily="var(--font-sans, sans-serif)">
                  系统规则 · 六维自动识别
                </text>
              </g>

              {/* 02 远期高准确率后直出目标线（上轨虚线） */}
              <path d="M 365 96 V 42 H 996" fill="none" stroke="#1a365d" strokeWidth="1.1" strokeDasharray="5 4" />
              <polygon points="995.5,39 1002,42 995.5,45" fill="#1a365d" />
              <rect x="444" y="30" width="290" height="22" fill="#fcfcfb" />
              <text x="589" y="46" textAnchor="middle" fill="#1a365d" fontSize="12.5" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">
                远期目标：高精度达标后逐步替代常规人审
              </text>

              {/* 02 -> 03 */}
              <line x1="470" y1="146" x2="516" y2="146" stroke="#52504c" strokeWidth="1.25" />
              <polygon points="515.5,143 522,146 515.5,149" fill="#52504c" />
              <text x="496" y="135" textAnchor="middle" fill="#52504c" fontSize="12" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">
                复核
              </text>

              {/* 03 人工审核 (x=522..722, cy=146) */}
              <g>
                <rect x="522" y="96" width="200" height="100" fill="#fcfcfb" stroke="#1a365d" strokeWidth="1.2" />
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
              <line x1="722" y1="146" x2="768" y2="146" stroke="#52504c" strokeWidth="1.25" />
              <polygon points="767.5,143 774,146 767.5,149" fill="#52504c" />

              {/* 比对网关钻石 (cx=852, cy=146) */}
              <g>
                <polygon
                  points="852,92 930,146 852,200 774,146"
                  fill="#fcfcfb"
                  stroke="#1a365d"
                  strokeWidth="1.5"
                />
                <text x="852" y="141" textAnchor="middle" fill="#1a365d" fontSize="13.5" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                  机审人审
                </text>
                <text x="852" y="159" textAnchor="middle" fill="#1a365d" fontSize="13.5" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                  逐单比对
                </text>
              </g>

              {/* 网关(结果一致) -> 正常归档 (上右 x=1002, y=18..76) */}
              <path d="M 852 92 V 56 H 996" fill="none" stroke="#52504c" strokeWidth="1.2" />
              <polygon points="995.5,53 1002,56 995.5,59" fill="#52504c" />
              <text x="926" y="72" textAnchor="middle" fill="#52504c" fontSize="12" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">
                判定一致
              </text>

              <g>
                <rect x="1002" y="20" width="234" height="66" fill="#fcfcfb" stroke="#141413" strokeWidth="1.3" />
                <text x="1119" y="48" textAnchor="middle" fill="#141413" fontSize="15.5" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                  正常出佣归档
                </text>
                <text x="1119" y="70" textAnchor="middle" fill="#52504c" fontSize="12.5" fontFamily="var(--font-sans, sans-serif)">
                  线上明细留痕可回查
                </text>
              </g>

              {/* 网关(系统高危 / 人工放行) -> 04 违规预警 (虚线，待 02 达标启用) */}
              <line x1="930" y1="146" x2="996" y2="146" stroke="#8c2d19" strokeWidth="1.35" strokeDasharray="5 3" />
              <polygon points="995.5,143 1002,146 995.5,149" fill="#8c2d19" />
              <text x="963" y="135" textAnchor="middle" fill="#8c2d19" fontSize="12" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                偏差
              </text>

              <g>
                <rect x="1002" y="96" width="234" height="100" fill="#fcfcfb" stroke="#8c2d19" strokeWidth="1.3" strokeDasharray="5 3" />
                <text x="1119" y="128" textAnchor="middle" fill="#8c2d19" fontSize="13" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                  04 · 未解决（待解锁）
                </text>
                <text x="1119" y="155" textAnchor="middle" fill="#141413" fontSize="16.5" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                  违规预警
                </text>
                <text x="1119" y="178" textAnchor="middle" fill="#8c2d19" fontSize="12.5" fontFamily="var(--font-sans, sans-serif)">
                  系统高危 · 人工放行 → 复核
                </text>
              </g>

              {/* 底部反馈闭环：校准 02 系统审核规则 & 联动 2.0 */}
              <path d="M 1119 196 V 230 H 365 V 202" fill="none" stroke="#c7c4bc" strokeWidth="1.1" strokeDasharray="4 3" />
              <polygon points="362,203 365,196 368,203" fill="#787570" />
              <g>
                <rect x="24" y="256" width="1212" height="68" fill="#fcfcfb" stroke="#141413" strokeWidth="1" />
                <text x="46" y="295" textAnchor="start" fill="#1a365d" fontSize="15" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                  持续校准与跨章联动
                </text>
                <text x="232" y="295" textAnchor="start" fill="#141413" fontSize="14" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">
                  接入 2.0 会员云盾下级违规结果 → 持续校准 02 规则权重与特征维度
                </text>
                <text x="760" y="295" textAnchor="start" fill="#8c2d19" fontSize="13.5" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                  → 准确率达标后解锁 04 违规预警
                </text>
              </g>
            </svg>
          </div>

          {/* 移动端 / 平板端纵向流程图 */}
          <div className="lg:hidden bg-[#fcfcfb] border-t border-b border-[#d6d3cc] divide-y divide-[#e7e4de] text-[14px]">
            {processRows.map((row) => {
              const st = STATUS_STYLE[row.status];
              return (
                <div key={`mobile-flow-${row.step}`} className="p-4 flex items-baseline justify-between gap-3">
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
            summary: "线下人工分配易形成固定人员长期对接固定代理线，[[存在熟人照顾与廉洁风险]]。",
            points: [],
          }}
          strategies={{
            summary: "取消线下人工分单，全部改为[[系统随机分配]]并强制[[「同代理不连审」]]。",
            points: [],
          }}
          outcomes={{
            summary: "[[已解决]]：系统派单规则已全面运行，打断固定对应关系，消除线下分单隐患。",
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
      </section>

      {/* ==================== 3.3 系统审核（含六维成熟度看板 + 维度 06 代理打负专项） ==================== */}
      <section id="section-3.3" className="report-module-stack scroll-mt-18">
        <ReportSectionHeader
          title="3.3 系统审核"
          rightContent={<SectionTrail nodes={AGENT_CLOUD_SHIELD_NODES} currentIndex={2} />}
        />

        <SubsectionBriefStrip
          problems={{
            summary: "过去佣金审核依赖人工逐条核对，耗时且[[不同人员的把握尺度不一致]]。",
            points: [
              { label: "多站重复凑数", text: "同一人可在多个站点被反复用来凑数（如凑新增、凑活跃）。" },
              { label: "隐蔽代理打负", text: "跨站关联复杂、隐蔽度高，传统人工方式识别难度大。" },
            ],
          }}
          strategies={{
            summary: "围绕下级会员数据，从 [[6 个核心维度]]自动识别无效数据，并持续优化规则权重与特征维度。",
            points: [
              { label: "已上线维度", text: "已上线[[成员风控、成员转代、凑新增活跃]] 3 项自动识别维度。" },
              { label: "联动 2.0 输入", text: "待 [[2.0 会员云盾]] 稳定后引入下级违规结果，补齐关联与打负模型。" },
            ],
          }}
          outcomes={{
            summary: "[[需完善（核心门控）]]：已具备基础机审能力，待准确率达到高精度标准后逐步替代常规人工审核并解锁 04 违规预警。",
            points: [],
          }}
        />

        {/* 上半部分：6 大核心维度按成熟度分层横向展开 */}
        <div className="border-y border-[#d6d3cc] divide-y divide-[#d6d3cc] tabular-nums">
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
                className="bg-transparent grid grid-cols-1 lg:grid-cols-[180px_minmax(0,1fr)]"
              >
                <div className="py-4.5 lg:py-5 lg:pr-5 border-b lg:border-b-0 lg:border-r border-[#e7e4de] flex flex-row lg:flex-col items-baseline lg:items-start justify-between gap-2">
                  <div className="space-y-0.5">
                    <div className={`text-[16px] font-bold ${lane.accent}`}>
                      {lane.title}
                    </div>
                    <div className="text-[13px] text-[#52504c] leading-snug">
                      {lane.subtitle}
                    </div>
                  </div>
                  <span className={`text-[18px] font-bold whitespace-nowrap ${lane.accent}`}>
                    {lane.count}
                  </span>
                </div>

                <div className="flex flex-col">
                  <div
                    className={`grid ${itemGridClass} divide-y md:divide-y-0 md:divide-x divide-[#e7e4de]`}
                  >
                    {lane.items.map((dim, idx) => (
                      <div
                        key={dim.step}
                        className={`py-4.5 lg:py-5 flex flex-col gap-1.5 ${
                          lane.items.length === 1
                            ? "lg:pl-5"
                            : idx === 0
                              ? "md:pr-5 lg:pl-5"
                              : idx === lane.items.length - 1
                                ? "md:pl-5"
                                : "md:px-5"
                        }`}
                      >
                        <div className="flex flex-wrap items-baseline justify-between gap-2">
                          <div className="text-[15.5px] font-bold text-[#141413] leading-snug">
                            <span className={`${lane.accent} text-[13.5px] font-semibold mr-1.5`}>
                              {dim.step}
                            </span>
                            {dim.title}
                          </div>
                        </div>
                        <p className="text-[14px] text-[#262523] leading-[1.66]">
                          {dim.desc}
                        </p>
                      </div>
                    ))}
                  </div>
                  {lane.footnote && (
                    <div className="lg:pl-5 py-2.5 border-t border-[#e7e4de] bg-transparent text-[13.5px] text-[#52504c]">
                      {lane.footnote}
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* 下半部分：维度 06「代理打负」专项展开 */}
        <div className="report-module-stack pt-2">
          <ReportSubmoduleHeader
            title={
              <span className="inline-flex flex-wrap items-baseline gap-x-2.5 gap-y-1">
                <span className="text-[#8c2d19] font-bold">维度 06 专项</span>
                <span>研究「代理打负」识别模型</span>
              </span>
            }
            rightContent={
              <span className="text-[13.5px] text-[#52504c]">
                相对前 5 项逻辑更复杂 · 隐蔽性更强 · 需单独建模
              </span>
            }
          />

          <div className="space-y-2.5">
            <div className="text-[14px] font-semibold text-[#52504c]">
              两类重点研究场景
            </div>
            <div className="border-b border-[#d6d3cc] grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-[#e7e4de] items-stretch">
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

                    <div className="bg-transparent border-y border-[#e7e4de] py-3 flex items-center justify-between gap-3 text-[14.5px]">
                      <div className="min-w-0">
                        <div className="text-[12.5px] text-[#52504c]">会员端 · 赢利侧</div>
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

                  <div className="pt-2.5 border-t border-[#e7e4de] text-[13px] text-[#52504c]">
                    <span className={`font-semibold mr-1.5 ${sc.accent}`}>取证边界</span>
                    <span>{sc.boundary}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-2.5 pt-2 tabular-nums">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <span className="text-[14.5px] font-bold text-[#141413]">
                打负识别模型的核心维度（五维信号汇聚判定）
              </span>
              <span className="text-[13.5px] text-[#52504c]">
                单一特征易误杀，须五维特征交叉印证
              </span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_248px] items-stretch border-t border-t-[#141413] border-b border-[#d6d3cc] bg-transparent">
              <div className="divide-y divide-[#e7e4de]">
                {negativePlayDimensions.map((dim) => (
                  <div
                    key={dim.step}
                    className="grid grid-cols-1 sm:grid-cols-[204px_minmax(0,1fr)] gap-x-4 gap-y-1 py-3 lg:pr-5 items-baseline"
                  >
                    <div className="flex items-baseline gap-2 whitespace-nowrap">
                      <span className="text-[#8c2d19] font-bold text-[13px]">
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

              <div className="bg-transparent py-5 lg:pl-5 flex flex-col justify-center gap-2.5 border-t lg:border-t-0 lg:border-l border-[#d6d3cc]">
                <div className="flex items-center justify-between text-[13px] font-bold text-[#8c2d19]">
                  <span>五维汇聚 → 交叉判定</span>
                </div>
                <div className="text-[17px] font-bold text-[#141413] leading-snug">
                  代理打负异常评分
                </div>
                <p className="text-[13.5px] text-[#52504c] leading-[1.64]">
                  高置信组合转入人工专审复核，并与 2.0 会员云盾结果联动校验，达标后启用违规预警。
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
            summary: "下级风控明细靠线下逐个记录与月底人工汇总，且[[线上核验原始数据不全]]。",
            points: [],
          }}
          strategies={{
            summary: "推进[[风控明细线上留痕]]与[[原始审核数据补齐]]，消除 Excel 导表补数与线下汇总。",
            points: [],
          }}
          outcomes={{
            summary: "[[已解决]]：明细记录与基础数据缺失两项问题已完成改造，支持线上直接留痕与回查。",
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
            summary: "漏审、错放或人为违规放行等问题，[[仅依赖人工抽查难以及时发现]]。",
            points: [],
          }}
          strategies={{
            summary: "预留[[机审与人审逐单比对机制]]：系统判高危而人工放行的，标记预警并触发复核。",
            points: [],
          }}
          outcomes={{
            summary: "[[未解决 · 前置锁定]]：当前系统审核准确率尚不足以直接定性违规审核，待「02 系统审核」达标后正式启用。",
            points: [],
          }}
        />

        <div className="border-t border-t-[#141413] border-b border-b-[#d6d3cc] grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-[#e7e4de] tabular-nums">
          <div className="py-4.5 md:pr-5 space-y-1">
            <div className="text-[12.5px] font-bold text-[#1a365d]">输入一 · 系统侧</div>
            <div className="text-[16px] font-bold text-[#141413]">02 系统审核判定</div>
            <p className="text-[13.5px] text-[#52504c] leading-[1.65]">
              输出每笔代理佣金单的机审风险结论（含 6 维识别与打负评分）。
            </p>
          </div>
          <div className="py-4.5 md:px-5 space-y-1">
            <div className="text-[12.5px] font-bold text-[#1a365d]">输入二 · 人工侧</div>
            <div className="text-[16px] font-bold text-[#141413]">03 人工审核结果</div>
            <p className="text-[13.5px] text-[#52504c] leading-[1.65]">
              与系统结论逐单比对，识别「系统判高危、人工选择放行」的偏差单。
            </p>
          </div>
          <div className="py-4.5 md:pl-5 space-y-1">
            <div className="text-[12.5px] font-bold text-[#8c2d19]">启用门控 · 待解锁</div>
            <div className="text-[16px] font-bold text-[#141413]">标记预警并复核</div>
            <p className="text-[13.5px] text-[#52504c] leading-[1.65]">
              待「02 系统审核」准确率提升至高精度标准后正式启用，防止漏审与人为违规放行。
            </p>
          </div>
        </div>
      </section>

      {/* 05 后续重点 */}
      <ChapterNextFocusSection
        sectionId="section-3.0-next-focus"
        summary="下一阶段重点聚焦 [[02 系统审核]]准确率提升：补齐成员与代理关联规则、推进维度 06「代理打负」建模并联动 [[2.0 会员云盾]]结果；达标后正式解锁 [[04 违规预警]]。"
      />
    </div>
  );
};
