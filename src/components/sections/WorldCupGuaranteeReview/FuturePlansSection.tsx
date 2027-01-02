import React from "react";
import {
  ReportSectionHeader,
  ReportSubsectionHeader,
  SectionTrail,
} from "../../ReportSections";
import { highlightNumbers, FUTURE_PLAN_NODES } from "./utils";
import {
  HEADCOUNT,
  PLAN_2027,
  TIMING_METRICS,
  QUALITY_METRICS,
} from "./reportMetrics";
import { InterceptionScissorValidation } from "./InterceptionScissorValidation";

interface TrackAction {
  label: string;
  detail: string;
}

interface TrackMilestone {
  quarter: string;
  stage?: string;
  text: string;
  metricPct?: number;
  deltaLabel?: string;
  conditional?: boolean;
}

interface CommittedTrack {
  index: string;
  name: string;
  dimensions: string[];
  actions: TrackAction[];
  baselinePct?: number;
  milestones: TrackMilestone[];
  goalNote?: string;
}

const QUARTER_COLUMNS = ["27 Q1", "27 Q2", "27 Q3"] as const;

const QUARTER_PROGRESSIVE_STYLES = [
  {
    columnBg: "bg-[#1a365d]/[0.015]",
    columnBorder: "border-[#ebe8e1]",
    headerText: "text-[#52504c]",
    dotBg: "bg-[#1a365d]/50",
    lineBorder: "border-[#1a365d]/22",
  },
  {
    columnBg: "bg-[#1a365d]/[0.035]",
    columnBorder: "border-[#e5e1d8]",
    headerText: "text-[#1a365d]",
    dotBg: "bg-[#1a365d]/78",
    lineBorder: "border-[#1a365d]/40",
  },
  {
    columnBg: "bg-[#1a365d]/[0.06]",
    columnBorder: "border-[#d6d3cc]",
    headerText: "text-[#1a365d]",
    dotBg: "bg-[#1a365d]",
    lineBorder: "border-[#1a365d]/58",
  },
  {
    columnBg: "bg-[#1a365d]/[0.09]",
    columnBorder: "border-[#1a365d]/28",
    headerText: "text-[#1a365d]",
    dotBg: "bg-[#1a365d]",
    lineBorder: "border-[#1a365d]/72",
  },
] as const;

const getQuarterTone = (idx: number) =>
  QUARTER_PROGRESSIVE_STYLES[Math.min(idx, QUARTER_PROGRESSIVE_STYLES.length - 1)];

const committedTracks: CommittedTrack[] = [
  {
    index: "01",
    name: "会员云盾",
    dimensions: ["人效", "质量", "时长"],
    actions: [
      { label: "云盾报告", detail: "统一审单标准并拓展[[全平台风险评估]]" },
      { label: "风险策略", detail: "持续迭代策略，[[提升识别精准度]]" },
    ],
    baselinePct: 67,
    milestones: [
      { quarter: "27 Q1", metricPct: 70, deltaLabel: "较近期 +3%", text: "系统直出占比" },
      { quarter: "27 Q2", metricPct: 75, deltaLabel: "环比 +5%", text: "系统直出占比" },
      { quarter: "27 Q3", metricPct: 80, deltaLabel: "环比 +5%", text: "系统直出占比" },
    ],
    goalNote: "注：直出基数越高，每再提 [[1%]]，识别难度与漏放风险同步攀升。",
  },
  {
    index: "02",
    name: "代理云盾",
    dimensions: ["人效", "质量"],
    actions: [
      { label: "佣金策略", detail: "调优策略权重并与[[人工交叉校准]]" },
      { label: "打负模型", detail: "上线[[打负识别模型]]，识别异常代理" },
      { label: "人工复审", detail: "上线比对与复审机制，[[实时拦截审核异常]]" },
    ],
    milestones: [
      { quarter: "27 Q1", stage: "标准统一", text: "系统审核与人工初审口径对齐" },
      { quarter: "27 Q2", stage: "系统主导", text: "系统主导 + 人工复核 + 人工复审" },
      { quarter: "27 Q3", stage: "打负可用", text: "[[打负识别模型]]投入可用" },
    ],
  },
  {
    index: "03",
    name: "信息安全",
    dimensions: ["安全"],
    actions: [
      { label: "更多角色", detail: "[[绑定关系]]推至全站并扩面多部门" },
      { label: "凭单查询", detail: "接单临时开权、完结收回（待评估可行性）" },
    ],
    milestones: [
      { quarter: "27 Q1", stage: "绑定扩面", text: "全站点沟通岗推开绑定关系" },
      { quarter: "27 Q2", stage: "按需开启", text: "其他部门适用角色按需扩面" },
      { quarter: "27 Q3", stage: "凭单查询", text: "工单稳定后[[评估可行性]]", conditional: true },
    ],
  },
];

interface LoopStage {
  index: string;
  title: string;
  summary?: string;
  detail: string;
  isFocus?: boolean;
}

const iterationStages: LoopStage[] = [
  {
    index: "01",
    title: "外部变化",
    detail: "[[新游戏、新人员、新技术、新政策]]不断变化，带来新的套利手法。",
  },
  {
    index: "02",
    title: "规则滞后",
    detail: "规则基于已知样本制定，面对新手法总有[[识别窗口期]]，旧阈值会慢慢失效。",
  },
  {
    index: "03",
    title: "高频更新",
    detail: "定期[[抽样复盘、回流样本与调整参数]]，保持识别率和响应速度。",
    isFocus: true,
  },
  {
    index: "04",
    title: "防线重构",
    detail: "堵住当轮漏洞后补进[[新规则与特征]]，随即复盘推演可能出现的变种，避免策略僵化。",
  },
];

interface EmergingRiskRow {
  code: string;
  title: string;
  riskFeature: string;
  defenseGoal: string;
}

const emergingAiRisks: EmergingRiskRow[] = [
  {
    code: "01",
    title: "AI 实时动态算率套利",
    riskFeature: "针对轮盘、21 点等实时操作局[[动态计算概率]]，比传统外挂更隐蔽。",
    defenseGoal: "按局内耗时、押注节奏与异常高胜率路径，建立[[行为时序识别]]与复核机制。",
  },
  {
    code: "02",
    title: "AI 直接接管电脑操作",
    riskFeature: "如 [[OpenAI Skydive]] 实时看屏操控键鼠，行为近真人、传统脚本检测易失效。",
    defenseGoal: "围绕操作间隔、轨迹特征与响应节奏，研究[[接管式操作]]的序列识别与反制。",
  },
];

const confidentialityNotes = [
  {
    id: "01",
    group: "规则保密",
    title: "最小范围知晓",
    desc: "规则仅限核心岗位按需知晓，[[严禁截屏外传]]，查阅与变更留痕存档。",
  },
  {
    id: "02",
    group: "规则保密",
    title: "四段权限隔离",
    desc: "规则、特征与权重分值分四段独立管控，[[单人仅见局部]]，难掌握全貌。",
  },
  {
    id: "03",
    group: "动态更新",
    title: "参数动态微调",
    desc: "对照定期抽样复盘结论，[[动态微调阈值与权重]]，同步记录调整差异。",
  },
  {
    id: "04",
    group: "动态更新",
    title: "规则动态更新",
    desc: "持续跟踪新型套利手法与误拦样本，持续[[迭代更新规则]]并校验效果。",
  },
];

interface TargetLedgerRow {
  metricName: string;
  unit: string;
  base26Q4Value: string;
  q1Value: string;
  q2Value: string;
  q3Value: string;
  q4Value: string;
  deltaValue: string;
  changeValue: string;
  values: [number, number, number, number, number];
  goodWhen: "up" | "down";
  sparklineTitle?: string;
  isSubRow?: boolean;
}

interface TargetDimensionBlock {
  index: string;
  title: string;
  metrics: TargetLedgerRow[];
}

