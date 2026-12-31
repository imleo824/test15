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
import { AuditOverviewAgentInterception } from "./AuditOverviewAgentInterception";
import { highlightNumbers, AGENT_CLOUD_SHIELD_NODES } from "./utils";

const agentProblems: ConciseStageBlock = {
  summary:
    "代理佣金审核原以[[人工核对与线下表格]]为主，支持人工指定审核人，操作与违规风险突出。",
  points: [
    {
      label: "依赖人工线下操作",
      text: "全靠人工线下核对，效率低且[[操作与违规风险]]偏高。",
    },
    {
      label: "审核非随机派单",
      text: "人工分单易形成[[固定对接与私下改派]]，存在熟人照顾隐患。",
    },
    {
      label: "多站重复凑数刷子",
      text: "同一账号可在多站被[[反复用于凑数]]（凑新增、凑活跃）。",
    },
    {
      label: "隐蔽代理打负",
      text: "跨站关联隐蔽复杂，[[单靠人工难以排查]]。",
    },
    {
      label: "违规监管薄弱",
      text: "漏审、错放或违规放行仅靠事后抽查，[[缺少系统比对与独立复审]]。",
    },
  ],
};

const agentStrategies: ConciseStageBlock = {
  summary:
    "围绕代理佣金审核的[[随机派单、五维机审、线上直录与偏差复审]]分步改造，并对隐蔽打负场景做专项建模。",
  points: [],
};

const agentOutcomes: ConciseStageBlock = {
  summary:
    "主要优化[[降本增效、提质与信息安全]]：免月底拼表减人耗、自动识别业绩刷子统一口径、随机派单防照顾并全程留痕；[[人工复审]]待机审准确率达标后启用，[[代理打负]]仍在专项建模。",
  points: [
    {
      label: "线下操作转线上",
      status: "已上线",
      statusTone: "done",
      text: "风控明细与原始数据[[全部接入页面]]，取消 Excel 补数与月底汇总。",
    },
    {
      label: "系统随机派单",
      status: "已上线",
      statusTone: "done",
      text: "实现[[随机分单与同代理不连审]]，改派限权并全程留痕。",
    },
    {
      label: "凑数刷子识别",
      status: "推进中",
      statusTone: "pending",
      text: "基础能力已成熟，已识别业绩刷子；[[与人工规则对齐]]仍需优化。",
    },
    {
      label: "隐蔽代理打负",
      status: "推进中",
      statusTone: "pending",
      text: "已明确三类场景与五项维度，当前正处[[专项建模阶段]]。",
    },
  ],
};

type ProcessStatus = "已上线" | "推进中" | "待启动";

type ProcessChangeType = "重构" | "新增";

interface ProcessTableRow {
  step: string;
  stage: string;
  changeType: ProcessChangeType;
  status: ProcessStatus;
  shortNote: string;
  before: string;
  now: string;
}

const STATUS_STYLE: Record<ProcessStatus, { text: string }> = {
  已上线: { text: "text-[#1a365d]" },
  推进中: { text: "text-[#52504c]" },
  待启动: { text: "text-[#52504c]" },
};

