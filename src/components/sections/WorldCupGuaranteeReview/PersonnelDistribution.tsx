import React from "react";
import { ReportSubmoduleHeader, ReportChartLegend } from "../../ReportSections";
import { highlightNumbers } from "./utils";
import { chartColors } from "./chartStyles";

const waterfallSteps = [
  { label: "26 Q1", sub: "在职起点", start: 0, end: 515, valueText: "515 人", kind: "total" as const, color: "#141413" },
  { label: "清退外包", sub: "占净减 82.4%", start: 384, end: 515, valueText: "−131", kind: "delta" as const, color: "#9a3412" },
  { label: "清退远程", sub: "Q2 收口", start: 365, end: 384, valueText: "−19", kind: "delta" as const, color: "#c25e2b" },
  { label: "清退低效", sub: "Q3 淘汰", start: 356, end: 365, valueText: "−9", kind: "delta" as const, color: "#6e675e" },
  { label: "26 Q4", sub: "全员全职", start: 0, end: 356, valueText: "356 人", kind: "final" as const, color: "#1b3b82" },
];

const reductionDrivers = [
  { label: "清退外包", delta: "−131 人", share: "占净减 82.4%", color: "#9a3412" },
  { label: "清退远程", delta: "−19 人", share: "Q2 全面收口", color: "#c05621" },
  { label: "清退低效", delta: "−9 人", share: "Q3 末位淘汰", color: "#4f4a45" },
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
    color: "#1b3b82",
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
    color: "#0f766e",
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
    color: "#6e675e",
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
    color: "#bfb7a8",
  },
];

