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

const workplaceBreakdown = [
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
                `月均总单 488.5 万 ÷ 期末总人数（含系统直出分流）；净减 [[${Math.abs(HEADCOUNT.netDelta)} 人]]后人均升至 [[${PER_CAPITA_ORDERS.q4.toLocaleString("en-US")} 单]]。`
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
                  { label: "全员在职（Q1–Q3）", color: "#141413" },
                  { label: "期末全职（Q4）", color: "#1a365d" },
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

        {/* 3. 独立模块 B：表 1.1（左说明 + 右各场地统计与全员口径对照表） */}
        <div className="report-exhibit-band flex flex-col gap-3 min-w-0">
          <ReportSubmoduleHeader
            title="表 1.1 · 场地统计（S/D/F/T）与全员人数对照"
            rightContent={
              <span className="tabular-nums whitespace-nowrap">
                S {HEADCOUNT.siteQ4.S} 人 · D {HEADCOUNT.siteQ4.D} 人 · F {HEADCOUNT.siteQ4.F} 人 · T {HEADCOUNT.siteQ4.T} 人
              </span>
            }
          />

          <div className="border-t border-t-[#141413] border-b border-b-[#141413] grid grid-cols-1 lg:grid-cols-12 items-stretch lg:min-h-[336px]">
            {/* 左列：场地统计 vs 全员统计关系说明 */}
            <div className="lg:col-span-5 py-5 lg:py-6 lg:pr-7 border-b lg:border-b-0 lg:border-r border-[#ebe8e1] flex flex-col justify-start gap-3.5 tabular-nums">
              <p className="pb-3 border-b border-[#ebe8e1] lg:min-h-[58px] text-[13.5px] text-[#52504c] leading-[1.6]">
                {highlightNumbers(
                  `「场地统计」仅含四地全职（${HEADCOUNT.onsiteTotal.q1}→${HEADCOUNT.onsiteTotal.q2}→${HEADCOUNT.onsiteTotal.q3}→${HEADCOUNT.onsiteTotal.q4} 人）；加上非场地外包与远程（${HEADCOUNT.nonOnsiteTotal.q1}→${HEADCOUNT.nonOnsiteTotal.q2}→${HEADCOUNT.nonOnsiteTotal.q3}→${HEADCOUNT.nonOnsiteTotal.q4} 人）即对应图 1.1「全员统计」（${HEADCOUNT.q1}→${HEADCOUNT.q4} 人）。`
                )}
              </p>

              <div className="pb-3 border-b border-[#ebe8e1] lg:min-h-[66px] flex flex-col justify-between">
                <div className="text-[12.5px] font-medium text-[#52504c]">
                  26 Q4 场地统计与全员统计合流（S / D / F / T）
                </div>
                <div className="flex flex-wrap items-baseline gap-2.5 mt-1">
                  <strong className="text-[28px] font-bold text-[#1a365d] leading-none tracking-tight">
                    {HEADCOUNT.q4} 人
                  </strong>
                  <span className="text-[13.5px] font-semibold text-[#52504c]">
                    场地占比 {((HEADCOUNT.onsiteTotal.q1 / HEADCOUNT.q1) * 100).toFixed(1)}% → 100.0%
                  </span>
                </div>
              </div>

              <div className="space-y-2.5 text-[13px] leading-[1.6] text-[#262523]">
                <div className="flex items-baseline gap-2">
                  <span className="font-semibold text-[#1a365d] shrink-0">01</span>
                  <p>
                    <strong className="font-semibold text-[#141413]">双口径勾稽：</strong>
                    {highlightNumbers(
                      `全员总计（${HEADCOUNT.q1}/${HEADCOUNT.q2}/${HEADCOUNT.q3}/${HEADCOUNT.q4}）= 场地小计（${HEADCOUNT.onsiteTotal.q1}/${HEADCOUNT.onsiteTotal.q2}/${HEADCOUNT.onsiteTotal.q3}/${HEADCOUNT.onsiteTotal.q4}）+ 非场地（${HEADCOUNT.nonOnsiteTotal.q1}/${HEADCOUNT.nonOnsiteTotal.q2}/${HEADCOUNT.nonOnsiteTotal.q3}/${HEADCOUNT.nonOnsiteTotal.q4}）。`
                    )}
                  </p>
                </div>
                <div className="flex items-baseline gap-2">
                  <span className="font-semibold text-[#1a365d] shrink-0">02</span>
                  <p>
                    <strong className="font-semibold text-[#141413]">双主场地承载：</strong>
                    {highlightNumbers(
                      `S、D 两地合计 [[${HEADCOUNT.siteQ4.S + HEADCOUNT.siteQ4.D} 人（${(((HEADCOUNT.siteQ4.S + HEADCOUNT.siteQ4.D) / HEADCOUNT.q4) * 100).toFixed(1)}%）]]，承担核心审单产能。`
                    )}
                  </p>
                </div>
                <div className="flex items-baseline gap-2">
                  <span className="font-semibold text-[#1a365d] shrink-0">03</span>
                  <p>
                    <strong className="font-semibold text-[#141413]">多楼栋分散：</strong>
                    {highlightNumbers("同区域分散至[[不同大楼办公]]，降低集中风险与单点中断影响。")}
                  </p>
                </div>
              </div>
            </div>

            {/* 右列：场地统计明细 + 非场地与全员对账表 */}
            <div className="lg:col-span-7 py-5 lg:py-6 lg:pl-7 overflow-x-auto tabular-nums min-w-0 flex flex-col justify-center">
              <table className="w-full lg:h-full border-collapse text-[14.5px] tabular-nums">
                <thead>
                  <tr className="h-[58px] border-b border-b-[#141413] text-[#52504c]">
                    <th className="py-3 pl-0 pr-2.5 text-left align-bottom">
                      <div className="text-[12.5px] font-bold text-[#52504c] leading-tight whitespace-nowrap">统计维度</div>
                      <div className="mt-1 text-[14.5px] font-bold text-[#141413] leading-tight whitespace-nowrap">场地 / 全员</div>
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
                  {workplaceBreakdown.map((site) => (
                    <tr key={site.name}>
                      <td className="py-3.5 pl-0 pr-2.5 text-left">
                        <div className="flex items-center gap-2">
                          <span
                            className="w-2.5 h-2.5 shrink-0 inline-block"
                            style={{ backgroundColor: site.color }}
                          />
                          <span className="font-bold text-[#141413] text-[15px]">{site.name} 场地</span>
                        </div>
                      </td>
                      <td className="py-3.5 px-2 text-right text-[#52504c] whitespace-nowrap">{site.q1}</td>
                      <td className="py-3.5 px-2 text-right text-[#52504c] whitespace-nowrap">
                        <span>{site.q2}</span>
                        <HeadcountQoqArrow prev={site.q1} curr={site.q2} prevLabel="Q1" />
                      </td>
                      <td className="py-3.5 px-2 text-right text-[#262523] whitespace-nowrap">
                        <span>{site.q3}</span>
                        <HeadcountQoqArrow prev={site.q2} curr={site.q3} prevLabel="Q2" />
                      </td>
                      <td className="py-3.5 px-2.5 text-right font-bold text-[#1a365d] text-[15px] whitespace-nowrap">
                        <span>{site.q4} 人</span>
                        <HeadcountQoqArrow prev={site.q3} curr={site.q4} prevLabel="Q3" />
                      </td>
                      <td className="py-3.5 pl-2.5 pr-0 text-right">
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
                  {/* 场地统计小计 */}
                  <tr className="border-t border-t-[#141413] bg-[#f5f3ef]">
                    <td className="py-3 pl-0 pr-2.5 text-left font-bold text-[#141413] whitespace-nowrap">
                      场地统计小计
                    </td>
                    <td className="py-3 px-2 text-right font-semibold text-[#52504c] whitespace-nowrap">{HEADCOUNT.onsiteTotal.q1}</td>
                    <td className="py-3 px-2 text-right font-semibold text-[#52504c] whitespace-nowrap">
                      <span>{HEADCOUNT.onsiteTotal.q2}</span>
                      <HeadcountQoqArrow prev={HEADCOUNT.onsiteTotal.q1} curr={HEADCOUNT.onsiteTotal.q2} prevLabel="Q1" />
                    </td>
                    <td className="py-3 px-2 text-right font-semibold text-[#262523] whitespace-nowrap">
                      <span>{HEADCOUNT.onsiteTotal.q3}</span>
                      <HeadcountQoqArrow prev={HEADCOUNT.onsiteTotal.q2} curr={HEADCOUNT.onsiteTotal.q3} prevLabel="Q2" />
                    </td>
                    <td className="py-3 px-2.5 text-right font-bold text-[#1a365d] whitespace-nowrap">
                      <span>{HEADCOUNT.onsiteTotal.q4} 人</span>
                      <HeadcountQoqArrow prev={HEADCOUNT.onsiteTotal.q3} curr={HEADCOUNT.onsiteTotal.q4} prevLabel="Q3" />
                    </td>
                    <td className="py-3 pl-2.5 pr-0 text-right font-bold text-[#1a365d] whitespace-nowrap">100.0%</td>
                  </tr>
                  {/* 非场地（外包/远程）差额项 */}
                  <tr>
                    <td className="py-3 pl-0 pr-2.5 text-left text-[#52504c] whitespace-nowrap">
                      + 非场地（外包/远程）
                    </td>
                    <td className="py-3 px-2 text-right text-[#66635e] whitespace-nowrap">{HEADCOUNT.nonOnsiteTotal.q1}</td>
                    <td className="py-3 px-2 text-right text-[#66635e] whitespace-nowrap">{HEADCOUNT.nonOnsiteTotal.q2}</td>
                    <td className="py-3 px-2 text-right text-[#66635e] whitespace-nowrap">{HEADCOUNT.nonOnsiteTotal.q3}</td>
                    <td className="py-3 px-2.5 text-right font-semibold text-[#52504c] whitespace-nowrap">{HEADCOUNT.nonOnsiteTotal.q4} 人</td>
                    <td className="py-3 pl-2.5 pr-0 text-right text-[#66635e] whitespace-nowrap">0.0%</td>
                  </tr>
                  {/* 全员在职总计（与图 1.1 口径一致） */}
                  <tr className="border-t border-t-[#141413]">
                    <td className="py-3.5 pl-0 pr-2.5 text-left font-bold text-[#141413] whitespace-nowrap">
                      全员统计总计
                    </td>
                    <td className="py-3.5 px-2 text-right font-bold text-[#141413] whitespace-nowrap">{HEADCOUNT.q1}</td>
                    <td className="py-3.5 px-2 text-right font-bold text-[#141413] whitespace-nowrap">
                      <span>{HEADCOUNT.q2}</span>
                      <HeadcountQoqArrow prev={HEADCOUNT.q1} curr={HEADCOUNT.q2} prevLabel="Q1" />
                    </td>
                    <td className="py-3.5 px-2 text-right font-bold text-[#141413] whitespace-nowrap">
                      <span>{HEADCOUNT.q3}</span>
                      <HeadcountQoqArrow prev={HEADCOUNT.q2} curr={HEADCOUNT.q3} prevLabel="Q2" />
                    </td>
                    <td className="py-3.5 px-2.5 text-right font-bold text-[#1a365d] text-[15px] whitespace-nowrap">
                      <span>{HEADCOUNT.q4} 人</span>
                      <HeadcountQoqArrow prev={HEADCOUNT.q3} curr={HEADCOUNT.q4} prevLabel="Q3" />
                    </td>
                    <td className="py-3.5 pl-2.5 pr-0 text-right font-bold text-[#141413] whitespace-nowrap">100.0%</td>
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
