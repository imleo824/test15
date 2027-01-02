import React from "react";
import { highlightNumbers, ANNUAL_SUMMARY_NODES } from "./utils";
import { ReportSectionHeader, SectionTrail } from "../../ReportSections";
import {
  HEADCOUNT,
  PER_CAPITA_ORDERS,
  TIMING_METRICS,
  QUALITY_METRICS,
  ASSETS,
} from "./reportMetrics";

interface MetricLedgerRow {
  metricName: string;
  unit: string;
  q1Value: string;
  q1SubLabel?: string;
  q2Value: string;
  q3Value: string;
  q3SubLabel?: string;
  q3LabelPos?: "above" | "below";
  q3LabelOffset?: number;
  q4Value: string;
  q4SubLabel?: string;
  changeValue: string;
  deltaValue: string;
  deltaSubLabel?: string;
  values: number[];
  goodWhen: "up" | "down";
}

interface DimensionBlock {
  index: string;
  title: string;
  statusLabel: string;
  metrics: MetricLedgerRow[];
}

const fmtComma = (n: number) => n.toLocaleString("en-US");

const dimensions: DimensionBlock[] = [
  {
    index: "01",
    title: "人效",
    statusLabel: "向好",
    metrics: [
      {
        metricName: "在职人数",
        unit: "人",
        q1Value: String(HEADCOUNT.q1),
        q1SubLabel: `25 Q4: ${HEADCOUNT.baseline25Q4}`,
        q2Value: String(HEADCOUNT.q2),
        q3Value: String(HEADCOUNT.q3),
        q4Value: String(HEADCOUNT.q4),
        q4SubLabel: "云盾",
        deltaValue: String(HEADCOUNT.netDelta),
        deltaSubLabel: "较 25 Q4",
        changeValue: HEADCOUNT.netPct,
        values: [HEADCOUNT.baseline25Q4, HEADCOUNT.q1, HEADCOUNT.q2, HEADCOUNT.q3, HEADCOUNT.q4],
        goodWhen: "down",
      },
      {
        metricName: "人均单量",
        unit: "单",
        q1Value: fmtComma(PER_CAPITA_ORDERS.q1),
        q1SubLabel: `25 Q4: ${fmtComma(PER_CAPITA_ORDERS.baseline25Q4)}`,
        q2Value: fmtComma(PER_CAPITA_ORDERS.q2),
        q3Value: fmtComma(PER_CAPITA_ORDERS.q3),
        q4Value: fmtComma(PER_CAPITA_ORDERS.q4),
        q4SubLabel: "云盾",
        deltaValue: PER_CAPITA_ORDERS.delta,
        deltaSubLabel: "较 25 Q4",
        changeValue: PER_CAPITA_ORDERS.pct,
        values: [
          PER_CAPITA_ORDERS.baseline25Q4,
          PER_CAPITA_ORDERS.q1,
          PER_CAPITA_ORDERS.q2,
          PER_CAPITA_ORDERS.q3,
          PER_CAPITA_ORDERS.q4,
        ],
        goodWhen: "up",
      },
    ],
  },
  {
    index: "02",
    title: "时长",
    statusLabel: "单均向好",
    metrics: [
      {
        metricName: "单均时长",
        unit: "分",
        q1Value: TIMING_METRICS.overallQ1.toFixed(2),
        q2Value: TIMING_METRICS.overallQ2.toFixed(2),
        q3Value: TIMING_METRICS.overallQ3.toFixed(2),
        q4Value: TIMING_METRICS.overallQ4.toFixed(2),
        q4SubLabel: "云盾",
        deltaValue: TIMING_METRICS.overallDelta,
        changeValue: TIMING_METRICS.overallPct,
        values: [
          TIMING_METRICS.overallQ1,
          TIMING_METRICS.overallQ2,
          TIMING_METRICS.overallQ3,
          TIMING_METRICS.overallQ4,
        ],
        goodWhen: "down",
      },
      {
        metricName: "人工均长",
        unit: "分",
        q1Value: TIMING_METRICS.manualQ1.toFixed(2),
        q2Value: TIMING_METRICS.manualQ2.toFixed(2),
        q3Value: TIMING_METRICS.manualQ3.toFixed(2),
        q4Value: TIMING_METRICS.manualQ4.toFixed(2),
        q4SubLabel: "云盾",
        deltaValue: TIMING_METRICS.manualDelta,
        changeValue: TIMING_METRICS.manualPct,
        values: [
          TIMING_METRICS.manualQ1,
          TIMING_METRICS.manualQ2,
          TIMING_METRICS.manualQ3,
          TIMING_METRICS.manualQ4,
        ],
        goodWhen: "down",
      },
    ],
  },
  {
    index: "03",
    title: "质量",
    statusLabel: "向好",
    metrics: [
      {
        metricName: "质检订单率",
        unit: "%",
        q1Value: QUALITY_METRICS.rateQ1.toFixed(3),
        q2Value: QUALITY_METRICS.rateQ2.toFixed(3),
        q3Value: QUALITY_METRICS.rateQ3.toFixed(3),
        q3SubLabel: "世界杯",
        q3LabelPos: "above",
        q4Value: QUALITY_METRICS.rateQ4.toFixed(3),
        q4SubLabel: "云盾",
        deltaValue: `${QUALITY_METRICS.rateDelta}%`,
        changeValue: QUALITY_METRICS.ratePct,
        values: [
          QUALITY_METRICS.rateQ1,
          QUALITY_METRICS.rateQ2,
          QUALITY_METRICS.rateQ3,
          QUALITY_METRICS.rateQ4,
        ],
        goodWhen: "down",
      },
      {
        metricName: "质检金额",
        unit: "bw",
        q1Value: QUALITY_METRICS.amountQ1.toFixed(2),
        q2Value: QUALITY_METRICS.amountQ2.toFixed(2),
        q3Value: QUALITY_METRICS.amountQ3.toFixed(2),
        q3SubLabel: "世界杯",
        q3LabelPos: "above",
        q4Value: QUALITY_METRICS.amountQ4.toFixed(2),
        q4SubLabel: "云盾",
        deltaValue: QUALITY_METRICS.amountDelta,
        changeValue: QUALITY_METRICS.amountPct,
        values: [
          QUALITY_METRICS.amountQ1,
          QUALITY_METRICS.amountQ2,
          QUALITY_METRICS.amountQ3,
          QUALITY_METRICS.amountQ4,
        ],
        goodWhen: "down",
      },
    ],
  },
  {
    index: "04",
    title: "资产",
    statusLabel: "向好",
    metrics: [
      {
        metricName: "流程规则",
        unit: "条",
        q1Value: String(ASSETS.rulesQ1),
        q2Value: "33",
        q3Value: "46",
        q4Value: String(ASSETS.rulesQ4),
        deltaValue: `+${ASSETS.rulesQ4 - ASSETS.rulesQ1}`,
        changeValue: "+147.6%",
        values: [ASSETS.rulesQ1, 33, 46, ASSETS.rulesQ4],
        goodWhen: "up",
      },
      {
        metricName: "风控参数",
        unit: "项",
        q1Value: String(ASSETS.paramsQ1),
        q2Value: "62",
        q3Value: "94",
        q4Value: String(ASSETS.paramsQ4),
        deltaValue: `+${ASSETS.paramsQ4 - ASSETS.paramsQ1}`,
        changeValue: "+170.0%",
        values: [ASSETS.paramsQ1, 62, 94, ASSETS.paramsQ4],
        goodWhen: "up",
      },
    ],
  },
];

