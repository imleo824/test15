import React from "react";
import { ReportSubmoduleHeader, ReportChartLegend } from "../../ReportSections";
import { highlightNumbers } from "./utils";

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
 * IBCS 瀑布桥图：严格隔离两条人数口径
 * - 主变动链：Q1 515 → 外包 -131 → 远程 -19 → 低效 -9 → Q4 356（净减 159 人）
 * - 独立基准线：年初峰值 524 人（虚线标注在链外，不混入 Q1→Q4 瀑布加减）
 */
const waterfallSteps: WaterfallStep[] = [
  {
    key: "q1",
    label: "26 Q1",
    sublabel: "期初在职",
    start: 0,
    end: 515,
    deltaText: "515 人",
    fill: "#141413",
    labelColor: "#141413",
    isTotal: true,
  },
  {
    key: "outsource",
    label: "清退外包",
    sublabel: "占净减 82.4%",
    start: 515,
    end: 384,
    deltaText: "−131",
    fill: "#8c2d19",
    labelColor: "#8c2d19",
  },
  {
    key: "remote",
    label: "清退远程",
    sublabel: "Q2 收口",
    start: 384,
    end: 365,
    deltaText: "−19",
    fill: "#8c2d19",
    labelColor: "#8c2d19",
  },
  {
    key: "low",
    label: "清退低效",
    sublabel: "Q3 淘汰",
    start: 365,
    end: 356,
    deltaText: "−9",
    fill: "#66635e",
    labelColor: "#52504c",
  },
  {
    key: "q4",
    label: "26 Q4",
    sublabel: "全职在职",
    start: 0,
    end: 356,
    deltaText: "356 人",
    fill: "#1a365d",
    labelColor: "#1a365d",
    isTotal: true,
  },
];

const reductionDrivers = [
  { label: "清退外包", delta: "−131 人", share: "占净减 82.4%", color: "#8c2d19" },
  { label: "清退远程", delta: "−19 人", share: "Q2 全面收口", color: "#8c2d19" },
  { label: "清退低效", delta: "−9 人", share: "Q3 末位淘汰", color: "#52504c" },
];

const workplaceBreakdown = [
  {
    name: "S",
    role: "主力场地",
    q1: 215,
    q2: 216,
    q3: 212,
    q4: 211,
    share: "59.3%",
    pct: 59.3,
    emphasis: true,
    color: "#1a365d",
  },
  {
    name: "D",
    role: "主力场地",
    q1: 118,
    q2: 119,
    q3: 114,
    q4: 115,
    share: "32.3%",
    pct: 32.3,
    emphasis: false,
    color: "#1a365d",
  },
  {
    name: "F",
    role: "辅助场地",
    q1: 25,
    q2: 25,
    q3: 24,
    q4: 24,
    share: "6.7%",
    pct: 6.7,
    emphasis: false,
    color: "#66635e",
  },
  {
    name: "T",
    role: "机动点位",
    q1: 7,
    q2: 6,
    q3: 6,
    q4: 6,
    share: "1.7%",
    pct: 1.7,
    emphasis: false,
    color: "#c7c4bc",
  },
];

