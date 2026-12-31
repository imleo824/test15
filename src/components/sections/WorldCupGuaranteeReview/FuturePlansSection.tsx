import React from "react";
import {
  ReportBubbleList,
  ReportSectionHeader,
  ReportSubsectionHeader,
  SectionTrail,
} from "../../ReportSections";
import { highlightNumbers, FUTURE_PLAN_NODES } from "./utils";
import {
  HEADCOUNT,
  PER_CAPITA_ORDERS,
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
    columnBg: "bg-[#1a365d]/[0.025]",
    columnBorder: "border-[#ebe8e1]",
    headerText: "text-[#52504c]",
    dotBg: "bg-[#1a365d]/55",
    lineBorder: "border-[#1a365d]/25",
  },
  {
    columnBg: "bg-[#1a365d]/[0.055]",
    columnBorder: "border-[#d6dde8]",
    headerText: "text-[#1a365d]",
    dotBg: "bg-[#1a365d]/80",
    lineBorder: "border-[#1a365d]/45",
  },
  {
    columnBg: "bg-[#1a365d]/[0.095]",
    columnBorder: "border-[#d6dde8]",
    headerText: "text-[#1a365d]",
    dotBg: "bg-[#1a365d]",
    lineBorder: "border-[#1a365d]/60",
  },
  {
    columnBg: "bg-[#1a365d]/[0.135]",
    columnBorder: "border-[#1a365d]/30",
    headerText: "text-[#1a365d]",
    dotBg: "bg-[#1a365d]",
    lineBorder: "border-[#1a365d]/75",
  },
] as const;

const getQuarterTone = (idx: number) =>
  QUARTER_PROGRESSIVE_STYLES[Math.min(idx, QUARTER_PROGRESSIVE_STYLES.length - 1)];