const QoqArrow: React.FC<{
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

const TrendSparkline: React.FC<{
  values: number[];
  goodWhen: "up" | "down";
  metricName: string;
  q3Label?: string;
  q3LabelPos?: "above" | "below";
  q3LabelOffset?: number;
  q4Label?: string;
}> = ({ values, goodWhen, metricName, q3Label, q3LabelPos = "above", q3LabelOffset, q4Label }) => {
  const width = 124;
  const height = 46;
  const padX = 7;
  const padY = 6;
  const plotW = width - padX * 2;
  const plotH = height - padY * 2;
  const lastIdx = values.length - 1;
  const q3Idx = values.length === 5 ? 3 : 2;

  const isOverallUp = values[lastIdx] > values[0];
  const isOverallGood = goodWhen === "up" ? isOverallUp : !isOverallUp;

  const minVal = Math.min(...values);
  const maxVal = Math.max(...values);
  const rawSpan = maxVal - minVal || 1;
  // 统一采用对称上下留白比例，避免按指标方向人为放大或压缩视觉斜率
  const marginRatio = 0.22;
  const domainMin = minVal - rawSpan * marginRatio;
  const domainMax = maxVal + rawSpan * marginRatio;
  const domainSpan = domainMax - domainMin || 1;

  const points = values.map((v, i) => ({
    x: padX + (i / lastIdx) * plotW,
    y: padY + (1 - (v - domainMin) / domainSpan) * plotH,
    v,
  }));

  const baselineY = points[0].y;
  const linePath = points
    .map((p, i) => `${i === 0 ? "M" : "L"} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`)
    .join(" ");

  // 填充折线与基线虚线之间的差值区域，突出变动幅度
  const deltaAreaPath = `${linePath} L ${points[lastIdx].x.toFixed(1)} ${baselineY.toFixed(1)} L ${points[0].x.toFixed(1)} ${baselineY.toFixed(1)} Z`;

  const strokeColor = isOverallGood ? "#1a365d" : "#66635e";
  const fillColor = isOverallGood ? "rgba(26, 54, 93, 0.14)" : "rgba(102, 99, 94, 0.1)";
  const formatVal = (n: number) =>
    Number.isInteger(n) ? n.toLocaleString("en-US") : String(n);

  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      className="inline-block w-[124px] h-[46px] align-middle overflow-visible"
      role="img"
      aria-label={`${metricName} 走势`}
    >
      <title>
        {`${metricName}：${values.map((v) => formatVal(v)).join(" → ")}（纵轴区间 ${formatVal(Number(domainMin.toFixed(2)))}–${formatVal(Number(domainMax.toFixed(2)))}）`}
      </title>
      <line
        x1={padX}
        y1={padY}
        x2={width - padX}
        y2={padY}
        stroke="#ebe8e1"
        strokeWidth={1}
      />
      <line
        x1={padX}
        y1={height - padY}
        x2={width - padX}
        y2={height - padY}
        stroke="#ebe8e1"
        strokeWidth={1}
      />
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
        strokeWidth={2.25}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {points.slice(0, lastIdx).map((pt, idx) => (
        <circle
          key={`pt-${idx}`}
          cx={pt.x}
          cy={pt.y}
          r={idx === q3Idx ? 2.4 : 2.2}
          fill="#fcfcfb"
          stroke={idx === q3Idx && q3Label === "世界杯" ? "#52504c" : strokeColor}
          strokeWidth={idx === 0 || idx === q3Idx ? 1.6 : 1.5}
        />
      ))}
      {q3Label && (
        <text
          x={points[q3Idx].x}
          y={
            q3LabelPos === "below"
              ? points[q3Idx].y + (q3LabelOffset ?? 13)
              : points[q3Idx].y - (q3LabelOffset ?? 6.5)
          }
          textAnchor="middle"
          fill="#52504c"
          fontSize={13}
          fontWeight={600}
          fontFamily="var(--font-sans, sans-serif)"
          paintOrder="stroke fill"
          stroke="#fcfcfb"
          strokeWidth={2.5}
          strokeLinejoin="round"
        >
          {q3Label}
        </text>
      )}
      {q4Label && (
        <text
          x={points[lastIdx].x - 6}
          y={points[lastIdx].y + 3}
          textAnchor="end"
          fill="#1a365d"
          fontSize={13}
          fontWeight={600}
          fontFamily="var(--font-sans, sans-serif)"
          paintOrder="stroke fill"
          stroke="#fcfcfb"
          strokeWidth={2.5}
          strokeLinejoin="round"
        >
          {q4Label}
        </text>
      )}
      <circle
        cx={points[lastIdx].x}
        cy={points[lastIdx].y}
        r={3.5}
        fill={strokeColor}
      />
    </svg>
  );
};