export const PersonnelDistribution: React.FC = () => {

  return (
    <div className="report-chapter-content flex-1 flex flex-col">
      <div id="section-1.1" className="scroll-mt-18 flex-1 flex flex-col justify-between gap-6 lg:gap-7">
        {/* 1. 三项核心组织重构指标（统一暖纸面分栏带） */}
        <div className="bg-[#efece4] border-t-2 border-t-[#1b3b82] grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-[#d9d2c5] items-stretch tabular-nums shrink-0">
          {/* 01 减少人力 */}
          <div className="p-5 sm:p-6 flex flex-col gap-4">
            <div className="flex items-baseline justify-between gap-2">
              <div className="text-[16.5px] font-bold text-[#141413]">
                <span className="text-[#1b3b82] font-semibold mr-1.5">01</span>减少人力
              </div>
              <span className="text-[14.5px] font-bold text-[#1b3b82] whitespace-nowrap">
                -32.1%
                <span className="text-[13.5px] font-medium text-[#423e3a] ml-1.5">净减 168 人</span>
              </span>
            </div>

            <div className="py-2 border-y border-[#d9d2c5] min-h-[76px] grid grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-center gap-3">
              <div className="min-w-0">
                <div className="text-[13.5px] font-medium text-[#423e3a] mb-0.5">年初峰值</div>
                <div className="text-[20px] xl:text-[22px] font-semibold text-[#4f4a45] leading-none whitespace-nowrap">
                  524 人
                </div>
              </div>
              <svg
                className="w-5 h-3 text-[#4f4a45] shrink-0"
                viewBox="0 0 24 12"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M1 6H22" />
                <path d="M17.5 1.5L22 6L17.5 10.5" />
              </svg>
              <div className="min-w-0 text-right">
                <div className="text-[13.5px] font-semibold text-[#1b3b82] mb-0.5">26 Q4 在职</div>
                <div className="text-[25px] xl:text-[29px] font-bold text-[#1b3b82] leading-none tracking-tight whitespace-nowrap">
                  356 人
                </div>
              </div>
            </div>

            <p className="text-[14.5px] text-[#292524] leading-[1.68] flex-1">
              {highlightNumbers(
                "Q1 → Q4 净减 [[159 人]]：清退外包 [[131 人]]、远程 [[19 人]]、低效 [[9 人]]；年初峰值至 Q4 净减 [[168 人]]，当前 [[100%]] 为场地全职。"
              )}
            </p>
          </div>

          {/* 02 提升人效 */}
          <div className="p-5 sm:p-6 flex flex-col gap-4">
            <div className="flex items-baseline justify-between gap-2">
              <div className="text-[16.5px] font-bold text-[#141413]">
                <span className="text-[#1b3b82] font-semibold mr-1.5">02</span>提升人效
              </div>
              <span className="text-[14.5px] font-bold text-[#1b3b82] whitespace-nowrap">
                +47.2%
                <span className="text-[13.5px] font-medium text-[#423e3a] ml-1.5">+4,400 单</span>
              </span>
            </div>

            <div className="py-2 border-y border-[#d9d2c5] min-h-[76px] grid grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-center gap-3">
              <div className="min-w-0">
                <div className="text-[13.5px] font-medium text-[#423e3a] mb-0.5">年初人均</div>
                <div className="text-[20px] xl:text-[22px] font-semibold text-[#4f4a45] leading-none whitespace-nowrap">
                  9,323 单
                </div>
              </div>
              <svg
                className="w-5 h-3 text-[#4f4a45] shrink-0"
                viewBox="0 0 24 12"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M1 6H22" />
                <path d="M17.5 1.5L22 6L17.5 10.5" />
              </svg>
              <div className="min-w-0 text-right">
                <div className="text-[13.5px] font-semibold text-[#1b3b82] mb-0.5">26 Q4 人均</div>
                <div className="text-[25px] xl:text-[29px] font-bold text-[#1b3b82] leading-none tracking-tight whitespace-nowrap">
                  13,723 单
                </div>
              </div>
            </div>

            <p className="text-[14.5px] text-[#292524] leading-[1.68] flex-1">
              {highlightNumbers(
                "按 1–12 月月均 [[488.5 万]]总单 ÷ 总人数计算（12 月暂估，月底更新）；人数减少 [[168 人]]，整体人均承载升至 [[13,723 单]]（[[+47.2%]]）。"
              )}
            </p>
          </div>

          {/* 03 绩效改革：机制转向（旧规则 → 新规则），区别于前两栏的量化差值 */}
          <div className="p-5 sm:p-6 flex flex-col gap-4">
            <div className="flex items-baseline justify-between gap-2">
              <div className="text-[16.5px] font-bold text-[#141413]">
                <span className="text-[#1b3b82] font-semibold mr-1.5">03</span>绩效改革
              </div>
              <span className="text-[13.5px] font-bold text-[#1b3b82]">
                组长负责制 · 末位淘汰
              </span>
            </div>

            <div className="py-2 border-y border-[#d9d2c5] min-h-[76px] grid grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-center gap-3">
              <div className="min-w-0">
                <div className="text-[13px] font-medium text-[#6e675e] mb-0.5">原考核规则</div>
                <div className="text-[17px] xl:text-[18.5px] font-medium text-[#6e675e] leading-tight whitespace-nowrap line-through decoration-[#bfb7a8]">
                  单人 · 拦截额
                </div>
              </div>
              <svg
                className="w-5 h-3 text-[#4f4a45] shrink-0"
                viewBox="0 0 24 12"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M1 6H22" />
                <path d="M17.5 1.5L22 6L17.5 10.5" />
              </svg>
              <div className="min-w-0 text-right">
                <div className="text-[13px] font-semibold text-[#1b3b82] mb-0.5">新考核机制</div>
                <div className="text-[19px] xl:text-[21px] font-bold text-[#1b3b82] leading-tight tracking-tight whitespace-nowrap">
                  按组 · 考质效
                </div>
              </div>
            </div>

            <p className="text-[14.5px] text-[#292524] leading-[1.68] flex-1">
              {highlightNumbers(
                "取消以拦截额为主导的考核，改为聚焦[[质量和效率]]、[[按组考核]]，实行[[组内质效排名]]与[[末位淘汰]]。"
              )}
            </p>
          </div>
        </div>

        {/* 2. 左图右表：人数变化（含三维度清退去向） + 人员分布（100% 集中度构成 + 季度编制明细） */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 xl:gap-8 items-stretch flex-1">
          {/* 左侧：人数变化瀑布图（6/12 栏） */}
          <div className="lg:col-span-6 flex flex-col gap-3 min-w-0">
            <ReportSubmoduleHeader
              title="人数变化瀑布图（Q1 → Q4）"
              rightContent={
                <ReportChartLegend
                  compact
                  items={[
                    { label: "起点/期末", color: chartColors.blue },
                    { label: "清退扣减", color: "#9a3412" },
                  ]}
                />
              }
            />

            <div className="border-t-2 border-t-[#141413] border-b border-[#d9d2c5] py-5 flex-1 flex flex-col justify-between gap-4">
              <div className="w-full flex-1 flex flex-col justify-center">
                {(() => {
                  const chartTop = 38;
                  const chartBottom = 248;
                  const maxVal = 580;
                  const yPos = (val: number) =>
                    chartBottom - (val / maxVal) * (chartBottom - chartTop);
                  const colCenters = [84, 198, 312, 426, 540];
                  const barW = 62;
                  const peakY = yPos(524);

                  return (
                    <svg
                      viewBox="0 0 620 296"
                      className="w-full h-auto block select-none tabular-nums"
                      role="img"
                      aria-label="人数变化瀑布图：Q1在职515人，经清退外包131人、清退远程19人、清退低效9人后，至Q4为356人（净减159人）。另标出年初峰值524人作为独立基准。"
                    >
                      {/* Y 轴辅助线 */}
                      {[0, 200, 400, 515].map((tick) => {
                        const ty = yPos(tick);
                        return (
                          <g key={`ytick-${tick}`}>
                            <line
                              x1="40"
                              y1={ty}
                              x2="588"
                              y2={ty}
                              stroke={tick === 0 ? "#bfb7a8" : "#e5dfd4"}
                              strokeWidth={tick === 0 ? 1.3 : 1}
                              strokeDasharray={tick === 0 ? undefined : "3 3"}
                            />
                            {tick !== 515 && (
                              <text
                                x="34"
                                y={ty + 4}
                                textAnchor="end"
                                fill="#6e675e"
                                fontSize="11.5"
                                fontFamily="var(--font-sans, sans-serif)"
                              >
                                {tick}
                              </text>
                            )}
                          </g>
                        );
                      })}

                      {/* 独立基准：年初峰值 524 人（虚线单独标注，不混入 515→356 瀑布链） */}
                      <line
                        x1="40"
                        y1={peakY}
                        x2="588"
                        y2={peakY}
                        stroke="#4f4a45"
                        strokeWidth="1.2"
                        strokeDasharray="5 4"
                        strokeOpacity="0.65"
                      />
                      <rect x="330" y={peakY - 19} width="256" height="17" fill="#faf9f6" />
                      <text
                        x="584"
                        y={peakY - 6}
                        textAnchor="end"
                        fill="#423e3a"
                        fontSize="12"
                        fontWeight="600"
                        fontFamily="var(--font-sans, sans-serif)"
                      >
                        独立基准 · 年初峰值 524 人（较 Q4 −168 人）
                      </text>

                      {/* 瀑布桥接虚线 */}
                      {waterfallSteps.slice(0, -1).map((step, idx) => {
                        const connVal = idx === 0 ? step.end : step.start;
                        const cy = yPos(connVal);
                        return (
                          <line
                            key={`conn-${idx}`}
                            x1={colCenters[idx] + barW / 2}
                            y1={cy}
                            x2={colCenters[idx + 1] - barW / 2}
                            y2={cy}
                            stroke="#6e675e"
                            strokeWidth="1.2"
                            strokeDasharray="3 2.5"
                          />
                        );
                      })}

                      {/* 瀑布柱体与数值直标 */}
                      {waterfallSteps.map((step, idx) => {
                        const cx = colCenters[idx];
                        const yTop = yPos(step.end);
                        const yBot = yPos(step.start);
                        const h = Math.max(4, yBot - yTop);
                        const isDelta = step.kind === "delta";
                        const labelY = isDelta ? yTop - 8 : yTop - 10;

                        return (
                          <g key={step.label}>
                            <rect
                              x={cx - barW / 2}
                              y={yTop}
                              width={barW}
                              height={h}
                              fill={step.color}
                            />
                            <text
                              x={cx}
                              y={labelY}
                              textAnchor="middle"
                              fill={step.kind === "final" ? "#1b3b82" : isDelta ? "#9a3412" : "#141413"}
                              fontSize={step.kind === "final" || step.kind === "total" ? "14" : "13.5"}
                              fontWeight="700"
                              fontFamily="var(--font-sans, sans-serif)"
                              stroke="#faf9f6"
                              strokeWidth="3.5"
                              paintOrder="stroke fill"
                            >
                              {step.valueText}
                            </text>
                            <text
                              x={cx}
                              y={chartBottom + 20}
                              textAnchor="middle"
                              fill={step.kind === "final" ? "#1b3b82" : "#141413"}
                              fontSize="13"
                              fontWeight="700"
                              fontFamily="var(--font-sans, sans-serif)"
                            >
                              {step.label}
                            </text>
                            <text
                              x={cx}
                              y={chartBottom + 37}
                              textAnchor="middle"
                              fill="#6e675e"
                              fontSize="11.5"
                              fontFamily="var(--font-sans, sans-serif)"
                            >
                              {step.sub}
                            </text>
                          </g>
                        );
                      })}
                    </svg>
                  );
                })()}
              </div>

              {/* 净减 159 人清退分解细带 */}
              <div className="bg-[#efece4] border-t border-[#d9d2c5] grid grid-cols-3 divide-x divide-[#d9d2c5] tabular-nums">
                {reductionDrivers.map((d) => (
                  <div key={d.label} className="px-3.5 py-2.5">
                    <div className="text-[12.5px] font-medium text-[#423e3a]">{d.label}</div>
                    <div className="text-[16px] font-bold leading-tight mt-0.5" style={{ color: d.color }}>
                      {d.delta}
                    </div>
                    <div className="text-[12px] text-[#6e675e] mt-0.5">{d.share}</div>
                  </div>
                ))}
              </div>

              <p className="report-no-underline text-[13.5px] text-[#423e3a] leading-relaxed tabular-nums">
                {highlightNumbers("口径说明：瀑布主链严格对应 Q1 → Q4（515 − 131 − 19 − 9 = 356 人，净减 159 人 / -30.9%）；上方虚线单列年初峰值 524 人（至 Q4 净减 168 人），两套基线不混用。")}
              </p>
            </div>
          </div>

          {/* 右侧：人员分布——100% 场地集中度构成尺 + 季度稳定性明细表（6/12 栏） */}
          <div className="lg:col-span-6 flex flex-col gap-3 min-w-0">
            <ReportSubmoduleHeader
              title="人员分布"
              rightContent="S+D 两主力场地合计占 91.6%"
            />

            <div className="border-t-2 border-t-[#1b3b82] border-b border-[#d9d2c5] py-5 flex-1 flex flex-col justify-between gap-4 tabular-nums">
              {/* 顶部：356 人 100% 横向比例尺（直观凸显 91.6% 集中度） */}
              <div className="space-y-2.5">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <span className="text-[14px] font-bold text-[#141413]">
                    26 Q4 场地全职构成（356 人）
                  </span>
                  <span className="text-[13.5px] font-semibold text-[#1b3b82]">
                    S+D = 326 人（91.6%）
                  </span>
                </div>

                <div className="w-full h-9 flex overflow-hidden border border-[#d9d2c5]" aria-label="26 Q4 各场地人员占比构成条">
                  {workplaceBreakdown.map((site) => (
                    <div
                      key={`bar-${site.name}`}
                      style={{ width: `${site.pct}%`, backgroundColor: site.color }}
                      className="h-full flex items-center justify-center text-[13px] font-bold text-[#faf9f6] border-r border-[#faf9f6]/35 last:border-r-0 overflow-hidden whitespace-nowrap"
                      title={`${site.name} 场地：${site.q4} 人（${site.share}）`}
                    >
                      {site.pct >= 12 ? `${site.name} ${site.share}` : site.pct >= 5 ? site.name : ""}
                    </div>
                  ))}
                </div>
              </div>

              {/* 中部：Q1–Q4 分场地全职稳定留存对照表 + 同尺占比条 */}
              <div className="border-t border-[#d9d2c5] overflow-x-auto flex-1 flex flex-col justify-center">
                <table className="w-full border-collapse text-[14px] tabular-nums">
                  <thead>
                    <tr className="bg-[#efece4] border-b border-[#d9d2c5] text-[#423e3a]">
                      <th className="py-2.5 px-3.5 text-left font-bold">职场</th>
                      <th className="py-2.5 px-2.5 text-right font-semibold">Q1</th>
                      <th className="py-2.5 px-2.5 text-right font-semibold">Q2</th>
                      <th className="py-2.5 px-2.5 text-right font-semibold">Q3</th>
                      <th className="py-2.5 px-3 text-right font-bold text-[#1b3b82]">Q4 在职</th>
                      <th className="py-2.5 px-3.5 text-right font-bold">占比</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#e5dfd4]">
                    {workplaceBreakdown.map((site) => (
                      <tr key={site.name} className={site.emphasis ? "bg-[#eff2f7]/55" : ""}>
                        <td className="py-3 px-3.5 text-left">
                          <div className="flex items-center gap-2">
                            <span
                              className="w-2.5 h-2.5 shrink-0 inline-block"
                              style={{ backgroundColor: site.color }}
                            />
                            <span className="font-bold text-[#141413] text-[15px]">{site.name}</span>
                            <span className="text-[12.5px] text-[#6e675e] hidden sm:inline">
                              {site.role}
                            </span>
                          </div>
                        </td>
                        <td className="py-3 px-2.5 text-right text-[#4f4a45]">{site.q1}</td>
                        <td className="py-3 px-2.5 text-right text-[#423e3a]">{site.q2}</td>
                        <td className="py-3 px-2.5 text-right text-[#292524]">{site.q3}</td>
                        <td className="py-3 px-3 text-right font-bold text-[#1b3b82] text-[15px]">
                          {site.q4} 人
                        </td>
                        <td className="py-3 px-3.5 text-right">
                          <div className="flex items-center justify-end gap-2">
                            <div className="w-16 h-2 bg-[#efece4] hidden sm:block overflow-hidden">
                              <div
                                className="h-full"
                                style={{ width: `${Math.min(100, (site.pct / 60) * 100)}%`, backgroundColor: site.color }}
                              />
                            </div>
                            <span
                              className={`font-bold min-w-[46px] ${
                                site.emphasis ? "text-[#1b3b82]" : "text-[#141413]"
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
                    <tr className="border-t border-[#141413] bg-[#efece4]/70 font-bold text-[#141413]">
                      <td className="py-2.5 px-3.5 text-left">场地全职合计</td>
                      <td className="py-2.5 px-2.5 text-right text-[#4f4a45]">365</td>
                      <td className="py-2.5 px-2.5 text-right text-[#423e3a]">366</td>
                      <td className="py-2.5 px-2.5 text-right text-[#292524]">356</td>
                      <td className="py-2.5 px-3 text-right text-[#1b3b82]">356 人</td>
                      <td className="py-2.5 px-3.5 text-right">100.0%</td>
                    </tr>
                  </tfoot>
                </table>
              </div>

              <p className="report-no-underline text-[13.5px] text-[#423e3a] leading-relaxed tabular-nums">
                注：26 Q4 合计 356 人（S+D 占 91.6%，F+T 占 8.4%）；Q1–Q3 分职场数按对应季末场地全职口径（365 / 366 / 356）统计，核心职场编制全年保持稳定。
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
