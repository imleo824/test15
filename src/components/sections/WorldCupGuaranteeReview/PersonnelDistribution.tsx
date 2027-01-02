import React from "react";
import { ReportSubmoduleHeader, ReportChartLegend, ReportBubbleList } from "../../ReportSections";
import { highlightNumbers } from "./utils";
import { HEADCOUNT, PER_CAPITA_ORDERS } from "./reportMetrics";
import { IbcsSpanCalloutSvg } from "./IbcsSpanCallout";

interface WaterfallStep {
  key: string;
  label: string;
  sublabel?: string;
  start: number;
  end: number;
  deltaText: string;
  fill: string;
  labelColor: string;
  isTotal?: boolean;
}

/**
 * IBCS 季度瀑布桥图：以 25 Q4 为参照基线，完整呈现 25 Q4 → 26 Q1 → Q2 → Q3 → Q4 人数演进
 * - 季度主链：25 Q4 523 → (-20) → 26 Q1 503 → (-19) → 26 Q2 484 → (-28) → 26 Q3 456 → (-140) → 26 Q4 316（净减 207 人）
 * - 构成拆解：外包清退 133 人、远程清退 85 人、全职补充 +11 人
 */
const waterfallSteps: WaterfallStep[] = [
  {
    key: "25q4",
    label: "25 Q4",
    sublabel: "参照基线",
    start: 0,
    end: HEADCOUNT.baseline25Q4,
    deltaText: `${HEADCOUNT.baseline25Q4}`,
    fill: "#1a365d",
    labelColor: "#1a365d",
    isTotal: true,
  },
  {
    key: "d01",
    label: "Q4→Q1",
    sublabel: `减 ${HEADCOUNT.baseline25Q4 - HEADCOUNT.q1}`,
    start: HEADCOUNT.baseline25Q4,
    end: HEADCOUNT.q1,
    deltaText: `−${HEADCOUNT.baseline25Q4 - HEADCOUNT.q1}`,
    fill: "#78736a",
    labelColor: "#52504c",
  },
  {
    key: "q1",
    label: "26 Q1",
    sublabel: "季末全员",
    start: 0,
    end: HEADCOUNT.q1,
    deltaText: `${HEADCOUNT.q1}`,
    fill: "#141413",
    labelColor: "#141413",
    isTotal: true,
  },
  {
    key: "d12",
    label: "Q1→Q2",
    sublabel: `减 ${HEADCOUNT.q1 - HEADCOUNT.q2}`,
    start: HEADCOUNT.q1,
    end: HEADCOUNT.q2,
    deltaText: `−${HEADCOUNT.q1 - HEADCOUNT.q2}`,
    fill: "#78736a",
    labelColor: "#52504c",
  },
  {
    key: "q2",
    label: "26 Q2",
    sublabel: "季末全员",
    start: 0,
    end: HEADCOUNT.q2,
    deltaText: `${HEADCOUNT.q2}`,
    fill: "#141413",
    labelColor: "#141413",
    isTotal: true,
  },
  {
    key: "d23",
    label: "Q2→Q3",
    sublabel: `减 ${HEADCOUNT.q2 - HEADCOUNT.q3}`,
    start: HEADCOUNT.q2,
    end: HEADCOUNT.q3,
    deltaText: `−${HEADCOUNT.q2 - HEADCOUNT.q3}`,
    fill: "#78736a",
    labelColor: "#52504c",
  },
  {
    key: "q3",
    label: "26 Q3",
    sublabel: "季末全员",
    start: 0,
    end: HEADCOUNT.q3,
    deltaText: `${HEADCOUNT.q3}`,
    fill: "#141413",
    labelColor: "#141413",
    isTotal: true,
  },
  {
    key: "d34",
    label: "Q3→Q4",
    sublabel: `减 ${HEADCOUNT.q3 - HEADCOUNT.q4}`,
    start: HEADCOUNT.q3,
    end: HEADCOUNT.q4,
    deltaText: `−${HEADCOUNT.q3 - HEADCOUNT.q4}`,
    fill: "#78736a",
    labelColor: "#141413",
  },
  {
    key: "q4",
    label: "26 Q4",
    sublabel: "全职在职",
    start: 0,
    end: HEADCOUNT.q4,
    deltaText: `${HEADCOUNT.q4}`,
    fill: "#1a365d",
    labelColor: "#1a365d",
    isTotal: true,
  },
];

const sitePct = (count: number) => Number(((count / HEADCOUNT.onsiteTotal.q4) * 100).toFixed(1));
const formatSignedDelta = (n: number) => (n > 0 ? `+${n}` : n < 0 ? `−${Math.abs(n)}` : "0");

