import React from "react";
import { highlightNumbers } from "./utils";

export const SystemDirectReleaseEvolution: React.FC = () => {
  return (
    <div className="space-y-6">
      <div className="space-y-4">
        <div className="report-thesis-rule">
          <p className="text-[14.5px] sm:text-[15.5px] text-[#141413] leading-relaxed font-medium">
            {highlightNumbers(
              "系统直出已从 [[50.0%]] 提至 [[65.0%]]，常规低风险单基本实现秒放；但越向高水位推进，[[后续每提升 1 个百分点，都会面对极大的策略校准难度与漏放风险]]，必须紧盯底线稳步放量。"
            )}
          </p>
        </div>

        <div className="border-t-[1.5px] border-t-[#141413] border-b border-b-[#e5e2da] bg-[#faf9f6] grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-[#e5e2da] tabular-nums">
          <div className="p-4 space-y-1">
            <div className="text-xs font-bold text-[#0f766e]">近期目标 75.0%（+10%）</div>
            <p className="text-[13px] text-[#292524] leading-relaxed">
              {highlightNumbers("收紧强关联与其他风险单误拦各释 [[5%]]，同时保留 [[15%]] 高危存量走人工复核。")}
            </p>
          </div>
          <div className="p-4 space-y-1">
            <div className="text-xs font-bold text-[#1b3b82]">极限目标 80.0%（+15%）</div>
            <p className="text-[13px] text-[#292524] leading-relaxed">
              {highlightNumbers("叠加 4.3 底层短板清零后再释 [[5%]]，全盘仍保留 [[20%]] 人工兜底高危对抗。")}
            </p>
          </div>
          <div className="p-4 space-y-1 bg-[#9a3412]/[0.03]">
            <div className="text-xs font-bold text-[#9a3412]">核心挑战 · 每升 1% 皆高危</div>
            <p className="text-[13px] text-[#292524] leading-relaxed">
              {highlightNumbers("余下订单多属灰产边缘场景，每提 [[1 个点]]均面临直接资损风险，须靠每周抽检严控误放。")}
            </p>
          </div>
        </div>
      </div>

      {/* 统一视图：全宽放大四阶段双柱演进图 + 正上方对应位置直接引出 10% 构成说明 */}
      <div className="report-module-stack">
        {/* 桌面端（md+）：全宽大尺度双柱演进图 + 正上方锁定目标（近期）的 10% 构成说明 */}
        <div className="hidden md:block">
                <svg
                  viewBox="0 0 1040 444"
                  className="w-full h-auto select-none block"
                  role="img"
                  aria-label="审单模式全宽放大双柱演进图：过去系统 50.0% 与人工 50.0%，现在系统 65.0% 与人工 35.0%，目标（近期）整体采用松石青碧色系展示系统 75.0%（含 10.0% 提升空间，并在其正上方直接引出 10% 构成说明）与人工 25.0%，目标（极限）系统 80.0%（含 15.0% 钴蓝提升空间）与人工 20.0%"
                >
                  {/* 直接位于目标（近期）+10% 柱正上方的 10% 构成说明框（x=426..826，cx=626 对齐 +10% 柱心） */}
                  <g>
                    <rect x="426" y="6" width="400" height="112" fill="#f3f1ec" stroke="#cfcbc2" strokeWidth="1" />
                    <line x1="426" y1="6" x2="826" y2="6" stroke="#0f766e" strokeWidth="2.5" />

                    <text x="444" y="28" fill="#0f766e" fontSize="13.5" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                      近期提升空间 10.0% 构成
                    </text>
                    <text x="808" y="28" textAnchor="end" fill="#57534e" fontSize="11.5" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">
                      人工 35.0% ➔ 25.0%
                    </text>
                    <line x1="444" y1="39" x2="808" y2="39" stroke="#d6d2c8" strokeWidth="1" />

                    <text x="444" y="59" fill="#141413" fontSize="12.5" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                      强关联多账号
                    </text>
                    <text x="546" y="59" fill="#57534e" fontSize="12" fontFamily="var(--font-sans, sans-serif)">
                      10% ➔ 5%（识别边界压缩）
                    </text>
                    <text x="808" y="59" textAnchor="end" fill="#0f766e" fontSize="12.5" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                      释放 5%
                    </text>

                    <text x="444" y="82" fill="#141413" fontSize="12.5" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                      其他风险订单
                    </text>
                    <text x="546" y="82" fill="#57534e" fontSize="12" fontFamily="var(--font-sans, sans-serif)">
                      10% ➔ 5%（策略调优降误拦）
                    </text>
                    <text x="808" y="82" textAnchor="end" fill="#0f766e" fontSize="12.5" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                      释放 5%
                    </text>

                    <text x="444" y="105" fill="#57534e" fontSize="12.5" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                      存量风控标签
                    </text>
                    <text x="546" y="105" fill="#635e59" fontSize="12" fontFamily="var(--font-sans, sans-serif)">
                      15% ➔ 15%（维持人工复核）
                    </text>
                    <text x="808" y="105" textAnchor="end" fill="#635e59" fontSize="12.5" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">
                      释放 0%
                    </text>
                  </g>

                  {/* 纵轴基准线（0% -> 100%，总高 230px，y=158..388，1% = 2.3px） */}
                  <line x1="54" y1="158" x2="1014" y2="158" stroke="#e5e2da" strokeWidth="1" strokeDasharray="3 3" />
                  <line x1="54" y1="273" x2="1014" y2="273" stroke="#cfcbc2" strokeWidth="1" strokeDasharray="3 3" />
                  <line x1="54" y1="388" x2="1014" y2="388" stroke="#cfcbc2" strokeWidth="1.25" />

                  <text x="44" y="162" textAnchor="end" fill="#635e59" fontSize="12.5" fontFamily="var(--font-sans, sans-serif)">
                    100%
                  </text>
                  <text x="44" y="277" textAnchor="end" fill="#635e59" fontSize="12.5" fontFamily="var(--font-sans, sans-serif)">
                    50%
                  </text>
                  <text x="44" y="392" textAnchor="end" fill="#635e59" fontSize="12.5" fontFamily="var(--font-sans, sans-serif)">
                    0%
                  </text>

                  {/* 阶段 1：过去（基线）— barWidth=72 */}
                  <g>
                    <rect x="84" y="273" width="72" height="115" fill="#292524" />
                    <text x="120" y="261" textAnchor="middle" fill="#141413" fontSize="14.5" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                      50.0%
                    </text>
                    <text x="120" y="410" textAnchor="middle" fill="#292524" fontSize="13.5" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">
                      系统
                    </text>

                    <rect x="168" y="273" width="72" height="115" fill="#cfcbc2" />
                    <text x="204" y="261" textAnchor="middle" fill="#57534e" fontSize="14.5" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                      50.0%
                    </text>
                    <text x="204" y="410" textAnchor="middle" fill="#635e59" fontSize="13.5" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">
                      人工
                    </text>

                    <text x="162" y="436" textAnchor="middle" fill="#57534e" fontSize="14.5" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">
                      过去（基线）
                    </text>
                  </g>

                  <text x="288" y="436" textAnchor="middle" fill="#635e59" fontSize="15" fontFamily="var(--font-sans, sans-serif)">
                    →
                  </text>

                  {/* 阶段 2：现在（全量）— barWidth=72 */}
                  <g>
                    <rect x="337" y="238.5" width="72" height="149.5" fill="#292524" />
                    <text x="373" y="226.5" textAnchor="middle" fill="#141413" fontSize="14.5" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                      65.0%
                    </text>
                    <text x="373" y="410" textAnchor="middle" fill="#292524" fontSize="13.5" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">
                      系统
                    </text>

                    <rect x="421" y="307.5" width="72" height="80.5" fill="#cfcbc2" />
                    <text x="457" y="295.5" textAnchor="middle" fill="#57534e" fontSize="14.5" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                      35.0%
                    </text>
                    <text x="457" y="410" textAnchor="middle" fill="#635e59" fontSize="13.5" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">
                      人工
                    </text>

                    <text x="415" y="436" textAnchor="middle" fill="#57534e" fontSize="14.5" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">
                      现在（全量）
                    </text>
                  </g>

                  <text x="541" y="436" textAnchor="middle" fill="#635e59" fontSize="15" fontFamily="var(--font-sans, sans-serif)">
                    →
                  </text>

                  {/* 阶段 3：目标（近期）— 松石青碧色系，barWidth=72 */}
                  <g>
                    <rect x="590" y="215.5" width="72" height="23" fill="#0d9488" />
                    <line x1="590" y1="238.5" x2="662" y2="238.5" stroke="#faf9f6" strokeWidth="1.25" />
                    <text x="626" y="231.5" textAnchor="middle" fill="#faf9f6" fontSize="12.5" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                      +10%
                    </text>
                    <rect x="590" y="238.5" width="72" height="149.5" fill="#134e4a" />
                    <text x="626" y="318" textAnchor="middle" fill="#faf9f6" fontSize="13.5" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">
                      65.0%
                    </text>
                    <text x="626" y="203.5" textAnchor="middle" fill="#0f766e" fontSize="14.5" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                      近期 75.0%
                    </text>
                    <text x="626" y="410" textAnchor="middle" fill="#0f766e" fontSize="13.5" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                      系统
                    </text>

                    <rect x="674" y="330.5" width="72" height="57.5" fill="#b8d4d0" />
                    <text x="710" y="318.5" textAnchor="middle" fill="#0f766e" fontSize="14.5" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                      25.0%
                    </text>
                    <text x="710" y="410" textAnchor="middle" fill="#0f766e" fontSize="13.5" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">
                      人工
                    </text>

                    <text x="668" y="436" textAnchor="middle" fill="#0f766e" fontSize="14.5" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                      目标（近期）
                    </text>
                  </g>

                  {/* 垂直引线：由目标（近期）正上方说明框底中点直连近期 75.0% (+10%) */}
                  <g>
                    <circle cx="626" cy="118" r="2.5" fill="#0f766e" />
                    <line
                      x1="626"
                      y1="118"
                      x2="626"
                      y2="184"
                      stroke="#0f766e"
                      strokeWidth="1.4"
                      strokeDasharray="3.5 3"
                    />
                    <polygon points="622.5,183 629.5,183 626,189" fill="#0f766e" />
                  </g>

                  <text x="794" y="436" textAnchor="middle" fill="#635e59" fontSize="15" fontFamily="var(--font-sans, sans-serif)">
                    →
                  </text>

                  {/* 阶段 4：目标（极限）— 系统与人工柱体均采用虚线轮廓展示远期目标态 */}
                  <g>
                    <rect x="843.75" y="204.75" width="70.5" height="33.75" fill="rgba(27, 59, 130, 0.14)" />
                    <rect x="843.75" y="238.5" width="70.5" height="148.75" fill="rgba(27, 59, 130, 0.05)" />
                    <line x1="843.75" y1="238.5" x2="914.25" y2="238.5" stroke="#1b3b82" strokeWidth="1.2" strokeDasharray="3.5 3" />
                    <rect
                      x="843.75"
                      y="204.75"
                      width="70.5"
                      height="182.5"
                      fill="none"
                      stroke="#1b3b82"
                      strokeWidth="1.8"
                      strokeDasharray="5 3.5"
                    />
                    <text x="879" y="226" textAnchor="middle" fill="#1b3b82" fontSize="12.5" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                      +15%
                    </text>
                    <text x="879" y="318" textAnchor="middle" fill="#1b3b82" fontSize="13.5" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">
                      65.0%
                    </text>
                    <text x="879" y="192" textAnchor="middle" fill="#1b3b82" fontSize="14.5" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                      极限 80.0%
                    </text>
                    <text x="879" y="410" textAnchor="middle" fill="#1b3b82" fontSize="13.5" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">
                      系统
                    </text>

                    <rect
                      x="927.75"
                      y="342.75"
                      width="70.5"
                      height="44.5"
                      fill="rgba(120, 113, 108, 0.1)"
                      stroke="#635e59"
                      strokeWidth="1.8"
                      strokeDasharray="5 3.5"
                    />
                    <text x="963" y="330" textAnchor="middle" fill="#57534e" fontSize="14.5" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                      20.0%
                    </text>
                    <text x="963" y="410" textAnchor="middle" fill="#635e59" fontSize="13.5" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">
                      人工
                    </text>

                    <text x="921" y="436" textAnchor="middle" fill="#1b3b82" fontSize="14.5" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                      目标（极限）
                    </text>
                  </g>
                </svg>
              </div>

              {/* 移动端（< md）：紧凑说明置顶 + 全宽四阶段双柱图 */}
              <div className="md:hidden space-y-3">
                <div className="bg-[#f3f1ec]/75 border-t-2 border-t-[#0f766e] border-b border-b-[#cfcbc2] px-4 py-3.5 space-y-2 tabular-nums text-xs">
                  <div className="flex items-baseline justify-between gap-2 pb-1.5 border-b border-[#e5e2da]">
                    <span className="font-bold text-[#0f766e] text-[13.5px]">近期提升空间 10.0% 构成</span>
                    <span className="text-[#57534e] font-semibold">人工 35.0% ➔ 25.0%</span>
                  </div>
                  <div className="flex items-baseline justify-between gap-2">
                    <span className="font-semibold text-[#141413]">强关联多账号（10% ➔ 5%）</span>
                    <span className="font-bold text-[#0f766e]">释放 5%</span>
                  </div>
                  <div className="flex items-baseline justify-between gap-2">
                    <span className="font-semibold text-[#141413]">其他风险订单（10% ➔ 5%）</span>
                    <span className="font-bold text-[#0f766e]">释放 5%</span>
                  </div>
                  <div className="flex items-baseline justify-between gap-2 text-[#635e59]">
                    <span className="font-medium">存量风控标签（15% ➔ 15%）</span>
                    <span>释放 0%</span>
                  </div>
                </div>

                <svg
                  viewBox="0 0 580 282"
                  className="w-full h-auto select-none block"
                  role="img"
                  aria-label="审单模式双柱演进：过去系统 50.0% 与人工 50.0%，现在系统 65.0% 与人工 35.0%，目标（近期）整体松石青碧色系系统 75.0%（+10%）与人工 25.0%，目标（极限）系统 80.0%（+15% 钴蓝）与人工 20.0%"
                >
                  <line x1="44" y1="30" x2="554" y2="30" stroke="#e5e2da" strokeWidth="1" strokeDasharray="3 3" />
                  <line x1="44" y1="130" x2="554" y2="130" stroke="#cfcbc2" strokeWidth="1" strokeDasharray="3 3" />
                  <line x1="44" y1="230" x2="554" y2="230" stroke="#cfcbc2" strokeWidth="1.25" />

                  <text x="38" y="34" textAnchor="end" fill="#635e59" fontSize="11" fontFamily="var(--font-sans, sans-serif)">100%</text>
                  <text x="38" y="134" textAnchor="end" fill="#635e59" fontSize="11" fontFamily="var(--font-sans, sans-serif)">50%</text>
                  <text x="38" y="234" textAnchor="end" fill="#635e59" fontSize="11" fontFamily="var(--font-sans, sans-serif)">0%</text>

                  {/* 过去（基线） */}
                  <rect x="64" y="130" width="38" height="100" fill="#292524" />
                  <text x="83" y="122" textAnchor="middle" fill="#141413" fontSize="11.5" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">50.0%</text>
                  <text x="83" y="247" textAnchor="middle" fill="#292524" fontSize="11.5" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">系统</text>

                  <rect x="106" y="130" width="38" height="100" fill="#cfcbc2" />
                  <text x="125" y="122" textAnchor="middle" fill="#57534e" fontSize="11.5" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">50.0%</text>
                  <text x="125" y="247" textAnchor="middle" fill="#635e59" fontSize="11.5" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">人工</text>
                  <text x="104" y="270" textAnchor="middle" fill="#57534e" fontSize="12.5" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">过去（基线）</text>

                  <text x="166" y="270" textAnchor="middle" fill="#635e59" fontSize="12.5" fontFamily="var(--font-sans, sans-serif)">→</text>

                  {/* 现在（全量） */}
                  <rect x="188" y="100" width="38" height="130" fill="#292524" />
                  <text x="207" y="92" textAnchor="middle" fill="#141413" fontSize="11.5" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">65.0%</text>
                  <text x="207" y="247" textAnchor="middle" fill="#292524" fontSize="11.5" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">系统</text>

                  <rect x="230" y="160" width="38" height="70" fill="#cfcbc2" />
                  <text x="249" y="152" textAnchor="middle" fill="#57534e" fontSize="11.5" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">35.0%</text>
                  <text x="249" y="247" textAnchor="middle" fill="#635e59" fontSize="11.5" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">人工</text>
                  <text x="228" y="270" textAnchor="middle" fill="#57534e" fontSize="12.5" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">现在（全量）</text>

                  <text x="290" y="270" textAnchor="middle" fill="#635e59" fontSize="12.5" fontFamily="var(--font-sans, sans-serif)">→</text>

                  {/* 目标（近期） */}
                  <rect x="312" y="80" width="38" height="20" fill="#0d9488" />
                  <line x1="312" y1="100" x2="350" y2="100" stroke="#faf9f6" strokeWidth="1" />
                  <text x="331" y="93.5" textAnchor="middle" fill="#faf9f6" fontSize="10" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">+10%</text>
                  <rect x="312" y="100" width="38" height="130" fill="#134e4a" />
                  <text x="331" y="168" textAnchor="middle" fill="#faf9f6" fontSize="10.5" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">65.0%</text>
                  <text x="331" y="72" textAnchor="middle" fill="#0f766e" fontSize="11.5" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">近期 75.0%</text>
                  <text x="331" y="247" textAnchor="middle" fill="#0f766e" fontSize="11.5" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">系统</text>

                  <rect x="354" y="180" width="38" height="50" fill="#b8d4d0" />
                  <text x="373" y="172" textAnchor="middle" fill="#0f766e" fontSize="11.5" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">25.0%</text>
                  <text x="373" y="247" textAnchor="middle" fill="#0f766e" fontSize="11.5" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">人工</text>
                  <text x="352" y="270" textAnchor="middle" fill="#0f766e" fontSize="12.5" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">目标（近期）</text>

                  <text x="414" y="270" textAnchor="middle" fill="#635e59" fontSize="12.5" fontFamily="var(--font-sans, sans-serif)">→</text>

                  {/* 目标（极限）— 系统与人工均采用虚线轮廓 */}
                  <rect x="436.6" y="70.6" width="36.8" height="29.4" fill="rgba(27, 59, 130, 0.14)" />
                  <rect x="436.6" y="100" width="36.8" height="129.4" fill="rgba(27, 59, 130, 0.05)" />
                  <line x1="436.6" y1="100" x2="473.4" y2="100" stroke="#1b3b82" strokeWidth="1" strokeDasharray="3 2.5" />
                  <rect
                    x="436.6"
                    y="70.6"
                    width="36.8"
                    height="158.8"
                    fill="none"
                    stroke="#1b3b82"
                    strokeWidth="1.5"
                    strokeDasharray="4 3"
                  />
                  <text x="455" y="88.5" textAnchor="middle" fill="#1b3b82" fontSize="10" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">+15%</text>
                  <text x="455" y="168" textAnchor="middle" fill="#1b3b82" fontSize="10.5" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">65.0%</text>
                  <text x="455" y="62" textAnchor="middle" fill="#1b3b82" fontSize="11.5" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">极限 80.0%</text>
                  <text x="455" y="247" textAnchor="middle" fill="#1b3b82" fontSize="11.5" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">系统</text>

                  <rect
                    x="478.6"
                    y="190.6"
                    width="36.8"
                    height="38.8"
                    fill="rgba(120, 113, 108, 0.1)"
                    stroke="#635e59"
                    strokeWidth="1.5"
                    strokeDasharray="4 3"
                  />
                  <text x="497" y="182" textAnchor="middle" fill="#57534e" fontSize="11.5" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">20.0%</text>
                  <text x="497" y="247" textAnchor="middle" fill="#635e59" fontSize="11.5" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">人工</text>
                  <text x="476" y="270" textAnchor="middle" fill="#1b3b82" fontSize="12.5" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">目标（极限）</text>
                </svg>
        </div>
      </div>
    </div>
  );
};
