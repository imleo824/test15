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

const onsiteSites = [
  {
    name: "S",
    ...HEADCOUNT.siteByQuarter.S,
    share: "59.3%",
    pct: 59.3,
    emphasis: true,
    color: "#1a365d",
  },
  {
    name: "D",
    ...HEADCOUNT.siteByQuarter.D,
    share: "32.3%",
    pct: 32.3,
    emphasis: false,
    color: "#1a365d",
  },
];

const nonOnsiteSites = [
  {
    name: "F",
    ...HEADCOUNT.siteByQuarter.F,
    share: "6.7%",
    pct: 6.7,
    emphasis: false,
    color: "#66635e",
  },
  {
    name: "T",
    ...HEADCOUNT.siteByQuarter.T,
    share: "1.7%",
    pct: 1.7,
    emphasis: false,
    color: "#c7c4bc",
  },
];

const sdTotal = {
  q1: HEADCOUNT.siteByQuarter.S.q1 + HEADCOUNT.siteByQuarter.D.q1,
  q2: HEADCOUNT.siteByQuarter.S.q2 + HEADCOUNT.siteByQuarter.D.q2,
  q3: HEADCOUNT.siteByQuarter.S.q3 + HEADCOUNT.siteByQuarter.D.q3,
  q4: HEADCOUNT.siteByQuarter.S.q4 + HEADCOUNT.siteByQuarter.D.q4,
};

const ftTotal = {
  q1: HEADCOUNT.siteByQuarter.F.q1 + HEADCOUNT.siteByQuarter.T.q1,
  q2: HEADCOUNT.siteByQuarter.F.q2 + HEADCOUNT.siteByQuarter.T.q2,
  q3: HEADCOUNT.siteByQuarter.F.q3 + HEADCOUNT.siteByQuarter.T.q3,
  q4: HEADCOUNT.siteByQuarter.F.q4 + HEADCOUNT.siteByQuarter.T.q4,
};

const sdShareQ1 = ((sdTotal.q1 / HEADCOUNT.onsiteTotal.q1) * 100).toFixed(1);
const sdShareQ4 = ((sdTotal.q4 / HEADCOUNT.onsiteTotal.q4) * 100).toFixed(1);
const sdShareDeltaPp = (Number(sdShareQ4) - Number(sdShareQ1)).toFixed(1);

const ftShareQ1 = ((ftTotal.q1 / HEADCOUNT.onsiteTotal.q1) * 100).toFixed(1);
const ftShareQ4 = ((ftTotal.q4 / HEADCOUNT.onsiteTotal.q4) * 100).toFixed(1);
const ftShareDeltaPp = (Number(ftShareQ4) - Number(ftShareQ1)).toFixed(1);
const ftDelta = ftTotal.q4 - ftTotal.q1;
const ftDeltaPct = ((ftDelta / ftTotal.q1) * 100).toFixed(1);

