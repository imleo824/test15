import React from "react";
import {
  ReportSectionHeader,
  ReportSubsectionHeader,
  ReportTableFrame,
  SectionTrail,
} from "../../ReportSections";
import {
  ChapterStructuredIntro,
  SubsectionBriefStrip,
  ConciseStageBlock,
} from "./ChapterStructuredIntro";
import { AgentCloudShieldArchitecture } from "./AgentCloudShieldArchitecture";
import {
  AgentDispatchExhibit,
  AgentManualAuditExhibit,
  AgentWarningGateExhibit,
} from "./AgentSubmoduleExhibits";
import { highlightNumbers, AGENT_CLOUD_SHIELD_NODES } from "./utils";

const agentProblems: ConciseStageBlock = {
  summary:
    "过去代理佣金审核各环节主要依赖[[人工逐条核对与线下表格汇总]]，审核非随机派单、多站重复凑数及隐蔽代理打负等问题交织，[[廉洁与违规风险突出]]。",
  points: [
    {
      label: "依赖人工线下操作",
      text: "过去几乎完全依赖人工线下核对，[[违规与操作风险偏高]]。",
    },
    {
      label: "审核非随机派单",
      text: "人工分单易形成固定对接与私下改派，[[存在熟人照顾与违规风险]]。",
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
    "同步推进[[系统随机派单]]、[[五维机审建模]]、[[审核留痕线上化]]三项改造，并单列[[代理打负重点专项]]攻坚，先规范分单与留痕，再由系统逐步替代常规人工审核。",
  points: [],
};

const agentOutcomes: ConciseStageBlock = {
  summary:
    "「01 系统派单」与「03 人工审核」已完成改造并日常运行，02 机审已上线 [[3 项维度]]并支持识别[[业绩刷子、奖励刷子]]；跨站关联、[[代理打负专项]]与 [[04 违规预警]]仍在推进。",
  points: [
    {
      label: "派单机制线上化",
      text: "[[系统随机分单]]、[[同代理不连审]]与改派权限留痕已上线运行，消除固定对接。",
    },
    {
      label: "基础机审能力上线",
      text: "已上线[[成员风控、转代与拼凑数据]]，支持两类刷子自动筛选。",
    },
    {
      label: "留痕与数据补齐",
      text: "下级风控明细实现[[线上留痕]]，核验原始数据已接入页面，告别 [[Excel]] 补数与月底汇总。",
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
      "① 下级风控明细改由[[线上系统直接记录与留痕]]，取消月底人工汇总；",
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

type AgentCoverageStatus = 1 | 2;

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
  status: AgentCoverageStatus;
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

interface AgentIdentifiedOutcome {
  id: string;
  step: string;
  label: string;
  supportState: string;
  basis: string;
  statusTone: "active" | "hard";
}

const agentIdentifiedOutcomes: AgentIdentifiedOutcome[] = [
  {
    id: "brushing",
    step: "01",
    label: "业绩刷子",
    supportState: "已支持识别",
    basis: "由 01–05 五项识别维度共同支撑，当前已支持识别",
    statusTone: "active",
  },
  {
    id: "reward_brushing",
    step: "02",
    label: "奖励刷子",
    supportState: "已支持识别",
    basis: "由 01–05 五项识别维度共同支撑，当前已支持识别",
    statusTone: "active",
  },
  {
    id: "negative_play",
    step: "03",
    label: "代理打负",
    supportState: "暂不支持",
    basis: "同样由 01–05 五项识别维度共同支撑，目前尚不支持识别",
    statusTone: "hard",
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
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" aria-hidden="true" className="shrink-0">
      <circle cx="8" cy="8" r="5.5" fill="none" stroke="currentColor" strokeWidth="1.5" />
      <path d="M8 2.5 A5.5 5.5 0 0 1 8 13.5 Z" fill="currentColor" />
    </svg>
  );
};

const negativePlayScenarios = [
  {
    id: "场景一",
    title: "站内站外之间",
    accent: "text-[#52504c]",
    memberNode: "内部站点赢钱",
    agentNode: "外部站点拿佣金",
    agentTone: "text-[#141413]",
    arrowColor: "bg-[#52504c]",
    boundary: "外部佣金流向无法直接查看，需依托站内关联与异动反推。",
    desc: "赢钱发生于内部站点、返佣在外部站点结算，跨平台资金与账号链路呈割裂态。",
  },
  {
    id: "场景二",
    title: "站内站点之间",
    accent: "text-[#1a365d]",
    memberNode: "内部 A 站赢钱",
    agentNode: "内部 B 站拿佣金",
    agentTone: "text-[#1a365d]",
    arrowColor: "bg-[#1a365d]",
    boundary: "A/B 两站同属内部体系，支持跨站设备、IP 与资金关联溯源。",
    desc: "赢钱会员与获佣代理分处内部不同站点，通过跨站对敲制造负盈利套佣。",
  },
  {
    id: "场景三",
    title: "同站两条代理线",
    accent: "text-[#1a365d]",
    memberNode: "同站 A 线赢钱",
    agentNode: "同站 B 线拿佣金",
    agentTone: "text-[#1a365d]",
    arrowColor: "bg-[#1a365d]",
    boundary: "双代理线同处单站内，可直接全量比对同场对打与账户关联。",
    desc: "同一站点内借由两条代理线分别承接赢钱与套佣，账变与注单口径完全一致。",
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
      {/* 3.0 章节开头结构：01 面临问题 → 02 解决策略（含三层架构图）→ 03 阶段成果 → 3.1–3.5 细项 */}
      <ChapterStructuredIntro
        sectionIdPrefix="3.0"
        problems={agentProblems}
        strategies={agentStrategies}
        strategyChildren={<AgentCloudShieldArchitecture />}
        outcomes={agentOutcomes}
        includeNextFocus={false}
      />

      {/* ==================== 3.1 代理审核流程（流程图 + 四环节对照表） ==================== */}
      <section id="section-3.1" className="report-module-stack scroll-mt-18">
        <ReportSectionHeader
          title="3.1 审核流程"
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
                  02 · 需完善（持续校准）
                </text>
                <text x="365" y="155" textAnchor="middle" fill="#141413" fontSize="16.5" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                  系统审核
                </text>
                <text x="365" y="178" textAnchor="middle" fill="#52504c" fontSize="13" fontFamily="var(--font-sans, sans-serif)">
                  5 项维度 → 3 类场景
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
                  04 · 未解决（待启动）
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
                  → 准确率达标后启动 04 违规预警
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
            summary: "[[已解决]]：系统随机分单、同代理不连审、改派权限收敛及操作留痕均已上线日常运行，消除固定对接并实现全程可追溯。",
            points: [],
          }}
        />

        <AgentDispatchExhibit />
      </section>

      {/* ==================== 3.3 系统审核 ==================== */}
      <section id="section-3.3" className="report-module-stack scroll-mt-18">
        <ReportSectionHeader
          title="3.3 系统审核"
          rightContent={<SectionTrail nodes={AGENT_CLOUD_SHIELD_NODES} currentIndex={2} />}
        />

        <SubsectionBriefStrip
          problems={{
            summary: "过去代理佣金全靠[[人工逐条核对]]，耗时极长且[[不同审核员把握尺度不一致]]；同时面对多站凑数等跨站关联行为，人工极难识破。",
            points: [
              { label: "多站拼凑数据", text: "同一人可在多个站点被反复拼凑新增与活跃数据（如小额凑单、突击注册）。" },
              { label: "隐蔽代理打负", text: "跨站关联复杂、隐蔽度高，传统人工难识破，已单列 [[3.6 重点专项]]深入攻坚。" },
            ],
          }}
          strategies={{
            summary: "围绕 [[01–05 五项识别维度]]构建机审能力（已上线 3 项、持续优化 2 项），共同支撑三类业务场景的识别判定；其中「[[代理打负]]」单列 [[3.6 重点专项]]推进五维建模。",
            points: [
              { label: "已上线维度与场景", text: "已上线成员风控、成员转代、拼凑数据 3 项维度，当前已支持识别[[业绩刷子、奖励刷子]]。" },
              { label: "关联维度与打负补齐", text: "持续完善成员关联、代理关联 2 项维度，并在 [[3.6 重点专项]]推进代理打负识别模型。" },
            ],
          }}
          outcomes={{
            summary: "[[需完善（持续校准）]]：已上线 [[11 项]]识别能力可稳定支持「[[业绩刷子、奖励刷子]]」识别；待准确率与人审口径对齐后，逐步替代人审并启动 [[3.5 违规预警]]。",
            points: [],
          }}
        />

        {/* 上半部分：01–05 识别过程能力矩阵 ──▶ 识别出三类定性结果 */}
        <div className="report-exhibit-band space-y-3 bg-[#fcfcfb] tabular-nums">
          <div className="space-y-1.5">
            <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-2">
              <h5 className="report-exhibit-title">
                表 3.3 · 佣金审核能力覆盖矩阵
              </h5>
              <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-[13px] font-medium text-[#262523]">
                <span className="inline-flex items-center gap-1.5 text-[#1a365d]">
                  <AgentHarveyBall status={2} size={13} />
                  <span>支持（已上线）</span>
                </span>
                <span className="inline-flex items-center gap-1.5 text-[#141413]">
                  <AgentHarveyBall status={1} size={13} />
                  <span>可优（补齐中）</span>
                </span>
              </div>
            </div>
            <p className="text-[14px] text-[#52504c] leading-[1.6]">
              {highlightNumbers(
                "基于 01–05 五个识别维度，目前已支持识别「[[业绩刷子]]」与「[[奖励刷子]]」，「[[代理打负]]」暂不支持。"
              )}
            </p>
          </div>

          <div className="max-w-[960px] mx-auto space-y-2.5">
            <div className="border-t border-t-[#141413] border-b border-b-[#141413] grid grid-cols-1 lg:grid-cols-[minmax(0,1.24fr)_76px_minmax(0,0.92fr)] items-stretch">
              {/* 左栏：01–05 五项识别维度（共同作用于右侧三个场景） */}
              <div className="flex flex-col">
                <div className="py-2.5 pr-4 border-b border-[#141413] flex items-baseline justify-between gap-2">
                  <span className="text-[13px] font-bold text-[#141413] tracking-[0.02em]">
                    识别维度（01–05）
                  </span>
                  <span className="text-[12px] font-medium text-[#52504c]">
                    五项共同支撑右侧全部场景
                  </span>
                </div>

                <div className="flex-1 flex flex-col divide-y divide-[#ebe8e1]">
                  {agentProcessCols.map((col) => {
                    const isSupported = col.status === 2;
                    return (
                      <div
                        key={col.key}
                        className="flex-1 py-3.5 lg:pr-4 flex items-center justify-between gap-4"
                      >
                        <div className="min-w-0 space-y-1">
                          <div className="flex items-baseline gap-2">
                            <span
                              className={`text-[12.5px] font-bold ${
                                isSupported ? "text-[#1a365d]" : "text-[#52504c]"
                              }`}
                            >
                              {col.step}
                            </span>
                            <span className="text-[15.5px] font-bold text-[#141413]">
                              {col.title}
                            </span>
                            <span
                              className={`text-[11.5px] font-semibold ${
                                isSupported ? "text-[#1a365d]" : "text-[#52504c]"
                              }`}
                            >
                              · {col.statusTag}
                            </span>
                          </div>
                          <p className="text-[13px] text-[#52504c] leading-[1.55]">
                            {col.desc}
                          </p>
                        </div>

                        <div
                          className={`w-[86px] h-[34px] shrink-0 flex items-center justify-center gap-1.5 border ${
                            isSupported
                              ? "bg-[#1a365d] border-[#1a365d] text-[#fcfcfb]"
                              : "bg-[#fcfcfb] border-[#1a365d] text-[#1a365d]"
                          }`}
                        >
                          <AgentHarveyBall status={col.status} size={13} />
                          <span className="text-[12.5px] font-semibold leading-none whitespace-nowrap">
                            {isSupported ? "支持" : "可优"}
                          </span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* 中栏：桌面端 SVG 统一汇聚桥接（01–05 统一汇聚后支撑右侧 3 类场景） */}
              <div className="hidden lg:flex flex-col" aria-hidden="true">
                <div className="py-2.5 border-b border-[#141413] text-center">
                  <span className="text-[11.5px] font-bold text-[#1a365d] whitespace-nowrap">
                    综合支撑
                  </span>
                </div>

                <div className="relative flex-1">
                  <svg
                    viewBox="0 0 76 360"
                    preserveAspectRatio="none"
                    className="w-full h-full block"
                  >
                    {/* 01–05 五项维度统一汇聚成主干，并连向已支持的 01 业绩刷子、02 奖励刷子 */}
                    <path
                      d="M 0 36 H 24 M 0 108 H 24 M 0 180 H 24 M 0 252 H 24 M 0 324 H 24 M 24 36 V 324 M 24 180 H 48 M 48 180 V 60 H 71 M 48 180 H 71"
                      fill="none"
                      stroke="#1a365d"
                      strokeWidth="1.25"
                      vectorEffect="non-scaling-stroke"
                    />
                    {/* 主干延伸至暂不支持的 03 代理打负（虚线标识当前还不行） */}
                    <path
                      d="M 48 180 V 300 H 71"
                      fill="none"
                      stroke="#8a857d"
                      strokeWidth="1.15"
                      strokeDasharray="3.5 3"
                      vectorEffect="non-scaling-stroke"
                    />
                  </svg>

                  {/* 精准落点箭头（不随容器高度拉伸变形） */}
                  <span className="absolute right-0 top-[16.67%] -translate-y-1/2 text-[#1a365d] text-[13px] font-bold leading-none">
                    ›
                  </span>
                  <span className="absolute right-0 top-[50%] -translate-y-1/2 text-[#1a365d] text-[13px] font-bold leading-none">
                    ›
                  </span>
                  <span className="absolute right-0 top-[83.33%] -translate-y-1/2 text-[#66635e] text-[13px] font-bold leading-none">
                    ›
                  </span>
                </div>
              </div>

              {/* 移动端过渡提示 */}
              <div className="lg:hidden border-t border-[#d6d3cc] bg-[#faf9f6] px-3 py-2 flex items-center justify-center gap-2 text-[12.5px]">
                <span className="font-bold text-[#1a365d]">01–05 维度共同支撑</span>
                <span className="text-[#c6c1b8]" aria-hidden="true">→</span>
                <span className="font-semibold text-[#141413]">以下三类识别场景</span>
              </div>

              {/* 右栏：三类识别场景及当前支持情况 */}
              <div className="flex flex-col border-t lg:border-t-0 border-[#ebe8e1]">
                <div className="py-2.5 lg:pl-4 border-b border-[#141413] flex items-baseline justify-between gap-2">
                  <span className="text-[13px] font-bold text-[#1a365d] tracking-[0.02em]">
                    三类识别场景
                  </span>
                  <span className="text-[12px] font-medium text-[#52504c]">
                    当前支持情况
                  </span>
                </div>

                <div className="flex-1 flex flex-col divide-y divide-[#ebe8e1]">
                  {agentIdentifiedOutcomes.map((item) => {
                    const isActive = item.statusTone === "active";
                    return (
                      <div
                        key={item.id}
                        className="flex-1 py-4 lg:pl-4 flex flex-col justify-center gap-1.5"
                      >
                        <div className="flex items-baseline justify-between gap-2">
                          <div className="flex items-baseline gap-2">
                            <span
                              className={`text-[12.5px] font-bold ${
                                isActive ? "text-[#1a365d]" : "text-[#52504c]"
                              }`}
                            >
                              {item.step}
                            </span>
                            <span className="text-[16px] font-bold text-[#141413]">
                              {item.label}
                            </span>
                          </div>
                          <span
                            className={`text-[12px] font-bold whitespace-nowrap ${
                              isActive ? "text-[#1a365d]" : "text-[#52504c]"
                            }`}
                          >
                            {item.supportState}
                          </span>
                        </div>

                        <p className="text-[13px] text-[#52504c] leading-[1.6]">
                          {item.basis}
                        </p>
                      </div>
                    );
                  })}
                </div>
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
            summary: "推进[[风控明细线上结构化留痕]]与[[审核原始数据全量补齐]]双线改造，将记录动作直接嵌入系统审单页面，消除线下导表补数与手工汇总环节。",
            points: [],
          }}
          outcomes={{
            summary: "[[已解决]]：下级风控明细线上留痕与核验原始数据补齐两项改造均已落地运行，实现审单过程[[系统直查、留痕可查]]，告别手工汇总。",
            points: [],
          }}
        />

        <AgentManualAuditExhibit />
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
            summary: "[[未解决 · 机制已预留]]：当前系统佣金审核准确率尚不足以直接定性人审违规，等到[[系统佣金审核]]达标后即可启动。",
            points: [],
          }}
        />

        <AgentWarningGateExhibit />
      </section>

      {/* ==================== 3.6 代理云盾：重点专项 ==================== */}
      <section id="section-3.6" className="report-module-stack scroll-mt-18">
        <ReportSectionHeader
          title="3.6 代理云盾：重点专项"
          rightContent={<SectionTrail nodes={AGENT_CLOUD_SHIELD_NODES} currentIndex={5} />}
        />

        <SubsectionBriefStrip
          problems={{
            summary: "[[代理打负]]隐蔽性强且常规单点规则难以识别，集中体现为[[站内站外之间、站内站点之间、同站两条代理线]]三类跨站/跨线对冲套佣场景。",
            points: [],
          }}
          strategies={{
            summary: "参照会员云盾重点专项模式单列攻坚：围绕[[历史佣金、成员结构、成员关联、成员对打、代理成员关联]]五维特征交叉印证，构建打负异常评分模型。",
            points: [],
          }}
          outcomes={{
            summary: "[[专项建模中]]：已完成三类场景取证边界梳理与五维信号模型框架设计；高置信组合转入人工专审复核并校准权重，达标后联动 [[3.5 违规预警]]。",
            points: [],
          }}
        />

        <div className="report-subsection-stack">
          <section id="section-3.6.1" className="scroll-mt-18 report-module-stack">
            <ReportSubsectionHeader
              title="3.6.1 打负专项：研究「代理打负」识别模型"
              rightContent={
                <span className="text-[13.5px] text-[#52504c]">
                  高隐蔽跨站套佣 · 依托五维特征信号单独建模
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
                      <div className="flex items-baseline gap-2">
                        <span className={`text-[13.5px] font-bold ${sc.accent}`}>
                          {sc.id}
                        </span>
                        <span className="text-[17px] font-bold text-[#141413]">
                          {sc.title}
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
          </section>
        </div>
      </section>
    </div>
  );
};