const targetDimensions: TargetDimensionBlock[] = [
  {
    index: "01",
    title: "人效",
    metrics: [
      {
        metricName: "在职人数",
        unit: "人",
        base26Q4Value: String(HEADCOUNT.q4),
        q1Value: `< ${PLAN_2027.headcount.q1}`,
        q2Value: `< ${PLAN_2027.headcount.q2}`,
        q3Value: `< ${PLAN_2027.headcount.q3}`,
        q4Value: `< ${PLAN_2027.headcount.q4}`,
        deltaValue: `${PLAN_2027.headcount.q4 - HEADCOUNT.q4}`,
        changeValue: `${(((PLAN_2027.headcount.q4 - HEADCOUNT.q4) / HEADCOUNT.q4) * 100).toFixed(1)}%`,
        values: [HEADCOUNT.q4, PLAN_2027.headcount.q1, PLAN_2027.headcount.q2, PLAN_2027.headcount.q3, PLAN_2027.headcount.q4],
        goodWhen: "down",
      },
      {
        metricName: "裁剪比例",
        unit: "%",
        base26Q4Value: "—",
        q1Value: `-${Math.abs(((PLAN_2027.headcount.q1 - HEADCOUNT.q4) / HEADCOUNT.q4) * 100).toFixed(1)}%`,
        q2Value: `-${Math.abs(((PLAN_2027.headcount.q2 - HEADCOUNT.q4) / HEADCOUNT.q4) * 100).toFixed(1)}%`,
        q3Value: `-${Math.abs(((PLAN_2027.headcount.q3 - HEADCOUNT.q4) / HEADCOUNT.q4) * 100).toFixed(1)}%`,
        q4Value: `-${Math.abs(((PLAN_2027.headcount.q4 - HEADCOUNT.q4) / HEADCOUNT.q4) * 100).toFixed(1)}%`,
        deltaValue: `-${Math.abs(((PLAN_2027.headcount.q4 - HEADCOUNT.q4) / HEADCOUNT.q4) * 100).toFixed(1)}%`,
        changeValue: "—",
        values: [
          0,
          Number((((PLAN_2027.headcount.q1 - HEADCOUNT.q4) / HEADCOUNT.q4) * 100).toFixed(1)),
          Number((((PLAN_2027.headcount.q2 - HEADCOUNT.q4) / HEADCOUNT.q4) * 100).toFixed(1)),
          Number((((PLAN_2027.headcount.q3 - HEADCOUNT.q4) / HEADCOUNT.q4) * 100).toFixed(1)),
          Number((((PLAN_2027.headcount.q4 - HEADCOUNT.q4) / HEADCOUNT.q4) * 100).toFixed(1)),
        ],
        goodWhen: "down",
        isSubRow: true,
        sparklineTitle: `累计裁剪比例（较 26 Q4 ${HEADCOUNT.q4} 人）：27 Q1 ${(((PLAN_2027.headcount.q1 - HEADCOUNT.q4) / HEADCOUNT.q4) * 100).toFixed(1)}% → 27 Q2 ${(((PLAN_2027.headcount.q2 - HEADCOUNT.q4) / HEADCOUNT.q4) * 100).toFixed(1)}% → 27 Q3 ${(((PLAN_2027.headcount.q3 - HEADCOUNT.q4) / HEADCOUNT.q4) * 100).toFixed(1)}% → 27 Q4 ${(((PLAN_2027.headcount.q4 - HEADCOUNT.q4) / HEADCOUNT.q4) * 100).toFixed(1)}%`,
      },
    ],
  },
  {
    index: "02",
    title: "质量",
    metrics: [
      {
        metricName: "质检订单率",
        unit: "%",
        base26Q4Value: QUALITY_METRICS.rateQ4.toFixed(3),
        q1Value: `< ${PLAN_2027.totalRatePct.q1.toFixed(3)}`,
        q2Value: `< ${PLAN_2027.totalRatePct.q2.toFixed(3)}`,
        q3Value: `< ${PLAN_2027.totalRatePct.q3.toFixed(3)}`,
        q4Value: `< ${PLAN_2027.totalRatePct.q4.toFixed(3)}`,
        deltaValue: `${(PLAN_2027.totalRatePct.q4 - QUALITY_METRICS.rateQ4).toFixed(3)}%`,
        changeValue: `${(((PLAN_2027.totalRatePct.q4 - QUALITY_METRICS.rateQ4) / QUALITY_METRICS.rateQ4) * 100).toFixed(1)}%`,
        values: [QUALITY_METRICS.rateQ4, PLAN_2027.totalRatePct.q1, PLAN_2027.totalRatePct.q2, PLAN_2027.totalRatePct.q3, PLAN_2027.totalRatePct.q4],
        goodWhen: "down",
      },
      {
        metricName: "系统",
        unit: "%",
        base26Q4Value: QUALITY_METRICS.sysRateQ4.toFixed(3),
        q1Value: `< ${PLAN_2027.sysRatePct.q1.toFixed(3)}`,
        q2Value: `< ${PLAN_2027.sysRatePct.q2.toFixed(3)}`,
        q3Value: `< ${PLAN_2027.sysRatePct.q3.toFixed(3)}`,
        q4Value: `< ${PLAN_2027.sysRatePct.q4.toFixed(3)}`,
        deltaValue: `${(PLAN_2027.sysRatePct.q4 - QUALITY_METRICS.sysRateQ4).toFixed(3)}%`,
        changeValue: `${(((PLAN_2027.sysRatePct.q4 - QUALITY_METRICS.sysRateQ4) / QUALITY_METRICS.sysRateQ4) * 100).toFixed(1)}%`,
        values: [QUALITY_METRICS.sysRateQ4, PLAN_2027.sysRatePct.q1, PLAN_2027.sysRatePct.q2, PLAN_2027.sysRatePct.q3, PLAN_2027.sysRatePct.q4],
        goodWhen: "down",
        isSubRow: true,
        sparklineTitle: `系统质检订单率：26 Q4 ${QUALITY_METRICS.sysRateQ4.toFixed(3)}% → 27 Q1 ${PLAN_2027.sysRatePct.q1.toFixed(3)}% → 27 Q2 ${PLAN_2027.sysRatePct.q2.toFixed(3)}% → 27 Q3 ${PLAN_2027.sysRatePct.q3.toFixed(3)}% → 27 Q4 ${PLAN_2027.sysRatePct.q4.toFixed(3)}%（近期实绩 ${PLAN_2027.recentActual.sysRatePct.toFixed(3)}%）`,
      },
      {
        metricName: "人工",
        unit: "%",
        base26Q4Value: QUALITY_METRICS.manualRateQ4.toFixed(3),
        q1Value: `< ${PLAN_2027.manualRatePct.q1.toFixed(3)}`,
        q2Value: `< ${PLAN_2027.manualRatePct.q2.toFixed(3)}`,
        q3Value: `< ${PLAN_2027.manualRatePct.q3.toFixed(3)}`,
        q4Value: `< ${PLAN_2027.manualRatePct.q4.toFixed(3)}`,
        deltaValue: `${(PLAN_2027.manualRatePct.q4 - QUALITY_METRICS.manualRateQ4).toFixed(3)}%`,
        changeValue: `${(((PLAN_2027.manualRatePct.q4 - QUALITY_METRICS.manualRateQ4) / QUALITY_METRICS.manualRateQ4) * 100).toFixed(1)}%`,
        values: [QUALITY_METRICS.manualRateQ4, PLAN_2027.manualRatePct.q1, PLAN_2027.manualRatePct.q2, PLAN_2027.manualRatePct.q3, PLAN_2027.manualRatePct.q4],
        goodWhen: "down",
        isSubRow: true,
        sparklineTitle: `人工质检订单率：26 Q4 ${QUALITY_METRICS.manualRateQ4.toFixed(3)}% → 27 Q1 ${PLAN_2027.manualRatePct.q1.toFixed(3)}% → 27 Q2 ${PLAN_2027.manualRatePct.q2.toFixed(3)}% → 27 Q3 ${PLAN_2027.manualRatePct.q3.toFixed(3)}% → 27 Q4 ${PLAN_2027.manualRatePct.q4.toFixed(3)}%（近期实绩 ${PLAN_2027.recentActual.manualRatePct.toFixed(3)}%）`,
      },
      {
        metricName: "质检金额",
        unit: "bw/季",
        base26Q4Value: QUALITY_METRICS.amountQ4.toFixed(2),
        q1Value: `< ${PLAN_2027.totalAmountBw.q1.toFixed(2)}`,
        q2Value: `< ${PLAN_2027.totalAmountBw.q2.toFixed(2)}`,
        q3Value: `< ${PLAN_2027.totalAmountBw.q3.toFixed(2)}`,
        q4Value: `< ${PLAN_2027.totalAmountBw.q4.toFixed(2)}`,
        deltaValue: (PLAN_2027.totalAmountBw.q4 - QUALITY_METRICS.amountQ4).toFixed(2),
        changeValue: `${(((PLAN_2027.totalAmountBw.q4 - QUALITY_METRICS.amountQ4) / QUALITY_METRICS.amountQ4) * 100).toFixed(1)}%`,
        values: [QUALITY_METRICS.amountQ4, PLAN_2027.totalAmountBw.q1, PLAN_2027.totalAmountBw.q2, PLAN_2027.totalAmountBw.q3, PLAN_2027.totalAmountBw.q4],
        goodWhen: "down",
      },
      {
        metricName: "系统",
        unit: "bw/季",
        base26Q4Value: QUALITY_METRICS.sysAmountQ4.toFixed(2),
        q1Value: `< ${PLAN_2027.sysAmountBw.q1.toFixed(2)}`,
        q2Value: `< ${PLAN_2027.sysAmountBw.q2.toFixed(2)}`,
        q3Value: `< ${PLAN_2027.sysAmountBw.q3.toFixed(2)}`,
        q4Value: `< ${PLAN_2027.sysAmountBw.q4.toFixed(2)}`,
        deltaValue: (PLAN_2027.sysAmountBw.q4 - QUALITY_METRICS.sysAmountQ4).toFixed(2),
        changeValue: `${(((PLAN_2027.sysAmountBw.q4 - QUALITY_METRICS.sysAmountQ4) / QUALITY_METRICS.sysAmountQ4) * 100).toFixed(1)}%`,
        values: [QUALITY_METRICS.sysAmountQ4, PLAN_2027.sysAmountBw.q1, PLAN_2027.sysAmountBw.q2, PLAN_2027.sysAmountBw.q3, PLAN_2027.sysAmountBw.q4],
        goodWhen: "down",
        isSubRow: true,
        sparklineTitle: `系统质检金额：26 Q4 ${QUALITY_METRICS.sysAmountQ4.toFixed(2)} → 27 Q1 ${PLAN_2027.sysAmountBw.q1.toFixed(2)} → 27 Q2 ${PLAN_2027.sysAmountBw.q2.toFixed(2)} → 27 Q3 ${PLAN_2027.sysAmountBw.q3.toFixed(2)} → 27 Q4 ${PLAN_2027.sysAmountBw.q4.toFixed(2)} bw/季`,
      },
      {
        metricName: "人工",
        unit: "bw/季",
        base26Q4Value: QUALITY_METRICS.manualAmountQ4.toFixed(2),
        q1Value: `< ${PLAN_2027.manualAmountBw.q1.toFixed(2)}`,
        q2Value: `< ${PLAN_2027.manualAmountBw.q2.toFixed(2)}`,
        q3Value: `< ${PLAN_2027.manualAmountBw.q3.toFixed(2)}`,
        q4Value: `< ${PLAN_2027.manualAmountBw.q4.toFixed(2)}`,
        deltaValue: (PLAN_2027.manualAmountBw.q4 - QUALITY_METRICS.manualAmountQ4).toFixed(2),
        changeValue: `${(((PLAN_2027.manualAmountBw.q4 - QUALITY_METRICS.manualAmountQ4) / QUALITY_METRICS.manualAmountQ4) * 100).toFixed(1)}%`,
        values: [QUALITY_METRICS.manualAmountQ4, PLAN_2027.manualAmountBw.q1, PLAN_2027.manualAmountBw.q2, PLAN_2027.manualAmountBw.q3, PLAN_2027.manualAmountBw.q4],
        goodWhen: "down",
        isSubRow: true,
        sparklineTitle: `人工质检金额：26 Q4 ${QUALITY_METRICS.manualAmountQ4.toFixed(2)} → 27 Q1 ${PLAN_2027.manualAmountBw.q1.toFixed(2)} → 27 Q2 ${PLAN_2027.manualAmountBw.q2.toFixed(2)} → 27 Q3 ${PLAN_2027.manualAmountBw.q3.toFixed(2)} → 27 Q4 ${PLAN_2027.manualAmountBw.q4.toFixed(2)} bw/季`,
      },
    ],
  },
  {
    index: "03",
    title: "时长",
    metrics: [
      {
        metricName: "单均时长",
        unit: "分",
        base26Q4Value: TIMING_METRICS.overallQ4.toFixed(2),
        q1Value: `< ${PLAN_2027.overallDurationMin.q1.toFixed(2)}`,
        q2Value: `< ${PLAN_2027.overallDurationMin.q2.toFixed(2)}`,
        q3Value: `< ${PLAN_2027.overallDurationMin.q3.toFixed(2)}`,
        q4Value: `< ${PLAN_2027.overallDurationMin.q4.toFixed(2)}`,
        deltaValue: (PLAN_2027.overallDurationMin.q4 - TIMING_METRICS.overallQ4).toFixed(2),
        changeValue: `${(((PLAN_2027.overallDurationMin.q4 - TIMING_METRICS.overallQ4) / TIMING_METRICS.overallQ4) * 100).toFixed(1)}%`,
        values: [TIMING_METRICS.overallQ4, PLAN_2027.overallDurationMin.q1, PLAN_2027.overallDurationMin.q2, PLAN_2027.overallDurationMin.q3, PLAN_2027.overallDurationMin.q4],
        goodWhen: "down",
      },
      {
        metricName: "人工均长",
        unit: "分",
        base26Q4Value: TIMING_METRICS.manualQ4.toFixed(2),
        q1Value: `< ${PLAN_2027.manualDurationCapMin}`,
        q2Value: `< ${PLAN_2027.manualDurationCapMin}`,
        q3Value: `< ${PLAN_2027.manualDurationCapMin}`,
        q4Value: `< ${PLAN_2027.manualDurationCapMin}`,
        deltaValue: "—",
        changeValue: `< ${PLAN_2027.manualDurationCapMin}`,
        values: [TIMING_METRICS.manualQ4, TIMING_METRICS.manualQ4, TIMING_METRICS.manualQ4, TIMING_METRICS.manualQ4, TIMING_METRICS.manualQ4],
        goodWhen: "down",
        sparklineTitle: `人工均长：26 Q4 ${TIMING_METRICS.manualQ4.toFixed(2)} 分 → 27 Q1–Q4 控制在 ${PLAN_2027.manualDurationCapMin} 分以内`,
      },
    ],
  },
];