const HeadcountQoqArrow: React.FC<{
  prev: number;
  curr: number;
  prevLabel: string;
}> = ({ prev, curr, prevLabel }) => {
  if (curr === prev) {
    return (
      <span
        className="ml-1 inline-block w-[0.9em] text-center text-[12px] font-bold leading-none text-[#66635e]"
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
      className={`ml-1 inline-block w-[0.9em] text-center text-[12.5px] font-bold leading-none ${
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
  const barWidth = 42;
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
              fontSize={12}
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
        fontSize={12}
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
              fontSize={step.isTotal ? 13 : 12.5}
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
              fontSize={12.5}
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
                fontSize={12}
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
        {/* 1. 三项核心组织重构指标（每列严格三段分层：核心结论 → 前后对照 → 口径说明） */}
        <div className="report-exhibit-band border-t border-t-[#141413] border-b border-b-[#141413] grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:gap-x-9 divide-[#ebe8e1] items-stretch tabular-nums shrink-0">
          {/* 01 减少人力 */}
          <div className="py-5 flex flex-col justify-between">
            {/* 第一层：维度标题 + 视觉焦点主结果 */}
            <div className="pb-4 space-y-2.5">
              <div className="flex items-baseline justify-between gap-2">
                <div className="text-[14.5px] font-bold text-[#141413]">
                  <span className="text-[#1a365d] font-semibold mr-1.5">01</span>减少人力
                </div>
                <span className="text-[12.5px] font-medium text-[#52504c] whitespace-nowrap">
                  净减 {Math.abs(HEADCOUNT.netDelta)} 人
                </span>
              </div>
              <div className="flex items-baseline gap-2.5 min-h-[42px]">
                <span className="text-[32px] xl:text-[36px] font-bold text-[#1a365d] leading-none tracking-tight whitespace-nowrap">
                  {HEADCOUNT.netPct}
                </span>
                <span className="text-[13px] font-medium text-[#52504c] whitespace-nowrap">
                  Q1 → Q4
                </span>
              </div>
            </div>

            {/* 第二层：前后变化对照 */}
            <div className="py-3.5 border-t border-[#ebe8e1] grid grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-center gap-3 min-h-[68px]">
              <div className="min-w-0">
                <div className="text-[12px] text-[#66635e] mb-0.5">26 Q1</div>
                <div className="text-[16px] xl:text-[17px] font-medium text-[#52504c] leading-none whitespace-nowrap">
                  {HEADCOUNT.q1} 人
                </div>
              </div>
              <span className="text-[#66635e] text-[14px]" aria-hidden="true">→</span>
              <div className="min-w-0 text-right">
                <div className="text-[12px] font-medium text-[#1a365d] mb-0.5">26 Q4</div>
                <div className="text-[17px] xl:text-[18px] font-bold text-[#141413] leading-none whitespace-nowrap">
                  {HEADCOUNT.q4} 人
                </div>
              </div>
            </div>

            {/* 第三层：口径说明 */}
            <p className="border-t border-[#ebe8e1] pt-3 text-[13px] text-[#52504c] leading-[1.64] flex-1">
              {highlightNumbers(
                "外包 131、远程 19、低效 9 人[[有序清退]]，期末转为[[100% 场地全职]]。"
              )}
            </p>
          </div>

          {/* 02 提升人效 */}
          <div className="py-5 flex flex-col justify-between">
            {/* 第一层：维度标题 + 视觉焦点主结果 */}
            <div className="pb-4 space-y-2.5">
              <div className="flex items-baseline justify-between gap-2">
                <div className="text-[14.5px] font-bold text-[#141413]">
                  <span className="text-[#1a365d] font-semibold mr-1.5">02</span>提升人效
                </div>
                <span className="text-[12.5px] font-medium text-[#52504c] whitespace-nowrap">
                  {PER_CAPITA_ORDERS.delta} 单/人
                </span>
              </div>
              <div className="flex items-baseline gap-2.5 min-h-[42px]">
                <span className="text-[32px] xl:text-[36px] font-bold text-[#1a365d] leading-none tracking-tight whitespace-nowrap">
                  {PER_CAPITA_ORDERS.pct}
                </span>
                <span className="text-[13px] font-medium text-[#52504c] whitespace-nowrap">
                  人均单量提升
                </span>
              </div>
            </div>

            {/* 第二层：前后变化对照 */}
            <div className="py-3.5 border-t border-[#ebe8e1] grid grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-center gap-3 min-h-[68px]">
              <div className="min-w-0">
                <div className="text-[12px] text-[#66635e] mb-0.5">26 Q1 人均</div>
                <div className="text-[16px] xl:text-[17px] font-medium text-[#52504c] leading-none whitespace-nowrap">
                  {PER_CAPITA_ORDERS.q1.toLocaleString("en-US")} 单
                </div>
              </div>
              <span className="text-[#66635e] text-[14px]" aria-hidden="true">→</span>
              <div className="min-w-0 text-right">
                <div className="text-[12px] font-medium text-[#1a365d] mb-0.5">26 Q4 人均</div>
                <div className="text-[17px] xl:text-[18px] font-bold text-[#141413] leading-none whitespace-nowrap">
                  {PER_CAPITA_ORDERS.q4.toLocaleString("en-US")} 单
                </div>
              </div>
            </div>

            {/* 第三层：口径说明 */}
            <p className="border-t border-[#ebe8e1] pt-3 text-[13px] text-[#52504c] leading-[1.64] flex-1">
              {highlightNumbers(
                `月均总单 488.5 万单 ÷ 期末总人数（含系统直出分流）；净减 [[${Math.abs(HEADCOUNT.netDelta)} 人]]后人均升至 [[${PER_CAPITA_ORDERS.q4.toLocaleString("en-US")} 单]]。`
              )}
            </p>
          </div>

          {/* 03 绩效改革：机制转向 */}
          <div className="py-5 flex flex-col justify-between">
            {/* 第一层：维度标题 + 视觉焦点主结果 */}
            <div className="pb-4 space-y-2.5">
              <div className="flex items-baseline justify-between gap-2">
                <div className="text-[14.5px] font-bold text-[#141413]">
                  <span className="text-[#1a365d] font-semibold mr-1.5">03</span>绩效改革
                </div>
                <span className="text-[12.5px] font-medium text-[#52504c] whitespace-nowrap">
                  全职协同
                </span>
              </div>
              <div className="flex items-baseline gap-2.5 min-h-[42px]">
                <span className="text-[28px] xl:text-[32px] font-bold text-[#1a365d] leading-none tracking-tight whitespace-nowrap">
                  按组考质效
                </span>
                <span className="text-[13px] font-medium text-[#52504c] whitespace-nowrap">
                  改为团队共担
                </span>
              </div>
            </div>

            {/* 第二层：前后机制对照 */}
            <div className="py-3.5 border-t border-[#ebe8e1] grid grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-center gap-3 min-h-[68px]">
              <div className="min-w-0">
                <div className="text-[12px] text-[#66635e] mb-0.5">原考核规则</div>
                <div className="text-[16px] xl:text-[17px] font-medium text-[#66635e] leading-none whitespace-nowrap line-through decoration-[#66635e]">
                  单人 · 拦截额
                </div>
              </div>
              <span className="text-[#66635e] text-[14px]" aria-hidden="true">→</span>
              <div className="min-w-0 text-right">
                <div className="text-[12px] font-medium text-[#1a365d] mb-0.5">新考核机制</div>
                <div className="text-[17px] xl:text-[18px] font-bold text-[#141413] leading-none whitespace-nowrap">
                  组内排名 · 淘汰
                </div>
              </div>
            </div>

            {/* 第三层：口径说明 */}
            <p className="border-t border-[#ebe8e1] pt-3 text-[13px] text-[#52504c] leading-[1.64] flex-1">
              {highlightNumbers(
                "取消单人拦截额导向，以小组为单位考核[[差错比例与时效]]，执行末位淘汰。"
              )}
            </p>
          </div>
        </div>

        {/* 2. 独立模块 A：图 1.1（左说明 + 右瀑布桥图） */}
        <div className="report-exhibit-band flex flex-col gap-3 min-w-0">
          <ReportSubmoduleHeader
            title={`图 1.1 · 全年人员规模与用工结构演变（${HEADCOUNT.q1} → ${HEADCOUNT.q4} 人）`}
            rightContent={
              <ReportChartLegend
                compact
                items={[
                  { label: "季度值（Q1–Q3）", color: "#141413" },
                  { label: "期末值（Q4）", color: "#1a365d" },
                  { label: "季度净减", color: "#78736a" },
                ]}
              />
            }
          />

          <div className="border-t border-t-[#141413] border-b border-b-[#141413] grid grid-cols-1 lg:grid-cols-12 items-stretch lg:min-h-[336px]">
            {/* 左列：图表口径与季度变动拆解 */}
            <div className="lg:col-span-5 py-5 lg:py-6 lg:pr-7 border-b lg:border-b-0 lg:border-r border-[#ebe8e1] flex flex-col justify-start gap-3.5 tabular-nums">
              <p className="pb-3 border-b border-[#ebe8e1] lg:min-h-[58px] text-[13.5px] text-[#52504c] leading-[1.6]">
                {highlightNumbers(
                  `统计口径为全员期末在职（场地全职 + 外包/远程）；综合成本预计下降约 [[500 万/月]]，外包清退后泄密面收窄。`
                )}
              </p>

              <div className="pb-3 border-b border-[#ebe8e1] lg:min-h-[66px] flex flex-col justify-between">
                <div className="text-[12.5px] font-medium text-[#52504c]">
                  Q1 → Q4 全员在职净变动（期初 {HEADCOUNT.q1} → 期末 {HEADCOUNT.q4}）
                </div>
                <div className="flex flex-wrap items-baseline gap-2.5 mt-1">
                  <strong className="text-[28px] font-bold text-[#1a365d] leading-none tracking-tight">
                    {HEADCOUNT.netDelta} 人
                  </strong>
                  <span className="text-[13.5px] font-semibold text-[#141413]">{HEADCOUNT.netPct}</span>
                </div>
              </div>

              <div className="space-y-2.5 text-[13.5px]">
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

        {/* 3. 独立模块 B：表 1.1（场地 S/D 与非场地 F/T 收拢对照） */}
        <div className="report-exhibit-band flex flex-col gap-3 min-w-0">
          <ReportSubmoduleHeader
            title="表 1.1 · 场地与非场地分布（S/D 场地 · F/T 非场地）"
            rightContent={
              <span className="tabular-nums whitespace-nowrap">
                场地 S {HEADCOUNT.siteQ4.S} · D {HEADCOUNT.siteQ4.D} 人 ／ 非场地 F {HEADCOUNT.siteQ4.F} · T {HEADCOUNT.siteQ4.T} 人
              </span>
            }
          />

          <div className="border-t border-t-[#141413] border-b border-b-[#141413] grid grid-cols-1 lg:grid-cols-12 items-stretch lg:min-h-[336px]">
            {/* 左列：非场地向场地收拢的核心变化 */}
            <div className="lg:col-span-5 py-5 lg:py-6 lg:pr-7 border-b lg:border-b-0 lg:border-r border-[#ebe8e1] flex flex-col justify-start gap-3.5 tabular-nums">
              <p className="pb-3 border-b border-[#ebe8e1] lg:min-h-[58px] text-[13.5px] text-[#52504c] leading-[1.6]">
                {highlightNumbers(
                  `S、D 为场地办公（[[${sdTotal.q4} 人 / ${sdShareQ4}%]]），同区域分散至[[不同大楼办公]]；F、T 为非场地，随人员逐步压降并向场地收拢，持续降低管理与安全风险。`
                )}
              </p>

              <div className="pb-3 border-b border-[#ebe8e1] lg:min-h-[66px] flex flex-col justify-between">
                <div className="text-[12.5px] font-medium text-[#52504c]">
                  非场地（F + T）规模压降（Q1 {ftTotal.q1} → Q4 {ftTotal.q4} 人）
                </div>
                <div className="flex flex-wrap items-baseline gap-2.5 mt-1">
                  <strong className="text-[28px] font-bold text-[#1a365d] leading-none tracking-tight">
                    {ftDelta} 人
                  </strong>
                  <span className="text-[13.5px] font-semibold text-[#141413]">
                    {ftDeltaPct}%
                  </span>
                  <span className="text-[12.5px] font-medium text-[#52504c]">
                    占比 {ftShareQ1}% → {ftShareQ4}%（{ftShareDeltaPp}pp）
                  </span>
                </div>
              </div>

              <div className="space-y-2.5 text-[13.5px]">
                <div className="flex items-baseline justify-between gap-3">
                  <span className="font-semibold text-[#141413]">
                    场地（S + D）{" "}
                    <span className="font-normal text-[#66635e] ml-1">
                      {sdTotal.q1} → {sdTotal.q4} 人
                    </span>
                  </span>
                  <span className="font-bold text-[#1a365d] whitespace-nowrap">
                    {sdShareQ1}% → {sdShareQ4}%（+{sdShareDeltaPp}pp）
                  </span>
                </div>
                <div className="flex items-baseline justify-between gap-3">
                  <span className="font-semibold text-[#141413]">
                    非场地（F + T）{" "}
                    <span className="font-normal text-[#66635e] ml-1">
                      {ftTotal.q1} → {ftTotal.q4} 人
                    </span>
                  </span>
                  <span className="font-bold text-[#1a365d] whitespace-nowrap">
                    {ftDelta} 人（{ftShareQ1}% → {ftShareQ4}%）
                  </span>
                </div>
                <div className="pt-2 border-t border-[#ebe8e1] flex items-baseline justify-between gap-3">
                  <span className="font-medium text-[#262523]">
                    F · 非场地{" "}
                    <span className="font-normal text-[#66635e] ml-1">
                      {HEADCOUNT.siteByQuarter.F.q1} → {HEADCOUNT.siteByQuarter.F.q4} 人
                    </span>
                  </span>
                  <span className="font-semibold text-[#52504c] whitespace-nowrap">
                    {HEADCOUNT.siteByQuarter.F.q4 - HEADCOUNT.siteByQuarter.F.q1} 人（占 6.7%）
                  </span>
                </div>
                <div className="flex items-baseline justify-between gap-3">
                  <span className="font-medium text-[#262523]">
                    T · 非场地{" "}
                    <span className="font-normal text-[#66635e] ml-1">
                      {HEADCOUNT.siteByQuarter.T.q1} → {HEADCOUNT.siteByQuarter.T.q4} 人
                    </span>
                  </span>
                  <span className="font-semibold text-[#52504c] whitespace-nowrap">
                    {HEADCOUNT.siteByQuarter.T.q4 - HEADCOUNT.siteByQuarter.T.q1} 人（占 1.7%）
                  </span>
                </div>
              </div>
            </div>

            {/* 右列：场地（S/D）与非场地（F/T）分季明细表 */}
            <div className="lg:col-span-7 py-5 lg:py-6 lg:pl-7 overflow-x-auto tabular-nums min-w-0 flex flex-col justify-center">
              <table className="w-full lg:h-full border-collapse text-[14.5px] tabular-nums">
                <thead>
                  <tr className="h-[58px] border-b border-b-[#141413] text-[#52504c]">
                    <th className="py-3 pl-0 pr-2.5 text-left align-bottom">
                      <div className="text-[12.5px] font-bold text-[#52504c] leading-tight whitespace-nowrap">办公属性</div>
                      <div className="mt-1 text-[14.5px] font-bold text-[#141413] leading-tight whitespace-nowrap">点位</div>
                    </th>
                    <th className="py-3 px-2 text-right align-bottom">
                      <div className="text-[12.5px] font-semibold text-[#52504c] leading-tight">Q1</div>
                      <div className="mt-1 text-[13px] font-semibold text-[#66635e] leading-tight">人</div>
                    </th>
                    <th className="py-3 px-2 text-right align-bottom whitespace-nowrap">
                      <div className="text-[12.5px] font-semibold text-[#52504c] leading-tight">Q2</div>
                      <div className="mt-1 text-[13px] font-semibold text-[#66635e] leading-tight">人</div>
                    </th>
                    <th className="py-3 px-2 text-right align-bottom whitespace-nowrap">
                      <div className="text-[12.5px] font-semibold text-[#52504c] leading-tight">Q3</div>
                      <div className="mt-1 text-[13px] font-semibold text-[#66635e] leading-tight">人</div>
                    </th>
                    <th className="py-3 px-2.5 text-right align-bottom whitespace-nowrap">
                      <div className="text-[12.5px] font-bold text-[#1a365d] leading-tight">Q4</div>
                      <div className="mt-1 text-[13px] font-bold text-[#1a365d] leading-tight">人</div>
                    </th>
                    <th className="py-3 pl-2.5 pr-0 text-right align-bottom">
                      <div className="text-[12.5px] font-bold text-[#52504c] leading-tight">Q4 占比</div>
                      <div className="mt-1 text-[13px] font-semibold text-[#66635e] leading-tight">%</div>
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#eeebe4]">
                  {onsiteSites.map((site) => (
                    <tr key={site.name}>
                      <td className="py-3 pl-0 pr-2.5 text-left whitespace-nowrap">
                        <div className="flex items-center gap-2">
                          <span
                            className="w-2.5 h-2.5 shrink-0 inline-block"
                            style={{ backgroundColor: site.color }}
                          />
                          <span className="font-bold text-[#141413] text-[15px]">{site.name}</span>
                        </div>
                      </td>
                      <td className="py-3 px-2 text-right text-[#52504c] whitespace-nowrap">{site.q1}</td>
                      <td className="py-3 px-2 text-right text-[#52504c] whitespace-nowrap">
                        <span>{site.q2}</span>
                        <HeadcountQoqArrow prev={site.q1} curr={site.q2} prevLabel="Q1" />
                      </td>
                      <td className="py-3 px-2 text-right text-[#262523] whitespace-nowrap">
                        <span>{site.q3}</span>
                        <HeadcountQoqArrow prev={site.q2} curr={site.q3} prevLabel="Q2" />
                      </td>
                      <td className="py-3 px-2.5 text-right font-bold text-[#1a365d] text-[15px] whitespace-nowrap">
                        <span>{site.q4} 人</span>
                        <HeadcountQoqArrow prev={site.q3} curr={site.q4} prevLabel="Q3" />
                      </td>
                      <td className="py-3 pl-2.5 pr-0 text-right">
                        <div className="flex items-center justify-end gap-2">
                          <div className="w-14 h-1.5 bg-[#eeebe4] hidden sm:block overflow-hidden">
                            <div
                              className="h-full"
                              style={{ width: `${Math.min(100, (site.pct / 60) * 100)}%`, backgroundColor: site.color }}
                            />
                          </div>
                          <span
                            className={`font-bold min-w-[44px] ${
                              site.emphasis ? "text-[#1a365d]" : "text-[#141413]"
                            }`}
                          >
                            {site.share}
                          </span>
                        </div>
                      </td>
                    </tr>
                  ))}
                  {nonOnsiteSites.map((site) => (
                    <tr key={site.name}>
                      <td className="py-3 pl-0 pr-2.5 text-left whitespace-nowrap">
                        <div className="flex items-center gap-2">
                          <span
                            className="w-2.5 h-2.5 shrink-0 inline-block"
                            style={{ backgroundColor: site.color }}
                          />
                          <span className="font-bold text-[#141413] text-[15px]">{site.name}</span>
                        </div>
                      </td>
                      <td className="py-3 px-2 text-right text-[#52504c] whitespace-nowrap">{site.q1}</td>
                      <td className="py-3 px-2 text-right text-[#52504c] whitespace-nowrap">
                        <span>{site.q2}</span>
                        <HeadcountQoqArrow prev={site.q1} curr={site.q2} prevLabel="Q1" />
                      </td>
                      <td className="py-3 px-2 text-right text-[#262523] whitespace-nowrap">
                        <span>{site.q3}</span>
                        <HeadcountQoqArrow prev={site.q2} curr={site.q3} prevLabel="Q2" />
                      </td>
                      <td className="py-3 px-2.5 text-right font-semibold text-[#52504c] text-[15px] whitespace-nowrap">
                        <span>{site.q4} 人</span>
                        <HeadcountQoqArrow prev={site.q3} curr={site.q4} prevLabel="Q3" />
                      </td>
                      <td className="py-3 pl-2.5 pr-0 text-right">
                        <div className="flex items-center justify-end gap-2">
                          <div className="w-14 h-1.5 bg-[#eeebe4] hidden sm:block overflow-hidden">
                            <div
                              className="h-full"
                              style={{ width: `${Math.min(100, (site.pct / 60) * 100)}%`, backgroundColor: site.color }}
                            />
                          </div>
                          <span className="font-bold min-w-[44px] text-[#52504c]">
                            {site.share}
                          </span>
                        </div>
                      </td>
                    </tr>
                  ))}
                  {/* 合计 */}
                  <tr className="border-t border-t-[#141413]">
                    <td className="py-3 pl-0 pr-2.5 text-left font-bold text-[#141413] whitespace-nowrap">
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
                    <td className="py-3 pl-2.5 pr-0 text-right font-bold text-[#1a365d] whitespace-nowrap">100.0%</td>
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
