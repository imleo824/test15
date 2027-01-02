import React from "react";
import { ReportSubmoduleHeader, ReportChartLegend } from "../../ReportSections";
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
 * IBCS 季度瀑布桥图：完整呈现 Q1 → Q2 → Q3 → Q4 人数演进，并隔离年初峰值 524 口径
 * - 季度主链：Q1 515 → (-28) → Q2 487 → (-31) → Q3 456 → (-100) → Q4 356（净减 159 人）
 * - 清退构成：外包 131 人、远程 19 人、低效 9 人
 */
const waterfallSteps: WaterfallStep[] = [
  {
    key: "q1",
    label: "26 Q1",
    sublabel: "期初全员",
    start: 0,
    end: HEADCOUNT.q1,
    deltaText: `${HEADCOUNT.q1} 人`,
    fill: "#141413",
    labelColor: "#141413",
    isTotal: true,
  },
  {
    key: "d12",
    label: "Q1→Q2",
    sublabel: `净减 ${HEADCOUNT.q1 - HEADCOUNT.q2}`,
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
    deltaText: `${HEADCOUNT.q2} 人`,
    fill: "#141413",
    labelColor: "#141413",
    isTotal: true,
  },
  {
    key: "d23",
    label: "Q2→Q3",
    sublabel: `净减 ${HEADCOUNT.q2 - HEADCOUNT.q3}`,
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
    deltaText: `${HEADCOUNT.q3} 人`,
    fill: "#141413",
    labelColor: "#141413",
    isTotal: true,
  },
  {
    key: "d34",
    label: "Q3→Q4",
    sublabel: `净减 ${HEADCOUNT.q3 - HEADCOUNT.q4}`,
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
    deltaText: `${HEADCOUNT.q4} 人`,
    fill: "#1a365d",
    labelColor: "#1a365d",
    isTotal: true,
  },
];

const fourRegions = [
  {
    name: "S",
    ...HEADCOUNT.siteByQuarter.S,
    share: "59.3%",
    pct: 59.3,
    isFocus: false,
    color: "#52504c",
  },
  {
    name: "D",
    ...HEADCOUNT.siteByQuarter.D,
    share: "32.3%",
    pct: 32.3,
    isFocus: false,
    color: "#78736a",
  },
  {
    name: "F",
    ...HEADCOUNT.siteByQuarter.F,
    share: "6.7%",
    pct: 6.7,
    isFocus: true,
    color: "#1a365d",
  },
  {
    name: "T",
    ...HEADCOUNT.siteByQuarter.T,
    share: "1.7%",
    pct: 1.7,
    isFocus: true,
    color: "#1a365d",
  },
];

const ftTotal = {
  q1: HEADCOUNT.siteByQuarter.F.q1 + HEADCOUNT.siteByQuarter.T.q1,
  q2: HEADCOUNT.siteByQuarter.F.q2 + HEADCOUNT.siteByQuarter.T.q2,
  q3: HEADCOUNT.siteByQuarter.F.q3 + HEADCOUNT.siteByQuarter.T.q3,
  q4: HEADCOUNT.siteByQuarter.F.q4 + HEADCOUNT.siteByQuarter.T.q4,
};