const HeadcountWaterfallChart: React.FC = () => {
  const maxVal = 600;
  const chartLeft = 44;
  const chartRight = 560;
  const chartTop = 44;
  const chartBottom = 264;
  const chartHeight = chartBottom - chartTop;
  const yOf = (v: number) => chartBottom - (v / maxVal) * chartHeight;
  const peakY = yOf(524);
  const ticks = [0, 150, 300, 450, 600];
  const slotWidth = (chartRight - chartLeft) / waterfallSteps.length;
  const barWidth = 56;

  return (
    <svg
      viewBox="0 0 580 318"
      className="w-full h-auto block select-none"
      role="img"
      aria-label="Q1 至 Q4 人数变化瀑布桥图：515 人经清退外包 131 人、远程 19 人、低效 9 人后降至 356 人；年初峰值 524 人作为独立基准线单独标示。"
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
              fill="#66635e"
              fontSize={11.5}
              fontFamily="var(--font-sans, sans-serif)"
            >
              {t}
            </text>
          </g>
        );
      })}

      {/* 独立基准线：年初峰值 524 人（明确隔离于 Q1→Q4 变动链之外） */}
      <line
        x1={chartLeft}
        y1={peakY}
        x2={chartRight}
        y2={peakY}
        stroke="#52504c"
        strokeWidth={1.2}
        strokeDasharray="5 4"
      />
      <text
        x={chartRight}
        y={peakY - 7}
        textAnchor="end"
        fill="#52504c"
        fontSize={11.5}
        fontWeight={600}
        fontFamily="var(--font-sans, sans-serif)"
      >
        年初峰值 524 人（独立基准 · 不在 Q1→Q4 变动链内）
      </text>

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
                stroke="#787570"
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
              fontSize={step.isTotal ? 13.5 : 13}
              fontWeight={700}
              fontFamily="var(--font-sans, sans-serif)"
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
                fill="#66635e"
                fontSize={11}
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
    <div className="report-chapter-content flex-1 flex flex-col">
      <div id="section-1.1" className="scroll-mt-18 flex-1 flex flex-col gap-7 lg:gap-8">
        {/* 1. 三项核心组织重构指标（极简开放三栏，仅用上下细规则线与竖线分栏） */}
        <div className="report-exhibit-band border-t border-t-[#141413] border-b border-b-[#d6d3cc] grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-[#e7e4de] items-stretch tabular-nums shrink-0">
          {/* 01 减少人力 */}
          <div className="py-5 md:pr-6 flex flex-col gap-3.5">
            <div className="flex items-baseline justify-between gap-2">
              <div className="text-[16px] font-bold text-[#141413]">
                <span className="text-[#1a365d] font-semibold mr-1.5">01</span>减少人力
              </div>
              <span className="text-[14px] font-bold text-[#1a365d] whitespace-nowrap">
                -32.1%
                <span className="text-[12.5px] font-medium text-[#52504c] ml-1.5">净减 168 人</span>
              </span>
            </div>

            <div className="py-2.5 border-y border-[#e7e4de] min-h-[70px] grid grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-center gap-3">
              <div className="min-w-0">
                <div className="text-[12.5px] font-medium text-[#52504c] mb-0.5">年初峰值</div>
                <div className="text-[20px] xl:text-[22px] font-semibold text-[#52504c] leading-none whitespace-nowrap">
                  524 人
                </div>
              </div>
              <span className="text-[#66635e] text-[15px]" aria-hidden="true">→</span>
              <div className="min-w-0 text-right">
                <div className="text-[12.5px] font-semibold text-[#1a365d] mb-0.5">26 Q4 在职</div>
                <div className="text-[25px] xl:text-[28px] font-bold text-[#1a365d] leading-none tracking-tight whitespace-nowrap">
                  356 人
                </div>
              </div>
            </div>

            <p className="text-[14.5px] text-[#262523] leading-[1.68] flex-1">
              {highlightNumbers(
                "Q1 → Q4 净减 [[159 人]]：清退外包 [[131 人]]、远程 [[19 人]]、低效 [[9 人]]；年初峰值至 Q4 净减 [[168 人]]，当前 [[100%]] 为场地全职。"
              )}
            </p>
          </div>

          {/* 02 提升人效 */}
          <div className="py-5 md:px-6 flex flex-col gap-3.5">
            <div className="flex items-baseline justify-between gap-2">
              <div className="text-[16px] font-bold text-[#141413]">
                <span className="text-[#1a365d] font-semibold mr-1.5">02</span>提升人效
              </div>
              <span className="text-[14px] font-bold text-[#1a365d] whitespace-nowrap">
                +47.2%
                <span className="text-[12.5px] font-medium text-[#52504c] ml-1.5">+4,400 单</span>
              </span>
            </div>

            <div className="py-2.5 border-y border-[#e7e4de] min-h-[70px] grid grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-center gap-3">
              <div className="min-w-0">
                <div className="text-[12.5px] font-medium text-[#52504c] mb-0.5">年初人均</div>
                <div className="text-[20px] xl:text-[22px] font-semibold text-[#52504c] leading-none whitespace-nowrap">
                  9,323 单
                </div>
              </div>
              <span className="text-[#66635e] text-[15px]" aria-hidden="true">→</span>
              <div className="min-w-0 text-right">
                <div className="text-[12.5px] font-semibold text-[#1a365d] mb-0.5">26 Q4 人均</div>
                <div className="text-[25px] xl:text-[28px] font-bold text-[#1a365d] leading-none tracking-tight whitespace-nowrap">
                  13,723 单
                </div>
              </div>
            </div>

            <p className="text-[14.5px] text-[#262523] leading-[1.68] flex-1">
              {highlightNumbers(
                "按 1–12 月月均 [[488.5 万]]总单 ÷ 总人数计算（12 月暂估，月底更新）；人数减少 [[168 人]]，整体人均承载升至 [[13,723 单]]（[[+47.2%]]）。"
              )}
            </p>
          </div>

          {/* 03 绩效改革：机制转向（旧规则 → 新规则） */}
          <div className="py-5 md:pl-6 flex flex-col gap-3.5">
            <div className="flex items-baseline justify-between gap-2">
              <div className="text-[16px] font-bold text-[#141413]">
                <span className="text-[#1a365d] font-semibold mr-1.5">03</span>绩效改革
              </div>
              <span className="text-[13px] font-bold text-[#1a365d]">
                末位淘汰
              </span>
            </div>

            <div className="py-2.5 border-y border-[#e7e4de] min-h-[70px] grid grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-center gap-3">
              <div className="min-w-0">
                <div className="text-[12.5px] font-medium text-[#66635e] mb-0.5">原考核规则</div>
                <div className="text-[17px] xl:text-[18.5px] font-medium text-[#66635e] leading-tight whitespace-nowrap line-through decoration-[#c7c4bc]">
                  单人 · 拦截额
                </div>
              </div>
              <span className="text-[#66635e] text-[15px]" aria-hidden="true">→</span>
              <div className="min-w-0 text-right">
                <div className="text-[12.5px] font-semibold text-[#1a365d] mb-0.5">新考核机制</div>
                <div className="text-[19px] xl:text-[21px] font-bold text-[#1a365d] leading-tight tracking-tight whitespace-nowrap">
                  按组 · 考质效
                </div>
              </div>
            </div>

            <p className="text-[14.5px] text-[#262523] leading-[1.68] flex-1">
              {highlightNumbers(
                "取消以拦截额为主导的考核，改为聚焦[[质量和效率]]、[[按组考核]]，实行[[组内质效排名]]与[[末位淘汰]]。"
              )}
            </p>
          </div>
        </div>

        {/* 2. 左图右表：IBCS 瀑布桥图（隔离 524 与 515 口径） + 场地分布与季度构成表 */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch flex-1">
          {/* 左侧：Q1→Q4 瀑布桥图 */}
          <div className="report-exhibit-band lg:col-span-6 flex flex-col gap-3 min-w-0">
            <ReportSubmoduleHeader
              title="图 1.0-A · 人数变动瀑布桥（Q1 → Q4）"
              rightContent={
                <ReportChartLegend
                  compact
                  items={[
                    { label: "期初/期末", color: "#1a365d" },
                    { label: "清退减少", color: "#8c2d19" },
                  ]}
                />
              }
            />

            <div className="border-t border-t-[#141413] border-b border-b-[#d6d3cc] py-4 flex-1 flex flex-col justify-between gap-4">
              <div className="w-full bg-transparent pt-2">
                <HeadcountWaterfallChart />
              </div>

              <div className="grid grid-cols-3 divide-x divide-[#e7e4de] border-t border-[#e7e4de] pt-3 tabular-nums">
                {reductionDrivers.map((d) => (
                  <div key={d.label} className="px-3 first:pl-0 last:pr-0">
                    <div className="text-[12.5px] font-medium text-[#52504c]">{d.label}</div>
                    <div className="text-[16px] font-bold leading-tight mt-0.5" style={{ color: d.color }}>
                      {d.delta}
                    </div>
                    <div className="text-[12px] text-[#66635e] mt-0.5">{d.share}</div>
                  </div>
                ))}
              </div>

              <p className="report-no-underline text-[13px] text-[#52504c] leading-relaxed tabular-nums">
                {highlightNumbers("年度峰值口径 524 → 356 人（净减 168 人），当前 100% 场地全职。")}
              </p>
            </div>
          </div>

          {/* 右侧：Q4 场地分布构成条 + 季度留存账本 */}
          <div className="report-exhibit-band lg:col-span-6 flex flex-col gap-3 min-w-0">
            <ReportSubmoduleHeader
              title="表 1.0-B · 场地分布与季度编制"
              rightContent="S+D 两主力场地合计占 91.6%"
            />

            <div className="border-t border-t-[#141413] border-b border-b-[#d6d3cc] py-4 flex-1 flex flex-col justify-between gap-4 tabular-nums">
              {/* 顶部：356 人 100% 横向比例尺 */}
              <div className="space-y-2">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <span className="text-[13.5px] font-bold text-[#141413]">
                    26 Q4 场地全职构成（356 人）
                  </span>
                  <span className="text-[13.5px] font-semibold text-[#1a365d]">
                    S+D = 326 人（91.6%）
                  </span>
                </div>

                <div className="w-full h-8 flex overflow-hidden" aria-label="26 Q4 各场地人员占比构成条">
                  {workplaceBreakdown.map((site) => (
                    <div
                      key={`bar-${site.name}`}
                      style={{ width: `${site.pct}%`, backgroundColor: site.color }}
                      className="h-full flex items-center justify-center text-[12.5px] font-bold text-[#fcfcfb] border-r border-[#fcfcfb]/40 last:border-r-0 overflow-hidden whitespace-nowrap"
                      title={`${site.name} 场地：${site.q4} 人（${site.share}）`}
                    >
                      {site.pct >= 12 ? `${site.name} ${site.share}` : site.pct >= 5 ? site.name : ""}
                    </div>
                  ))}
                </div>
              </div>

              {/* 中部：Q1–Q4 分场地明细表 */}
              <div className="overflow-x-auto flex-1 flex flex-col justify-center">
                <table className="w-full border-collapse text-[14px] tabular-nums">
                  <thead>
                    <tr className="border-y border-[#c7c4bc] text-[#52504c] text-[13px]">
                      <th className="py-2.5 px-2.5 text-left font-bold">职场</th>
                      <th className="py-2.5 px-2 text-right font-semibold">Q1</th>
                      <th className="py-2.5 px-2 text-right font-semibold">Q2</th>
                      <th className="py-2.5 px-2 text-right font-semibold">Q3</th>
                      <th className="py-2.5 px-2.5 text-right font-bold text-[#1a365d]">Q4 在职</th>
                      <th className="py-2.5 px-2.5 text-right font-bold">占比</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#e7e4de]">
                    {workplaceBreakdown.map((site) => (
                      <tr key={site.name}>
                        <td className="py-3 px-2.5 text-left">
                          <div className="flex items-center gap-2">
                            <span
                              className="w-2.5 h-2.5 shrink-0 inline-block"
                              style={{ backgroundColor: site.color }}
                            />
                            <span className="font-bold text-[#141413] text-[15px]">{site.name}</span>
                            <span className="text-[12.5px] text-[#66635e] hidden sm:inline">
                              {site.role}
                            </span>
                          </div>
                        </td>
                        <td className="py-3 px-2 text-right text-[#52504c]">{site.q1}</td>
                        <td className="py-3 px-2 text-right text-[#52504c]">{site.q2}</td>
                        <td className="py-3 px-2 text-right text-[#262523]">{site.q3}</td>
                        <td className="py-3 px-2.5 text-right font-bold text-[#1a365d] text-[15px]">
                          {site.q4} 人
                        </td>
                        <td className="py-3 px-2.5 text-right">
                          <div className="flex items-center justify-end gap-2">
                            <div className="w-14 h-1.5 bg-transparent hidden sm:block overflow-hidden">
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
                  </tbody>
                  <tfoot>
                    <tr className="border-t border-[#141413] font-bold text-[#141413]">
                      <td className="py-2.5 px-2.5 text-left">场地全职合计</td>
                      <td className="py-2.5 px-2 text-right text-[#52504c]">365</td>
                      <td className="py-2.5 px-2 text-right text-[#52504c]">366</td>
                      <td className="py-2.5 px-2 text-right text-[#262523]">356</td>
                      <td className="py-2.5 px-2.5 text-right text-[#1a365d]">356 人</td>
                      <td className="py-2.5 px-2.5 text-right">100.0%</td>
                    </tr>
                  </tfoot>
                </table>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
