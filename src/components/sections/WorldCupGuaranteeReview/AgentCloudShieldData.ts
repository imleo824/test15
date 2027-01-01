import type { ConciseStageBlock } from "./ChapterStructuredIntro";

export const agentProblems: ConciseStageBlock = {
  summary:
    "代理佣金审核原以[[人工核对与线下表格]]为主，并允许人工指定审核人，易形成固定对接与合规风险。",
  points: [
    {
      label: "依赖人工线下操作",
      text: "全靠人工线下核对，效率偏低且[[操作与违规风险]]较高。",
    },
    {
      label: "审核非随机派单",
      text: "人工分单易形成[[固定对接与私下改派]]，存照顾隐患。",
    },
    {
      label: "多账号凑业绩",
      text: "同一账号可在多站[[反复用于凑数]]，虚增新增与活跃。",
    },
    {
      label: "隐蔽代理打负",
      text: "跨站关联链路隐蔽复杂，[[单靠人工极难排查]]套佣。",
    },
    {
      label: "违规监管薄弱",
      text: "漏审、错放与违规放行仅靠事后抽查，[[缺乏比对复审]]。",
    },
  ],
};

export const agentStrategies: ConciseStageBlock = {
  summary:
    "分步推进系统审核、随机派单、线上直录和复审[[四项改造]]，同步开展打负建模。",
  points: [],
};

export const agentOutcomes: ConciseStageBlock = {
  summary:
    "代理佣金审核已升级为[[系统审核 + 线上随机派单 + 初审留痕]]，免除月底导表汇总并消除熟人对接隐患；「业绩刷子」已支持自动筛查，[[人工复审]]与[[打负建模]]正推进。",
  points: [
    {
      label: "线下操作转线上",
      status: "已上线",
      statusTone: "done",
      text: "风控明细与原始核验数据[[全部接入审核页]]，彻底替代导表补数与月底拼表。",
    },
    {
      label: "系统随机派单",
      status: "已上线",
      statusTone: "done",
      text: "全面落地[[随机分配与同代理不连审]]，改派限权审批并全程留痕防照顾。",
    },
    {
      label: "业绩刷子识别",
      status: "优化中",
      statusTone: "done",
      text: "五维基础机审已上线并可自动筛出业绩刷子，当前正处[[准确率校准阶段]]，逐步对齐人工规则。",
    },
    {
      label: "隐蔽代理打负",
      status: "推进中",
      statusTone: "pending",
      text: "已完成三类对冲场景与五项指标拆解，当前正处[[专项建模与样本验证阶段]]。",
    },
  ],
};

export type ProcessStatus = "已上线" | "优化中" | "待启动";

export type ProcessChangeType = "重构" | "新增";

export interface ProcessTableRow {
  step: string;
  stage: string;
  changeType: ProcessChangeType;
  status: ProcessStatus;
  shortNote: string;
  before: string;
  now: string;
}

export const STATUS_STYLE: Record<ProcessStatus, { text: string }> = {
  已上线: { text: "text-[#1a365d]" },
  优化中: { text: "text-[#45648e]" },
  待启动: { text: "text-[#52504c]" },
};

export const processRows: ProcessTableRow[] = [
  {
    step: "01",
    stage: "系统审核",
    changeType: "新增",
    status: "优化中",
    shortNote: "基础已上线 · 准确率校准中",
    before: "原[[无系统审核]]，人工核对耗时且尺度不一",
    now: "新建佣金系统审核规则，[[基础能力已上线可识别业绩刷子]]，正持续校准准确率",
  },
  {
    step: "02",
    stage: "系统派单",
    changeType: "重构",
    status: "已上线",
    shortNote: "系统随机 · 限权留痕",
    before: "线下人工分单易固定对接，改派缺留痕约束",
    now: "[[随机派单、同代理不连审]]，改派限权并全程线上留痕",
  },
  {
    step: "03",
    stage: "人工初审",
    changeType: "重构",
    status: "已上线",
    shortNote: "线上留痕 · 补齐数据",
    before: "线下记明细月底汇总耗时，线上缺数需 [[Excel 补数]]",
    now: "明细[[线上直录留痕]]，补齐原始数据统一接入审单工作台",
  },
  {
    step: "04",
    stage: "人工复审",
    changeType: "新增",
    status: "待启动",
    shortNote: "待 01 机审准确度对齐人工后启用 · 联动稽查组",
    before: "漏审、错放或违规放行靠抽查[[难以及时发现]]",
    now: "机审高危而人审放行[[自动转复审]]，确认违规移交稽查组，待 01 机审准确度对齐人工后启用",
  },
];