const fourRegions = [
  {
    name: "S",
    ...HEADCOUNT.siteByQuarter.S,
    pct: sitePct(HEADCOUNT.siteByQuarter.S.q4),
    share: `${sitePct(HEADCOUNT.siteByQuarter.S.q4).toFixed(1)}%`,
    isFocus: false,
    color: "#52504c",
  },
  {
    name: "D",
    ...HEADCOUNT.siteByQuarter.D,
    pct: sitePct(HEADCOUNT.siteByQuarter.D.q4),
    share: `${sitePct(HEADCOUNT.siteByQuarter.D.q4).toFixed(1)}%`,
    isFocus: false,
    color: "#78736a",
  },
  {
    name: "F",
    ...HEADCOUNT.siteByQuarter.F,
    pct: sitePct(HEADCOUNT.siteByQuarter.F.q4),
    share: `${sitePct(HEADCOUNT.siteByQuarter.F.q4).toFixed(1)}%`,
    isFocus: true,
    color: "#1a365d",
  },
  {
    name: "T",
    ...HEADCOUNT.siteByQuarter.T,
    pct: sitePct(HEADCOUNT.siteByQuarter.T.q4),
    share: `${sitePct(HEADCOUNT.siteByQuarter.T.q4).toFixed(1)}%`,
    isFocus: true,
    color: "#1a365d",
  },
];

const ftTotal = {
  q0_25Q4: HEADCOUNT.siteByQuarter.F.q0_25Q4 + HEADCOUNT.siteByQuarter.T.q0_25Q4,
  q1: HEADCOUNT.siteByQuarter.F.q1 + HEADCOUNT.siteByQuarter.T.q1,
  q2: HEADCOUNT.siteByQuarter.F.q2 + HEADCOUNT.siteByQuarter.T.q2,
  q3: HEADCOUNT.siteByQuarter.F.q3 + HEADCOUNT.siteByQuarter.T.q3,
  q4: HEADCOUNT.siteByQuarter.F.q4 + HEADCOUNT.siteByQuarter.T.q4,
};

const ftShareBaseline = ((ftTotal.q0_25Q4 / HEADCOUNT.onsiteTotal.q0_25Q4) * 100).toFixed(1);
const ftShareQ4 = ((ftTotal.q4 / HEADCOUNT.onsiteTotal.q4) * 100).toFixed(1);
const ftDelta = ftTotal.q4 - ftTotal.q0_25Q4;

const qoqReductions = {
  d01: HEADCOUNT.baseline25Q4 - HEADCOUNT.q1,
  d12: HEADCOUNT.q1 - HEADCOUNT.q2,
  d23: HEADCOUNT.q2 - HEADCOUNT.q3,
  d34: HEADCOUNT.q3 - HEADCOUNT.q4,
  total: Math.abs(HEADCOUNT.netDelta),
};
const qoqShare = (delta: number) => `${((delta / qoqReductions.total) * 100).toFixed(1)}%`;
const outsourceCleared = HEADCOUNT.outsourceByQuarter.q0_25Q4 - HEADCOUNT.outsourceByQuarter.q4;
const remoteCleared = HEADCOUNT.remoteByQuarter.q0_25Q4 - HEADCOUNT.remoteByQuarter.q4;
const fulltimeDelta = HEADCOUNT.netDelta + outsourceCleared + remoteCleared;

const HeadcountQoqArrow: React.FC<{
  prev: number;
  curr: number;
  prevLabel: string;
}> = ({ prev, curr, prevLabel }) => {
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
  const label = `较${prevLabel}${isUp ? "增加" : "减少"}`;
  return (
    <span
      className={`ml-1 inline-block w-[0.9em] text-center text-[13px] font-semibold leading-none ${
        isUp ? "text-[#52504c]" : "text-[#1a365d]"
      }`}
      title={label}
      aria-label={label}
    >
      {isUp ? "↑" : "↓"}
    </span>
  );
};

