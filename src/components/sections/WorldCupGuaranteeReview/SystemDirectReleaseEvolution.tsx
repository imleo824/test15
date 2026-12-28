import React from "react";
import { highlightNumbers } from "./utils";
import { SYSTEM_RELEASE } from "./reportMetrics";
import { IbcsSpanCalloutSvg } from "./IbcsSpanCallout";

export const SystemDirectReleaseEvolution: React.FC = () => {
  return (
    <div className="report-module-stack">
      <div className="space-y-4">
        <div className="report-thesis-rule">
          <p className="text-[15.5px] sm:text-[17px] text-[#141413] leading-[1.72] font-medium">
            {highlightNumbers(
              `系统直出由 1–8 月均值 ${SYSTEM_RELEASE.janToAugAvgPct}（按 50.0% 示意）升至 [[${SYSTEM_RELEASE.currentPct}]]：[[低风险直出]]、[[高风险转人工复核]]。再往上每增 1 个百分点，[[漏放风险与调优难度均显著上升]]。`
            )}
          </p>
        </div>

        <div className="bg-transparent border-t border-t-[#141413] grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-[#ebe8e1] tabular-nums">
          <div className="py-5 md:pr-6 space-y-2">
            <div className="text-[14.5px] font-bold text-[#1a365d]">近期目标 {SYSTEM_RELEASE.nearTargetPct}（+10.0pp）</div>
            <p className="text-[14.5px] text-[#262523] leading-[1.68]">
              {highlightNumbers("[[强关联与其他风险单误拦]]各释放 [[5pp]]（合计 10pp），人工复核占比降至 25%（含 15% 存量风控标签）。")}
            </p>
          </div>
          <div className="py-5 md:px-6 space-y-2">
            <div className="text-[14.5px] font-bold text-[#1a365d]">远期目标 {SYSTEM_RELEASE.farTargetPct}（+15.0pp）</div>
            <p className="text-[14.5px] text-[#262523] leading-[1.68]">
              {highlightNumbers("待 [[5.2 会员云盾风险策略补齐]]后再释放 [[5pp]]，全盘仍保留 [[20%]] 交由人工处理高风险单。")}
            </p>
          </div>
          <div className="py-5 md:pl-6 space-y-2">
            <div className="text-[14.5px] font-bold text-[#141413]">推进约束 · 控制误放风险</div>
            <p className="text-[14.5px] text-[#262523] leading-[1.68]">
              {highlightNumbers("剩余订单多涉及[[灰产边缘场景]]，每提升 1 个百分点均伴随资金损失风险，需配合[[每周抽检控制误放]]。")}
            </p>
          </div>
        </div>
      </div>

      {/* 统一视图：全宽放大四阶段双柱演进图 + 正上方对应位置直接引出 10% 构成说明 */}
      <div className="report-module-stack">
        <div className="flex flex-wrap items-center justify-between gap-x-5 gap-y-1.5 pb-1 text-[12.5px] sm:text-[13px] text-[#52504c] border-b border-[#ebe8e1]">
          <span className="font-semibold text-[#141413]">IBCS 演进图例（实绩 vs 规划）</span>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-1">
            <span className="inline-flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 bg-[#262523] inline-block shrink-0" aria-hidden="true" />
              <span>已实现实绩（过去 / 现在）</span>
            </span>
            <span className="inline-flex items-center gap-1.5 text-[#1a365d] font-medium">
              <span
                className="w-2.5 h-2.5 border border-[#1a365d] inline-block shrink-0"
                style={{
                  backgroundImage:
                    "repeating-linear-gradient(45deg, #1a365d 0, #1a365d 1.5px, #fcfcfb 1.5px, #fcfcfb 4.5px)",
                }}
                aria-hidden="true"
              />
              <span>近期目标增量（+10.0pp）</span>
            </span>
            <span className="inline-flex items-center gap-1.5 text-[#1a365d] font-medium">
              <span className="w-2.5 h-2.5 border border-dashed border-[#1a365d] bg-[#fcfcfb] inline-block shrink-0" aria-hidden="true" />
              <span>远期规划目标（80.0%）</span>
            </span>
          </div>
        </div>
        {/* 桌面端（md+）：全宽大尺度双柱演进图 + 正上方锁定目标（近期）的 10% 构成说明 */}
        <div className="hidden md:block">
                <svg
                  viewBox="0 0 1040 444"
                  className="w-full h-auto select-none block"
                  role="img"
                  aria-label="审单模式演进图：过去系统 50.0% 与人工 50.0%，现在系统 65.0% 与人工 35.0%，目标（近期）系统 75.0%（含 10.0% 提升空间）与人工 25.0%，目标（远期）系统 80.0%（含 15.0% 提升空间）与人工 20.0%"
                >
                  <defs>
                    <pattern id="evo-hatch-blue-d" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
                      <rect width="6" height="6" fill="#fcfcfb" />
                      <line x1="0" y1="0" x2="0" y2="6" stroke="#1a365d" strokeWidth="1.4" />
                    </pattern>
                    <pattern id="evo-hatch-blue-soft-d" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
                      <rect width="8" height="8" fill="#fcfcfb" />
                      <line x1="0" y1="0" x2="0" y2="8" stroke="#1a365d" strokeWidth="1" />
                    </pattern>
                    <pattern id="evo-hatch-ink-d" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
                      <rect width="6" height="6" fill="#fcfcfb" />
                      <line x1="0" y1="0" x2="0" y2="6" stroke="#c7c4bc" strokeWidth="1.4" />
                    </pattern>
                  </defs>
                  {/* 直接位于目标（近期）+10% 柱正上方的 10% 构成说明框（x=416..836，cx=626 对齐 +10% 柱心） */}
                  <g>
                    <rect x="416" y="6" width="420" height="114" fill="#fcfcfb" stroke="#d6d3cc" strokeWidth="1" />
                    <line x1="416" y1="6" x2="836" y2="6" stroke="#141413" strokeWidth="1" />

                    <text x="434" y="30" fill="#1a365d" fontSize="14.5" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                      近期提升空间 10.0pp 构成
                    </text>
                    <text x="818" y="30" textAnchor="end" fill="#52504c" fontSize="13.5" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">
                      人工 35.0% → 25.0%
                    </text>
                    <line x1="434" y1="41" x2="818" y2="41" stroke="#d6d3cc" strokeWidth="1" />

                    <text x="434" y="61" fill="#141413" fontSize="13.5" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                      强关联多账号
                    </text>
                    <text x="546" y="61" fill="#52504c" fontSize="13.5" fontFamily="var(--font-sans, sans-serif)">
                      10% → 5%（识别边界压缩）
                    </text>
                    <text x="818" y="61" textAnchor="end" fill="#1a365d" fontSize="13.5" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                      释放 5pp
                    </text>

                    <text x="434" y="84" fill="#141413" fontSize="13.5" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                      其他风险订单
                    </text>
                    <text x="546" y="84" fill="#52504c" fontSize="13.5" fontFamily="var(--font-sans, sans-serif)">
                      10% → 5%（策略调优降误拦）
                    </text>
                    <text x="818" y="84" textAnchor="end" fill="#1a365d" fontSize="13.5" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                      释放 5pp
                    </text>

                    <text x="434" y="107" fill="#52504c" fontSize="13.5" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                      存量风控标签
                    </text>
                    <text x="546" y="107" fill="#52504c" fontSize="13.5" fontFamily="var(--font-sans, sans-serif)">
                      15% → 15%（维持人工复核）
                    </text>
                    <text x="818" y="107" textAnchor="end" fill="#52504c" fontSize="13.5" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">
                      释放 0pp
                    </text>
                  </g>

                  {/* 纵轴基准线（0% -> 100%，总高 230px，y=158..388，1% = 2.3px） */}
                  <line x1="54" y1="158" x2="1014" y2="158" stroke="#d6d3cc" strokeWidth="1" strokeDasharray="3 3" />
                  <line x1="54" y1="273" x2="1014" y2="273" stroke="#d6d3cc" strokeWidth="1" strokeDasharray="3 3" />
                  <line x1="54" y1="388" x2="1014" y2="388" stroke="#141413" strokeWidth="1" />

                  <text x="44" y="162" textAnchor="end" fill="#52504c" fontSize="13.5" fontFamily="var(--font-sans, sans-serif)">
                    100%
                  </text>
                  <text x="44" y="277" textAnchor="end" fill="#52504c" fontSize="13.5" fontFamily="var(--font-sans, sans-serif)">
                    50%
                  </text>
                  <text x="44" y="392" textAnchor="end" fill="#52504c" fontSize="13.5" fontFamily="var(--font-sans, sans-serif)">
                    0%
                  </text>

                  {/* 阶段 1：过去（基线）— barWidth=72 */}
                  <g>
                    <rect x="84" y="273" width="72" height="115" fill="#262523" />
                    <text x="120" y="261" textAnchor="middle" fill="#141413" fontSize="15" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                      50.0%
                    </text>
                    <text x="120" y="410" textAnchor="middle" fill="#262523" fontSize="14" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">
                      系统
                    </text>

                    <rect x="168" y="273" width="72" height="115" fill="#c7c4bc" />
                    <text x="204" y="261" textAnchor="middle" fill="#52504c" fontSize="15" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                      50.0%
                    </text>
                    <text x="204" y="410" textAnchor="middle" fill="#52504c" fontSize="14" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">
                      人工
                    </text>

                    <text x="162" y="436" textAnchor="middle" fill="#52504c" fontSize="15" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">
                      过去（基线）
                    </text>
                  </g>

                  <text x="288" y="436" textAnchor="middle" fill="#52504c" fontSize="15" fontFamily="var(--font-sans, sans-serif)">
                    →
                  </text>

                  {/* 阶段 2：现在（全量）— barWidth=72 */}
                  <g>
                    <rect x="337" y="238.5" width="72" height="149.5" fill="#262523" />
                    <text x="373" y="226.5" textAnchor="middle" fill="#141413" fontSize="15" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                      65.0%
                    </text>
                    <text x="373" y="410" textAnchor="middle" fill="#262523" fontSize="14" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">
                      系统
                    </text>

                    <rect x="421" y="307.5" width="72" height="80.5" fill="#c7c4bc" />
                    <text x="457" y="295.5" textAnchor="middle" fill="#52504c" fontSize="15" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                      35.0%
                    </text>
                    <text x="457" y="410" textAnchor="middle" fill="#52504c" fontSize="14" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">
                      人工
                    </text>

                    <text x="415" y="436" textAnchor="middle" fill="#52504c" fontSize="15" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">
                      现在（全量）
                    </text>
                  </g>

                  <text x="541" y="436" textAnchor="middle" fill="#52504c" fontSize="15" fontFamily="var(--font-sans, sans-serif)">
                    →
                  </text>

                  {/* 阶段 3：目标（近期）— 普鲁士蓝单色阶梯，barWidth=72 */}
                  <g>
                    <rect x="590" y="215.5" width="72" height="23" fill="url(#evo-hatch-blue-d)" stroke="#1a365d" strokeWidth="1" />
                    <text x="626" y="232" textAnchor="middle" fill="#1a365d" fontSize="13.5" fontWeight="700" fontFamily="var(--font-sans, sans-serif)" paintOrder="stroke fill" stroke="#fcfcfb" strokeWidth="3" strokeLinejoin="round">
                      +10pp
                    </text>
                    <rect x="590" y="238.5" width="72" height="149.5" fill="#1a365d" />
                    <text x="626" y="318" textAnchor="middle" fill="#fcfcfb" fontSize="14" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">
                      65.0%
                    </text>
                    <text x="626" y="203.5" textAnchor="middle" fill="#1a365d" fontSize="15" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                      近期 75.0%
                    </text>
                    <text x="626" y="410" textAnchor="middle" fill="#1a365d" fontSize="14" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                      系统
                    </text>

                    <rect x="674" y="330.5" width="72" height="57.5" fill="url(#evo-hatch-ink-d)" stroke="#1a365d" strokeWidth="1" />
                    <text x="710" y="318.5" textAnchor="middle" fill="#1a365d" fontSize="15" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                      25.0%
                    </text>
                    <text x="710" y="410" textAnchor="middle" fill="#1a365d" fontSize="14" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">
                      人工
                    </text>

                    <text x="668" y="436" textAnchor="middle" fill="#1a365d" fontSize="15" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                      目标（近期）
                    </text>
                  </g>

                  {/* 垂直引线：由目标（近期）正上方说明框底中点直连近期 75.0% (+10%) */}
                  <g>
                    <circle cx="626" cy="120" r="2.5" fill="#1a365d" />
                    <line
                      x1="626"
                      y1="120"
                      x2="626"
                      y2="184"
                      stroke="#1a365d"
                      strokeWidth="1"
                      strokeDasharray="3.5 3"
                    />
                    <polygon points="622.5,183 629.5,183 626,189" fill="#1a365d" />
                  </g>

                  <text x="794" y="436" textAnchor="middle" fill="#52504c" fontSize="15" fontFamily="var(--font-sans, sans-serif)">
                    →
                  </text>

                  {/* 阶段 4：目标（远期）— 系统与人工柱体均采用虚线轮廓展示远期目标态 */}
                  <g>
                    <rect x="843.75" y="204.75" width="70.5" height="33.75" fill="url(#evo-hatch-blue-soft-d)" />
                    <rect x="843.75" y="238.5" width="70.5" height="149.5" fill="#fcfcfb" />
                    <line x1="843.75" y1="238.5" x2="914.25" y2="238.5" stroke="#1a365d" strokeWidth="1" strokeDasharray="3.5 3" />
                    <rect
                      x="843.75"
                      y="204.75"
                      width="70.5"
                      height="183.25"
                      fill="none"
                      stroke="#1a365d"
                      strokeWidth="1"
                      strokeDasharray="5 3"
                    />
                    <text x="879" y="227" textAnchor="middle" fill="#1a365d" fontSize="13.5" fontWeight="700" fontFamily="var(--font-sans, sans-serif)" paintOrder="stroke fill" stroke="#fcfcfb" strokeWidth="3" strokeLinejoin="round">
                      +15pp
                    </text>
                    <text x="879" y="318" textAnchor="middle" fill="#1a365d" fontSize="14" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">
                      65.0%
                    </text>
                    <text x="879" y="192" textAnchor="middle" fill="#1a365d" fontSize="15" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                      远期 80.0%
                    </text>
                    <text x="879" y="410" textAnchor="middle" fill="#1a365d" fontSize="14" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">
                      系统
                    </text>

                    <rect
                      x="927.75"
                      y="342.75"
                      width="70.5"
                      height="45.25"
                      fill="#fcfcfb"
                      stroke="#52504c"
                      strokeWidth="1"
                      strokeDasharray="5 3"
                    />
                    <text x="963" y="330" textAnchor="middle" fill="#52504c" fontSize="15" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                      20.0%
                    </text>
                    <text x="963" y="410" textAnchor="middle" fill="#52504c" fontSize="14" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">
                      人工
                    </text>

                    <text x="921" y="436" textAnchor="middle" fill="#1a365d" fontSize="15" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                      目标（远期）
                    </text>
                  </g>

                  {/* 过去 50.0% → 现在 65.0% 已实现起止跨度变幅尺 */}
                  <IbcsSpanCalloutSvg
                    x1={120}
                    y1={240}
                    x2={373}
                    y2={206}
                    railY={178}
                    label="已实现 +15.0pp"
                    color="#141413"
                    fontSize={12}
                  />
                </svg>
              </div>

              {/* 移动端（< md）：紧凑说明置顶 + 全宽四阶段双柱图 */}
              <div className="md:hidden space-y-3">
                <div className="bg-transparent border-t border-t-[#141413] border-b border-[#d6d3cc] py-4 space-y-2.5 tabular-nums text-[14px]">
                  <div className="flex items-baseline justify-between gap-2 pb-1">
                    <span className="font-bold text-[#1a365d] text-[15px]">近期提升空间 10.0pp 构成</span>
                    <span className="text-[#52504c] font-semibold">人工 35.0% → 25.0%</span>
                  </div>
                  <div className="flex items-baseline justify-between gap-2">
                    <span className="font-semibold text-[#141413]">强关联多账号（10% → 5%）</span>
                    <span className="font-bold text-[#1a365d]">释放 5pp</span>
                  </div>
                  <div className="flex items-baseline justify-between gap-2">
                    <span className="font-semibold text-[#141413]">其他风险订单（10% → 5%）</span>
                    <span className="font-bold text-[#1a365d]">释放 5pp</span>
                  </div>
                  <div className="flex items-baseline justify-between gap-2 text-[#52504c]">
                    <span className="font-medium">存量风控标签（15% → 15%）</span>
                    <span>释放 0pp</span>
                  </div>
                </div>

                <svg
                  viewBox="0 0 580 282"
                  className="w-full h-auto select-none block"
                  role="img"
                  aria-label="审单模式演进图：过去系统 50.0% 与人工 50.0%，现在系统 65.0% 与人工 35.0%，目标（近期）系统 75.0%（+10%）与人工 25.0%，目标（远期）系统 80.0%（+15%）与人工 20.0%"
                >
                  <defs>
                    <pattern id="evo-hatch-blue-m" width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
                      <rect width="5" height="5" fill="#fcfcfb" />
                      <line x1="0" y1="0" x2="0" y2="5" stroke="#1a365d" strokeWidth="1.2" />
                    </pattern>
                    <pattern id="evo-hatch-blue-soft-m" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
                      <rect width="7" height="7" fill="#fcfcfb" />
                      <line x1="0" y1="0" x2="0" y2="7" stroke="#1a365d" strokeWidth="0.9" />
                    </pattern>
                    <pattern id="evo-hatch-ink-m" width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
                      <rect width="5" height="5" fill="#fcfcfb" />
                      <line x1="0" y1="0" x2="0" y2="5" stroke="#c7c4bc" strokeWidth="1.2" />
                    </pattern>
                  </defs>
                  <line x1="44" y1="30" x2="554" y2="30" stroke="#d6d3cc" strokeWidth="1" strokeDasharray="3 3" />
                  <line x1="44" y1="130" x2="554" y2="130" stroke="#d6d3cc" strokeWidth="1" strokeDasharray="3 3" />
                  <line x1="44" y1="230" x2="554" y2="230" stroke="#141413" strokeWidth="1" />

                  <text x="38" y="34" textAnchor="end" fill="#52504c" fontSize="12.5" fontFamily="var(--font-sans, sans-serif)">100%</text>
                  <text x="38" y="134" textAnchor="end" fill="#52504c" fontSize="12.5" fontFamily="var(--font-sans, sans-serif)">50%</text>
                  <text x="38" y="234" textAnchor="end" fill="#52504c" fontSize="12.5" fontFamily="var(--font-sans, sans-serif)">0%</text>

                  {/* 过去（基线） */}
                  <rect x="64" y="130" width="38" height="100" fill="#262523" />
                  <text x="83" y="122" textAnchor="middle" fill="#141413" fontSize="12.5" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">50.0%</text>
                  <text x="83" y="247" textAnchor="middle" fill="#262523" fontSize="12.5" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">系统</text>

                  <rect x="106" y="130" width="38" height="100" fill="#c7c4bc" />
                  <text x="125" y="122" textAnchor="middle" fill="#52504c" fontSize="12.5" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">50.0%</text>
                  <text x="125" y="247" textAnchor="middle" fill="#52504c" fontSize="12.5" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">人工</text>
                  <text x="104" y="270" textAnchor="middle" fill="#52504c" fontSize="13" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">过去（基线）</text>

                  <text x="166" y="270" textAnchor="middle" fill="#52504c" fontSize="13" fontFamily="var(--font-sans, sans-serif)">→</text>

                  {/* 现在（全量） */}
                  <rect x="188" y="100" width="38" height="130" fill="#262523" />
                  <text x="207" y="92" textAnchor="middle" fill="#141413" fontSize="12.5" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">65.0%</text>
                  <text x="207" y="247" textAnchor="middle" fill="#262523" fontSize="12.5" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">系统</text>

                  <rect x="230" y="160" width="38" height="70" fill="#c7c4bc" />
                  <text x="249" y="152" textAnchor="middle" fill="#52504c" fontSize="12.5" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">35.0%</text>
                  <text x="249" y="247" textAnchor="middle" fill="#52504c" fontSize="12.5" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">人工</text>
                  <text x="228" y="270" textAnchor="middle" fill="#52504c" fontSize="13" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">现在（全量）</text>

                  <text x="290" y="270" textAnchor="middle" fill="#52504c" fontSize="13" fontFamily="var(--font-sans, sans-serif)">→</text>

                  {/* 目标（近期） */}
                  <rect x="312" y="80" width="38" height="20" fill="url(#evo-hatch-blue-m)" stroke="#1a365d" strokeWidth="1" />
                  <text x="331" y="94" textAnchor="middle" fill="#1a365d" fontSize="12" fontWeight="700" fontFamily="var(--font-sans, sans-serif)" paintOrder="stroke fill" stroke="#fcfcfb" strokeWidth="2.5" strokeLinejoin="round">+10pp</text>
                  <rect x="312" y="100" width="38" height="130" fill="#1a365d" />
                  <text x="331" y="168" textAnchor="middle" fill="#fcfcfb" fontSize="12" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">65.0%</text>
                  <text x="331" y="72" textAnchor="middle" fill="#1a365d" fontSize="12.5" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">近期 75.0%</text>
                  <text x="331" y="247" textAnchor="middle" fill="#1a365d" fontSize="12.5" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">系统</text>

                  <rect x="354" y="180" width="38" height="50" fill="url(#evo-hatch-ink-m)" stroke="#1a365d" strokeWidth="1" />
                  <text x="373" y="172" textAnchor="middle" fill="#1a365d" fontSize="12.5" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">25.0%</text>
                  <text x="373" y="247" textAnchor="middle" fill="#1a365d" fontSize="12.5" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">人工</text>
                  <text x="352" y="270" textAnchor="middle" fill="#1a365d" fontSize="13" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">目标（近期）</text>

                  <text x="414" y="270" textAnchor="middle" fill="#52504c" fontSize="13" fontFamily="var(--font-sans, sans-serif)">→</text>

                  {/* 目标（远期）— 系统与人工均采用虚线轮廓 */}
                  <rect x="436.6" y="70.6" width="36.8" height="29.4" fill="url(#evo-hatch-blue-soft-m)" />
                  <rect x="436.6" y="100" width="36.8" height="130" fill="#fcfcfb" />
                  <line x1="436.6" y1="100" x2="473.4" y2="100" stroke="#1a365d" strokeWidth="1" strokeDasharray="3 2.5" />
                  <rect
                    x="436.6"
                    y="70.6"
                    width="36.8"
                    height="159.4"
                    fill="none"
                    stroke="#1a365d"
                    strokeWidth="1"
                    strokeDasharray="4 3"
                  />
                  <text x="455" y="89" textAnchor="middle" fill="#1a365d" fontSize="12" fontWeight="700" fontFamily="var(--font-sans, sans-serif)" paintOrder="stroke fill" stroke="#fcfcfb" strokeWidth="2.5" strokeLinejoin="round">+15pp</text>
                  <text x="455" y="168" textAnchor="middle" fill="#1a365d" fontSize="12" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">65.0%</text>
                  <text x="455" y="62" textAnchor="middle" fill="#1a365d" fontSize="12.5" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">远期 80.0%</text>
                  <text x="455" y="247" textAnchor="middle" fill="#1a365d" fontSize="12.5" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">系统</text>

                  <rect
                    x="478.6"
                    y="190.6"
                    width="36.8"
                    height="39.4"
                    fill="#fcfcfb"
                    stroke="#52504c"
                    strokeWidth="1"
                    strokeDasharray="4 3"
                  />
                  <text x="497" y="182" textAnchor="middle" fill="#52504c" fontSize="12.5" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">20.0%</text>
                  <text x="497" y="247" textAnchor="middle" fill="#52504c" fontSize="12.5" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">人工</text>
                  <text x="476" y="270" textAnchor="middle" fill="#1a365d" fontSize="13" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">目标（远期）</text>
                </svg>
        </div>
      </div>
    </div>
  );
};