const processRows: ProcessTableRow[] = [
  {
    step: "01",
    stage: "系统派单",
    changeType: "重构",
    status: "已上线",
    shortNote: "系统随机 · 限权留痕",
    before: "线下人工分单易固定对接，改派缺留痕约束",
    now: "[[随机派单、同代理不连审]]，改派限权并全程线上留痕",
  },
  {
    step: "02",
    stage: "系统审核",
    changeType: "新增",
    status: "推进中",
    shortNote: "基础上线 · 需继续优化",
    before: "原[[无系统审核]]，人工核对耗时且尺度不一",
    now: "新建五维机审规则，[[已支持识别业绩刷子]]，继续提准",
  },
  {
    step: "03",
    stage: "人工初审",
    changeType: "重构",
    status: "已上线",
    shortNote: "线上留痕 · 补齐数据",
    before: "线下记明细月底汇总耗时，线上缺数需 [[Excel 补数]]",
    now: "明细[[线上直录留痕]]，补齐原始数据统一接入线上页面",
  },
  {
    step: "04",
    stage: "人工复审",
    changeType: "新增",
    status: "待启动",
    shortNote: "02 达标后启用",
    before: "漏审、错放或违规放行靠抽查[[难以及时发现]]",
    now: "机审高危而人审放行[[自动转复审]]，待 02 达标后启用",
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
  desc: string;
}

const agentProcessCols: AgentProcessCol[] = [
  {
    key: "risk",
    step: "01",
    title: "成员风控",
    group: "supported",
    status: 2,
    desc: "接入下级会员风控结果，[[剔除套利及违规成员]]异常数据。",
  },
  {
    key: "transfer",
    step: "02",
    title: "成员转代",
    group: "supported",
    status: 2,
    desc: "排查老会员或异常账号转入代理线的[[虚增业绩与奖励]]。",
  },
  {
    key: "dataStitching",
    step: "03",
    title: "拼凑数据",
    group: "supported",
    status: 2,
    desc: "识别小额凑单、突击注册及跨站重复凑数等[[拼凑行为]]。",
  },
  {
    key: "memberLink",
    step: "04",
    title: "成员关联",
    group: "supported",
    status: 2,
    desc: "排查下级设备、IP、收款及行为关联特征，[[定位批量串联]]。",
  },
  {
    key: "agentLink",
    step: "05",
    title: "代理关联",
    group: "supported",
    status: 2,
    desc: "排查代理间及上下级[[隐性关联链路]]，防范多线利益输送。",
  },
];

interface AgentIdentifiedOutcome {
  id: string;
  step: string;
  label: string;
  desc: string;
  supportState: string;
  statusTone: "active" | "hard";
}

const agentIdentifiedOutcomes: AgentIdentifiedOutcome[] = [
  {
    id: "brushing",
    step: "01",
    label: "业绩刷子",
    desc: "虚增新增、活跃及有效投注套佣，或借成员转代、小额凑单及[[跨站重复凑数]]骗取奖励。",
    supportState: "已支持识别",
    statusTone: "active",
  },
  {
    id: "negative_play",
    step: "02",
    label: "代理打负",
    desc: "跨站或跨线[[对冲制造负盈利]]套佣，当前处专项建模阶段。",
    supportState: "暂不支持",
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

type NegativeScenarioKey = "cross_external" | "cross_site" | "same_site";

const negativePlayScenarios: Array<{
  id: string;
  key: NegativeScenarioKey;
  title: string;
  scopeLabel: string;
  accent: string;
  memberNode: string;
  agentNode: string;
  desc: string;
}> = [
  {
    id: "场景一",
    key: "cross_external",
    title: "站内站外之间",
    scopeLabel: "信息断链",
    accent: "text-[#52504c]",
    memberNode: "内部站点",
    agentNode: "外部站点",
    desc: "赢钱发生于内部站点、返佣在外部站点结算，[[跨平台资金与账号信息互不联通]]。",
  },
  {
    id: "场景二",
    key: "cross_site",
    title: "站内站点之间",
    scopeLabel: "跨站同系",
    accent: "text-[#1a365d]",
    memberNode: "A 站",
    agentNode: "B 站",
    desc: "赢钱会员与获佣代理分处内部不同站点，通过[[跨站对敲制造负盈利套佣]]。",
  },
  {
    id: "场景三",
    key: "same_site",
    title: "同站两条代理线",
    scopeLabel: "同站同源",
    accent: "text-[#1a365d]",
    memberNode: "A 线",
    agentNode: "B 线",
    desc: "同一站点内借由两条代理线分别承接赢钱与套佣，[[账变与注单口径完全一致]]。",
  },
];

const NegativePlayScenarioTopology: React.FC<{ scenarioKey: NegativeScenarioKey }> = ({
  scenarioKey,
}) => {
  if (scenarioKey === "cross_external") {
    return (
      <svg
        viewBox="0 0 460 92"
        className="w-full max-w-[460px] h-auto block select-none"
        role="img"
        aria-label="站内站外之间拓扑：内部站点与外部站点之间存在数据壁垒，互不联通"
      >
        <defs>
          <marker
            id="neg-arrow-muted"
            viewBox="0 0 8 8"
            refX="6"
            refY="4"
            markerWidth="5.5"
            markerHeight="5.5"
            orient="auto"
          >
            <path d="M1 1.5 L6.5 4 L1 6.5" fill="none" stroke="#78736a" strokeWidth="1.4" />
          </marker>
        </defs>
        {/* 左节点：内部站点 */}
        <rect x="8" y="20" width="152" height="54" fill="#fcfcfb" stroke="#141413" strokeWidth="1.2" />
        <text x="84" y="42" textAnchor="middle" fill="#141413" fontSize="13.5" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">
          内部站点
        </text>
        <text x="84" y="61" textAnchor="middle" fill="#52504c" fontSize="13" fontFamily="var(--font-sans, sans-serif)">
          会员赢钱
        </text>

        {/* 中部：断链壁垒 */}
        <line x1="160" y1="47" x2="210" y2="47" stroke="#78736a" strokeWidth="1.2" strokeDasharray="3 3" />
        <line x1="250" y1="47" x2="292" y2="47" stroke="#78736a" strokeWidth="1.2" strokeDasharray="3 3" markerEnd="url(#neg-arrow-muted)" />
        <line x1="230" y1="8" x2="230" y2="86" stroke="#78736a" strokeWidth="1.15" strokeDasharray="3 3" />
        <rect x="195" y="34" width="70" height="26" fill="#fcfcfb" />
        <text x="230" y="51" textAnchor="middle" fill="#66635e" fontSize="13" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">
          信息断链
        </text>

        {/* 右节点：外部站点 */}
        <rect x="300" y="20" width="152" height="54" fill="#f5f3ef" stroke="#78736a" strokeWidth="1.2" strokeDasharray="4 3" />
        <text x="376" y="42" textAnchor="middle" fill="#52504c" fontSize="13.5" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">
          外部站点
        </text>
        <text x="376" y="61" textAnchor="middle" fill="#66635e" fontSize="13" fontFamily="var(--font-sans, sans-serif)">
          代理拿佣
        </text>
      </svg>
    );
  }

  const isSameSite = scenarioKey === "same_site";
  return (
    <svg
      viewBox="0 0 460 92"
      className="w-full max-w-[460px] h-auto block select-none"
      role="img"
      aria-label={
        isSameSite
          ? "同站两条代理线拓扑：A 线与 B 线同处同一站点统一边框内"
          : "站内站点之间拓扑：A 站与 B 站共处内部多站体系虚线边框内"
      }
    >
      <defs>
        <marker
          id={`neg-arrow-${scenarioKey}`}
          viewBox="0 0 8 8"
          refX="6"
          refY="4"
          markerWidth="5.5"
          markerHeight="5.5"
          orient="auto"
        >
          <path d="M1 1.5 L6.5 4 L1 6.5" fill="none" stroke="#1a365d" strokeWidth="1.5" />
        </marker>
        <marker
          id={`neg-arrow-rev-${scenarioKey}`}
          viewBox="0 0 8 8"
          refX="2"
          refY="4"
          markerWidth="5.5"
          markerHeight="5.5"
          orient="auto"
        >
          <path d="M7 1.5 L1.5 4 L7 6.5" fill="none" stroke="#1a365d" strokeWidth="1.5" />
        </marker>
      </defs>

      {/* 外层统一边界容器 */}
      <rect
        x="4"
        y="6"
        width="452"
        height="80"
        fill="#f6f8fb"
        stroke="#1a365d"
        strokeWidth={isSameSite ? 1.5 : 1.15}
        strokeDasharray={isSameSite ? undefined : "5 3"}
      />
      <rect x="16" y="0" width={isSameSite ? 68 : 94} height="13" fill="#fcfcfb" />
      <text
        x="20"
        y="10.5"
        fill="#1a365d"
        fontSize="13"
        fontWeight="600"
        fontFamily="var(--font-sans, sans-serif)"
      >
        {isSameSite ? "同一站点" : "内部多站体系"}
      </text>

      {/* 左节点 */}
      <rect x="18" y="22" width="146" height="50" fill="#fcfcfb" stroke={isSameSite ? "#1a365d" : "#141413"} strokeWidth="1.15" />
      <text x="91" y="43" textAnchor="middle" fill="#141413" fontSize="13.5" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">
        {isSameSite ? "A 线" : "A 站"}
      </text>
      <text x="91" y="61" textAnchor="middle" fill="#52504c" fontSize="13" fontFamily="var(--font-sans, sans-serif)">
        会员赢钱
      </text>

      {/* 中部连接线 */}
      <line
        x1="171"
        y1="47"
        x2="289"
        y2="47"
        stroke="#1a365d"
        strokeWidth={isSameSite ? 1.6 : 1.3}
        strokeDasharray={isSameSite ? undefined : "4 2.5"}
        markerStart={`url(#neg-arrow-rev-${scenarioKey})`}
        markerEnd={`url(#neg-arrow-${scenarioKey})`}
      />
      <rect x="195" y="28" width="70" height="15" fill="#f6f8fb" />
      <text x="230" y="40" textAnchor="middle" fill="#1a365d" fontSize="13" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">
        {isSameSite ? "同场比对" : "跨站对敲"}
      </text>

      {/* 右节点 */}
      <rect x="296" y="22" width="146" height="50" fill="#fcfcfb" stroke="#1a365d" strokeWidth="1.15" />
      <text x="369" y="43" textAnchor="middle" fill="#1a365d" fontSize="13.5" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">
        {isSameSite ? "B 线" : "B 站"}
      </text>
      <text x="369" y="61" textAnchor="middle" fill="#52504c" fontSize="13" fontFamily="var(--font-sans, sans-serif)">
        代理拿佣
      </text>
    </svg>
  );
};

const PENTAGON_VERTICES = [
  { step: "01", label: "01 历史佣金", role: "收益基线", angleDeg: -90, anchor: "middle" as const, dx: 0, dy: -26 },
  { step: "02", label: "02 成员结构", role: "线体结构", angleDeg: -18, anchor: "start" as const, dx: 16, dy: -2 },
  { step: "03", label: "03 成员关联", role: "团伙聚类", angleDeg: 54, anchor: "start" as const, dx: 12, dy: 20 },
  { step: "04", label: "04 成员对打", role: "对冲识别", angleDeg: 126, anchor: "end" as const, dx: -12, dy: 20 },
  { step: "05", label: "05 代理成员关联", role: "主体关联", angleDeg: 198, anchor: "end" as const, dx: -14, dy: -2 },
];

const getPolygonPoints = (cx: number, cy: number, radius: number) =>
  PENTAGON_VERTICES.map((v) => {
    const rad = (v.angleDeg * Math.PI) / 180;
    return `${(cx + radius * Math.cos(rad)).toFixed(1)},${(cy + radius * Math.sin(rad)).toFixed(1)}`;
  }).join(" ");

const NegativePlayPentagonChart: React.FC = () => {
  const cx = 250;
  const cy = 200;
  const outerR = 114;

  const vertexCoords = PENTAGON_VERTICES.map((v) => {
    const rad = (v.angleDeg * Math.PI) / 180;
    return {
      ...v,
      x: cx + outerR * Math.cos(rad),
      y: cy + outerR * Math.sin(rad),
    };
  });

  // 非相邻顶点连线（呈现五维交叉印证）
  const crossEdges: Array<[number, number]> = [
    [0, 2],
    [0, 3],
    [1, 3],
    [1, 4],
    [2, 4],
  ];

  return (
    <svg
      viewBox="0 0 500 384"
      className="w-full max-w-[480px] h-auto block mx-auto select-none"
      role="img"
      aria-label="代理打负识别五维多边形示意：历史佣金、成员结构、成员关联、成员对打、代理成员关联五维交叉印证汇聚为异常评分"
    >
      {/* 同心辅助参考五边形 */}
      <polygon
        points={getPolygonPoints(cx, cy, outerR * 0.36)}
        fill="none"
        stroke="#ebe8e1"
        strokeWidth="1"
        strokeDasharray="3 3"
      />
      <polygon
        points={getPolygonPoints(cx, cy, outerR * 0.68)}
        fill="none"
        stroke="#d6d3cc"
        strokeWidth="1"
        strokeDasharray="3 3"
      />

      {/* 五条径向轴线 */}
      {vertexCoords.map((v) => (
        <line
          key={`axis-${v.step}`}
          x1={cx}
          y1={cy}
          x2={v.x}
          y2={v.y}
          stroke="#d6d3cc"
          strokeWidth="1"
        />
      ))}

      {/* 主五边形（五维等权联合判定示意） */}
      <polygon
        points={getPolygonPoints(cx, cy, outerR)}
        fill="#1a365d"
        fillOpacity="0.06"
        stroke="#1a365d"
        strokeWidth="1.75"
      />

      {/* 交叉印证连线 */}
      {crossEdges.map(([a, b]) => (
        <line
          key={`cross-${a}-${b}`}
          x1={vertexCoords[a].x}
          y1={vertexCoords[a].y}
          x2={vertexCoords[b].x}
          y2={vertexCoords[b].y}
          stroke="#1a365d"
          strokeOpacity="0.16"
          strokeWidth="1"
        />
      ))}

      {/* 中心汇聚锚点 */}
      <circle
        cx={cx}
        cy={cy}
        r="43"
        fill="#fcfcfb"
        stroke="#1a365d"
        strokeWidth="1.35"
      />
      <text
        x={cx}
        y={cy - 4}
        textAnchor="middle"
        fill="#1a365d"
        fontSize="13"
        fontWeight="600"
        fontFamily="var(--font-sans, sans-serif)"
      >
        五维交叉
      </text>
      <text
        x={cx}
        y={cy + 14}
        textAnchor="middle"
        fill="#141413"
        fontSize="13"
        fontWeight="600"
        fontFamily="var(--font-sans, sans-serif)"
      >
        异常评分
      </text>

      {/* 五个顶点与标签 */}
      {vertexCoords.map((v) => (
        <g key={`vertex-${v.step}`}>
          <circle
            cx={v.x}
            cy={v.y}
            r="5.2"
            fill="#1a365d"
            stroke="#fcfcfb"
            strokeWidth="2"
          />
          <text
            x={v.x + v.dx}
            y={v.y + v.dy}
            textAnchor={v.anchor}
            fill="#141413"
            fontSize="13.5"
            fontWeight="600"
            fontFamily="var(--font-sans, sans-serif)"
          >
            {v.label}
          </text>
          <text
            x={v.x + v.dx}
            y={v.y + v.dy + 17}
            textAnchor={v.anchor}
            fill="#66635e"
            fontSize="13"
            fontWeight="500"
            fontFamily="var(--font-sans, sans-serif)"
          >
            {v.role}
          </text>
        </g>
      ))}
    </svg>
  );
};

const negativePlayDimensions = [
  {
    step: "01",
    role: "收益基线",
    title: "历史佣金",
    desc: "对比代理过往佣金走势与负盈利波动，[[识别长期静默后突增、或持续偏离常规水平的异常收益]]。",
  },
  {
    step: "02",
    role: "线体结构",
    title: "成员结构",
    desc: "分析有效会员规模、输赢集中度与新老客占比，[[识别少数大额亏损号撑起整线佣金等异常结构]]。",
  },
  {
    step: "03",
    role: "团伙聚类",
    title: "成员关联",
    desc: "排查线内及跨线、跨站会员的设备、IP 与资金账户重合度，[[识别同一主体操控的批量关联账号]]。",
  },
  {
    step: "04",
    role: "对冲识别",
    title: "成员对打",
    desc: "比对下注时间差、赔率与反向投注配比，[[识别同赛事/同盘口跨线或跨站对冲输赢的行为]]。",
  },
  {
    step: "05",
    role: "主体关联",
    title: "代理成员关联",
    desc: "排查代理本人及关联账号与输/赢钱双方会员及对侧代理的设备、IP、资金关联，[[识别自建号或关联线对敲套佣]]。",
  },
];

export const AgentCloudShieldSection: React.FC = () => {
  return (
    <div id="section-agent-cloud-shield" className="report-chapter-content">
      {/* 3.0 章节开头结构：01 面临问题 → 02 解决策略（含三层架构图）→ 03 阶段成果 → 3.1–3.6 细项 */}
      <ChapterStructuredIntro
        sectionIdPrefix="3.0"
        problems={agentProblems}
        strategies={agentStrategies}
        strategyChildren={<AgentCloudShieldArchitecture />}
        outcomes={agentOutcomes}
        outcomeChildren={<AuditOverviewAgentInterception />}
      />

      {/* ==================== 3.1 代理审核流程（流程图 + 四环节对照表） ==================== */}
      <section id="section-3.1" className="report-module-stack scroll-mt-18">
        <ReportSectionHeader
          title="3.1 审核流程"
          rightContent={<SectionTrail nodes={AGENT_CLOUD_SHIELD_NODES} currentIndex={0} />}
        />

        <SubsectionBriefStrip
          problems={{
            summary:
              "原来流程过于简单、线下依赖重，[[违规与信息泄露风险突出]]。",
            points: [],
          }}
          strategies={{
            summary:
              "建立[[纯线上多环节审核流程]]，以多道关卡替代线下单点操作。",
            points: [],
          }}
          outcomes={{
            summary:
              "主要优化[[信息安全与提质]]：系统派单、机审筛查到人工初审已全部线上留痕，减少线下单点操作隐患；[[人工复审]]待机审达标后正式启用。",
            points: [],
          }}
        />

        {/* 流程图画幅（参照 2.1 会员云盾流程图视觉语法） */}
        <div className="space-y-3">
          <div className="w-full flex flex-col justify-between min-h-0 bg-transparent border-t border-t-[#141413] border-b border-b-[#141413] py-4 lg:py-5 gap-3">

          {/* 桌面端：1260x350 零交叉流程图 */}
          <div className="hidden lg:flex items-center justify-center min-h-0">
            <svg
              viewBox="0 0 1260 350"
              className="w-full h-full select-none block"
              preserveAspectRatio="xMidYMid meet"
              role="img"
              aria-label="代理审核流程图：01 系统派单随机分配且同代理不连审，02 系统审核基于五个识别维度自动识别风险，03 人工初审线上留痕并补齐原始数据，系统判高危而人工放行则在 02 达标后触发 04 人工复审；下方比对偏差样本持续校准规则权重与特征维度"
            >
              {/* 01 系统派单 (x=24..214, cy=146) */}
              <g>
                <rect x="24" y="96" width="190" height="100" fill="#fcfcfb" stroke="#1a365d" strokeWidth="1" />
                <text x="119" y="128" textAnchor="middle" fill="#1a365d" fontSize="13" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">
                  01 · 已上线
                </text>
                <text x="119" y="155" textAnchor="middle" fill="#141413" fontSize="16" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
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
                <text x="365" y="128" textAnchor="middle" fill="#1a365d" fontSize="13" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">
                  02 · 推进中
                </text>
                <text x="365" y="155" textAnchor="middle" fill="#141413" fontSize="16" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                  系统审核
                </text>
                <text x="365" y="178" textAnchor="middle" fill="#52504c" fontSize="13" fontFamily="var(--font-sans, sans-serif)">
                  5 项维度 · 已支持业绩刷子
                </text>
              </g>

              {/* 02 远期高准确率后直出目标线（上轨虚线） */}
              <path d="M 365 96 V 42 H 996" fill="none" stroke="#1a365d" strokeWidth="1" strokeDasharray="5 4" />
              <polygon points="995.5,39 1002,42 995.5,45" fill="#1a365d" />
              <rect x="444" y="30" width="290" height="22" fill="#fcfcfb" />
              <text x="589" y="46" textAnchor="middle" fill="#1a365d" fontSize="13" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">
                远期目标：高精度达标后逐步替代常规人审
              </text>

              {/* 02 -> 03 */}
              <line x1="470" y1="146" x2="516" y2="146" stroke="#52504c" strokeWidth="1" />
              <polygon points="515.5,143 522,146 515.5,149" fill="#52504c" />
              <text x="496" y="135" textAnchor="middle" fill="#52504c" fontSize="13" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">
                复核
              </text>

              {/* 03 人工初审 (x=522..722, cy=146) */}
              <g>
                <rect x="522" y="96" width="200" height="100" fill="#fcfcfb" stroke="#1a365d" strokeWidth="1" />
                <text x="622" y="128" textAnchor="middle" fill="#1a365d" fontSize="13" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">
                  03 · 已上线
                </text>
                <text x="622" y="155" textAnchor="middle" fill="#141413" fontSize="16" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                  人工初审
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
                <text x="852" y="141" textAnchor="middle" fill="#1a365d" fontSize="13.5" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">
                  机审人审
                </text>
                <text x="852" y="159" textAnchor="middle" fill="#1a365d" fontSize="13.5" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">
                  逐单比对
                </text>
              </g>

              {/* 网关(结果一致) -> 正常归档 (上右 x=1002, y=18..76) */}
              <path d="M 852 92 V 56 H 996" fill="none" stroke="#52504c" strokeWidth="1" />
              <polygon points="995.5,53 1002,56 995.5,59" fill="#52504c" />
              <text x="926" y="72" textAnchor="middle" fill="#52504c" fontSize="13" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">
                判定一致
              </text>

              <g>
                <rect x="1002" y="20" width="234" height="66" fill="#fcfcfb" stroke="#141413" strokeWidth="1" />
                <text x="1119" y="48" textAnchor="middle" fill="#141413" fontSize="15.5" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                  佣金审核通过
                </text>
                <text x="1119" y="70" textAnchor="middle" fill="#52504c" fontSize="13" fontFamily="var(--font-sans, sans-serif)">
                  线上明细留痕可回查
                </text>
              </g>

              {/* 网关(系统高危 / 人工放行) -> 04 人工复审 (虚线，待 02 达标启用) */}
              <line x1="930" y1="146" x2="996" y2="146" stroke="#52504c" strokeWidth="1" strokeDasharray="5 3" />
              <polygon points="995.5,143 1002,146 995.5,149" fill="#52504c" />
              <text x="963" y="135" textAnchor="middle" fill="#52504c" fontSize="13" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">
                偏差
              </text>

              <g>
                <rect x="1002" y="96" width="234" height="100" fill="#fcfcfb" stroke="#52504c" strokeWidth="1" strokeDasharray="5 3" />
                <text x="1119" y="128" textAnchor="middle" fill="#52504c" fontSize="13" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">
                  04 · 待启动
                </text>
                <text x="1119" y="155" textAnchor="middle" fill="#141413" fontSize="16" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                  人工复审
                </text>
                <text x="1119" y="178" textAnchor="middle" fill="#52504c" fontSize="13" fontFamily="var(--font-sans, sans-serif)">
                  系统高危 · 人工放行 → 独立复审
                </text>
              </g>

              {/* 底部反馈闭环：校准 02 系统审核规则 */}
              <path d="M 1119 196 V 230 H 365 V 202" fill="none" stroke="#c7c4bc" strokeWidth="1" strokeDasharray="4 3" />
              <polygon points="362,203 365,196 368,203" fill="#78736a" />
              <g>
                <rect x="24" y="256" width="1212" height="68" fill="#fcfcfb" stroke="#141413" strokeWidth="1" />
                <text x="46" y="295" textAnchor="start" fill="#1a365d" fontSize="15" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                  持续校准与策略迭代
                </text>
                <text x="232" y="295" textAnchor="start" fill="#141413" fontSize="14" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">
                  比对偏差样本用于特征调优 → 持续校准 02 规则权重与特征维度
                </text>
                <text x="760" y="295" textAnchor="start" fill="#141413" fontSize="13.5" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">
                  → 准确率达标后启动 04 人工复审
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
                  <span className={`text-[13px] font-semibold whitespace-nowrap ${st.text}`}>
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
          <table className="report-standard-table report-standard-table--compact report-standard-table--dense w-full text-left border-collapse min-w-[960px] text-[14.5px]">
            <thead>
              <tr>
                <th className="w-[11%] whitespace-nowrap">环节</th>
                <th className="w-[6%] whitespace-nowrap">状态</th>
                <th className="w-[7%] whitespace-nowrap">进度</th>
                <th className="w-[34%] whitespace-nowrap">原来做法</th>
                <th className="w-[42%] whitespace-nowrap">现在机制</th>
              </tr>
            </thead>
            <tbody className="tabular-nums">
              {processRows.map((row) => (
                <tr key={row.step}>
                  <td className="align-middle font-bold text-[#141413] whitespace-nowrap">
                    <span className="text-[#1a365d] font-semibold text-[13.5px] mr-1.5">
                      {row.step}
                    </span>
                    {row.stage}
                  </td>
                  <td
                    className={`align-middle whitespace-nowrap ${
                      row.changeType === "新增"
                        ? "font-semibold text-[#1a365d]"
                        : "font-medium text-[#52504c]"
                    }`}
                  >
                    {row.changeType}
                  </td>
                  <td
                    className={`align-middle whitespace-nowrap ${
                      row.status === "已上线"
                        ? "font-semibold text-[#1a365d]"
                        : "font-medium text-[#52504c]"
                    }`}
                  >
                    {row.status}
                  </td>
                  <td className="text-[#52504c] align-middle">
                    {highlightNumbers(row.before)}
                  </td>
                  <td className="text-[#141413] align-middle">
                    {highlightNumbers(row.now)}
                  </td>
                </tr>
              ))}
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
            summary:
              "过去线下人工分单易形成固定人员对接同一代理线，且改派缺少权限约束与记录，存在[[熟人照顾与违规隐患]]。",
            points: [],
          }}
          strategies={{
            summary:
              "全部改为[[系统随机分配]]并强制[[同代理不连审]]，仅限授权管理改派且必填原因、全程线上留痕。",
            points: [],
          }}
          outcomes={{
            summary:
              "[[已上线]]，主要优化[[信息安全]]：随机派单、同代理不连审与改派限权留痕已投用，防固定对接和熟人照顾。",
            points: [
              {
                code: "01",
                label: "连审隔离",
                status: "回避关联",
                detailLayout: "stack",
                details: [
                  {
                    label: "原来做法",
                    text: "无连审限制，存在[[熟人照顾]]隐患。",
                  },
                  {
                    label: "现在机制",
                    text: "强制[[同代理不连审]]，不连派同一人。",
                    accent: true,
                  },
                ],
              },
              {
                code: "02",
                label: "随机派单",
                status: "随机打散",
                detailLayout: "stack",
                details: [
                  {
                    label: "原来做法",
                    text: "人工分单，易[[固定对接]]同一代理。",
                  },
                  {
                    label: "现在机制",
                    text: "[[系统随机分配]]，取消人工指定。",
                    accent: true,
                  },
                ],
              },
              {
                code: "03",
                label: "修改留痕",
                status: "限权可溯",
                detailLayout: "stack",
                details: [
                  {
                    label: "原来做法",
                    text: "口头改派，缺权限记录[[难溯源]]。",
                  },
                  {
                    label: "现在机制",
                    text: "[[仅授权改派]]，全程留痕可追溯。",
                    accent: true,
                  },
                ],
              },
            ],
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
            summary: "过去[[完全没有系统审核]]，代理佣金全靠人工逐条核对，耗时且标准不统一。",
            points: [],
          }}
          strategies={{
            summary: "新建[[系统审核]]能力，围绕 01–05 五项维度自动识别风险，逐步替代人工核对。",
            points: [],
          }}
          outcomes={{
            summary: "[[推进中]]，主要优化[[降本增效与提质]]：基础维度已可自动筛出「业绩刷子」，减少人工核对并统一口径，规则仍在与人工对齐；「[[代理打负]]」处专项建模阶段。",
            pointsLayout: "rows",
            points: [
              {
                code: "01",
                label: "业绩刷子",
                status: "已支持",
                statusTone: "done",
                text: "自动识别虚增新增、活跃与有效投注，以及[[成员转代、小额凑单、跨站重复凑数]]等套佣骗奖行为，已纳入日常机审筛查。",
              },
              {
                code: "02",
                label: "代理打负",
                status: "专项建模",
                statusTone: "pending",
                text: "跨站或跨线对冲制造负盈利场景暂不支持自动识别，正处[[专项建模与准确率校准阶段]]。",
              },
            ],
          }}
        />

        {/* 上半部分：01–05 识别过程能力矩阵 ──▶ 识别出两类定性结果 */}
        <div className="report-exhibit-band space-y-3 bg-[#fcfcfb] tabular-nums">
          <div className="space-y-1.5">
            <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-2">
              <h5 className="report-exhibit-title">
                表 3.3 · 代理风控识别能力矩阵
              </h5>
              <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-[13px] font-medium text-[#262523]">
                <span className="inline-flex items-center gap-1.5 text-[#1a365d]">
                  <AgentHarveyBall status={2} size={13} />
                  <span>成熟</span>
                </span>
              </div>
            </div>
            <div className="report-thesis-rule">
              <p className="text-[15.5px] sm:text-[17px] text-[#262523] leading-[1.72] font-normal">
                {highlightNumbers(
                  "[[五项基础识别维度均已成熟]]，已支撑业绩刷子自动识别；向人工审核规则对齐及隐蔽打负建模仍需持续优化。"
                )}
              </p>
            </div>
          </div>

          <div className="space-y-3">
            <div className="border-t border-t-[#141413] border-b border-b-[#141413] grid grid-cols-1 lg:grid-cols-[minmax(0,0.92fr)_88px_minmax(0,1.08fr)] items-stretch">
              {/* 左栏：01–05 五项识别维度（共同作用于右侧两类场景） */}
              <div className="flex flex-col">
                <div className="py-2.5 lg:pr-6 border-b border-[#141413] flex items-baseline justify-between gap-2">
                  <span className="text-[13px] font-semibold text-[#141413] tracking-[0.04em]">
                    识别维度
                  </span>
                </div>

                <div className="flex-1 flex flex-col divide-y divide-[#ebe8e1]">
                  {agentProcessCols.map((col) => {
                    const isSupported = col.status === 2;
                    return (
                      <div
                        key={col.key}
                        className="flex-1 py-4 lg:pr-6 flex items-center justify-between gap-4"
                      >
                        <div className="min-w-0 space-y-1">
                          <div className="flex items-baseline gap-2">
                            <span
                              className={`text-[13px] font-semibold ${
                                isSupported ? "text-[#1a365d]" : "text-[#52504c]"
                              }`}
                            >
                              {col.step}
                            </span>
                            <span className="text-[15.5px] font-bold text-[#141413]">
                              {col.title}
                            </span>
                          </div>
                          <p className="text-[13px] text-[#52504c] leading-[1.55]">
                            {highlightNumbers(col.desc)}
                          </p>
                        </div>

                        <div
                          className={`w-[78px] h-[30px] shrink-0 flex items-center justify-center gap-1.5 border ${
                            isSupported
                              ? "bg-[#1a365d] border-[#1a365d] text-[#fcfcfb]"
                              : "bg-[#fcfcfb] border-[#1a365d] text-[#1a365d]"
                          }`}
                        >
                          <AgentHarveyBall status={col.status} size={12} />
                          <span className="text-[13px] font-semibold leading-none whitespace-nowrap">
                            成熟
                          </span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* 中栏：桌面端 SVG 统一汇聚桥接（01–05 统一汇聚后支撑右侧 2 类场景） */}
              <div className="hidden lg:flex flex-col" aria-hidden="true">
                <div className="py-2.5 border-b border-[#141413] text-center">
                  <span className="text-[13px] font-semibold text-[#1a365d] whitespace-nowrap">
                    综合支撑
                  </span>
                </div>

                <div className="relative flex-1">
                  <svg
                    viewBox="0 0 88 360"
                    preserveAspectRatio="none"
                    className="w-full h-full block"
                  >
                    {/* 01–05 五项维度统一汇聚成主干，并连向已支持的 01 业绩刷子 */}
                    <path
                      d="M 0 36 H 26 M 0 108 H 26 M 0 180 H 26 M 0 252 H 26 M 0 324 H 26 M 26 36 V 324 M 26 180 H 56 M 56 180 V 90 H 83"
                      fill="none"
                      stroke="#1a365d"
                      strokeWidth="1.25"
                      vectorEffect="non-scaling-stroke"
                    />
                    {/* 主干延伸至暂不支持的 02 代理打负（虚线标识当前还不行） */}
                    <path
                      d="M 56 180 V 270 H 83"
                      fill="none"
                      stroke="#66635e"
                      strokeWidth="1.15"
                      strokeDasharray="3.5 3"
                      vectorEffect="non-scaling-stroke"
                    />
                  </svg>

                  {/* 精准落点箭头（不随容器高度拉伸变形） */}
                  <span className="absolute right-0 top-[25%] -translate-y-1/2 text-[#1a365d] text-[13px] font-semibold leading-none">
                    ›
                  </span>
                  <span className="absolute right-0 top-[75%] -translate-y-1/2 text-[#66635e] text-[13px] font-semibold leading-none">
                    ›
                  </span>
                </div>
              </div>

              {/* 移动端过渡提示 */}
              <div className="lg:hidden border-t border-[#d6d3cc] bg-[#f5f3ef] px-3 py-2 flex items-center justify-center gap-2 text-[13px]">
                <span className="font-bold text-[#1a365d]">01–05 维度共同支撑</span>
                <span className="text-[#d6d3cc]" aria-hidden="true">→</span>
                <span className="font-semibold text-[#141413]">以下两类识别场景</span>
              </div>

              {/* 右栏：两类识别场景及当前支持情况 */}
              <div className="flex flex-col border-t lg:border-t-0 border-[#ebe8e1]">
                <div className="py-2.5 lg:pl-6 border-b border-[#141413] flex items-baseline justify-between gap-2">
                  <span className="text-[13px] font-semibold text-[#1a365d] tracking-[0.04em]">
                    两类识别场景
                  </span>
                </div>

                <div className="flex-1 flex flex-col divide-y divide-[#ebe8e1]">
                  {agentIdentifiedOutcomes.map((item) => {
                    const isActive = item.statusTone === "active";
                    return (
                      <div
                        key={item.id}
                        className="flex-1 py-5 lg:pl-6 flex flex-col justify-center gap-2"
                      >
                        <div className="flex items-baseline justify-between gap-3">
                          <div className="flex items-baseline gap-2.5">
                            <span
                              className={`text-[13px] font-semibold ${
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
                            className={`text-[13px] font-semibold whitespace-nowrap ${
                              isActive ? "text-[#1a365d]" : "text-[#52504c]"
                            }`}
                          >
                            {item.supportState}
                          </span>
                        </div>
                        <p className="text-[13.5px] text-[#52504c] leading-[1.64]">
                          {highlightNumbers(item.desc)}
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

      {/* ==================== 3.4 人工初审 ==================== */}
      <section id="section-3.4" className="report-module-stack scroll-mt-18">
        <ReportSectionHeader
          title="3.4 人工初审"
          rightContent={<SectionTrail nodes={AGENT_CLOUD_SHIELD_NODES} currentIndex={3} />}
        />

        <SubsectionBriefStrip
          problems={{
            summary:
              "原线下逐个抄录代理下级风控明细并于月底汇总，[[耗时长、难回查]]；线上审核数据不全，需另用 [[Excel 补数]]。",
            points: [],
          }}
          strategies={{
            summary:
              "将明细直录与会员账变、红利等原始数据统一嵌入线上审单工作台，实现[[审单、补数与结构化留痕同屏完成]]。",
            points: [],
          }}
          outcomes={{
            summary:
              "[[已上线]]，主要优化[[降本增效与信息安全]]：下级风控明细直录与原始数据同屏直查已完成，不用再月底人工汇总和 Excel 导表补数，明细线上留痕可随时回查。",
            points: [
              {
                code: "01",
                label: "下级风控明细线上直录",
                status: "结构化台账",
                detailLayout: "pair",
                details: [
                  {
                    label: "留痕要素",
                    text: "在审单页直接关联代理 ID、下级会员、风控原因与处置结论，[[自动生成标准台账]]。",
                  },
                  {
                    label: "回查方式",
                    text: "支持按代理账号、经办人、日期随时检索，[[替代月底人工汇总表]]。",
                    accent: true,
                  },
                ],
              },
              {
                code: "02",
                label: "核验原始数据同屏直查",
                status: "免导表补数",
                detailLayout: "pair",
                details: [
                  {
                    label: "接入范围",
                    text: "将会员账变、红利领取与下级异常明细统一接入审核页。",
                  },
                  {
                    label: "作业变化",
                    text: "单屏完成核验与定性，[[取消 Excel 导出与手工拼表]]。",
                    accent: true,
                  },
                ],
              },
            ],
          }}
        />

        <AgentManualAuditExhibit />
      </section>

      {/* ==================== 3.5 人工复审 ==================== */}
      <section id="section-3.5" className="report-module-stack scroll-mt-18">
        <ReportSectionHeader
          title="3.5 人工复审"
          rightContent={<SectionTrail nodes={AGENT_CLOUD_SHIELD_NODES} currentIndex={4} />}
        />

        <SubsectionBriefStrip
          problems={{
            summary:
              "漏审、错放或人为违规放行等问题仅靠人工抽查[[难以及时发现]]，缺少机审与人审的[[独立比对复审机制]]。",
            points: [],
          }}
          strategies={{
            summary:
              "建立[[机审与人审逐单比对网关]]，系统判高危而人工放行的订单自动转入人工复审，偏差样本同步回流校准规则。",
            points: [],
          }}
          outcomes={{
            summary:
              "[[待启动 · 机制已预留]]，主要瞄准[[提质与信息安全]]（防漏审与违规放行）：待「02 系统审核」准确率稳定对齐人工后正式启用。",
            points: [],
          }}
        />

        <AgentWarningGateExhibit />
      </section>

      {/* ==================== 3.6 重点专项 ==================== */}
      <section id="section-3.6" className="report-module-stack scroll-mt-18">
        <ReportSectionHeader
          title="3.6 重点专项"
          rightContent={<SectionTrail nodes={AGENT_CLOUD_SHIELD_NODES} currentIndex={5} />}
        />

        <SubsectionBriefStrip
          problems={{
            summary:
              "代理打负隐蔽性强、单点规则难识别，集中于[[站内站外、跨站及同站双线]]三类对冲套佣场景；市场上存在大量工作室依托此类模式进行[[无风险套利]]。",
            points: [],
          }}
          strategies={{
            summary: "围绕历史佣金、成员结构、成员关联、成员对打、代理成员关联[[五项指标交叉核对]]，搭出异常识别模型。",
            points: [],
          }}
          outcomes={{
            summary: "主要瞄准[[提质]]（补齐隐蔽对冲套佣识别）：已明确三类场景与五项维度，当前处[[专项建模阶段]]，自动识别待后续验证。",
            points: [],
          }}
        />

        <div className="report-subsection-stack pt-2">
          <section id="section-3.6.1" className="scroll-mt-18 report-module-stack">
            <ReportSubsectionHeader
              title="3.6.1 打负专项"
            />

            <div className="space-y-3">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <span className="text-[14.5px] font-bold text-[#141413]">
                  三类重点研究场景
                </span>
                <span className="text-[13px] text-[#66635e]">
                  自上而下 · 内部数据可见性逐级提升
                </span>
              </div>
              <div className="border-t border-t-[#141413] border-b border-b-[#141413] divide-y divide-[#ebe8e1] bg-[#fcfcfb]">
                <div className="hidden lg:grid lg:grid-cols-[190px_minmax(0,1.2fr)_minmax(0,1fr)] gap-x-8 py-2.5 text-[13px] font-semibold text-[#66635e] border-b border-[#141413]">
                  <div>场景与范围</div>
                  <div>对冲拓扑与系统边界</div>
                  <div>核心特征</div>
                </div>
                {negativePlayScenarios.map((sc) => (
                  <div
                    key={sc.id}
                    className="py-5 grid grid-cols-1 lg:grid-cols-[190px_minmax(0,1.2fr)_minmax(0,1fr)] gap-x-8 gap-y-3 items-center"
                  >
                    <div className="space-y-1">
                      <div className="flex items-baseline gap-2">
                        <span className={`text-[13px] font-semibold ${sc.accent}`}>
                          {sc.id}
                        </span>
                        <span className="text-[13px] text-[#66635e]">
                          · {sc.scopeLabel}
                        </span>
                      </div>
                      <div className="text-[16px] font-bold text-[#141413]">
                        {sc.title}
                      </div>
                    </div>

                    <div className="min-w-0">
                      <NegativePlayScenarioTopology scenarioKey={sc.key} />
                    </div>

                    <p className="text-[14px] text-[#262523] leading-[1.64]">
                      {highlightNumbers(sc.desc)}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-3 tabular-nums">
              <div className="space-y-1.5">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <span className="text-[14.5px] font-bold text-[#141413]">
                    打负识别模型
                  </span>              
                </div>
                <p className="text-[13.5px] text-[#52504c] leading-[1.64]">
                  {highlightNumbers(
                    "隐蔽打负难以凭单一指标定性，需联动[[历史佣金、成员结构、成员关联、成员对打与代理成员关联]]五维交叉印证，避免误杀正常代理；高度可疑代理[[转入人工专项核查]]，并依据核查结论持续校准权重与阈值，准确率达标后纳入日常机审预警。"
                  )}
                </p>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1.04fr)_minmax(0,1.12fr)] items-stretch border-t border-t-[#141413] border-b border-b-[#141413] bg-[#fcfcfb]">
                <div className="py-5 sm:py-6 lg:pr-6 flex flex-col justify-center gap-2 border-b lg:border-b-0 lg:border-r border-[#ebe8e1]">
                  <NegativePlayPentagonChart />
                  <p className="text-center text-[13px] text-[#66635e]">
                    五维联合判定结构示意 · 权重与阈值待建模阶段校准
                  </p>
                </div>

                <div className="flex flex-col justify-center lg:pl-7">
                  <div className="divide-y divide-[#eeebe4]">
                    {negativePlayDimensions.map((dim) => (
                      <div
                        key={dim.step}
                        className="py-3.5 space-y-1"
                      >
                        <div className="flex items-baseline gap-2">
                          <span className="text-[#1a365d] font-semibold text-[13px]">
                            {dim.step}
                          </span>
                          <span className="text-[14.5px] font-bold text-[#141413]">
                            {dim.title}
                          </span>
                          <span className="text-[13px] text-[#66635e]">
                            · {dim.role}
                          </span>
                        </div>
                        <p className="text-[13.5px] text-[#52504c] leading-[1.6]">
                          {highlightNumbers(dim.desc)}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </section>
        </div>
      </section>
    </div>
  );
};