const PlanQoqArrow: React.FC<{
  prev: number;
  curr: number;
  goodWhen: "up" | "down";
  prevLabel: string;
}> = ({ prev, curr, goodWhen, prevLabel }) => {
  if (curr === prev) {
    return (
      <span
        className="ml-1 inline-block w-[0.9em] text-center text-[13.5px] font-semibold leading-none text-[#66635e]"
        title={`较${prevLabel}持平`}
        aria-label={`较${prevLabel}持平`}
      >
        —
      </span>
    );
  }
  const isUp = curr > prev;
  const isGood = goodWhen === "up" ? isUp : !isUp;
  const label = `较${prevLabel}${isUp ? "上升" : "下降"} · ${isGood ? "向好" : "承压"}`;

  return (
    <span
      className={`ml-1 inline-block w-[0.9em] text-center text-[13.5px] font-semibold leading-none ${
        isGood ? "text-[#1a365d]" : "text-[#52504c]"
      }`}
      title={label}
      aria-label={label}
    >
      {isUp ? "↑" : "↓"}
    </span>
  );
};

const PlanTrendSparkline: React.FC<{
  values: [number, number, number, number, number];
  goodWhen: "up" | "down";
  metricName: string;
  titleOverride?: string;
}> = ({ values, goodWhen, metricName, titleOverride }) => {
  const width = 124;
  const height = 46;
  const padX = 7;
  const padY = 6;
  const plotW = width - padX * 2;
  const plotH = height - padY * 2;

  const isOverallUp = values[4] > values[0];
  const isOverallGood = goodWhen === "up" ? isOverallUp : !isOverallUp;

  const minVal = Math.min(...values);
  const maxVal = Math.max(...values);
  const rawSpan = maxVal - minVal || 1;
  const marginRatio = 0.22;
  const domainMin = minVal - rawSpan * marginRatio;
  const domainMax = maxVal + rawSpan * marginRatio;
  const domainSpan = domainMax - domainMin || 1;

  const points = values.map((v, i) => ({
    x: padX + (i / (values.length - 1)) * plotW,
    y: padY + (1 - (v - domainMin) / domainSpan) * plotH,
    v,
  }));

  const baselineY = points[0].y;
  const linePath = points
    .map((p, i) => `${i === 0 ? "M" : "L"} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`)
    .join(" ");

  const deltaAreaPath = `${linePath} L ${points[4].x.toFixed(1)} ${baselineY.toFixed(1)} L ${points[0].x.toFixed(1)} ${baselineY.toFixed(1)} Z`;

  const strokeColor = isOverallGood ? "#1a365d" : "#66635e";
  const fillColor = isOverallGood ? "rgba(26, 54, 93, 0.11)" : "rgba(102, 99, 94, 0.1)";
  const formatVal = (n: number) =>
    Number.isInteger(n) ? n.toLocaleString("en-US") : String(n);

  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      className="inline-block w-[124px] h-[46px] align-middle overflow-visible"
      role="img"
      aria-label={`${metricName} 26 Q4 至 27 Q4 目标走势`}
    >
      <title>
        {titleOverride ??
          `${metricName}：26 Q4 ${formatVal(values[0])} → 27 Q1 ${formatVal(values[1])} → 27 Q2 ${formatVal(values[2])} → 27 Q3 ${formatVal(values[3])} → 27 Q4 ${formatVal(values[4])}`}
      </title>
      <line x1={padX} y1={padY} x2={width - padX} y2={padY} stroke="#ebe8e1" strokeWidth={1} />
      <line x1={padX} y1={height - padY} x2={width - padX} y2={height - padY} stroke="#ebe8e1" strokeWidth={1} />
      <path d={deltaAreaPath} fill={fillColor} />
      <line
        x1={padX}
        y1={baselineY}
        x2={width - padX}
        y2={baselineY}
        stroke="#78736a"
        strokeWidth={1}
        strokeDasharray="2.5 2.5"
      />
      <path
        d={linePath}
        fill="none"
        stroke={strokeColor}
        strokeWidth={2}
        strokeDasharray="4 2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* 26 Q4 基线起点 */}
      <circle
        cx={points[0].x}
        cy={points[0].y}
        r={2.4}
        fill="#fcfcfb"
        stroke="#52504c"
        strokeWidth={1.6}
      />
      {/* 27 Q1–Q3 季度目标节点 */}
      {points.slice(1, 4).map((p) => (
        <circle
          key={`${p.x}-${p.y}`}
          cx={p.x}
          cy={p.y}
          r={2.1}
          fill="#fcfcfb"
          stroke={strokeColor}
          strokeWidth={1.5}
        />
      ))}
      {/* 27 Q4 期末目标终点（双环靶心：白底蓝框 + 实心核） */}
      <circle
        cx={points[4].x}
        cy={points[4].y}
        r={4.2}
        fill="#fcfcfb"
        stroke={strokeColor}
        strokeWidth={1.4}
        strokeDasharray="2 1.5"
      />
      <circle cx={points[4].x} cy={points[4].y} r={2.2} fill={strokeColor} />
    </svg>
  );
};