const committedTracks: CommittedTrack[] = [
  {
    index: "01",
    name: "会员云盾",
    dimensions: ["人效", "时长", "质量"],
    actions: [
      { label: "云盾报告", detail: "统一审单标准并拓展[[全平台风险评估]]" },
      { label: "风险策略", detail: "持续迭代策略，[[提升识别精准度]]" },
    ],
    baselinePct: 67,
    milestones: [
      { quarter: "27 Q1", metricPct: 70, deltaLabel: "较 Q4 +3 百分点", text: "系统直出占比" },
      { quarter: "27 Q2", metricPct: 75, deltaLabel: "环比 +5 百分点", text: "系统直出占比" },
      { quarter: "27 Q3", metricPct: 80, deltaLabel: "环比 +5 百分点", text: "系统直出占比" },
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
      { label: "更多角色", detail: "「[[绑定关系]]」推至全站并扩面多部门" },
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
  summary: string;
  detail: string;
  isFocus?: boolean;
}

const iterationStages: LoopStage[] = [
  {
    index: "01",
    title: "外部变化",
    summary: "新玩法与新工具出现",
    detail: "[[新游戏、新人员、新技术、新政策]]不断变化，带来新的套利手法。",
  },
  {
    index: "02",
    title: "规则滞后",
    summary: "防御慢于新手法",
    detail: "规则基于已知样本制定，面对新手法总有[[识别窗口期]]，旧阈值会慢慢失效。",
  },
  {
    index: "03",
    title: "高频更新",
    summary: "纳入每周固定节奏",
    detail: "按周[[抽样复盘、回流样本与调整参数]]，保持识别率和响应速度。",
    isFocus: true,
  },
  {
    index: "04",
    title: "防线重构",
    summary: "堵住当轮并看下一步",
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
    defenseGoal: "围绕局内耗时、押注节奏与异常高胜率路径，建立[[行为时序识别]]与复核机制。",
  },
  {
    code: "02",
    title: "AI 直接接管电脑操作",
    riskFeature: "如 [[OpenAI Skydive]] 实时看屏操控键鼠，行为近真人、传统脚本检测易失效。",
    defenseGoal: "研究针对[[接管式操作]]的行为序列识别与反制思路。",
  },
];

const confidentialityNotes = [
  {
    id: "01",
    group: "规则保密",
    title: "最小范围知晓",
    desc: "规则严控知晓范围，[[禁止外传]]并存档。",
  },
  {
    id: "02",
    group: "规则保密",
    title: "四段权限隔离",
    desc: "规则与权重分值分段管控，[[单人无法掌握全貌]]。",
  },
  {
    id: "03",
    group: "动态更新",
    title: "参数每周微调",
    desc: "对照每周复盘结论，[[动态微调参数]]。",
  },
  {
    id: "04",
    group: "动态更新",
    title: "规则动态更新",
    desc: "跟踪新型套利手法，按周[[迭代更新规则]]。",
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
}

interface TargetDimensionBlock {
  index: string;
  title: string;
  statusLabel: string;
  metrics: TargetLedgerRow[];
}

const fmtComma = (n: number) => n.toLocaleString("en-US");

const targetDimensions: TargetDimensionBlock[] = [
  {
    index: "01",
    title: "人效",
    statusLabel: "向好",
    metrics: [
      {
        metricName: "在职人数",
        unit: "人",
        base26Q4Value: String(HEADCOUNT.q4),
        q1Value: "312",
        q2Value: "267",
        q3Value: "223",
        q4Value: "178",
        deltaValue: "-178",
        changeValue: "-50.0%",
        values: [HEADCOUNT.q4, 312, 267, 223, 178],
        goodWhen: "down",
      },
      {
        metricName: "人均单量",
        unit: "单",
        base26Q4Value: fmtComma(PER_CAPITA_ORDERS.q4),
        q1Value: fmtComma(15439),
        q2Value: fmtComma(17154),
        q3Value: fmtComma(18870),
        q4Value: fmtComma(20585),
        deltaValue: "+6,862",
        changeValue: "+50.0%",
        values: [PER_CAPITA_ORDERS.q4, 15439, 17154, 18870, 20585],
        goodWhen: "up",
      },
    ],
  },
  {
    index: "02",
    title: "时长",
    statusLabel: "向好",
    metrics: [
      {
        metricName: "单均时长",
        unit: "分",
        base26Q4Value: TIMING_METRICS.overallQ4.toFixed(2),
        q1Value: "2.74",
        q2Value: "2.52",
        q3Value: "2.29",
        q4Value: "2.07",
        deltaValue: "-0.89",
        changeValue: "-30.0%",
        values: [TIMING_METRICS.overallQ4, 2.74, 2.52, 2.29, 2.07],
        goodWhen: "down",
      },
      {
        metricName: "人工均长",
        unit: "分",
        base26Q4Value: TIMING_METRICS.manualQ4.toFixed(2),
        q1Value: "< 10",
        q2Value: "< 10",
        q3Value: "< 10",
        q4Value: "< 10",
        deltaValue: "—",
        changeValue: "< 10",
        values: [TIMING_METRICS.manualQ4, TIMING_METRICS.manualQ4, TIMING_METRICS.manualQ4, TIMING_METRICS.manualQ4, TIMING_METRICS.manualQ4],
        goodWhen: "down",
        sparklineTitle: `人工均长：26 Q4 ${TIMING_METRICS.manualQ4.toFixed(2)} 分 → 27 Q1–Q4 控制在 10 分以内`,
      },
    ],
  },
  {
    index: "03",
    title: "质量",
    statusLabel: "向好",
    metrics: [
      {
        metricName: "差错比例",
        unit: "%",
        base26Q4Value: QUALITY_METRICS.rateQ4.toFixed(3),
        q1Value: "0.290",
        q2Value: "0.244",
        q3Value: "0.197",
        q4Value: "0.150",
        deltaValue: "-0.187%",
        changeValue: "-55.5%",
        values: [QUALITY_METRICS.rateQ4, 0.29, 0.244, 0.197, 0.15],
        goodWhen: "down",
      },
      {
        metricName: "差错金额",
        unit: "bw/季",
        base26Q4Value: QUALITY_METRICS.amountQ4.toFixed(2),
        q1Value: "6.83",
        q2Value: "5.55",
        q3Value: "4.28",
        q4Value: "3.00",
        deltaValue: "-5.10",
        changeValue: "-63.0%",
        values: [QUALITY_METRICS.amountQ4, 6.83, 5.55, 4.28, 3.0],
        goodWhen: "down",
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
        className="ml-1 inline-block w-[0.9em] text-center text-[13px] font-semibold leading-none text-[#66635e]"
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
      className={`ml-1 inline-block w-[0.9em] text-center text-[13px] font-semibold leading-none ${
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
      {points.slice(1, 4).map((p, idx) => (
        <circle
          key={idx}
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
      {/* 5.1 近期目标：对齐 0.2 目标完成情况格式（3 维度 6 指标，26 Q4 为基线，27 Q1–Q4 季季向好） */}
      <div id="section-5.1" className="report-module-stack scroll-mt-18">
        <ReportSectionHeader
          title="5.1 近期目标"
          rightContent={<SectionTrail nodes={FUTURE_PLAN_NODES} currentIndex={0} />}
        />

        <div className="report-thesis-rule space-y-3">
          <p className="text-[15.5px] sm:text-[17px] text-[#262523] leading-[1.72] font-normal">
            {highlightNumbers("以 [[26 Q4]] 期末实绩为基线，27 年末围绕三个维度逐季向好：")}
          </p>
          <ReportBubbleList
            labelWidthClass="sm:grid-cols-[120px_minmax(0,1fr)]"
            items={[
              {
                code: "01",
                label: "降本增效",
                tone: "accent",
                content: highlightNumbers(
                  "减人数提效率 [[50%]] —— 在职压降至 [[178 人]]，人均单量升至 [[20,585 单]]。"
                ),
              },
              {
                code: "02",
                label: "审核时长",
                tone: "accent",
                content: highlightNumbers(
                  "单均时长压降 [[30.0%]]（降至 [[2.07 分]]），人工均长控制在 [[10 分钟以内]]。"
                ),
              },
              {
                code: "03",
                label: "审核质量",
                tone: "accent",
                content: highlightNumbers(
                  "差错比例压降 [[55.5%]]（降至 [[0.150%]]），差错金额压降 [[63.0%]]（降至 [[100 w/月]] / 3.00 bw/季）。"
                ),
              },
            ]}
          />
        </div>

        <div className="report-exhibit-band space-y-2.5">
          <div className="report-table-hint flex items-center justify-end text-[13px] text-[#66635e] lg:hidden print:hidden">
            ← 左右滑动查看完整明细 →
          </div>
          <div className="report-table-frame overflow-x-auto border-t border-t-[#141413] border-b border-b-[#141413]">
            <table className="w-full min-w-[960px] border-collapse tabular-nums bg-[#fcfcfb] text-[15px]">
              <thead>
                <tr className="border-b border-[#141413] text-[13px] tracking-wide">
                  <th className="report-sticky-col py-2.5 pl-0 pr-3 text-left align-bottom font-semibold text-[#52504c] w-[10%]">
                    维度
                  </th>
                  <th className="py-2.5 px-3 text-left align-bottom font-semibold text-[#52504c] w-[14.5%]">
                    指标名称
                  </th>
                  <th className="border-l border-l-[#ebe8e1] py-2.5 pl-4 pr-3 text-center align-bottom font-semibold text-[#1a365d] w-[13.5%]">
                    <span>走势</span>
                    <span className="block text-[13px] font-medium text-[#66635e] leading-tight mt-0.5">
                      26 Q4 → 27 Q4
                    </span>
                  </th>
                  <th className="py-2.5 px-3 text-right align-bottom font-semibold text-[#1a365d] w-[9.5%]">
                    <span>绝对变化</span>
                    <span className="block text-[13px] font-medium text-[#66635e] leading-tight mt-0.5">
                      差值 / 百分点
                    </span>
                  </th>
                  <th className="py-2.5 px-3 text-right align-bottom font-semibold text-[#1a365d] w-[8.5%]">
                    <span>相对幅度</span>
                    <span className="block text-[13px] font-medium text-[#66635e] leading-tight mt-0.5">
                      %
                    </span>
                  </th>
                  <th className="border-l border-l-[#ebe8e1] py-2.5 pl-4 pr-3 text-right align-bottom font-semibold text-[#52504c] w-[9%]">
                    <span>26 Q4</span>
                    <span className="block text-[13px] font-medium text-[#66635e] leading-tight mt-0.5">
                      基线
                    </span>
                  </th>
                  <th className="py-2.5 px-2.5 text-right align-bottom font-semibold text-[#52504c] w-[8.75%]">
                    <span>27 Q1</span>
                    <span className="block text-[13px] font-medium text-[#66635e] leading-tight mt-0.5">
                      季度目标
                    </span>
                  </th>
                  <th className="py-2.5 px-2.5 text-right align-bottom font-semibold text-[#52504c] w-[8.75%]">
                    <span>27 Q2</span>
                    <span className="block text-[13px] font-medium text-[#66635e] leading-tight mt-0.5">
                      季度目标
                    </span>
                  </th>
                  <th className="py-2.5 px-2.5 text-right align-bottom font-semibold text-[#52504c] w-[8.75%]">
                    <span>27 Q3</span>
                    <span className="block text-[13px] font-medium text-[#66635e] leading-tight mt-0.5">
                      季度目标
                    </span>
                  </th>
                  <th className="py-2.5 pl-2.5 pr-0 text-right align-bottom font-semibold text-[#1a365d] w-[8.75%]">
                    <span className="inline-flex items-center justify-end gap-1.5">
                      <span
                        className="inline-block w-2.5 h-2.5 bg-[#fcfcfb] border-[1.5px] border-dashed border-[#1a365d] shrink-0"
                        aria-hidden="true"
                      />
                      <span>27 Q4</span>
                    </span>
                    <span className="block text-[13px] font-medium text-[#1a365d] leading-tight mt-0.5">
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
                      const rowBorder = isLastInDim && dIdx < targetDimensions.length - 1
                        ? "border-b border-[#d6d3cc]"
                        : !isLastInDim
                          ? "border-b border-[#eeebe4]"
                          : "";
                      const isAnnualUp = m.deltaValue.startsWith("+");
                      const isAnnualGood = m.goodWhen === "up" ? isAnnualUp : !isAnnualUp;
                      return (
                        <tr key={`${dim.index}-${m.metricName}`} className={rowBorder}>
                          {isFirstInDim && (
                            <td
                              rowSpan={dim.metrics.length}
                              className="report-sticky-col py-4 pl-0 pr-3 align-top text-left font-bold text-[#141413] whitespace-nowrap"
                            >
                              <div className="grid grid-cols-[20px_auto] gap-x-1.5 items-baseline">
                                <span className="text-[#1a365d] text-[13px] font-semibold tabular-nums">
                                  {dim.index}
                                </span>
                                <span>{dim.title}</span>
                                <span className="col-start-2 mt-1.5 inline-flex items-center gap-1 text-[13px] font-semibold tracking-[0.04em] text-[#1a365d] leading-tight">
                                  <svg
                                    viewBox="0 0 12 12"
                                    className="w-2.5 h-2.5 shrink-0"
                                    fill="none"
                                    aria-hidden="true"
                                  >
                                    <polyline
                                      points="2.2,6.4 4.9,9 9.8,3.2"
                                      stroke="currentColor"
                                      strokeWidth="1.75"
                                      strokeLinecap="square"
                                      strokeLinejoin="miter"
                                    />
                                  </svg>
                                  <span>{dim.statusLabel}</span>
                                </span>
                              </div>
                            </td>
                          )}
                          <td className="py-4 px-3 text-left text-[#262523] font-medium whitespace-nowrap">
                            <span>{m.metricName}</span>
                            <span className="ml-1.5 text-[13px] font-normal text-[#66635e]">
                              （{m.unit}）
                            </span>
                          </td>
                          <td className="border-l border-l-[#ebe8e1] py-3 pl-4 pr-3 text-center whitespace-nowrap">
                            <PlanTrendSparkline
                              values={m.values}
                              goodWhen={m.goodWhen}
                              metricName={m.metricName}
                              titleOverride={m.sparklineTitle}
                            />
                          </td>
                          <td className="py-4 px-3 text-right text-[#141413] font-semibold text-[15.5px] whitespace-nowrap">
                            {m.deltaValue}
                          </td>
                          <td
                            className={`py-4 px-3 text-right font-bold text-[16px] whitespace-nowrap ${
                              isAnnualGood ? "text-[#1a365d]" : "text-[#52504c]"
                            }`}
                          >
                            {m.changeValue}
                          </td>
                          <td className="border-l border-l-[#ebe8e1] py-4 pl-4 pr-3 text-right text-[#52504c] whitespace-nowrap">
                            {m.base26Q4Value}
                          </td>
                          <td className="py-4 px-2.5 text-right text-[#52504c] whitespace-nowrap">
                            <span>{m.q1Value}</span>
                            <PlanQoqArrow
                              prev={m.values[0]}
                              curr={m.values[1]}
                              goodWhen={m.goodWhen}
                              prevLabel="26 Q4"
                            />
                          </td>
                          <td className="py-4 px-2.5 text-right text-[#52504c] whitespace-nowrap">
                            <span>{m.q2Value}</span>
                            <PlanQoqArrow
                              prev={m.values[1]}
                              curr={m.values[2]}
                              goodWhen={m.goodWhen}
                              prevLabel="27 Q1"
                            />
                          </td>
                          <td className="py-4 px-2.5 text-right text-[#52504c] whitespace-nowrap">
                            <span>{m.q3Value}</span>
                            <PlanQoqArrow
                              prev={m.values[2]}
                              curr={m.values[3]}
                              goodWhen={m.goodWhen}
                              prevLabel="27 Q2"
                            />
                          </td>
                          <td className="py-4 pl-2.5 pr-0 text-right font-semibold text-[#141413] whitespace-nowrap">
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

        {/* 三条推进主线：共享时间轴季度路线图矩阵（消除重复季度标签与双层嵌套） */}
        <div className="report-module-stack tabular-nums">
          <ReportSubsectionHeader
            title="三条推进主线（27 Q1–Q3 阶段排期）"
            rightContent={
              <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-[13px] font-medium text-[#52504c]">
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

          <div className="report-exhibit-band border-t border-t-[#141413] border-b border-b-[#141413] bg-[#fcfcfb]">
            {/* 桌面端共享表头（单次声明季度坐标） */}
            <div className="hidden lg:grid lg:grid-cols-[minmax(0,35%)_repeat(3,minmax(0,1fr))] border-b border-[#141413] text-[13px] tracking-[0.02em]">
              <div className="py-2.5 pr-6 font-semibold text-[#52504c]">
                主线与手段
              </div>
              {QUARTER_COLUMNS.map((q, qIdx) => {
                const tone = getQuarterTone(qIdx);
                return (
                  <div
                    key={q}
                    className={`py-2.5 px-4 flex items-baseline justify-between border-l font-bold transition-colors ${tone.columnBg} ${tone.columnBorder} ${tone.headerText}`}
                  >
                    <span>{q}</span>
                    {qIdx < QUARTER_COLUMNS.length - 1 && (
                      <span className="text-[13px] font-normal text-[#66635e]" aria-hidden="true">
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
                const isLastTrack = track.index === "03";
                return (
                  <article
                    key={`roadmap-${track.index}`}
                    className="grid grid-cols-1 lg:grid-cols-[minmax(0,35%)_repeat(3,minmax(0,1fr))] items-stretch"
                  >
                    {/* 首列：主线定位、目标与关键抓手 */}
                    <div className="py-6 lg:pr-6 flex flex-col justify-between gap-3">
                      <div className="space-y-3">
                        <div className="flex items-baseline justify-between gap-3">
                          <h5 className="text-[17px] font-bold text-[#141413] tracking-tight whitespace-nowrap">
                            <span
                              className={`text-[13px] font-semibold mr-2 ${
                                isLastTrack ? "text-[#52504c]" : "text-[#1a365d]"
                              }`}
                            >
                              {track.index}
                            </span>
                            {track.name}
                          </h5>
                          <span className="text-[13px] font-medium text-[#52504c] whitespace-nowrap">
                            {track.dimensions.join(" · ")}
                          </span>
                        </div>

                        <dl className="space-y-1.5 text-[13.5px] leading-[1.55]">
                          {track.actions.map((action) => (
                            <div
                              key={action.label}
                              className="grid grid-cols-[60px_minmax(0,1fr)] gap-x-2 items-baseline"
                            >
                              <dt className="font-semibold text-[#141413] whitespace-nowrap">
                                {action.label}
                              </dt>
                              <dd className="text-[#262523]">
                                {highlightNumbers(action.detail)}
                              </dd>
                            </div>
                          ))}
                        </dl>
                      </div>

                      {track.goalNote && (
                        <p className="text-[13px] text-[#66635e] leading-[1.55]">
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
                          className={`relative border-t lg:border-t-0 lg:border-l px-3.5 py-4 lg:py-6 lg:px-4 flex flex-col justify-start ${tone.columnBg} ${tone.columnBorder}`}
                        >
                          {/* 桌面端统一时间轨锚点 + 水平连接线 */}
                          <div className="hidden lg:flex items-center mb-4 h-3" aria-hidden="true">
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
                            <span className={`text-[13px] font-semibold ${tone.headerText}`}>
                              {m.quarter}
                            </span>
                            {isConditional && (
                              <span className="text-[13px] text-[#52504c]">· 条件启动</span>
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
                                <span className="text-[13px] font-medium text-[#52504c] whitespace-nowrap">
                                  {m.deltaLabel}
                                </span>
                              </div>
                              <p className="text-[13px] text-[#52504c] leading-[1.45]">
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
                                  className="absolute -top-[3px] -bottom-[3px] w-[1px] bg-[#141413]"
                                  style={{ left: `${baseline}%` }}
                                />
                              </div>
                              <div className="flex items-center justify-between text-[13px] text-[#66635e] leading-none pt-0.5">
                                <span>基线 {baseline}%</span>
                                <span className="font-medium text-[#1a365d]">+{gainPct}%</span>
                              </div>
                            </div>
                          ) : (
                            /* 定性阶段节点（Track 02 / 03） */
                            <div className="space-y-1.5">
                              <div className="flex flex-wrap items-baseline justify-between gap-x-2 gap-y-0.5">
                                <span
                                  className={`text-[15.5px] font-bold leading-snug ${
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
                                  <span className="hidden lg:inline text-[13px] font-medium text-[#52504c]">
                                    条件启动
                                  </span>
                                )}
                              </div>
                              <p
                                className={`text-[13.5px] leading-[1.6] ${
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

        {/* 攻防演进闭环：顶部同级展板标题 + 左侧 SVG 周期示意 + 中列四步迭代节奏 + 右列新型风险例证 */}
        <div className="report-exhibit-band flex flex-col border-t border-t-[#141413] border-b border-b-[#141413] pt-5 sm:pt-6 bg-[#fcfcfb] tabular-nums">
          <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2 pb-2.5 border-b border-[#ebe8e1]">
            <h5 className="report-exhibit-title">
              框架搭好不代表可以停下来：防御总是慢于新手法，必须按周更新并严控规则保密。
            </h5>
            <span className="text-[13px] font-semibold text-[#1a365d] shrink-0">
              持续更新 · 严控保密
            </span>
          </div>

          <div className="py-5 sm:py-6 grid grid-cols-1 lg:grid-cols-3 lg:grid-rows-[auto_1fr_1fr_auto] gap-y-3.5 lg:gap-x-5 items-stretch">
            {/* ==================== 第 1 列：01 持续迭代 ==================== */}
            {/* 列头 */}
            <div className="order-1 lg:col-start-1 lg:row-start-1 flex items-baseline justify-between gap-2 pb-2.5 border-b border-[#d6d3cc]">
              <h6 className="flex items-baseline gap-2 min-w-0 text-[14px] font-bold text-[#141413] tracking-tight">
                <span className="text-[13px] font-semibold text-[#1a365d] tabular-nums shrink-0">01</span>
                <span>持续迭代</span>
              </h6>
              <span className="text-[13px] text-[#66635e] shrink-0">
                按周迭代
              </span>
            </div>

            {/* 上层卡片：外部触发与规则滞后 */}
            <div className="order-2 lg:col-start-1 lg:row-start-2 bg-[#f5f3ef] border border-[#d6d3cc] border-t-2 border-t-[#52504c] p-4 flex flex-col gap-3 min-w-0">
              <div className="flex items-baseline justify-between gap-2 pb-2 border-b border-[#ebe8e1]">
                <span className="text-[14px] font-bold text-[#141413] leading-snug">
                  滞后规律
                </span>
                <span className="text-[13px] font-medium text-[#66635e] shrink-0">
                  外部变化 · 总是慢半拍
                </span>
              </div>
              <div className="flex-1 flex flex-col justify-between divide-y divide-[#ebe8e1]">
                {iterationStages.slice(0, 2).map((stage) => (
                  <div key={stage.index} className="py-2.5 first:pt-0 last:pb-0 space-y-1">
                    <div className="flex items-baseline justify-between gap-2">
                      <div className="flex items-baseline gap-2 min-w-0">
                        <span className="text-[13px] font-semibold text-[#52504c] tabular-nums shrink-0">
                          {stage.index}
                        </span>
                        <span className="text-[13.5px] font-semibold text-[#141413] leading-snug">
                          {stage.title}
                        </span>
                      </div>
                      <span className="text-[13px] text-[#66635e] shrink-0">
                        {stage.summary}
                      </span>
                    </div>
                    <p className="text-[13px] text-[#262523] leading-[1.6] pl-[22px]">
                      {highlightNumbers(stage.detail)}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* 下层卡片：高频更新与防线重构 */}
            <div className="order-3 lg:col-start-1 lg:row-start-3 bg-[#f6f8fb] border border-[#d6dde8] border-t-2 border-t-[#1a365d] p-4 flex flex-col gap-3 min-w-0">
              <div className="flex items-baseline justify-between gap-2 pb-2 border-b border-[#d6dde8]">
                <span className="text-[14px] font-bold text-[#1a365d] leading-snug">
                  每周校准
                </span>
                <span className="text-[13px] font-medium text-[#52504c] shrink-0">
                  主动更新 · 及时调整
                </span>
              </div>
              <div className="flex-1 flex flex-col justify-between divide-y divide-[#d6dde8]/70">
                {iterationStages.slice(2, 4).map((stage) => (
                  <div key={stage.index} className="py-2.5 first:pt-0 last:pb-0 space-y-1">
                    <div className="flex items-baseline justify-between gap-2">
                      <div className="flex items-baseline gap-2 min-w-0">
                        <span className="text-[13px] font-semibold text-[#1a365d] tabular-nums shrink-0">
                          {stage.index}
                        </span>
                        <span
                          className={`text-[13.5px] font-semibold leading-snug ${
                            stage.isFocus ? "text-[#1a365d]" : "text-[#141413]"
                          }`}
                        >
                          {stage.title}
                        </span>
                      </div>
                      <span className="text-[13px] text-[#52504c] shrink-0">
                        {stage.summary}
                      </span>
                    </div>
                    <p className="text-[13px] text-[#262523] leading-[1.6] pl-[22px]">
                      {highlightNumbers(stage.detail)}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* 底部收束 */}
            <p className="order-4 lg:col-start-1 lg:row-start-4 pt-3 pb-4 lg:pb-0 border-t border-[#eeebe4] text-[13px] text-[#52504c] leading-[1.58]">
              {highlightNumbers("[[专人按周复盘更新]]，防止策略长期不动。")}
            </p>

            {/* ==================== 第 2 列：02 新型风险 ==================== */}
            {/* 列头 */}
            <div className="order-5 lg:col-start-2 lg:row-start-1 pt-2 lg:pt-0 flex items-baseline justify-between gap-2 pb-2.5 border-b border-[#d6d3cc]">
              <h6 className="flex items-baseline gap-2 min-w-0 text-[14px] font-bold text-[#141413] tracking-tight">
                <span className="text-[13px] font-semibold text-[#1a365d] tabular-nums shrink-0">02</span>
                <span>新型风险</span>
              </h6>
              <span className="text-[13px] text-[#66635e] shrink-0">
                AI 风险
              </span>
            </div>

            {/* 上层与下层卡片：两条 AI 风险例证（与左右列上下卡像素对齐） */}
            {emergingAiRisks.map((risk, idx) => (
              <div
                key={risk.code}
                className={`${
                  idx === 0
                    ? "order-6 lg:col-start-2 lg:row-start-2"
                    : "order-7 lg:col-start-2 lg:row-start-3"
                } bg-[#f5f3ef] border border-[#d6d3cc] border-t-2 border-t-[#52504c] p-4 flex flex-col gap-3 min-w-0`}
              >
                <div className="flex items-baseline justify-between gap-2 pb-2 border-b border-[#ebe8e1]">
                  <div className="flex items-baseline gap-2 min-w-0">
                    <span className="text-[13px] font-semibold text-[#1a365d] tabular-nums shrink-0">
                      {risk.code}
                    </span>
                    <span className="text-[14px] font-bold text-[#141413] leading-snug">
                      {risk.title}
                    </span>
                  </div>
                  <span className="text-[13px] font-medium text-[#66635e] shrink-0">
                    重点观察
                  </span>
                </div>

                <div className="flex-1 flex flex-col justify-between divide-y divide-[#ebe8e1] text-[13px] leading-[1.6]">
                  <div className="py-2.5 first:pt-0 grid grid-cols-[36px_minmax(0,1fr)] gap-x-2 items-baseline">
                    <span className="font-semibold text-[#52504c]">特征</span>
                    <p className="text-[#262523]">
                      {highlightNumbers(risk.riskFeature)}
                    </p>
                  </div>
                  <div className="py-2.5 last:pb-0 grid grid-cols-[36px_minmax(0,1fr)] gap-x-2 items-baseline">
                    <span className="font-semibold text-[#1a365d]">应对</span>
                    <p className="text-[#141413]">
                      {highlightNumbers(risk.defenseGoal)}
                    </p>
                  </div>
                </div>
              </div>
            ))}

            {/* 底部收束 */}
            <p className="order-8 lg:col-start-2 lg:row-start-4 pt-3 pb-4 lg:pb-0 border-t border-[#eeebe4] text-[13px] text-[#52504c] leading-[1.58]">
              {highlightNumbers("[[新型风险仍在不断涌现]]，防线更新不能停歇。")}
            </p>

            {/* ==================== 第 3 列：03 安全保障 ==================== */}
            {/* 列头 */}
            <div className="order-9 lg:col-start-3 lg:row-start-1 pt-2 lg:pt-0 flex items-baseline justify-between gap-2 pb-2.5 border-b border-[#d6d3cc]">
              <h6 className="flex items-baseline gap-2 min-w-0 text-[14px] font-bold text-[#141413] tracking-tight">
                <span className="text-[13px] font-semibold text-[#1a365d] tabular-nums shrink-0">03</span>
                <span>安全保障</span>
              </h6>
              <span className="text-[13px] text-[#66635e] shrink-0">
                规则保密
              </span>
            </div>

            {/* 上层卡片：严控保密 */}
            <div className="order-10 lg:col-start-3 lg:row-start-2 bg-[#f5f3ef] border border-[#d6d3cc] border-t-2 border-t-[#52504c] p-4 flex flex-col gap-3 min-w-0">
              <div className="flex items-baseline justify-between gap-2 pb-2 border-b border-[#ebe8e1]">
                <span className="text-[14px] font-bold text-[#141413] leading-snug">
                  严控保密
                </span>
                <span className="text-[13px] font-medium text-[#66635e] shrink-0">
                  限知晓范围 · 分段管控
                </span>
              </div>
              <div className="flex-1 flex flex-col justify-between divide-y divide-[#ebe8e1]">
                {confidentialityNotes
                  .filter((item) => item.group === "规则保密")
                  .map((item) => (
                    <div key={item.id} className="py-2.5 first:pt-0 last:pb-0 space-y-1">
                      <div className="flex items-baseline gap-2">
                        <span className="text-[13px] font-semibold text-[#52504c] tabular-nums shrink-0">
                          {item.id}
                        </span>
                        <span className="text-[13.5px] font-semibold text-[#141413] leading-snug">
                          {item.title}
                        </span>
                      </div>
                      <p className="text-[13px] text-[#262523] leading-[1.6] pl-[22px]">
                        {highlightNumbers(item.desc)}
                      </p>
                    </div>
                  ))}
              </div>
            </div>

            {/* 下层卡片：动态更新 */}
            <div className="order-11 lg:col-start-3 lg:row-start-3 bg-[#f6f8fb] border border-[#d6dde8] border-t-2 border-t-[#1a365d] p-4 flex flex-col gap-3 min-w-0">
              <div className="flex items-baseline justify-between gap-2 pb-2 border-b border-[#d6dde8]">
                <span className="text-[14px] font-bold text-[#1a365d] leading-snug">
                  动态更新
                </span>
                <span className="text-[13px] font-medium text-[#52504c] shrink-0">
                  按周微调 · 跟进新手法
                </span>
              </div>
              <div className="flex-1 flex flex-col justify-between divide-y divide-[#d6dde8]/70">
                {confidentialityNotes
                  .filter((item) => item.group === "动态更新")
                  .map((item) => (
                    <div key={item.id} className="py-2.5 first:pt-0 last:pb-0 space-y-1">
                      <div className="flex items-baseline gap-2">
                        <span className="text-[13px] font-semibold text-[#1a365d] tabular-nums shrink-0">
                          {item.id}
                        </span>
                        <span className="text-[13.5px] font-semibold text-[#141413] leading-snug">
                          {item.title}
                        </span>
                      </div>
                      <p className="text-[13px] text-[#262523] leading-[1.6] pl-[22px]">
                        {highlightNumbers(item.desc)}
                      </p>
                    </div>
                  ))}
              </div>
            </div>

            {/* 底部收束 */}
            <p className="order-12 lg:col-start-3 lg:row-start-4 pt-3 border-t border-[#eeebe4] text-[13px] text-[#52504c] leading-[1.58]">
              {highlightNumbers("规则一边[[按周更新]]，一边[[严控知晓范围]]。")}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