interface ConceptWhyPoint {
  num: string;
  label: string;
  text: React.ReactNode;
}

interface ConceptShiftItem {
  index: string;
  anchorId: string;
  name: string;
  fromLabel: string;
  toLabel: string;
  problemTitle: string;
  whyPoints: ConceptWhyPoint[];
  nowPractice: string;
}

const coreConcepts: ConceptShiftItem[] = [
  {
    index: "01",
    anchorId: "section-0.1-concept-1",
    name: "从盯拦截，改为看质效",
    fromLabel: "盯拦截",
    toLabel: "每单质效",
    problemTitle: "以拦截为核心或压缩人工时长，[[指标失真且偏离目标]]。",
    whyPoints: [
      {
        num: "01",
        label: "拦截额不能代表好坏",
        text: (
          <>
            <strong className="font-semibold text-[#141413]">
              拦截额 =（提款 + 红利）× <span className="text-[#141413] font-bold underline decoration-[#52504c] underline-offset-4">套利规模↓</span> ×{" "}
              <span className="text-[#1a365d] font-bold underline decoration-[#1a365d] underline-offset-4">风控质量↑</span>
            </strong>
            ；{highlightNumbers("[[前两项不可控]]，而风控质量高，套利者应随之减少，[[单看拦截额易失真]]。")}
          </>
        ),
      },
      {
        num: "02",
        label: "拦截容易带偏动作",
        text: "唯拦截额易导向[[先放后拦、指标虚高]]与移分风险；质量到位，拦截自会下降。",
      },
      {
        num: "03",
        label: "时长要看整体",
        text: "不宜硬压人工时长，[[而应精审]]；靠[[系统直出]]拉低单均时长，体验同步提升。",
      },
    ],
    nowPractice:
      "不再只比拦截额和人工速度，改以[[质检订单率]]考核单笔质量、以[[系统自动放行]]缩短整体时长。",
  },
  {
    index: "02",
    anchorId: "section-0.1-concept-2",
    name: "从人工主导，转为系统为主",
    fromLabel: "人工主导",
    toLabel: "系统为主",
    problemTitle: "过度依赖人数和个人经验，[[标准不统一、风险大、成本高]]。",
    whyPoints: [
      {
        num: "01",
        label: "标准不稳、经验会走",
        text: "人工判断因人而异、经验易流失；团队越大，[[外泄风险越高]]。",
      },
      {
        num: "02",
        label: "环境变化，迁移难度高，综合成本高",
        text: "遇环境或政策变化需调整办公时，大团队[[难快速迁移]]，易中断日常审核。",
      },
      {
        num: "03",
        label: "成本固定、无法复用",
        text: "人力属长期固定支出且伴随管理风险，[[难转为可复用规则]]。",
      },
    ],
    nowPractice:
      "系统自动识别风险等级，实现[[低风险直出、高风险人工复核]]，并将个人经验固化为线上规则。",
  },
  {
    index: "03",
    anchorId: "section-0.1-concept-3",
    name: "从盯审核，改为平台安全",
    fromLabel: "盯审核",
    toLabel: "平台安全",
    problemTitle: "局限于审核部门[[存在跨边界盲区]]，过往措施分散且偏重事后补救。",
    whyPoints: [
      {
        num: "01",
        label: "跨部门存在盲区",
        text: "原管理范围集中在审核条线，各部门各自维护，[[跨边界缺少统筹]]。",
      },
      {
        num: "02",
        label: "敏感信息分散漏管",
        text: "敏感信息散落各模块及独立系统，标准不一，[[容易漏管]]。",
      },
      {
        num: "03",
        label: "缺少日常检查",
        text: "缺少日常独立巡检与越权拦截，常在[[事后才追责]]。",
      },
    ],
    nowPractice:
      "按 L0 源头分权、L1 信息治理、L2 工单留痕、L3 独立巡检[[四层共建全平台安全防线]]。",
  },
  {
    index: "04",
    anchorId: "section-0.1-concept-4",
    name: "从单点救火，改为体系思维",
    fromLabel: "单点救火",
    toLabel: "体系思维",
    problemTitle: "点状补漏只能应急，经验[[难转为长期规则]]，同类风险反复。",
    whyPoints: [
      {
        num: "01",
        label: "单点补漏易反复",
        text: "就事论事加规则或加人，堵住一处又换渠道复发，[[治标不治本]]。",
      },
      {
        num: "02",
        label: "缺乏整体设计",
        text: "审核、派单、复盘与权限[[各自零散推进]]，上下游缺少衔接。",
      },
      {
        num: "03",
        label: "经验随人流失",
        text: "应急多靠临时人工盯防，人走了做法就断，[[留不下规则和系统记录]]。",
      },
    ],
    nowPractice:
      "从流程和架构入手，把处理经验落成可量化、可复用的[[流程规则、风控参数与系统功能]]。",
  },
];