const HeadcountWaterfallChart: React.FC = () => {
  const maxVal = 600;
  const chartLeft = 42;
  const chartRight = 648;
  const chartTop = 58;
  const chartBottom = 240;
  const chartHeight = chartBottom - chartTop;
  const yOf = (v: number) => chartBottom - (v / maxVal) * chartHeight;
  const ticks = [0, 150, 300, 450, 600];
  const slotWidth = (chartRight - chartLeft) / waterfallSteps.length;
  const barWidth = 42;
  const baselineCenterX = chartLeft + slotWidth * 0.5;
  const q4CenterX = chartLeft + slotWidth * (waterfallSteps.length - 0.5);

  return (
    <svg
      viewBox="0 0 662 288"
      className="w-full h-auto lg:max-h-[288px] mx-auto block select-none"
      role="img"
      aria-label={`25 Q4 至 26 Q4 全员人数变化瀑布桥图：25 Q4 基线 ${HEADCOUNT.baseline25Q4} 人，经 26 Q1 降至 ${HEADCOUNT.q1} 人（-${qoqReductions.d01}）、Q2 降至 ${HEADCOUNT.q2} 人（-${qoqReductions.d12}）、Q3 降至 ${HEADCOUNT.q3} 人（-${qoqReductions.d23}）、Q4 因云盾启动降至 ${HEADCOUNT.q4} 人（-${qoqReductions.d34}），较 25 Q4 累计净减 ${qoqReductions.total} 人（${HEADCOUNT.netPct}）。`}
    >
      {/* 水平基准网格与真实 0 起点 Y 轴刻度 */}
      {ticks.map((t) => {
        const ty = yOf(t);
        const isZero = t === 0;
        return (
          <g key={`tick-${t}`}>
            <line
              x1={chartLeft}
              y1={ty}
              x2={chartRight}
              y2={ty}
              stroke={isZero ? "#141413" : "#d6d3cc"}
              strokeWidth={isZero ? 1.2 : 0.9}
              strokeDasharray={isZero ? undefined : "3 3"}
            />
            <text
              x={chartLeft - 8}
              y={ty + 4}
              textAnchor="end"
              fill="#52504c"
              fontSize={13}
              fontFamily="var(--font-sans, sans-serif)"
            >
              {t}
            </text>
          </g>
        );
      })}

      {/* IBCS 25 Q4 → 26 Q4 起止跨度变幅尺 */}
      <IbcsSpanCalloutSvg
        x1={baselineCenterX}
        y1={yOf(HEADCOUNT.baseline25Q4) - 24}
        x2={q4CenterX}
        y2={yOf(HEADCOUNT.q4) - 24}
        railY={22}
        label={`较 25 Q4 ${HEADCOUNT.netPct}（${HEADCOUNT.netDelta} 人）`}
        color="#1a365d"
        fontSize={13}
      />

      {/* 瀑布步骤与连接细线 */}
      {waterfallSteps.map((step, idx) => {
        const centerX = chartLeft + slotWidth * idx + slotWidth / 2;
        const x = centerX - barWidth / 2;
        const topVal = Math.max(step.start, step.end);
        const botVal = Math.min(step.start, step.end);
        const yTop = yOf(topVal);
        const yBot = yOf(botVal);
        const height = Math.max(3, yBot - yTop);
        const connectorY = yOf(step.end);
        const nextStep = waterfallSteps[idx + 1];
        const nextX = nextStep
          ? chartLeft + slotWidth * (idx + 1) + slotWidth / 2 - barWidth / 2
          : null;
        const isD34 = step.key === "d34";
        const bubbleW = 70;
        const bubbleH = 24;
        const bubbleR = 3;
        const bubbleX = centerX - bubbleW / 2;
        const bubbleBottom = yTop - 28;
        const bubbleTop = bubbleBottom - bubbleH;
        const pointerTipY = bubbleBottom + 5.5;
        const bubblePath = `M ${bubbleX + bubbleR} ${bubbleTop} H ${bubbleX + bubbleW - bubbleR} Q ${bubbleX + bubbleW} ${bubbleTop} ${bubbleX + bubbleW} ${bubbleTop + bubbleR} V ${bubbleBottom - bubbleR} Q ${bubbleX + bubbleW} ${bubbleBottom} ${bubbleX + bubbleW - bubbleR} ${bubbleBottom} H ${centerX + 4.5} L ${centerX} ${pointerTipY} L ${centerX - 4.5} ${bubbleBottom} H ${bubbleX + bubbleR} Q ${bubbleX} ${bubbleBottom} ${bubbleX} ${bubbleBottom - bubbleR} V ${bubbleTop + bubbleR} Q ${bubbleX} ${bubbleTop} ${bubbleX + bubbleR} ${bubbleTop} Z`;

        return (
          <g key={step.key}>
            {/* 与下一步衔接的 1px 细虚线 */}
            {nextX !== null && (
              <line
                x1={x + barWidth}
                y1={connectorY}
                x2={nextX}
                y2={connectorY}
                stroke="#78736a"
                strokeWidth={1}
                strokeDasharray="2 2"
              />
            )}

            <rect
              x={x}
              y={yTop}
              width={barWidth}
              height={height}
              fill={step.fill}
            />

            {/* Q3→Q4 (−140) 关键节点气泡说明 */}
            {isD34 && (
              <g className="pointer-events-none select-none">
                <path
                  d={bubblePath}
                  fill="#f4f7fa"
                  stroke="#1a365d"
                  strokeWidth={1}
                />
                <text
                  x={centerX}
                  y={bubbleTop + bubbleH / 2}
                  dominantBaseline="central"
                  textAnchor="middle"
                  fill="#1a365d"
                  fontSize={13}
                  fontWeight={600}
                  fontFamily="var(--font-sans, sans-serif)"
                >
                  云盾启动
                </text>
              </g>
            )}

            {/* 数值直标 */}
            <text
              x={centerX}
              y={step.isTotal ? yTop - 8 : Math.min(yTop - 7, chartBottom - 8)}
              textAnchor="middle"
              fill={step.labelColor}
              fontSize={13}
              fontWeight={700}
              fontFamily="var(--font-sans, sans-serif)"
              stroke="#fcfcfb"
              strokeWidth={3}
              paintOrder="stroke"
            >
              {step.deltaText}
            </text>

            {/* 底部类目标签 */}
            <text
              x={centerX}
              y={chartBottom + 19}
              textAnchor="middle"
              fill={step.key === "25q4" || step.key === "q4" ? "#1a365d" : step.isTotal ? "#141413" : "#52504c"}
              fontSize={13}
              fontWeight={step.isTotal ? 700 : 600}
              fontFamily="var(--font-sans, sans-serif)"
            >
              {step.label}
            </text>
            {step.sublabel && (
              <text
                x={centerX}
                y={chartBottom + 36}
                textAnchor="middle"
                fill="#52504c"
                fontSize={13}
                fontFamily="var(--font-sans, sans-serif)"
              >
                {step.sublabel}
              </text>
            )}
          </g>
        );
      })}
    </svg>
  );
};