export type AgentCoverageStatus = 1 | 2;

export type AgentProcessKey =
  | "risk"
  | "transfer"
  | "dataStitching"
  | "memberLink"
  | "agentLink";

export interface AgentProcessCol {
  key: AgentProcessKey;
  step: string;
  title: string;
  group: "supported" | "pending";
  status: AgentCoverageStatus;
  desc: string;
}

export const agentProcessCols: AgentProcessCol[] = [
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
    desc: "排查下级设备、IP、存提地址及行为等关联特征，[[定位批量串联]]。",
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

export interface AgentIdentifiedOutcome {
  id: string;
  step: string;
  label: string;
  desc: string;
  supportState: string;
  statusTone: "active" | "hard";
}

export const agentIdentifiedOutcomes: AgentIdentifiedOutcome[] = [
  {
    id: "brushing",
    step: "01",
    label: "业绩刷子",
    desc: "虚增新增、活跃及有效投注套佣，或借成员转代、小额凑单及[[跨站重复凑数]]骗取奖励。",
    supportState: "基础已上线 · 校准中",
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

export type NegativeScenarioKey = "cross_external" | "cross_site" | "same_site";

export type NegativeDifficultyLevel = "very_hard" | "medium_hard" | "easy";

export interface NegativePlayScenarioItem {
  id: string;
  key: NegativeScenarioKey;
  title: string;
  scopeLabel: string;
  difficultyLabel: string;
  difficultyLevel: NegativeDifficultyLevel;
  accent: string;
  memberNode: string;
  agentNode: string;
  desc: string;
}

export const negativePlayScenarios: NegativePlayScenarioItem[] = [
  {
    id: "场景一",
    key: "cross_external",
    title: "站内站外之间",
    scopeLabel: "信息断链",
    difficultyLabel: "极高",
    difficultyLevel: "very_hard",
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
    difficultyLabel: "较高",
    difficultyLevel: "medium_hard",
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
    difficultyLabel: "可控",
    difficultyLevel: "easy",
    accent: "text-[#1a365d]",
    memberNode: "A 线",
    agentNode: "B 线",
    desc: "同一站点内借由两条代理线分别承接赢钱与套佣，[[账变与注单口径完全一致]]。",
  },
];

export const negativePlayDimensions = [
  {
    step: "01",
    role: "收益基线",
    title: "历史佣金",
    desc: "对比代理过往佣金走势与负盈利波动，识别[[长期静默后突增]]或持续偏离常规的异常收益。",
  },
  {
    step: "02",
    role: "线体结构",
    title: "成员结构",
    desc: "分析有效会员规模、输赢集中度与新老客占比，识别[[少数大额亏损号]]撑起整线佣金等异常结构。",
  },
  {
    step: "03",
    role: "团伙聚类",
    title: "成员关联",
    desc: "排查线内及跨线、跨站会员的设备、IP 与资金账户重合度，识别[[同一主体操控]]的批量关联账号。",
  },
  {
    step: "04",
    role: "对冲识别",
    title: "成员对打",
    desc: "比对下注时间差、赔率与反向投注配比，识别同赛事/同盘口[[跨线或跨站对冲]]输赢的行为。",
  },
  {
    step: "05",
    role: "主体关联",
    title: "代理成员关联",
    desc: "排查代理本人及关联账号与输/赢钱双方会员及对侧代理的设备、IP、资金关联，识别[[自建号或关联线对敲]]套佣。",
  },
];