const difficultyFactors = [
  {
    index: "01",
    dimension: "业务规模大",
    tag: "体量更大",
    highlight: "单一人工模式难承接",
    body: "按常规配置，同等体量需 [[1,000 人以上]]；规模放大后管理、尺度与泄密风险攀升，[[纯人工难以持续]]。",
  },
  {
    index: "02",
    dimension: "多站点运营",
    tag: "识别更难",
    highlight: "跨站并发关联难识别",
    body: "多站点并行下同人跨站多号套利频发，[[核查耗时与难度显著高于单站]]，须打通关联并统一口径。",
  },
  {
    index: "03",
    dimension: "场馆复杂度",
    tag: "嵌套交叉",
    highlight: "同源嵌套套利空间大",
    body: "冠名与 DB 同源更名，[[体育内嵌真人、彩票、电子]]等子场馆，多层嵌套拉高识别难度与套利空间。",
  },
  {
    index: "04",
    dimension: "红利多且杂",
    tag: "约束更多",
    highlight: "规则叠加边界难把握",
    body: "线上线下多轨并行且前置、后置与超额限制叠加，[[过严伤体验、过松易套利]]，规则可控边界极窄。",
  },
];

export const AnnualSummarySection: React.FC = () => {
  return (
    <div id="section-annual-summary" className="report-chapter-content">
      {/* 0.1 年初：推动四个理念变化 — 两栏转型过渡账本（理念转型与现在做法合一 | 为什么变） */}
      <div id="section-0.1" className="report-module-stack scroll-mt-18">
        <ReportSectionHeader
          title="0.1 理念升级"
          rightContent={<SectionTrail nodes={ANNUAL_SUMMARY_NODES} currentIndex={0} />}
        />

        <div className="report-thesis-rule">
          <p>
            {highlightNumbers(
              "推进考核、系统与安全改造前，先统一[[风控理念与评估标准]]，避免后续做无用功。"
            )}
          </p>
        </div>

        {/* 统一理念转型对照矩阵：两栏 Booktabs 结构（理念转型与现在做法 | 为什么变） */}
        <div className="report-exhibit-band border-b border-b-[#d6d3cc] bg-[#fcfcfb]">
          {/* 桌面端统一表头 */}
          <div className="hidden lg:grid lg:grid-cols-[minmax(0,0.92fr)_minmax(0,1.08fr)] lg:gap-x-10 border-b border-b-[#141413] text-[14px] font-bold tracking-[0.03em]">
            <div className="py-3.5 text-[#1a365d]">
              理念转变
            </div>
            <div className="py-3.5 text-[#52504c]">
              为什么变
            </div>
          </div>

          {/* 四行转型对照 */}
          <div className="divide-y divide-[#d6d3cc]">
            {coreConcepts.map((concept) => (
              <article
                key={concept.index}
                id={concept.anchorId}
                aria-label={`理念 ${concept.index}：${concept.name}`}
                className="grid grid-cols-1 lg:grid-cols-[minmax(0,0.92fr)_minmax(0,1.08fr)] lg:gap-x-10 items-stretch scroll-mt-18"
              >
                {/* 1. 合并列：纵向范式演进轴（□ 原重心 ──▶ ■ 新理念 · 现在做法） */}
                <div className="py-7 lg:py-8 flex flex-col justify-start gap-3.5 border-b border-[#ebe8e1] lg:border-b-0">
                  <div className="text-[14px] font-semibold tracking-[0.04em] text-[#1a365d] tabular-nums">
                    理念 {concept.index}
                  </div>

                  {/* 纵向两段演进结构 */}
                  <div className="flex flex-col">
                    {/* 阶段一：原重心（退后灰阶基准） */}
                    <div className="grid grid-cols-[22px_minmax(0,1fr)] gap-x-3.5">
                      <div className="flex flex-col items-center">
                        <span
                          className="mt-1.5 h-2.5 w-2.5 border-[1.5px] border-[#66635e] bg-[#fcfcfb] shrink-0"
                          aria-hidden="true"
                        />
                        <svg
                          viewBox="0 0 12 30"
                          className="w-3 h-[30px] my-1 overflow-visible shrink-0"
                          aria-hidden="true"
                        >
                          <line
                            x1="6"
                            y1="0"
                            x2="6"
                            y2="24"
                            stroke="#1a365d"
                            strokeWidth="1.5"
                            strokeDasharray="3 2.2"
                          />
                          <polyline
                            points="2.5,20.5 6,25.5 9.5,20.5"
                            fill="none"
                            stroke="#1a365d"
                            strokeWidth="1.5"
                            strokeLinecap="square"
                            strokeLinejoin="miter"
                          />
                        </svg>
                      </div>
                      <div className="pb-2.5 flex items-baseline gap-3 min-w-0">
                        <span className="text-[14px] font-semibold tracking-[0.03em] text-[#66635e] shrink-0">
                          原重心
                        </span>
                        <span className="text-[17px] font-medium text-[#66635e] line-through decoration-[#66635e] decoration-[1.25px] leading-[1.45]">
                          {concept.fromLabel}
                        </span>
                      </div>
                    </div>

                    {/* 阶段二：新理念 + 现在做法（普鲁士蓝主锚点） */}
                    <div className="grid grid-cols-[22px_minmax(0,1fr)] gap-x-3.5">
                      <div className="flex flex-col items-center">
                        <span
                          className="mt-2 h-3 w-3 bg-[#1a365d] shrink-0"
                          aria-hidden="true"
                        />
                        <span
                          className="w-[1.5px] flex-1 mt-1.5 bg-[#1a365d]/25"
                          aria-hidden="true"
                        />
                      </div>

                      <div className="space-y-3.5 min-w-0">
                        <div className="flex items-baseline gap-3">
                          <span className="text-[14px] font-semibold tracking-[0.03em] text-[#1a365d] shrink-0">
                            新理念
                          </span>
                          <h4 className="text-[20px] font-bold text-[#141413] leading-[1.35] tracking-tight">
                            {concept.toLabel}
                          </h4>
                        </div>

                        {/* 现在做法：开放细线排印，去除侧边彩框与底色 */}
                        <div className="border-t border-[#ebe8e1] pt-3">
                          <p className="text-[15px] sm:text-[16px] text-[#262523] leading-[1.72]">
                            <span className="font-semibold text-[#1a365d] mr-1">现在做法：</span>
                            {highlightNumbers(concept.nowPractice)}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* 2. 为什么变（一句导语 + 三个维度说明） */}
                <div className="py-7 lg:py-8 flex flex-col justify-start gap-3.5">
                  <span className="lg:hidden text-[14px] font-semibold tracking-[0.04em] text-[#52504c]">
                    为什么变
                  </span>
                  <p className="text-[16px] sm:text-[17px] font-normal text-[#262523] leading-[1.68]">
                    {highlightNumbers(concept.problemTitle)}
                  </p>
                  <ol className="space-y-3.5 text-[15px] leading-[1.72] tabular-nums">
                    {concept.whyPoints.map((pt) => (
                      <li
                        key={`${concept.index}-${pt.label}`}
                        className="grid grid-cols-[22px_minmax(0,1fr)] gap-x-2.5 items-baseline"
                      >
                        <span className="text-[14px] font-semibold text-[#66635e] tabular-nums">
                          {pt.num}
                        </span>
                        <div className="space-y-0.5 min-w-0">
                          <div className="text-[15px] sm:text-[16px] font-bold text-[#141413] leading-[1.55]">
                            {pt.label}
                          </div>
                          <p className="text-[#52504c]">
                            {typeof pt.text === "string" ? highlightNumbers(pt.text) : pt.text}
                          </p>
                        </div>
                      </li>
                    ))}
                  </ol>
                </div>
              </article>
            ))}
          </div>
        </div>

      </div>

      {/* 0.2 全年：目标完成情况 — Q1–Q4 单表合一账本（含环比好坏箭头） */}
      <div id="section-0.2" className="report-module-stack scroll-mt-18">
        <ReportSectionHeader
          title="0.2 目标情况"
          rightContent={<SectionTrail nodes={ANNUAL_SUMMARY_NODES} currentIndex={1} />}
        />

        <div className="report-thesis-rule space-y-2.5">
          <p>
            {highlightNumbers("高体量、多站点、场馆嵌套与多轨红利叠加下，Q4 云盾上线紧扣[[降本、增效、提质与信息安全]]：减员下改善[[人效、时长与质量]]，沉淀体系资产。")}
          </p>
          <p className="text-[14px] sm:text-[15px] text-[#52504c] leading-[1.7]">
            {highlightNumbers("注：后续仍需[[持续末位淘汰]]、[[出款前复审试运营]]与[[统一人工审核流程]]，进一步压降[[人工质检订单率]]。")}
          </p>
        </div>

        {/* 外部环境与风控难度背景（开放式顶栏四列） */}
        <div className="report-exhibit-band">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-7 items-stretch">
            {difficultyFactors.map((item) => (
              <div
                key={item.index}
                className="flex flex-col gap-3.5 px-5 py-5 sm:py-6 bg-[#faf9f6] border-t border-t-[#262523] border-b border-b-[#e5e1d8] tabular-nums"
              >
                <div className="space-y-2 pb-3 border-b border-[#e5e1d8]">
                  <div className="flex items-baseline justify-between gap-2">
                    <span className="inline-flex items-baseline gap-1.5 text-[14px] font-semibold tracking-[0.02em] text-[#52504c]">
                      <span className="text-[#66635e]">
                        {item.index}
                      </span>
                      <span>{item.dimension}</span>
                    </span>
                    <span className="text-[14px] font-medium text-[#66635e]">
                      {item.tag}
                    </span>
                  </div>

                  <div className="text-[17px] font-bold leading-[1.45] tracking-[-0.01em] text-[#141413]">
                    {item.highlight}
                  </div>
                </div>

                <p className="text-[15px] text-[#2b2a27] leading-[1.74]">
                  {highlightNumbers(item.body)}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* 图版 A：年度核心指标总览账本（Q1–Q4 与变化幅度合一，附独立缩放走势线与季度环比箭头） */}
        <div className="report-exhibit-band space-y-2.5">
          <div className="report-table-hint" aria-hidden="true">
            <span>可左右滑动查看完整列 →</span>
          </div>
          <div role="region" aria-label="年度核心指标总览表" tabIndex={0} className="report-table-frame overflow-x-auto overscroll-x-contain border-t border-t-[#141413] border-b border-b-[#141413]">
            <table className="w-full min-w-[900px] border-collapse tabular-nums bg-[#fcfcfb] text-[15px]">
              <thead>
                <tr className="bg-[#fcfcfb] border-b border-[#141413] text-[14px] tracking-wide">
                  <th className="report-sticky-col py-3.5 pl-3 pr-3 text-left align-bottom font-bold text-[#141413] w-[10%]">
                    维度
                  </th>
                  <th className="py-3.5 px-3 text-left align-bottom font-bold text-[#141413] w-[16%]">
                    指标名称
                  </th>
                  <th className="border-l border-l-[#ebe8e1] py-2.5 pl-4 pr-3 text-center align-bottom font-semibold text-[#1a365d] w-[14%]">
                    <span>走势</span>
                    <span className="block text-[13.5px] font-medium text-[#66635e] leading-[1.45] mt-0.5">
                      Q1 → Q4
                    </span>
                  </th>
                  <th className="py-2.5 px-3 text-right align-bottom font-semibold text-[#1a365d] w-[10%]">
                    <span>绝对变化</span>
                    <span className="block text-[13.5px] font-medium text-[#66635e] leading-[1.45] mt-0.5">
                      差值 / %
                    </span>
                  </th>
                  <th className="py-2.5 px-3 text-right align-bottom font-semibold text-[#1a365d] w-[9%]">
                    <span>相对幅度</span>
                    <span className="block text-[13.5px] font-medium text-[#66635e] leading-[1.45] mt-0.5">
                      %
                    </span>
                  </th>
                  <th className="border-l border-l-[#ebe8e1] py-2.5 pl-4 pr-3 text-right align-bottom font-semibold text-[#52504c] w-[10%]">
                    <span>Q1</span>
                    <span className="block text-[13.5px] font-medium text-[#66635e] leading-[1.45] mt-0.5">
                      基线
                    </span>
                  </th>
                  <th className="py-2.5 px-3 text-right align-bottom font-semibold text-[#52504c] w-[10%]">
                    <span>Q2</span>
                    <span className="block text-[13.5px] font-medium text-[#66635e] leading-[1.45] mt-0.5">
                      季度值
                    </span>
                  </th>
                  <th className="py-2.5 px-3 text-right align-bottom font-semibold text-[#52504c] w-[10%]">
                    <span>Q3</span>
                    <span className="block text-[13.5px] font-medium text-[#66635e] leading-[1.45] mt-0.5">
                      季度值
                    </span>
                  </th>
                  <th className="py-2.5 pl-3 pr-0 text-right align-bottom font-semibold text-[#1a365d] w-[11%]">
                    <span>Q4</span>
                    <span className="block text-[13.5px] font-medium text-[#1a365d] leading-[1.45] mt-0.5">
                      期末值
                    </span>
                  </th>
                </tr>
              </thead>
              <tbody>
                {dimensions.map((dim, dIdx) => (
                  <React.Fragment key={dim.index}>
                    {dim.metrics.map((m, mIdx) => {
                      const isFirstInDim = mIdx === 0;
                      const isLastInDim = mIdx === dim.metrics.length - 1;
                      const rowBorder = isLastInDim && dIdx < dimensions.length - 1
                        ? "border-b border-[#d6d3cc]"
                        : !isLastInDim
                          ? "border-b border-[#ebe8e1]"
                          : "";
                      const isAnnualUp = m.deltaValue.startsWith("+");
                      const isAnnualGood = m.goodWhen === "up" ? isAnnualUp : !isAnnualUp;
                      return (
                        <tr key={`${dim.index}-${m.metricName}`} className={`${rowBorder} hover:bg-[#faf9f6]`}>
                          {isFirstInDim && (
                            <td
                              rowSpan={dim.metrics.length}
                              className="report-sticky-col py-4 pl-3 pr-3 bg-[#faf9f6] border-r border-r-[#e5e1d8] align-top text-left font-bold text-[#141413] whitespace-nowrap"
                            >
                              <div className="grid grid-cols-[22px_auto] gap-x-1.5 items-baseline">
                                <span className="text-[#1a365d] text-[14px] font-semibold tabular-nums">
                                  {dim.index}
                                </span>
                                <span>{dim.title}</span>
                                <span className="col-start-2 mt-1.5 inline-flex items-center gap-1 text-[14px] font-semibold tracking-[0.03em] text-[#1a365d] leading-[1.45]">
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
                          <td className="py-3.5 px-3 text-left text-[#262523] font-medium whitespace-nowrap">
                            <span>{m.metricName}</span>
                            <span className="ml-1.5 text-[14px] font-normal text-[#66635e]">
                              （{m.unit}）
                            </span>
                          </td>
                          <td className="border-l border-l-[#ebe8e1] py-3 pl-4 pr-3 text-center whitespace-nowrap">
                            <TrendSparkline
                              values={m.values}
                              goodWhen={m.goodWhen}
                              metricName={m.metricName}
                              q3Label={m.q3SubLabel}
                              q3LabelPos={m.q3LabelPos}
                              q3LabelOffset={m.q3LabelOffset}
                              q4Label={m.q4SubLabel}
                            />
                          </td>
                          <td className="py-3 px-3 text-right text-[#141413] font-semibold text-[15px] whitespace-nowrap">
                            <div>{m.deltaValue}</div>
                            {m.deltaSubLabel && (
                              <div className="mt-0.5 text-[13.5px] font-medium leading-[1.45] text-[#66635e]">
                                {m.deltaSubLabel}
                              </div>
                            )}
                          </td>
                          <td
                            className={`py-3 px-3 text-right font-bold text-[16px] whitespace-nowrap ${
                              isAnnualGood ? "text-[#1a365d]" : "text-[#52504c]"
                            }`}
                          >
                            {m.changeValue}
                          </td>
                          <td className="border-l border-l-[#ebe8e1] py-3 pl-4 pr-3 text-right text-[#52504c] whitespace-nowrap">
                            {m.q1SubLabel ? (
                              <div className="inline-flex flex-col items-end">
                                <span className="inline-flex items-baseline justify-end">
                                  <span>{m.q1Value}</span>
                                  <QoqArrow
                                    prev={m.values[0]}
                                    curr={m.values[1]}
                                    goodWhen={m.goodWhen}
                                    prevLabel="25 Q4"
                                  />
                                </span>
                                <span className="mt-0.5 pr-[1.2em] text-[13.5px] font-medium leading-[1.45] text-[#66635e] whitespace-nowrap">
                                  {m.q1SubLabel}
                                </span>
                              </div>
                            ) : (
                              m.q1Value
                            )}
                          </td>
                          <td className="py-3 px-3 text-right text-[#52504c] whitespace-nowrap">
                            <span>{m.q2Value}</span>
                            <QoqArrow
                              prev={m.values[m.values.length === 5 ? 1 : 0]}
                              curr={m.values[m.values.length === 5 ? 2 : 1]}
                              goodWhen={m.goodWhen}
                              prevLabel="Q1"
                            />
                          </td>
                          <td className="py-3 px-3 text-right text-[#52504c] whitespace-nowrap">
                            <div className="inline-flex flex-col items-end">
                              <span className="inline-flex items-baseline justify-end">
                                <span className={m.q3SubLabel ? "text-[#141413] font-semibold" : undefined}>
                                  {m.q3Value}
                                </span>
                                <QoqArrow
                                  prev={m.values[m.values.length === 5 ? 2 : 1]}
                                  curr={m.values[m.values.length === 5 ? 3 : 2]}
                                  goodWhen={m.goodWhen}
                                  prevLabel="Q2"
                                />
                              </span>
                              {m.q3SubLabel && (
                                <span className="mt-0.5 pr-[1.2em] text-[13.5px] font-medium leading-[1.45] text-[#52504c] whitespace-nowrap">
                                  {m.q3SubLabel}
                                </span>
                              )}
                            </div>
                          </td>
                          <td className="py-3.5 pl-3 pr-0 text-right font-semibold text-[#141413] whitespace-nowrap">
                            <div className="inline-flex flex-col items-end">
                              <span className="inline-flex items-baseline justify-end">
                                <span>{m.q4Value}</span>
                                <QoqArrow
                                  prev={m.values[m.values.length === 5 ? 3 : 2]}
                                  curr={m.values[m.values.length === 5 ? 4 : 3]}
                                  goodWhen={m.goodWhen}
                                  prevLabel="Q3"
                                />
                              </span>
                              {m.q4SubLabel && (
                                <span className="mt-0.5 pr-[1.2em] text-[13.5px] font-semibold leading-[1.45] text-[#1a365d] whitespace-nowrap">
                                  {m.q4SubLabel}
                                </span>
                              )}
                            </div>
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

        {/* 统计口径说明账本（仅保留单位与公式定义） */}
        <div className="report-exhibit-band space-y-2.5 bg-[#fcfcfb] tabular-nums">
          <div className="text-[14px] font-semibold tracking-[0.02em] text-[#52504c]">
            统计口径说明
          </div>
          <dl className="border-t border-[#141413] border-b border-b-[#e5e1d8] divide-y divide-[#ebe8e1] text-[15px] leading-[1.74]">
            <div className="py-3.5 grid grid-cols-1 sm:grid-cols-[88px_minmax(0,1fr)] gap-1.5 sm:gap-5 items-baseline">
              <dt className="font-bold text-[#141413]">人数口径</dt>
              <dd className="text-[#52504c]">
                {highlightNumbers(
                  "单位：人。[[全员在职]] = 场地全职 + 非场地外包/远程（按期末在职口径统计）；在职人数与人均单量以 [[25 Q4]]（523 人 / 8,719 单）为变化对比基线，其余维度以 [[26 Q1]] 为基线。",
                )}
              </dd>
            </div>
            <div className="py-3.5 grid grid-cols-1 sm:grid-cols-[88px_minmax(0,1fr)] gap-1.5 sm:gap-5 items-baseline">
              <dt className="font-bold text-[#141413]">人效口径</dt>
              <dd className="text-[#52504c]">
                {highlightNumbers("单位：单。[[人均单量]] = Q4 月均审核总单量（456.0 万单）÷ 期末在职总人数。")}
              </dd>
            </div>
            <div className="py-3.5 grid grid-cols-1 sm:grid-cols-[88px_minmax(0,1fr)] gap-1.5 sm:gap-5 items-baseline">
              <dt className="font-bold text-[#141413]">时长口径</dt>
              <dd className="text-[#52504c]">
                {highlightNumbers(
                  "单位：分。[[单均时长]] = 系统直出与人工加权平均耗时；[[人工均长]]仅含留存人工初审复杂单的实测耗时。",
                )}
              </dd>
            </div>
            <div className="py-3.5 grid grid-cols-1 sm:grid-cols-[88px_minmax(0,1fr)] gap-1.5 sm:gap-5 items-baseline">
              <dt className="font-bold text-[#141413]">质量口径</dt>
              <dd className="text-[#52504c]">
                {highlightNumbers("单位：% / bw。按系统与人工合并全口径（总错误，带流水）统计；绝对变化为首末差值，相对幅度为变化比率。分项与合计因四舍五入可能存在 0.01 尾差。")}
              </dd>
            </div>
            <div className="py-3.5 grid grid-cols-1 sm:grid-cols-[88px_minmax(0,1fr)] gap-1.5 sm:gap-5 items-baseline">
              <dt className="font-bold text-[#141413]">资产口径</dt>
              <dd className="text-[#52504c]">
                {highlightNumbers("单位：流程规则为条，风控参数为项。[[流程规则]] = 已上线运行的风控策略与流程规则总数；[[风控参数]] = 已接入风控系统、支持配置与调整的参数总数。")}
              </dd>
            </div>
          </dl>
        </div>
      </div>
    </div>
  );
};