const ftShareQ1 = ((ftTotal.q1 / HEADCOUNT.onsiteTotal.q1) * 100).toFixed(1);
const ftShareQ4 = ((ftTotal.q4 / HEADCOUNT.onsiteTotal.q4) * 100).toFixed(1);
const ftDelta = ftTotal.q4 - ftTotal.q1;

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
  const chartRight = 584;
  const chartTop = 58;
  const chartBottom = 240;
  const chartHeight = chartBottom - chartTop;
  const yOf = (v: number) => chartBottom - (v / maxVal) * chartHeight;
  const ticks = [0, 150, 300, 450, 600];
  const slotWidth = (chartRight - chartLeft) / waterfallSteps.length;
  const barWidth = 54;
  const q1CenterX = chartLeft + slotWidth * 0.5;
  const q4CenterX = chartLeft + slotWidth * 6.5;

  return (
    <svg
      viewBox="0 0 600 288"
      className="w-full h-auto lg:max-h-[288px] mx-auto block select-none"
      role="img"
      aria-label={`Q1 至 Q4 全员人数变化瀑布桥图：Q1 在职 ${HEADCOUNT.q1} 人，经 Q2 降至 ${HEADCOUNT.q2} 人（-${HEADCOUNT.q1 - HEADCOUNT.q2}）、Q3 降至 ${HEADCOUNT.q3} 人（-${HEADCOUNT.q2 - HEADCOUNT.q3}）、Q4 云盾加速清退降至 ${HEADCOUNT.q4} 人（-${HEADCOUNT.q3 - HEADCOUNT.q4}），累计净减 ${Math.abs(HEADCOUNT.netDelta)} 人（${HEADCOUNT.netPct}）。`}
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

      {/* IBCS Q1 → Q4 起止跨度变幅尺 */}
      <IbcsSpanCalloutSvg
        x1={q1CenterX}
        y1={yOf(HEADCOUNT.q1) - 24}
        x2={q4CenterX}
        y2={yOf(HEADCOUNT.q4) - 24}
        railY={22}
        label={`${HEADCOUNT.netPct}（${HEADCOUNT.netDelta} 人）`}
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
              fill={step.isTotal ? "#141413" : "#52504c"}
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
          <div className="bg-[#faf9f6] border-t-[2px] border-t-[#141413] border-b border-b-[#e5e1d8] px-5 py-6 sm:px-6 sm:py-7 flex flex-col justify-between gap-4">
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
                <div className="text-[14px] text-[#66635e] mb-0.5">26 Q1</div>
                <div className="text-[17px] font-medium text-[#52504c] leading-none whitespace-nowrap">
                  {HEADCOUNT.q1} 人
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
                "累计清退外包 [[131 人]]、远程 [[19 人]]及低效 [[9 人]]，现已全部转为[[场地全职审核]]。"
              )}
            </p>
          </div>

          {/* 02 提升人效 */}
          <div className="bg-[#faf9f6] border-t-[2px] border-t-[#141413] border-b border-b-[#e5e1d8] px-5 py-6 sm:px-6 sm:py-7 flex flex-col justify-between gap-4">
            <div className="space-y-2.5">
              <div className="flex items-baseline gap-2">
                <span className="text-[14px] font-semibold tracking-[0.04em] text-[#66635e] leading-none">02</span>
                <span className="text-[18px] sm:text-[19px] font-bold text-[#141413] tracking-[-0.01em] leading-[1.45]">提升人效</span>
              </div>
              <div className="text-[36px] sm:text-[40px] font-bold text-[#141413] leading-none tracking-[-0.025em] whitespace-nowrap pt-1">
                {PER_CAPITA_ORDERS.pct}
              </div>
              <div className="text-[14px] font-medium text-[#52504c] whitespace-nowrap">
                {PER_CAPITA_ORDERS.delta} 单/人
              </div>
            </div>

            {/* 第二层：前后变化对照 */}
            <div className="py-3.5 border-t border-b border-[#e5e1d8] grid grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-center gap-3 min-h-[68px]">
              <div className="min-w-0">
                <div className="text-[14px] text-[#66635e] mb-0.5">26 Q1 人均</div>
                <div className="text-[17px] font-medium text-[#52504c] leading-none whitespace-nowrap">
                  {PER_CAPITA_ORDERS.q1.toLocaleString("en-US")} 单
                </div>
              </div>
              <span className="text-[#66635e] text-[14px]" aria-hidden="true">→</span>
              <div className="min-w-0 text-right">
                <div className="text-[14px] font-medium text-[#141413] mb-0.5">26 Q4 人均</div>
                <div className="text-[18px] font-bold text-[#141413] leading-none whitespace-nowrap">
                  {PER_CAPITA_ORDERS.q4.toLocaleString("en-US")} 单
                </div>
              </div>
            </div>

            {/* 第三层：口径说明 */}
            <p className="text-[15px] text-[#2b2a27] leading-[1.72] flex-1">
              {highlightNumbers(
                `月均总单 [[488.5 万单]] ÷ 期末总人数（含系统直出分流）；净减 [[${Math.abs(HEADCOUNT.netDelta)} 人]]后人均升至 [[${PER_CAPITA_ORDERS.q4.toLocaleString("en-US")} 单]]。`
              )}
            </p>
          </div>

          {/* 03 绩效改革：机制转向 */}
          <div className="bg-[#faf9f6] border-t-[2px] border-t-[#141413] border-b border-b-[#e5e1d8] px-5 py-6 sm:px-6 sm:py-7 flex flex-col justify-between gap-4">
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
                "取消单人拦截额导向，改以小组为单位考核[[差错率与时效]]，同步执行[[末位淘汰机制]]。"
              )}
            </p>
          </div>
        </div>

        {/* 2. 独立模块 A：全年人员规模与结构演变（左说明 + 右瀑布桥图） */}
        <div className="report-exhibit-band flex flex-col gap-3 min-w-0">
          <ReportSubmoduleHeader
            title="全年人员规模与结构演变"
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

          <div className="border-t-[1.5px] border-t-[#141413] border-b border-b-[#e5e1d8] grid grid-cols-1 lg:grid-cols-12 items-stretch lg:min-h-[336px]">
            {/* 左列：图表口径与季度变动拆解 */}
            <div className="lg:col-span-5 bg-[#faf9f6] p-5 lg:p-6 border-b lg:border-b-0 lg:border-r border-[#e5e1d8] flex flex-col justify-start gap-3.5 tabular-nums">
              <p className="pb-3 border-b border-[#ebe8e1] lg:min-h-[58px] text-[14px] sm:text-[15px] text-[#52504c] leading-[1.68]">
                {highlightNumbers(
                  `综合成本预计下降约 [[500 w/月]]，远程及外包清退后[[泄密面收窄]]。`
                )}
              </p>

              <div className="pb-3 border-b border-[#ebe8e1] space-y-1.5">
                <div className="text-[14px] font-medium text-[#52504c]">全年在职净变动</div>
                <div className="text-[28px] font-bold text-[#1a365d] leading-none tracking-tight">
                  {HEADCOUNT.netDelta} 人
                </div>
                <div className="text-[14px] text-[#66635e]">{HEADCOUNT.netPct}</div>
              </div>

              <div className="space-y-2.5 text-[14px]">
                <div className="flex items-baseline justify-between gap-3">
                  <span className="font-medium text-[#262523]">
                    Q1 → Q2 <span className="font-normal text-[#66635e] ml-1">{HEADCOUNT.q1} → {HEADCOUNT.q2} 人 · 占净减 17.6%</span>
                  </span>
                  <span className="font-semibold text-[#141413] whitespace-nowrap">-{HEADCOUNT.q1 - HEADCOUNT.q2} 人</span>
                </div>
                <div className="flex items-baseline justify-between gap-3">
                  <span className="font-medium text-[#262523]">
                    Q2 → Q3 <span className="font-normal text-[#66635e] ml-1">{HEADCOUNT.q2} → {HEADCOUNT.q3} 人 · 占净减 19.5%</span>
                  </span>
                  <span className="font-semibold text-[#141413] whitespace-nowrap">-{HEADCOUNT.q2 - HEADCOUNT.q3} 人</span>
                </div>
                <div className="flex items-baseline justify-between gap-3">
                  <span className="font-semibold text-[#141413]">
                    Q3 → Q4 <span className="font-normal text-[#66635e] ml-1">{HEADCOUNT.q3} → {HEADCOUNT.q4} 人 · 占净减 62.9%</span>
                  </span>
                  <span className="font-bold text-[#1a365d] whitespace-nowrap">-{HEADCOUNT.q3 - HEADCOUNT.q4} 人</span>
                </div>
                <div className="pt-2 border-t border-[#ebe8e1] flex items-baseline justify-between gap-3">
                  <span className="font-medium text-[#262523]">
                    清退构成{" "}
                    <span className="font-normal text-[#66635e] ml-1 whitespace-nowrap">
                      外包 131 · 远程 19 · 低效 9
                    </span>
                  </span>
                  <span className="font-bold text-[#1a365d] whitespace-nowrap">
                    {HEADCOUNT.netDelta} 人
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

        {/* 3. 独立模块 B：四地人数分布（重点强调 F 与 T 的人数变化） */}
        <div className="report-exhibit-band flex flex-col gap-3 min-w-0">
          <ReportSubmoduleHeader
            title="四地人数分布"
            rightContent="单位：人"
          />

          <div className="border-t-[1.5px] border-t-[#141413] border-b border-b-[#e5e1d8] grid grid-cols-1 lg:grid-cols-12 items-stretch lg:min-h-[336px]">
            {/* 左列：重点强调 F 与 T 人数变化（逐步转移、降低业务风险） */}
            <div className="lg:col-span-5 bg-[#faf9f6] p-5 lg:p-6 border-b lg:border-b-0 lg:border-r border-[#e5e1d8] flex flex-col justify-start gap-3.5 tabular-nums">
              <p className="pb-3 border-b border-[#ebe8e1] lg:min-h-[58px] text-[14px] sm:text-[15px] text-[#52504c] leading-[1.6]">
                {highlightNumbers(
                  `及时基于政策做[[合理转移]]，确保极端情况下的业务稳定与信息安全风险。`
                )}
              </p>

              <div className="pb-3 border-b border-[#ebe8e1] space-y-1.5">
                <div className="text-[14px] font-medium text-[#52504c]">F + T 人数变化</div>
                <div className="text-[28px] font-bold text-[#1a365d] leading-none tracking-tight">
                  {ftDelta} 人
                </div>
                <div className="text-[14px] text-[#66635e]">
                  占比 {ftShareQ1}% → {ftShareQ4}%
                </div>
              </div>

              <div className="space-y-2.5 text-[14px]">
                <div className="flex items-baseline justify-between gap-3">
                  <span className="font-semibold text-[#1a365d]">
                    F 地区{" "}
                    <span className="font-normal text-[#52504c] ml-1">
                      {HEADCOUNT.siteByQuarter.F.q1} → {HEADCOUNT.siteByQuarter.F.q4} 人
                    </span>
                  </span>
                  <span className="font-bold text-[#1a365d] whitespace-nowrap">
                    {HEADCOUNT.siteByQuarter.F.q4 - HEADCOUNT.siteByQuarter.F.q1} 人（占 6.7%）
                  </span>
                </div>
                <div className="flex items-baseline justify-between gap-3">
                  <span className="font-semibold text-[#1a365d]">
                    T 地区{" "}
                    <span className="font-normal text-[#52504c] ml-1">
                      {HEADCOUNT.siteByQuarter.T.q1} → {HEADCOUNT.siteByQuarter.T.q4} 人
                    </span>
                  </span>
                  <span className="font-bold text-[#1a365d] whitespace-nowrap">
                    {HEADCOUNT.siteByQuarter.T.q4 - HEADCOUNT.siteByQuarter.T.q1} 人（占 1.7%）
                  </span>
                </div>
                <div className="pt-2 border-t border-[#ebe8e1] flex items-baseline justify-between gap-3">
                  <span className="font-medium text-[#262523]">
                    S 地区{" "}
                    <span className="font-normal text-[#66635e] ml-1">
                      {HEADCOUNT.siteByQuarter.S.q1} → {HEADCOUNT.siteByQuarter.S.q4} 人
                    </span>
                  </span>
                  <span className="font-semibold text-[#52504c] whitespace-nowrap">
                    {HEADCOUNT.siteByQuarter.S.q4 - HEADCOUNT.siteByQuarter.S.q1} 人（占 59.3%）
                  </span>
                </div>
                <div className="flex items-baseline justify-between gap-3">
                  <span className="font-medium text-[#262523]">
                    D 地区{" "}
                    <span className="font-normal text-[#66635e] ml-1">
                      {HEADCOUNT.siteByQuarter.D.q1} → {HEADCOUNT.siteByQuarter.D.q4} 人
                    </span>
                  </span>
                  <span className="font-semibold text-[#52504c] whitespace-nowrap">
                    {HEADCOUNT.siteByQuarter.D.q4 - HEADCOUNT.siteByQuarter.D.q1} 人（占 32.3%）
                  </span>
                </div>
              </div>
            </div>

            {/* 右列：四个地区分季明细表 */}
            <div className="lg:col-span-7 py-5 lg:py-6 lg:pl-7 overflow-x-auto tabular-nums min-w-0 flex flex-col justify-center">
              <table className="w-full lg:h-full border-collapse text-[14px] tabular-nums">
                <thead>
                  <tr className="border-b-[1.5px] border-b-[#141413] text-[14px] font-bold text-[#52504c]">
                    <th className="report-sticky-col py-3 pl-2 pr-2.5 text-left text-[14px] font-semibold text-[#141413] whitespace-nowrap">
                      地区
                    </th>
                    <th className="py-3 px-2 text-right whitespace-nowrap">Q1</th>
                    <th className="py-3 px-2 text-right whitespace-nowrap">Q2</th>
                    <th className="py-3 px-2 text-right whitespace-nowrap">Q3</th>
                    <th className="py-3 px-2.5 text-right font-bold text-[#1a365d] whitespace-nowrap">
                      Q4
                    </th>
                    <th className="py-3 pl-2.5 pr-2 text-right font-bold text-[#52504c] whitespace-nowrap">
                      Q4 占比
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#ebe8e1]">
                  {fourRegions.map((region) => (
                    <tr
                      key={region.name}
                      className={region.isFocus ? "bg-[#f6f8fb]" : "hover:bg-[#faf9f6]"}
                    >
                      <td className={`report-sticky-col py-3 pl-2 pr-2.5 text-left whitespace-nowrap ${region.isFocus ? "bg-[#f6f8fb]" : ""}`}>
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
                          region.isFocus ? "text-[#262523] font-medium" : "text-[#52504c]"
                        }`}
                      >
                        {region.q1}
                      </td>
                      <td
                        className={`py-3 px-2 text-right whitespace-nowrap ${
                          region.isFocus ? "text-[#262523] font-medium" : "text-[#52504c]"
                        }`}
                      >
                        <span>{region.q2}</span>
                        <HeadcountQoqArrow prev={region.q1} curr={region.q2} prevLabel="Q1" />
                      </td>
                      <td
                        className={`py-3 px-2 text-right whitespace-nowrap ${
                          region.isFocus ? "text-[#141413] font-semibold" : "text-[#262523]"
                        }`}
                      >
                        <span>{region.q3}</span>
                        <HeadcountQoqArrow prev={region.q2} curr={region.q3} prevLabel="Q2" />
                      </td>
                      <td
                        className={`py-3 px-2.5 text-right text-[15px] whitespace-nowrap ${
                          region.isFocus ? "font-bold text-[#1a365d]" : "font-semibold text-[#141413]"
                        }`}
                      >
                        <span>{region.q4} 人</span>
                        <HeadcountQoqArrow prev={region.q3} curr={region.q4} prevLabel="Q3" />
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
                  <tr className="border-t-[1.5px] border-t-[#141413] bg-[#faf9f6]">
                    <td className="py-3 pl-2 pr-2.5 text-left font-bold text-[#141413] whitespace-nowrap">
                      合计
                    </td>
                    <td className="py-3 px-2 text-right font-bold text-[#52504c] whitespace-nowrap">{HEADCOUNT.onsiteTotal.q1}</td>
                    <td className="py-3 px-2 text-right font-bold text-[#52504c] whitespace-nowrap">
                      <span>{HEADCOUNT.onsiteTotal.q2}</span>
                      <HeadcountQoqArrow prev={HEADCOUNT.onsiteTotal.q1} curr={HEADCOUNT.onsiteTotal.q2} prevLabel="Q1" />
                    </td>
                    <td className="py-3 px-2 text-right font-bold text-[#141413] whitespace-nowrap">
                      <span>{HEADCOUNT.onsiteTotal.q3}</span>
                      <HeadcountQoqArrow prev={HEADCOUNT.onsiteTotal.q2} curr={HEADCOUNT.onsiteTotal.q3} prevLabel="Q2" />
                    </td>
                    <td className="py-3 px-2.5 text-right font-bold text-[#1a365d] text-[15px] whitespace-nowrap">
                      <span>{HEADCOUNT.onsiteTotal.q4} 人</span>
                      <HeadcountQoqArrow prev={HEADCOUNT.onsiteTotal.q3} curr={HEADCOUNT.onsiteTotal.q4} prevLabel="Q3" />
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