export const PersonnelDistribution: React.FC = () => {
  return (
    <div className="report-chapter-content">
      <div id="section-1.1" className="scroll-mt-18 report-module-stack">
        {/* 1. 三项核心组织重构指标（开放式顶栏三列：核心结论 → 前后对照 → 口径说明） */}
        <div className="report-exhibit-band grid grid-cols-1 md:grid-cols-3 gap-7 lg:gap-9 items-stretch tabular-nums shrink-0">
          {/* 01 减少人力 */}
          <div className="bg-[#faf9f6] border-t border-t-[#262523] border-b border-b-[#e5e1d8] px-5 py-6 sm:px-6 sm:py-7 flex flex-col justify-between gap-4">
            <div className="space-y-2.5">
              <div className="flex items-baseline gap-2">
                <span className="text-[14px] font-semibold tracking-[0.04em] text-[#66635e] leading-none">01</span>
                <span className="text-[18px] sm:text-[19px] font-bold text-[#141413] tracking-[-0.01em] leading-[1.45]">减少人力</span>
              </div>
              <div className="text-[36px] sm:text-[40px] font-bold text-[#141413] leading-none tracking-[-0.025em] whitespace-nowrap pt-1">
                {HEADCOUNT.netPct}
              </div>
              <div className="text-[14px] font-medium text-[#52504c] whitespace-nowrap">
                净减 {Math.abs(HEADCOUNT.netDelta)} 人
              </div>
            </div>

            {/* 第二层：前后变化对照 */}
            <div className="py-3.5 border-t border-b border-[#e5e1d8] grid grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-center gap-3 min-h-[68px]">
              <div className="min-w-0">
                <div className="text-[14px] text-[#66635e] mb-0.5">25 Q4 基线</div>
                <div className="text-[17px] font-medium text-[#52504c] leading-none whitespace-nowrap">
                  {HEADCOUNT.baseline25Q4} 人
                </div>
              </div>
              <span className="text-[#66635e] text-[14px]" aria-hidden="true">→</span>
              <div className="min-w-0 text-right">
                <div className="text-[14px] font-medium text-[#141413] mb-0.5">26 Q4</div>
                <div className="text-[18px] font-bold text-[#141413] leading-none whitespace-nowrap">
                  {HEADCOUNT.q4} 人
                </div>
              </div>
            </div>

            {/* 第三层：口径说明 */}
            <p className="text-[15px] text-[#2b2a27] leading-[1.72] flex-1">
              {highlightNumbers(
                `较 25 Q4 清退外包 [[${outsourceCleared} 人]]、远程 [[${remoteCleared} 人]]（净减 ${qoqReductions.total} 人），全员转为[[场地全职审核]]。`
              )}
            </p>
          </div>

          {/* 02 提升人效 */}
          <div className="bg-[#faf9f6] border-t border-t-[#262523] border-b border-b-[#e5e1d8] px-5 py-6 sm:px-6 sm:py-7 flex flex-col justify-between gap-4">
            <div className="space-y-2.5">
              <div className="flex items-baseline gap-2">
                <span className="text-[14px] font-semibold tracking-[0.04em] text-[#66635e] leading-none">02</span>
                <span className="text-[18px] sm:text-[19px] font-bold text-[#141413] tracking-[-0.01em] leading-[1.45]">提升人效</span>
              </div>
              <div className="text-[36px] sm:text-[40px] font-bold text-[#141413] leading-none tracking-[-0.025em] whitespace-nowrap pt-1">
                {PER_CAPITA_ORDERS.pct}
              </div>
              <div className="text-[14px] font-medium text-[#52504c] whitespace-nowrap">
                人均单量 {PER_CAPITA_ORDERS.delta} 单
              </div>
            </div>

            {/* 第二层：前后变化对照 */}
            <div className="py-3.5 border-t border-b border-[#e5e1d8] grid grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-center gap-3 min-h-[68px]">
              <div className="min-w-0">
                <div className="text-[14px] text-[#66635e] mb-0.5">25 Q4 人均单量</div>
                <div className="text-[17px] font-medium text-[#52504c] leading-none whitespace-nowrap">
                  {PER_CAPITA_ORDERS.baseline25Q4.toLocaleString("en-US")} 单
                </div>
              </div>
              <span className="text-[#66635e] text-[14px]" aria-hidden="true">→</span>
              <div className="min-w-0 text-right">
                <div className="text-[14px] font-medium text-[#141413] mb-0.5">26 Q4 人均单量</div>
                <div className="text-[18px] font-bold text-[#141413] leading-none whitespace-nowrap">
                  {PER_CAPITA_ORDERS.q4.toLocaleString("en-US")} 单
                </div>
              </div>
            </div>

            {/* 第三层：口径说明 */}
            <p className="text-[15px] text-[#2b2a27] leading-[1.72] flex-1">
              {highlightNumbers(
                `[[人均单量]] = 当季月均审核总单量 ÷ 当季期末在职总人数（25 Q4 月均 [[${PER_CAPITA_ORDERS.monthlyAvgWan.baseline25Q4.toFixed(1)} 万单]] → 26 Q4 [[${PER_CAPITA_ORDERS.monthlyAvgWan.q4.toFixed(1)} 万单]]）；减员 [[${qoqReductions.total} 人]]后升至 [[${PER_CAPITA_ORDERS.q4.toLocaleString("en-US")} 单]]。`
              )}
            </p>
          </div>

          {/* 03 绩效改革：机制转向 */}
          <div className="bg-[#faf9f6] border-t border-t-[#262523] border-b border-b-[#e5e1d8] px-5 py-6 sm:px-6 sm:py-7 flex flex-col justify-between gap-4">
            <div className="space-y-2.5">
              <div className="flex items-baseline gap-2">
                <span className="text-[14px] font-semibold tracking-[0.04em] text-[#66635e] leading-none">03</span>
                <span className="text-[18px] sm:text-[19px] font-bold text-[#141413] tracking-[-0.01em] leading-[1.45]">绩效改革</span>
              </div>
              <div className="text-[36px] sm:text-[40px] font-bold text-[#141413] leading-none tracking-[-0.025em] whitespace-nowrap pt-1">
                按组考质效
              </div>
              <div className="text-[14px] font-medium text-[#52504c] whitespace-nowrap">
                末位淘汰
              </div>
            </div>

            {/* 第二层：前后机制对照 */}
            <div className="py-3.5 border-t border-b border-[#e5e1d8] grid grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-center gap-3 min-h-[68px]">
              <div className="min-w-0">
                <div className="text-[14px] text-[#66635e] mb-0.5">原考核规则</div>
                <div className="text-[16px] xl:text-[17px] font-medium text-[#66635e] leading-none whitespace-nowrap line-through decoration-[#66635e]">
                  单人 · 拦截额
                </div>
              </div>
              <span className="text-[#66635e] text-[14px]" aria-hidden="true">→</span>
              <div className="min-w-0 text-right">
                <div className="text-[14px] font-medium text-[#141413] mb-0.5">新考核机制</div>
                <div className="text-[17px] xl:text-[18px] font-bold text-[#141413] leading-none whitespace-nowrap">
                  组内排名 · 淘汰
                </div>
              </div>
            </div>

            {/* 第三层：口径说明 */}
            <p className="text-[15px] text-[#2b2a27] leading-[1.72] flex-1">
              {highlightNumbers(
                "取消单人拦截额导向，改以小组为单位考核[[质检订单率与时效]]，同步执行[[末位淘汰机制]]。"
              )}
            </p>
          </div>
        </div>

        {/* 2. 组织管理基本准则（01–04，与下方模块同层级，置于核心成效模块之后） */}
        <div className="report-exhibit-band flex flex-col gap-3 min-w-0">
          <ReportSubmoduleHeader title="组织管理基本准则" />
          <ReportBubbleList
            items={[
              {
                code: "01",
                label: "地区倾向",
                tone: "accent",
                content: highlightNumbers(
                  "非必要不招中国籍，优先招聘[[马来西亚、台湾]]等中文沟通流利的华裔人员。"
                ),
              },
              {
                code: "02",
                label: "人员导向",
                tone: "accent",
                content: highlightNumbers(
                  "重点引入与培养[[系统、策略、逻辑]]型人才，支撑规则梳理与策略迭代等系统建设。"
                ),
              },
              {
                code: "03",
                label: "场地分配",
                tone: "accent",
                content: highlightNumbers(
                  "[[敏感岗位]]须进入场地办公，场地分散布局于[[不同大楼]]，确保极端情况下的业务稳定与信息安全。"
                ),
              },
              {
                code: "04",
                label: "风险预防",
                tone: "accent",
                content: highlightNumbers(
                  "针对极端情况预留保障：即使[[大部分人无法正常办公]]，依托系统审核业务仍可[[正常运行]]。"
                ),
              },
            ]}
          />
        </div>

        {/* 3. 独立模块 A：全年人员规模与结构演变（左说明 + 右瀑布桥图） */}
        <div className="report-exhibit-band flex flex-col gap-3 min-w-0">
          <ReportSubmoduleHeader
            title="人员规模结构变化"
            rightContent={
              <ReportChartLegend
                compact
                items={[
                  { label: "在职人数（人）", color: "#141413" },
                  { label: "季度净减（人）", color: "#78736a" },
                ]}
              />
            }
          />

          <div className="border-t border-t-[#141413] border-b border-b-[#e5e1d8] grid grid-cols-1 lg:grid-cols-12 items-stretch lg:min-h-[336px]">
            {/* 左列：图表口径与季度变动拆解 */}
            <div className="lg:col-span-5 bg-[#faf9f6] p-5 lg:p-6 border-b lg:border-b-0 lg:border-r border-[#e5e1d8] flex flex-col justify-start gap-3.5 tabular-nums">
              <p className="pb-3 border-b border-[#ebe8e1] lg:min-h-[58px] text-[14px] text-[#52504c] leading-[1.68]">
                {highlightNumbers(
                  `26 Q4 起实现全员零外包、零远程；综合成本预计下降约 [[600 w/月]]（按人均综合成本约 2.9 w/月估算），[[泄密面收窄]]。`
                )}
              </p>

              <div className="pb-3 border-b border-[#ebe8e1] space-y-1.5">
                <div className="text-[14px] font-medium text-[#52504c]">较 25 Q4 在职净变动</div>
                <div className="text-[28px] font-bold text-[#1a365d] leading-none tracking-tight">
                  {String(HEADCOUNT.netDelta).replace("-", "−")} 人
                </div>
                <div className="text-[14px] text-[#66635e]">{HEADCOUNT.netPct}（{HEADCOUNT.baseline25Q4} → {HEADCOUNT.q4} 人）</div>
              </div>

              <div className="space-y-2 text-[14px]">
                <div className="flex items-baseline justify-between gap-3">
                  <span className="font-medium text-[#262523]">
                    25 Q4 → 26 Q1 <span className="font-normal text-[#66635e] ml-1">{HEADCOUNT.baseline25Q4} → {HEADCOUNT.q1} 人 · 占 {qoqShare(qoqReductions.d01)}</span>
                  </span>
                  <span className="font-semibold text-[#141413] whitespace-nowrap">−{qoqReductions.d01} 人</span>
                </div>
                <div className="flex items-baseline justify-between gap-3">
                  <span className="font-medium text-[#262523]">
                    26 Q1 → Q2 <span className="font-normal text-[#66635e] ml-1">{HEADCOUNT.q1} → {HEADCOUNT.q2} 人 · 占 {qoqShare(qoqReductions.d12)}</span>
                  </span>
                  <span className="font-semibold text-[#141413] whitespace-nowrap">−{qoqReductions.d12} 人</span>
                </div>
                <div className="flex items-baseline justify-between gap-3">
                  <span className="font-medium text-[#262523]">
                    26 Q2 → Q3 <span className="font-normal text-[#66635e] ml-1">{HEADCOUNT.q2} → {HEADCOUNT.q3} 人 · 占 {qoqShare(qoqReductions.d23)}</span>
                  </span>
                  <span className="font-semibold text-[#141413] whitespace-nowrap">−{qoqReductions.d23} 人</span>
                </div>
                <div className="flex items-baseline justify-between gap-3">
                  <span className="font-semibold text-[#141413]">
                    26 Q3 → Q4 <span className="font-normal text-[#66635e] ml-1">{HEADCOUNT.q3} → {HEADCOUNT.q4} 人 · 占 {qoqShare(qoqReductions.d34)}</span>
                  </span>
                  <span className="font-bold text-[#1a365d] whitespace-nowrap">−{qoqReductions.d34} 人</span>
                </div>
                <div className="pt-2 border-t border-[#ebe8e1] flex items-baseline justify-between gap-3">
                  <span className="font-medium text-[#262523]">
                    变动构成{" "}
                    <span className="font-normal text-[#66635e] ml-1 whitespace-nowrap">
                      外包 −{outsourceCleared} · 远程 −{remoteCleared} · 全职 {formatSignedDelta(fulltimeDelta).replace("-", "−")}
                    </span>
                  </span>
                  <span className="font-bold text-[#1a365d] whitespace-nowrap">
                    {String(HEADCOUNT.netDelta).replace("-", "−")} 人
                  </span>
                </div>
              </div>
            </div>

            {/* 右列：瀑布桥图 */}
            <div className="lg:col-span-7 py-5 lg:py-6 lg:pl-7 flex flex-col justify-center min-w-0">
              <div className="w-full bg-transparent">
                <HeadcountWaterfallChart />
              </div>
            </div>
          </div>
        </div>

        {/* 3. 独立模块 B：四地人数分布（对比 25 Q4 参照基线，重点强调 F 与 T 的人数转移） */}
        <div className="report-exhibit-band flex flex-col gap-3 min-w-0">
          <ReportSubmoduleHeader
            title="人数分布"
            rightContent="对比基线：25 Q4 · 单位：人"
          />

          <div className="border-t border-t-[#141413] border-b border-b-[#e5e1d8] grid grid-cols-1 lg:grid-cols-12 items-stretch lg:min-h-[336px]">
            {/* 左列：重点强调 F 与 T 人数变化（对比 25 Q4） */}
            <div className="lg:col-span-5 bg-[#faf9f6] p-5 lg:p-6 border-b lg:border-b-0 lg:border-r border-[#e5e1d8] flex flex-col justify-start gap-3.5 tabular-nums">
              <p className="pb-3 border-b border-[#ebe8e1] lg:min-h-[58px] text-[14px] text-[#52504c] leading-[1.68]">
                {highlightNumbers(
                  `基于政策做[[合理转移]]，敏感岗位进场地，场地分散在不同大楼，确保极端情况下的业务稳定与信息安全。`
                )}
              </p>

              <div className="pb-3 border-b border-[#ebe8e1] space-y-1.5">
                <div className="text-[14px] font-medium text-[#52504c]">较 25 Q4 F/T 净变动</div>
                <div className="text-[28px] font-bold text-[#1a365d] leading-none tracking-tight">
                  {ftDelta} 人
                </div>
                <div className="text-[14px] text-[#66635e]">
                  两地占比 {ftShareBaseline}% → {ftShareQ4}%（{ftTotal.q0_25Q4} → {ftTotal.q4} 人）
                </div>
              </div>

              <div className="space-y-2.5 text-[14px]">
                <div className="flex items-baseline justify-between gap-3">
                  <span className="font-semibold text-[#1a365d]">
                    F 地区{" "}
                    <span className="font-normal text-[#52504c] ml-1">
                      {HEADCOUNT.siteByQuarter.F.q0_25Q4} → {HEADCOUNT.siteByQuarter.F.q4} 人
                    </span>
                  </span>
                  <span className="font-bold text-[#1a365d] whitespace-nowrap">
                    {formatSignedDelta(HEADCOUNT.siteByQuarter.F.q4 - HEADCOUNT.siteByQuarter.F.q0_25Q4)} 人（占 {sitePct(HEADCOUNT.siteByQuarter.F.q4).toFixed(1)}%）
                  </span>
                </div>
                <div className="flex items-baseline justify-between gap-3">
                  <span className="font-semibold text-[#1a365d]">
                    T 地区{" "}
                    <span className="font-normal text-[#52504c] ml-1">
                      {HEADCOUNT.siteByQuarter.T.q0_25Q4} → {HEADCOUNT.siteByQuarter.T.q4} 人
                    </span>
                  </span>
                  <span className="font-bold text-[#1a365d] whitespace-nowrap">
                    {formatSignedDelta(HEADCOUNT.siteByQuarter.T.q4 - HEADCOUNT.siteByQuarter.T.q0_25Q4)} 人（占 {sitePct(HEADCOUNT.siteByQuarter.T.q4).toFixed(1)}%）
                  </span>
                </div>
                <div className="pt-2 border-t border-[#ebe8e1] flex items-baseline justify-between gap-3">
                  <span className="font-medium text-[#262523]">
                    S 地区{" "}
                    <span className="font-normal text-[#66635e] ml-1">
                      {HEADCOUNT.siteByQuarter.S.q0_25Q4} → {HEADCOUNT.siteByQuarter.S.q4} 人
                    </span>
                  </span>
                  <span className="font-semibold text-[#52504c] whitespace-nowrap">
                    {formatSignedDelta(HEADCOUNT.siteByQuarter.S.q4 - HEADCOUNT.siteByQuarter.S.q0_25Q4)} 人（占 {sitePct(HEADCOUNT.siteByQuarter.S.q4).toFixed(1)}%）
                  </span>
                </div>
                <div className="flex items-baseline justify-between gap-3">
                  <span className="font-medium text-[#262523]">
                    D 地区{" "}
                    <span className="font-normal text-[#66635e] ml-1">
                      {HEADCOUNT.siteByQuarter.D.q0_25Q4} → {HEADCOUNT.siteByQuarter.D.q4} 人
                    </span>
                  </span>
                  <span className="font-semibold text-[#52504c] whitespace-nowrap">
                    {formatSignedDelta(HEADCOUNT.siteByQuarter.D.q4 - HEADCOUNT.siteByQuarter.D.q0_25Q4)} 人（占 {sitePct(HEADCOUNT.siteByQuarter.D.q4).toFixed(1)}%）
                  </span>
                </div>
              </div>
            </div>

            {/* 右列：四个地区分季明细表 */}
            <div className="lg:col-span-7 py-5 lg:py-6 lg:pl-7 overflow-x-auto tabular-nums min-w-0 flex flex-col justify-center">
              <table className="w-full min-w-[540px] lg:h-full border-collapse text-[14px] tabular-nums">
                <thead>
                  <tr className="border-b border-b-[#141413] text-[14px] font-bold text-[#52504c]">
                    <th className="report-sticky-col py-3 pl-2 pr-2.5 text-left text-[14px] font-semibold text-[#141413] whitespace-nowrap">
                      地区
                    </th>
                    <th className="py-3 px-2 text-right whitespace-nowrap text-[#66635e]">25 Q4</th>
                    <th className="py-3 px-2 text-right whitespace-nowrap">26 Q1</th>
                    <th className="py-3 px-2 text-right whitespace-nowrap">26 Q2</th>
                    <th className="py-3 px-2 text-right whitespace-nowrap">26 Q3</th>
                    <th className="py-3 px-2.5 text-right font-bold text-[#1a365d] whitespace-nowrap">
                      26 Q4
                    </th>
                    <th className="py-3 pl-2.5 pr-2 text-right font-bold text-[#52504c] whitespace-nowrap">
                      26 Q4 占比
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#ebe8e1]">
                  {fourRegions.map((region) => (
                    <tr
                      key={region.name}
                      className={region.isFocus ? "bg-[#f5f3ef]/80" : "hover:bg-[#faf9f6]"}
                    >
                      <td className={`report-sticky-col py-3 pl-2 pr-2.5 text-left whitespace-nowrap ${region.isFocus ? "bg-[#f5f3ef]/80" : ""}`}>
                        <div className="flex items-center gap-2">
                          <span
                            className="w-2.5 h-2.5 shrink-0 inline-block"
                            style={{ backgroundColor: region.color }}
                          />
                          <span
                            className={`text-[15px] font-bold ${
                              region.isFocus ? "text-[#1a365d]" : "text-[#141413]"
                            }`}
                          >
                            {region.name}
                          </span>
                        </div>
                      </td>
                      <td
                        className={`py-3 px-2 text-right whitespace-nowrap ${
                          region.isFocus ? "text-[#52504c] font-medium" : "text-[#66635e]"
                        }`}
                      >
                        {region.q0_25Q4}
                      </td>
                      <td
                        className={`py-3 px-2 text-right whitespace-nowrap ${
                          region.isFocus ? "text-[#262523] font-medium" : "text-[#52504c]"
                        }`}
                      >
                        <span>{region.q1}</span>
                        <HeadcountQoqArrow prev={region.q0_25Q4} curr={region.q1} prevLabel="25 Q4" />
                      </td>
                      <td
                        className={`py-3 px-2 text-right whitespace-nowrap ${
                          region.isFocus ? "text-[#262523] font-medium" : "text-[#52504c]"
                        }`}
                      >
                        <span>{region.q2}</span>
                        <HeadcountQoqArrow prev={region.q1} curr={region.q2} prevLabel="26 Q1" />
                      </td>
                      <td
                        className={`py-3 px-2 text-right whitespace-nowrap ${
                          region.isFocus ? "text-[#141413] font-semibold" : "text-[#262523]"
                        }`}
                      >
                        <span>{region.q3}</span>
                        <HeadcountQoqArrow prev={region.q2} curr={region.q3} prevLabel="26 Q2" />
                      </td>
                      <td
                        className={`py-3 px-2.5 text-right text-[15px] whitespace-nowrap ${
                          region.isFocus ? "font-bold text-[#1a365d]" : "font-semibold text-[#141413]"
                        }`}
                      >
                        <span>{region.q4} 人</span>
                        <HeadcountQoqArrow prev={region.q3} curr={region.q4} prevLabel="26 Q3" />
                      </td>
                      <td className="py-3 pl-2.5 pr-2 text-right">
                        <div className="flex items-center justify-end gap-2">
                          <div className="w-14 h-1.5 bg-[#ebe8e1] hidden sm:block overflow-hidden">
                            <div
                              className="h-full"
                              style={{ width: `${Math.min(100, (region.pct / 60) * 100)}%`, backgroundColor: region.color }}
                            />
                          </div>
                          <span
                            className={`font-bold min-w-[44px] ${
                              region.isFocus ? "text-[#1a365d]" : "text-[#52504c]"
                            }`}
                          >
                            {region.share}
                          </span>
                        </div>
                      </td>
                    </tr>
                  ))}
                  {/* 合计 */}
                  <tr className="border-t border-t-[#141413] bg-[#faf9f6]">
                    <td className="py-3 pl-2 pr-2.5 text-left font-bold text-[#141413] whitespace-nowrap">
                    合计
                    </td>
                    <td className="py-3 px-2 text-right font-bold text-[#66635e] whitespace-nowrap">{HEADCOUNT.onsiteTotal.q0_25Q4}</td>
                    <td className="py-3 px-2 text-right font-bold text-[#52504c] whitespace-nowrap">
                      <span>{HEADCOUNT.onsiteTotal.q1}</span>
                      <HeadcountQoqArrow prev={HEADCOUNT.onsiteTotal.q0_25Q4} curr={HEADCOUNT.onsiteTotal.q1} prevLabel="25 Q4" />
                    </td>
                    <td className="py-3 px-2 text-right font-bold text-[#52504c] whitespace-nowrap">
                      <span>{HEADCOUNT.onsiteTotal.q2}</span>
                      <HeadcountQoqArrow prev={HEADCOUNT.onsiteTotal.q1} curr={HEADCOUNT.onsiteTotal.q2} prevLabel="26 Q1" />
                    </td>
                    <td className="py-3 px-2 text-right font-bold text-[#141413] whitespace-nowrap">
                      <span>{HEADCOUNT.onsiteTotal.q3}</span>
                      <HeadcountQoqArrow prev={HEADCOUNT.onsiteTotal.q2} curr={HEADCOUNT.onsiteTotal.q3} prevLabel="26 Q2" />
                    </td>
                    <td className="py-3 px-2.5 text-right font-bold text-[#1a365d] text-[15px] whitespace-nowrap">
                      <span>{HEADCOUNT.onsiteTotal.q4} 人</span>
                      <HeadcountQoqArrow prev={HEADCOUNT.onsiteTotal.q3} curr={HEADCOUNT.onsiteTotal.q4} prevLabel="26 Q3" />
                    </td>
                    <td className="py-3 pl-2.5 pr-2 text-right font-bold text-[#1a365d] whitespace-nowrap">100.0%</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