export const FuturePlansSection: React.FC = () => {
  return (
    <div id="section-future-plans" className="report-chapter-content">
      {/* 5.1 近期目标：对齐 0.2 目标完成情况格式（3 维度 5 指标，26 Q4 为基线，27 Q1–Q4 季季向好） */}
      <div id="section-5.1" className="report-module-stack scroll-mt-18">
        <ReportSectionHeader
          title="5.1 近期目标"
          rightContent={<SectionTrail nodes={FUTURE_PLAN_NODES} currentIndex={0} />}
        />

        <div className="bg-[#fcfcfb]">
          <div className="pt-2 pb-6 sm:pt-3 sm:pb-8 space-y-8">
            <div className="report-thesis-rule">
              <p>
                {highlightNumbers("以 [[26 Q4]] 为基线，27 年按季度推进三类目标，推进中随业务与市场变化动态调整：")}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-7 lg:gap-9 items-stretch tabular-nums">
              {[
                {
                  code: "01",
                  title: "人效",
                  metrics: [
                    { label: "在职人数", value: `< ${PLAN_2027.headcount.q4} 人` },
                    { label: "裁剪比例", value: `−${Math.abs(((PLAN_2027.headcount.q4 - HEADCOUNT.q4) / HEADCOUNT.q4) * 100).toFixed(1)}%` },
                  ],
                  kicker: `目标减员 ${HEADCOUNT.q4 - PLAN_2027.headcount.q4} 人`,
                  cardClass: "bg-[#faf9f6] border-t border-t-[#262523] border-b border-b-[#e5e1d8]",
                  codeClass: "text-[#66635e]",
                  valueClass: "text-[#141413]",
                  kickerClass: "text-[#52504c]",
                  dividerClass: "border-[#e5e1d8]",
                  valueSize: "text-[26px] xl:text-[30px] whitespace-nowrap",
                  desc: `系统直出提至 [[${PLAN_2027.autoReleasePct.q3.toFixed(0)}%]]，[[${HEADCOUNT.q4} 人]]压降 [[${Math.abs(((PLAN_2027.headcount.q4 - HEADCOUNT.q4) / HEADCOUNT.q4) * 100).toFixed(1)}%]] 至 [[${PLAN_2027.headcount.q4} 人]]，预计综合成本降低 [[300 w/月]]。`,
                },
                {
                  code: "02",
                  title: "质量",
                  metrics: [
                    { label: "质检订单率", value: `−${Math.abs(((PLAN_2027.totalRatePct.q4 - QUALITY_METRICS.rateQ4) / QUALITY_METRICS.rateQ4) * 100).toFixed(1)}%` },
                    { label: "质检金额", value: `−${Math.abs(((PLAN_2027.totalAmountBw.q4 - QUALITY_METRICS.amountQ4) / QUALITY_METRICS.amountQ4) * 100).toFixed(1)}%` },
                  ],
                  kicker: "双项压降",
                  cardClass: "bg-[#faf9f6] border-t border-t-[#262523] border-b border-b-[#e5e1d8]",
                  codeClass: "text-[#66635e]",
                  valueClass: "text-[#141413]",
                  kickerClass: "text-[#52504c]",
                  dividerClass: "border-[#e5e1d8]",
                  valueSize: "text-[28px] sm:text-[32px]",
                  desc: [
                    `订单率 [[< ${PLAN_2027.totalRatePct.q4.toFixed(3)}%]]（系统 ${PLAN_2027.sysRatePct.q4.toFixed(3)}% / 人工 ${PLAN_2027.manualRatePct.q4.toFixed(3)}%）`,
                    `金额 [[< ${PLAN_2027.totalAmountBw.q4.toFixed(2)} bw/季]]（系统 ${PLAN_2027.sysAmountBw.q4.toFixed(2)} / 人工 ${PLAN_2027.manualAmountBw.q4.toFixed(2)}）`,
                  ],
                },
                {
                  code: "03",
                  title: "时长",
                  metrics: [{ label: "单均时长", value: `−${Math.abs(((PLAN_2027.overallDurationMin.q4 - TIMING_METRICS.overallQ4) / TIMING_METRICS.overallQ4) * 100).toFixed(1)}%` }],
                  kicker: `目标 ${PLAN_2027.overallDurationMin.q4.toFixed(2)} 分`,
                  cardClass: "bg-[#faf9f6] border-t border-t-[#262523] border-b border-b-[#e5e1d8]",
                  codeClass: "text-[#66635e]",
                  valueClass: "text-[#141413]",
                  kickerClass: "text-[#52504c]",
                  dividerClass: "border-[#e5e1d8]",
                  valueSize: "text-[36px] sm:text-[40px]",
                  desc: `单均时长压降 [[${Math.abs(((PLAN_2027.overallDurationMin.q4 - TIMING_METRICS.overallQ4) / TIMING_METRICS.overallQ4) * 100).toFixed(1)}%]]（降至 [[${PLAN_2027.overallDurationMin.q4.toFixed(2)} 分]]），人工均长控制在 [[${PLAN_2027.manualDurationCapMin} 分钟以内]]。`,
                },
              ].map((card) => (
                <div
                  key={card.code}
                  className={`px-5 py-6 sm:px-6 sm:py-7 flex flex-col justify-between gap-6 ${card.cardClass}`}
                >
                  <div className="space-y-6">
                    <div className={`flex flex-wrap items-baseline justify-between gap-2 pb-3.5 border-b ${card.dividerClass}`}>
                      <div className="flex items-baseline gap-2">
                        <span className={`text-[14px] font-semibold tracking-[0.04em] leading-none ${card.codeClass}`}>
                          {card.code}
                        </span>
                        <span className="text-[18px] sm:text-[19px] font-bold tracking-[-0.01em] text-[#141413]">
                          {card.title}
                        </span>
                      </div>
                      <span className={`text-[14px] leading-none whitespace-nowrap ${card.kickerClass}`}>
                        {card.kicker}
                      </span>
                    </div>
                    <div className="flex items-stretch gap-x-5">
                      {card.metrics.map((m, mIdx) => (
                        <div
                          key={m.label}
                          className={`space-y-2.5 ${mIdx > 0 ? `pl-5 border-l ${card.dividerClass}` : ""}`}
                        >
                          <div className="text-[14px] font-medium text-[#66635e] leading-none">
                            {m.label}
                          </div>
                          <div className={`${card.valueSize} font-bold tracking-[-0.035em] leading-none ${card.valueClass}`}>
                            {m.value}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                  {Array.isArray(card.desc) ? (
                    <div className={`text-[14px] text-[#2b2a27] leading-[1.72] pt-4 border-t space-y-0.5 ${card.dividerClass}`}>
                      {card.desc.map((line) => (
                        <p key={line} className="sm:whitespace-nowrap">
                          {highlightNumbers(line)}
                        </p>
                      ))}
                    </div>
                  ) : (
                    <p className={`text-[15px] text-[#2b2a27] leading-[1.74] pt-4 border-t ${card.dividerClass}`}>
                      {highlightNumbers(card.desc)}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </div>

          <div className="pt-4 pb-2 sm:pt-6 sm:pb-3 space-y-5">
            <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
              <div className="report-exhibit-title">
                2027 年规划指标总览表
              </div>
              <span className="text-[14px] text-[#66635e]">
                基线 26 Q4 → 期末目标 27 Q4
              </span>
            </div>
            <div className="report-table-hint" aria-hidden="true">
              <span>可左右滑动查看完整列 →</span>
            </div>
            <div role="region" aria-label="2027 年规划指标总览表" tabIndex={0} className="report-table-frame overflow-x-auto overscroll-x-contain border-t border-t-[#141413] border-b border-b-[#141413]">
              <table className="w-full min-w-[960px] border-collapse tabular-nums bg-[#fcfcfb] text-[14px]">
                <thead>
                  <tr className="bg-[#fcfcfb] border-b border-[#141413] text-[14px] tracking-[0.02em]">
                    <th className="report-sticky-col py-4 pl-4 pr-3 text-left align-bottom font-bold text-[#141413] w-[10.5%]">
                      维度
                    </th>
                    <th className="py-4 px-3 text-left align-bottom font-bold text-[#141413] w-[14%]">
                      指标名称
                    </th>
                  <th className="border-l border-l-[#ebe8e1] py-2.5 pl-4 pr-3 text-center align-bottom font-semibold text-[#1a365d] w-[13.5%]">
                    <span>走势</span>
                    <span className="block text-[13.5px] font-medium text-[#66635e] leading-[1.35] mt-0.5">
                      26 Q4 → 27 Q4
                    </span>
                  </th>
                  <th className="py-2.5 px-3 text-right align-bottom font-semibold text-[#1a365d] w-[9.5%]">
                    <span>绝对变化</span>
                    <span className="block text-[13.5px] font-medium text-[#66635e] leading-[1.35] mt-0.5">
                      差值 / %
                    </span>
                  </th>
                  <th className="py-2.5 px-3 text-right align-bottom font-semibold text-[#1a365d] w-[8.5%]">
                    <span>相对幅度</span>
                    <span className="block text-[13.5px] font-medium text-[#66635e] leading-[1.35] mt-0.5">
                      %
                    </span>
                  </th>
                  <th className="border-l border-l-[#ebe8e1] py-2.5 pl-4 pr-3 text-right align-bottom font-semibold text-[#52504c] w-[9%]">
                    <span>26 Q4</span>
                    <span className="block text-[13.5px] font-medium text-[#66635e] leading-[1.35] mt-0.5">
                      基线
                    </span>
                  </th>
                  <th className="py-2.5 px-2.5 text-right align-bottom font-medium text-[#52504c] w-[8.75%]">
                    <span>27 Q1</span>
                    <span className="block text-[13.5px] font-normal text-[#66635e] leading-[1.35] mt-0.5">
                      季度目标
                    </span>
                  </th>
                  <th className="py-2.5 px-2.5 text-right align-bottom font-medium text-[#52504c] w-[8.75%]">
                    <span>27 Q2</span>
                    <span className="block text-[13.5px] font-normal text-[#66635e] leading-[1.35] mt-0.5">
                      季度目标
                    </span>
                  </th>
                  <th className="py-2.5 px-2.5 text-right align-bottom font-medium text-[#52504c] w-[8.75%]">
                    <span>27 Q3</span>
                    <span className="block text-[13.5px] font-normal text-[#66635e] leading-[1.35] mt-0.5">
                      季度目标
                    </span>
                  </th>
                  <th className="py-3 pl-2.5 pr-4 text-right align-bottom font-semibold text-[#1a365d] w-[8.75%]">
                    <span className="inline-flex items-center justify-end gap-1.5">
                      <span
                        className="inline-block w-2.5 h-2.5 bg-[#fcfcfb] border-[1.5px] border-dashed border-[#1a365d] shrink-0"
                        aria-hidden="true"
                      />
                      <span>27 Q4</span>
                    </span>
                    <span className="block text-[13.5px] font-medium text-[#1a365d] leading-[1.35] mt-0.5">
                      期末目标
                    </span>
                  </th>
                </tr>
              </thead>
              <tbody>
                {targetDimensions.map((dim, dIdx) => (
                  <React.Fragment key={dim.index}>
                    {dim.metrics.map((m, mIdx) => {
                      const isFirstInDim = mIdx === 0;
                      const isLastInDim = mIdx === dim.metrics.length - 1;
                      const nextRow = dim.metrics[mIdx + 1];
                      const rowBorder = isLastInDim && dIdx < targetDimensions.length - 1
                        ? "border-b border-[#d6d3cc]"
                        : !isLastInDim
                          ? nextRow?.isSubRow
                            ? "border-b border-[#f0ede6]"
                            : "border-b border-[#e5e1d8]"
                          : "";
                      const isAnnualUp = m.deltaValue.startsWith("+");
                      const isAnnualGood = m.goodWhen === "up" ? isAnnualUp : !isAnnualUp;
                      return (
                        <tr
                          key={`${dim.index}-${m.metricName}-${mIdx}`}
                          className={`${rowBorder} ${m.isSubRow ? "bg-[#fcfcfb]/60" : ""} hover:bg-[#faf9f6]`}
                        >
                          {isFirstInDim && (
                            <td
                              rowSpan={dim.metrics.length}
                              className="report-sticky-col py-5 pl-4 pr-3 align-middle text-left font-bold text-[#141413] whitespace-nowrap bg-[#faf9f6] border-r border-[#ebe8e1]"
                            >
                              <div className="flex items-baseline gap-2">
                                <span className="text-[#1a365d] text-[14px] font-semibold tracking-[0.04em] tabular-nums">
                                  {dim.index}
                                </span>
                                <span className="text-[16px] font-bold tracking-[-0.01em]">{dim.title}</span>
                              </div>
                            </td>
                          )}
                          <td
                            className={`${
                              m.isSubRow
                                ? "py-2.5 pl-6 pr-3 text-[#52504c] font-normal text-[13.5px]"
                                : "py-4 px-3 text-[#262523] font-medium"
                            } text-left whitespace-nowrap`}
                          >
                            {m.isSubRow && (
                              <span className="mr-1.5 text-[#a8a399] select-none" aria-hidden="true">
                                └
                              </span>
                            )}
                            <span>{m.metricName}</span>
                            <span className={`ml-1.5 font-normal text-[#66635e] ${m.isSubRow ? "text-[13px]" : "text-[14px]"}`}>
                              （{m.unit}）
                            </span>
                          </td>
                          <td className={`border-l border-l-[#ebe8e1] ${m.isSubRow ? "py-1.5" : "py-3"} pl-4 pr-3 text-center whitespace-nowrap`}>
                            <PlanTrendSparkline
                              values={m.values}
                              goodWhen={m.goodWhen}
                              metricName={m.metricName}
                              titleOverride={m.sparklineTitle}
                            />
                          </td>
                          <td className={`${m.isSubRow ? "py-2.5 text-[14px] font-medium text-[#52504c]" : "py-4 text-[15px] font-semibold text-[#141413]"} px-3 text-right whitespace-nowrap`}>
                            {m.deltaValue}
                          </td>
                          <td
                            className={`${m.isSubRow ? "py-2.5 text-[14.5px] font-semibold" : "py-4 text-[16px] font-bold"} px-3 text-right whitespace-nowrap ${
                              isAnnualGood ? "text-[#1a365d]" : "text-[#52504c]"
                            }`}
                          >
                            {m.changeValue}
                          </td>
                          <td className={`border-l border-l-[#ebe8e1] ${m.isSubRow ? "py-2.5 text-[13.5px]" : "py-4"} pl-4 pr-3 text-right text-[#52504c] whitespace-nowrap`}>
                            {m.base26Q4Value}
                          </td>
                          <td className={`${m.isSubRow ? "py-2.5 text-[13.5px]" : "py-4"} px-2.5 text-right text-[#52504c] whitespace-nowrap`}>
                            <span>{m.q1Value}</span>
                            <PlanQoqArrow
                              prev={m.values[0]}
                              curr={m.values[1]}
                              goodWhen={m.goodWhen}
                              prevLabel="26 Q4"
                            />
                          </td>
                          <td className={`${m.isSubRow ? "py-2.5 text-[13.5px]" : "py-4"} px-2.5 text-right text-[#52504c] whitespace-nowrap`}>
                            <span>{m.q2Value}</span>
                            <PlanQoqArrow
                              prev={m.values[1]}
                              curr={m.values[2]}
                              goodWhen={m.goodWhen}
                              prevLabel="27 Q1"
                            />
                          </td>
                          <td className={`${m.isSubRow ? "py-2.5 text-[13.5px]" : "py-4"} px-2.5 text-right text-[#52504c] whitespace-nowrap`}>
                            <span>{m.q3Value}</span>
                            <PlanQoqArrow
                              prev={m.values[2]}
                              curr={m.values[3]}
                              goodWhen={m.goodWhen}
                              prevLabel="27 Q2"
                            />
                          </td>
                          <td className={`${m.isSubRow ? "py-2.5 text-[13.5px] font-medium text-[#262523]" : "py-4 font-semibold text-[#141413]"} pl-2.5 pr-4 text-right whitespace-nowrap`}>
                            <span>{m.q4Value}</span>
                            <PlanQoqArrow
                              prev={m.values[3]}
                              curr={m.values[4]}
                              goodWhen={m.goodWhen}
                              prevLabel="27 Q3"
                            />
                          </td>
                        </tr>
                      );
                    })}
                  </React.Fragment>
                ))}
              </tbody>
            </table>
            </div>
          </div>
        </div>

        {/* 三条推进主线：共享时间轴季度路线图矩阵（消除重复季度标签与双层嵌套） */}
        <div className="report-module-stack pt-4 sm:pt-6 tabular-nums">
          <ReportSubsectionHeader
            title="三条推进主线"
            rightContent={
              <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-[14px] font-medium text-[#52504c]">
                <span className="text-[#66635e]">Q4 转入目标巩固</span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="inline-block w-2 h-2 bg-[#1a365d]" aria-hidden="true" />
                  <span>明确排期</span>
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span
                    className="inline-block w-2 h-2 bg-[#fcfcfb] border-[1.5px] border-dashed border-[#52504c]"
                    aria-hidden="true"
                  />
                  <span>条件启动</span>
                </span>
              </div>
            }
          />

          <div className="report-exhibit-band border-t border-t-[#141413] border-b border-b-[#d6d3cc] bg-[#fcfcfb]">
            {/* 桌面端共享表头（单次声明季度坐标） */}
            <div className="hidden lg:grid lg:grid-cols-[minmax(0,35%)_repeat(3,minmax(0,1fr))] border-b border-[#141413] text-[14px] tracking-[0.02em] bg-[#fcfcfb]">
              <div className="py-4 pl-6 pr-6 font-bold text-[#141413]">
                主线与手段
              </div>
              {QUARTER_COLUMNS.map((q, qIdx) => {
                const tone = getQuarterTone(qIdx);
                return (
                  <div
                    key={q}
                    className={`py-4 px-5 flex items-baseline justify-between border-l font-bold transition-colors ${tone.columnBg} ${tone.columnBorder} ${tone.headerText}`}
                  >
                    <span>{q}</span>
                    {qIdx < QUARTER_COLUMNS.length - 1 && (
                      <span className="text-[14px] font-medium text-[#66635e]" aria-hidden="true">
                        →
                      </span>
                    )}
                  </div>
                );
              })}
            </div>

            {/* 三条推进泳道 */}
            <div className="divide-y divide-[#d6d3cc]">
              {committedTracks.map((track) => {
                const accentBar = "border-l border-l-[#d6d3cc] bg-[#faf9f6]";
                const dividerCls = "border-[#e5e1d8]";
                return (
                  <article
                    key={`roadmap-${track.index}`}
                    className="grid grid-cols-1 lg:grid-cols-[minmax(0,35%)_repeat(3,minmax(0,1fr))] items-stretch"
                  >
                    {/* 首列：主线定位、目标与关键抓手 */}
                    <div className={`px-6 py-7 lg:pr-7 flex flex-col justify-between gap-5 ${accentBar}`}>
                      <div className="space-y-4">
                        <div className={`flex flex-wrap items-baseline justify-between gap-2 pb-3 border-b ${dividerCls}`}>
                          <h5 className="flex items-baseline gap-2 text-[18px] font-bold text-[#141413] tracking-[-0.01em] whitespace-nowrap">
                            <span className="text-[14px] font-semibold tracking-[0.06em] leading-none text-[#66635e]">
                              {track.index}
                            </span>
                            {track.name}
                          </h5>
                          <span className="text-[14px] font-medium text-[#66635e] whitespace-nowrap">
                            {track.dimensions.join(" · ")}
                          </span>
                        </div>

                        <dl className="space-y-2.5 text-[15px] leading-[1.66]">
                          {track.actions.map((action) => (
                            <div
                              key={action.label}
                              className="grid grid-cols-[68px_minmax(0,1fr)] gap-x-2.5 items-baseline"
                            >
                              <dt className="font-semibold text-[#141413] whitespace-nowrap">
                                {action.label}
                              </dt>
                              <dd className="text-[#2b2a27]">
                                {highlightNumbers(action.detail)}
                              </dd>
                            </div>
                          ))}
                        </dl>
                      </div>

                      {track.goalNote && (
                        <p className="text-[14px] sm:text-[15px] text-[#52504c] leading-[1.68]">
                          {highlightNumbers(track.goalNote)}
                        </p>
                      )}
                    </div>

                    {/* 右侧 3 列：桌面端水平连续时间轨 + 移动端垂直节点（按季度由浅入深递进区隔） */}
                    {track.milestones.map((m, mIdx) => {
                      const isFinal = mIdx === track.milestones.length - 1;
                      const isConditional = Boolean(m.conditional);
                      const baseline = track.baselinePct ?? 0;
                      const target = m.metricPct ?? 0;
                      const gainPct = Math.max(0, target - baseline);
                      const tone = getQuarterTone(mIdx);

                      return (
                        <div
                          key={`${track.index}-${m.quarter}`}
                          className={`relative border-t lg:border-t-0 lg:border-l px-5 py-5 lg:py-7 lg:px-5 flex flex-col justify-start ${tone.columnBg} ${tone.columnBorder}`}
                        >
                          {/* 桌面端统一时间轨锚点 + 水平连接线 */}
                          <div className="hidden lg:flex items-center mb-5 h-3" aria-hidden="true">
                            <span
                              className={`w-2 h-2 shrink-0 ${
                                isConditional
                                  ? "bg-[#fcfcfb] border-[1.5px] border-dashed border-[#52504c]"
                                  : tone.dotBg
                              }`}
                            />
                            {!isFinal && (
                              <span
                                className={`flex-1 ml-1.5 h-0 ${
                                  track.milestones[mIdx + 1]?.conditional
                                    ? "border-t border-dashed border-[#52504c]/70"
                                    : `border-t ${tone.lineBorder}`
                                }`}
                              />
                            )}
                          </div>

                          {/* 移动端季度锚标 */}
                          <div className="flex lg:hidden items-center gap-2 mb-1.5">
                            <span
                              className={`w-2 h-2 shrink-0 ${
                                isConditional
                                  ? "bg-[#fcfcfb] border-[1.5px] border-dashed border-[#52504c]"
                                  : tone.dotBg
                              }`}
                              aria-hidden="true"
                            />
                            <span className={`text-[14px] font-semibold ${tone.headerText}`}>
                              {m.quarter}
                            </span>
                            {isConditional && (
                              <span className="text-[14px] text-[#52504c]">· 条件启动</span>
                            )}
                          </div>

                          {/* 量化节点（Track 01：单一精准基线刻度条） */}
                          {m.metricPct !== undefined ? (
                            <div className="flex flex-col gap-2">
                              <div className="flex items-baseline justify-between gap-2">
                                <span
                                  className={`text-[26px] font-bold leading-none tracking-tight ${
                                    isFinal ? "text-[#1a365d]" : "text-[#141413]"
                                  }`}
                                >
                                  {m.metricPct}%
                                </span>
                                <span className="text-[14px] font-medium text-[#52504c] whitespace-nowrap">
                                  {m.deltaLabel}
                                </span>
                              </div>
                              <p className="text-[15px] text-[#262523] leading-[1.66]">
                                {m.text}
                              </p>
                              <div
                                className="relative mt-1.5 h-[7px] w-full bg-[#ebe8e1]"
                                role="img"
                                aria-label={`${m.quarter} 系统直出目标 ${m.metricPct}%（基线 ${baseline}%）`}
                              >
                                <div
                                  className="absolute inset-y-0 left-0 bg-[#c7c4bc]"
                                  style={{ width: `${baseline}%` }}
                                />
                                <div
                                  className="absolute inset-y-0 bg-[#1a365d]"
                                  style={{ left: `${baseline}%`, width: `${gainPct}%` }}
                                />
                                <span
                                  className="absolute -top-[4px] -bottom-[4px] w-[1.5px] bg-[#141413]"
                                  style={{ left: `${baseline}%` }}
                                />
                              </div>
                              <div className="flex items-center justify-between text-[14px] text-[#66635e] leading-none pt-0.5">
                                <span>基线 {baseline}%</span>
                                <span className="font-medium text-[#1a365d]">+{gainPct}%</span>
                              </div>
                            </div>
                          ) : (
                            /* 定性阶段节点（Track 02 / 03） */
                            <div className="space-y-1.5">
                              <div className="flex flex-wrap items-baseline justify-between gap-x-2 gap-y-0.5">
                                <span
                                  className={`text-[16px] font-bold leading-[1.4] ${
                                    isConditional
                                      ? "text-[#52504c]"
                                      : isFinal
                                        ? "text-[#1a365d]"
                                        : "text-[#141413]"
                                  }`}
                                >
                                  {m.stage}
                                </span>
                                {isConditional && (
                                  <span className="hidden lg:inline text-[14px] font-medium text-[#52504c]">
                                    条件启动
                                  </span>
                                )}
                              </div>
                              <p
                                className={`text-[15px] leading-[1.64] ${
                                  isConditional ? "text-[#52504c]" : "text-[#262523]"
                                }`}
                              >
                                {highlightNumbers(m.text)}
                              </p>
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </article>
                );
              })}
            </div>
          </div>
        </div>

      </div>

      {/* 5.2 长期目标（含收敛演化与持续迭代机制） */}
      <div id="section-5.2" className="report-module-stack scroll-mt-18">
        <ReportSectionHeader
          title="5.2 长期目标"
          rightContent={<SectionTrail nodes={FUTURE_PLAN_NODES} currentIndex={1} />}
        />
        <InterceptionScissorValidation />

        {/* 攻防演进闭环：无框顶部主色标栏三列等高机制展板 */}
        <div className="border-t border-t-[#d6d3cc] bg-[#fcfcfb] tabular-nums">
          <div className="pt-7 pb-5 sm:pt-8 sm:pb-6 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
            <h5 className="report-exhibit-title leading-[1.45]">
              框架搭好不代表可以停下来：防御总是慢于新手法，必须持续更新并严控规则保密。
            </h5>
            <span className="text-[14px] font-semibold tracking-[0.04em] text-[#1a365d] shrink-0">
              持续更新 · 严控保密
            </span>
          </div>

          <div className="pt-0 pb-4 sm:pb-6 grid grid-cols-1 lg:grid-cols-3 gap-7 lg:gap-9 items-stretch">
            {/* ==================== 第 1 列：01 持续迭代 ==================== */}
            <div className="bg-[#faf9f6] border-t border-t-[#262523] border-b border-b-[#e5e1d8] px-5 py-6 sm:px-6 sm:py-7 flex flex-col gap-6">
              <div className="flex flex-wrap items-baseline justify-between gap-2 pb-3.5 border-b border-[#e5e1d8]">
                <h6 className="flex items-baseline gap-2 min-w-0">
                  <span className="text-[14px] font-semibold tracking-[0.04em] text-[#66635e] leading-none shrink-0">
                    01
                  </span>
                  <span className="text-[18px] sm:text-[19px] font-bold text-[#141413] tracking-[-0.01em]">
                    持续迭代
                  </span>
                </h6>
                <span className="text-[14px] font-medium text-[#52504c] shrink-0">
                  更新节奏
                </span>
              </div>

              <div className="flex-1 flex flex-col lg:grid lg:grid-rows-2 divide-y divide-[#e5e1d8]">
                {/* 上层：滞后规律 */}
                <div className="pb-5 space-y-3.5">
                  <div className="flex items-baseline justify-between gap-2">
                    <span className="text-[16px] font-bold text-[#141413]">滞后规律</span>
                    <span className="text-[14px] text-[#66635e] shrink-0">外部变化 · 慢半拍</span>
                  </div>
                  <div className="space-y-4">
                    {iterationStages.slice(0, 2).map((stage) => (
                      <div key={stage.index} className="grid grid-cols-[24px_minmax(0,1fr)] gap-x-2 gap-y-1 items-baseline">
                        <span className="text-[14px] font-semibold text-[#66635e] tabular-nums">
                          {stage.index}
                        </span>
                        <div className="flex flex-wrap items-baseline justify-between gap-x-2 gap-y-0.5">
                          <span className="text-[15px] font-semibold text-[#141413]">
                            {stage.title}
                          </span>
                          <span className="text-[14px] text-[#66635e] shrink-0">{stage.summary}</span>
                        </div>
                        <p className="col-start-2 text-[15px] text-[#2b2a27] leading-[1.72]">
                          {highlightNumbers(stage.detail)}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* 下层：持续校准 */}
                <div className="pt-5 pb-1 space-y-3.5">
                  <div className="flex items-baseline justify-between gap-2">
                    <span className="text-[16px] font-bold text-[#1a365d]">持续校准</span>
                    <span className="text-[14px] text-[#45648e] shrink-0">主动更新 · 及时调整</span>
                  </div>
                  <div className="space-y-4">
                    {iterationStages.slice(2, 4).map((stage) => (
                      <div key={stage.index} className="grid grid-cols-[24px_minmax(0,1fr)] gap-x-2 gap-y-1 items-baseline">
                        <span className="text-[14px] font-semibold text-[#1a365d] tabular-nums">
                          {stage.index}
                        </span>
                        <div className="flex flex-wrap items-baseline justify-between gap-x-2 gap-y-0.5">
                          <span
                            className={`text-[15px] font-semibold ${
                              stage.isFocus ? "text-[#1a365d]" : "text-[#141413]"
                            }`}
                          >
                            {stage.title}
                          </span>
                          <span className="text-[14px] text-[#52504c] shrink-0">{stage.summary}</span>
                        </div>
                        <p className="col-start-2 text-[15px] text-[#2b2a27] leading-[1.72]">
                          {highlightNumbers(stage.detail)}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <p className="mt-auto pt-4 border-t border-[#e5e1d8] text-[15px] font-medium text-[#141413] leading-[1.7]">
                {highlightNumbers("[[专人定期复盘更新]]，防止策略长期不动。")}
              </p>
            </div>

            {/* ==================== 第 2 列：02 新型风险 ==================== */}
            <div className="bg-[#faf9f6] border-t border-t-[#262523] border-b border-b-[#e5e1d8] px-5 py-6 sm:px-6 sm:py-7 flex flex-col gap-6">
              <div className="flex flex-wrap items-baseline justify-between gap-2 pb-3.5 border-b border-[#e5e1d8]">
                <h6 className="flex items-baseline gap-2 min-w-0">
                  <span className="text-[14px] font-semibold tracking-[0.04em] text-[#66635e] leading-none shrink-0">
                    02
                  </span>
                  <span className="text-[18px] sm:text-[19px] font-bold text-[#141413] tracking-[-0.01em]">
                    新型风险
                  </span>
                </h6>
                <span className="text-[14px] font-medium text-[#52504c] shrink-0">
                  AI 风险
                </span>
              </div>

              <div className="flex-1 flex flex-col lg:grid lg:grid-rows-2 divide-y divide-[#e5e1d8]">
                {emergingAiRisks.map((risk, idx) => {
                  const isSecond = idx === 1;
                  const startNum = idx * 2;
                  const rows = [
                    {
                      num: `0${startNum + 1}`,
                      subTitle: "风险特征",
                      text: risk.riskFeature,
                    },
                    {
                      num: `0${startNum + 2}`,
                      subTitle: "应对方向",
                      text: risk.defenseGoal,
                    },
                  ];
                  return (
                    <div
                      key={risk.code}
                      className={`${idx === 0 ? "pb-5" : "pt-5 pb-1"} space-y-3.5`}
                    >
                      <div className="flex items-baseline justify-between gap-2">
                        <span
                          className={`text-[16px] font-bold ${
                            isSecond ? "text-[#1a365d]" : "text-[#141413]"
                          }`}
                        >
                          {risk.title}
                        </span>
                        <span
                          className={`text-[14px] shrink-0 ${
                            isSecond ? "text-[#45648e]" : "text-[#66635e]"
                          }`}
                        >
                          重点观察
                        </span>
                      </div>

                      <div className="space-y-4">
                        {rows.map((row) => (
                          <div
                            key={row.num}
                            className="grid grid-cols-[24px_minmax(0,1fr)] gap-x-2 gap-y-1 items-baseline"
                          >
                            <span
                              className={`text-[14px] font-semibold tabular-nums ${
                                isSecond ? "text-[#1a365d]" : "text-[#66635e]"
                              }`}
                            >
                              {row.num}
                            </span>
                            <span className="text-[15px] font-semibold text-[#141413]">
                              {row.subTitle}
                            </span>
                            <p className="col-start-2 text-[15px] text-[#2b2a27] leading-[1.72]">
                              {highlightNumbers(row.text)}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>

              <p className="mt-auto pt-4 border-t border-[#e5e1d8] text-[15px] font-medium text-[#141413] leading-[1.7]">
                {highlightNumbers("[[新型风险持续出现]]，防线更新不能停。")}
              </p>
            </div>

            {/* ==================== 第 3 列：03 安全保障 ==================== */}
            <div className="bg-[#faf9f6] border-t border-t-[#262523] border-b border-b-[#e5e1d8] px-5 py-6 sm:px-6 sm:py-7 flex flex-col gap-6">
              <div className="flex flex-wrap items-baseline justify-between gap-2 pb-3.5 border-b border-[#e5e1d8]">
                <h6 className="flex items-baseline gap-2 min-w-0">
                  <span className="text-[14px] font-semibold tracking-[0.04em] text-[#66635e] leading-none shrink-0">
                    03
                  </span>
                  <span className="text-[18px] sm:text-[19px] font-bold text-[#141413] tracking-[-0.01em]">
                    安全保障
                  </span>
                </h6>
                <span className="text-[14px] font-medium text-[#52504c] shrink-0">
                  规则保密
                </span>
              </div>

              <div className="flex-1 flex flex-col lg:grid lg:grid-rows-2 divide-y divide-[#e5e1d8]">
                {/* 上层：严控保密 */}
                <div className="pb-5 space-y-3.5">
                  <div className="flex items-baseline justify-between gap-2">
                    <span className="text-[16px] font-bold text-[#141413]">严控保密</span>
                    <span className="text-[14px] text-[#66635e] shrink-0">限知晓范围 · 分段管控</span>
                  </div>
                  <div className="space-y-4">
                    {confidentialityNotes
                      .filter((item) => item.group === "规则保密")
                      .map((item) => (
                        <div key={item.id} className="grid grid-cols-[24px_minmax(0,1fr)] gap-x-2 gap-y-1 items-baseline">
                          <span className="text-[14px] font-semibold text-[#66635e] tabular-nums">
                            {item.id}
                          </span>
                          <span className="text-[15px] font-semibold text-[#141413]">
                            {item.title}
                          </span>
                          <p className="col-start-2 text-[15px] text-[#2b2a27] leading-[1.72]">
                            {highlightNumbers(item.desc)}
                          </p>
                        </div>
                      ))}
                  </div>
                </div>

                {/* 下层：动态更新 */}
                <div className="pt-5 pb-1 space-y-3.5">
                  <div className="flex items-baseline justify-between gap-2">
                    <span className="text-[16px] font-bold text-[#1a365d]">动态更新</span>
                    <span className="text-[14px] text-[#45648e] shrink-0">动态微调 · 跟进新手法</span>
                  </div>
                  <div className="space-y-4">
                    {confidentialityNotes
                      .filter((item) => item.group === "动态更新")
                      .map((item) => (
                        <div key={item.id} className="grid grid-cols-[24px_minmax(0,1fr)] gap-x-2 gap-y-1 items-baseline">
                          <span className="text-[14px] font-semibold text-[#1a365d] tabular-nums">
                            {item.id}
                          </span>
                          <span className="text-[15px] font-semibold text-[#141413]">
                            {item.title}
                          </span>
                          <p className="col-start-2 text-[15px] text-[#2b2a27] leading-[1.72]">
                            {highlightNumbers(item.desc)}
                          </p>
                        </div>
                      ))}
                  </div>
                </div>
              </div>

              <p className="mt-auto pt-4 border-t border-[#e5e1d8] text-[15px] font-medium text-[#141413] leading-[1.7]">
                {highlightNumbers("规则一边[[持续更新]]，一边[[严控知晓范围]]。")}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
