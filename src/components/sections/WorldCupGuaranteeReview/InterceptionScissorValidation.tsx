import React from "react";
import { highlightNumbers } from "./utils";

const difficultyFactors = [
  {
    index: "01",
    dimension: "业务规模",
    tag: "体量更大",
    highlight: "规模处于头部区间，人工模式无法承接",
    body: "按行业常规配置，同等体量通常需要 [[1,000 人以上]]承接。量级放大后，人员管理、判定一致性与泄密风险同步上升，中小站点依赖人工逐笔审核的做法在这里难以持续。",
  },
  {
    index: "02",
    dimension: "多站点运营",
    tag: "结构更复杂",
    highlight: "跨站多账号并行，关联识别难度更高",
    body: "多站同时运营，同一主体的行为分散在不同站点与账号之间。相比单站只需核查站内流水，这里需要额外解决跨站关联、数据割裂与规则口径统一的问题。",
  },
  {
    index: "03",
    dimension: "红利种类",
    tag: "约束更多",
    highlight: "多渠道规则叠加，判定边界更难把握",
    body: "红利覆盖线上线下多条渠道，前置、后置与超额限制并存，活动调整频率高于单一规则站点。阈值过严会影响正常体验，过松会放大套利空间，策略调整余地更小。",
  },
];

export const InterceptionScissorValidation: React.FC = () => {
  return (
    <div className="space-y-6">
      {/* 1. 核心判断 + 三项环境挑战（克制开放纸面三栏） */}
      <div className="report-exhibit-band space-y-4">
        <div className="report-thesis-rule">
          <p className="text-[15.5px] sm:text-[16.5px] text-[#141413] leading-relaxed font-medium">
            {highlightNumbers(
              "受高体量、多站点与多轨红利叠加影响，我们面对的风控复杂度与风险敞口明显高于常规站点；在此前提下仍能精简人力并保持较低差错，当前模式已得到实际验证。"
            )}
          </p>
        </div>

        <div className="border-t border-t-[#141413] border-b border-b-[#d6d3cc] grid grid-cols-1 lg:grid-cols-3 divide-y lg:divide-y-0 lg:divide-x divide-[#e7e4de] items-stretch">
          {difficultyFactors.map((item) => (
            <div
              key={item.index}
              className="py-5 lg:px-6 lg:first:pl-0 lg:last:pr-0 flex flex-col gap-3 tabular-nums"
            >
              <div className="space-y-1.5">
                <div className="flex items-baseline justify-between gap-2">
                  <span className="inline-flex items-baseline gap-1.5 text-[14px] font-semibold text-[#52504c]">
                    <span className="font-bold text-[#66635e]">
                      {item.index}
                    </span>
                    <span>{item.dimension}</span>
                  </span>
                  <span className="text-[12.5px] font-medium text-[#5c554c]">
                    {item.tag}
                  </span>
                </div>

                <div className="text-[16px] font-bold text-[#141413] leading-snug">
                  {item.highlight}
                </div>
              </div>

              <p className="text-[14.5px] text-[#35322e] leading-[1.72]">
                {highlightNumbers(item.body)}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* 2. 定性阶段演进示意图（去伪量化：去掉平滑贝塞尔曲线、渐变阴影与假精度感） */}
      <div className="report-exhibit-band flex flex-col gap-4 border-t border-t-[#141413] border-b border-b-[#d6d3cc] py-5 sm:py-6 bg-[#fcfcfb]">
        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-2 sm:gap-6">
          <p className="text-[15px] sm:text-[15.5px] text-[#262523] leading-relaxed">
            {highlightNumbers(
              "按当前阶段走势判断，整体处于[[「成熟期」向「稳定期」过渡]]区间：主干机制已运行，[[风险峰值已跨过]]，常见套利的操作成本明显抬升；后续仍需补齐底层短板并跟进新型隐蔽手段。"
            )}
          </p>
          <span className="shrink-0 text-[12.5px] font-bold text-[#8c2d19] border border-[#8c2d19] bg-transparent px-2 py-0.5 whitespace-nowrap sm:mt-0.5">
            定性示意 · 非实测数值刻度
          </span>
        </div>

        <svg
          viewBox="0 0 1000 320"
          className="w-full h-auto select-none block bg-[#fcfcfb]"
          role="img"
          aria-label="风控阶段收敛定性示意图：不含实测数值刻度，分发展期、成熟期、稳定期三个阶段，展示原来位置、当前位置与目标方向的相对演进关系。"
        >
          {/* 三阶段纵向分带背景与细分隔线 */}
          <rect x="44" y="48" width="290" height="202" fill="#f9f8f6" />
          <rect x="334" y="48" width="290" height="202" fill="#f1f4f8" />
          <rect x="624" y="48" width="236" height="202" fill="#f9f8f6" />

          <line x1="334" y1="48" x2="334" y2="250" stroke="#c7c4bc" strokeWidth="1" strokeDasharray="4 4" />
          <line x1="624" y1="48" x2="624" y2="250" stroke="#c7c4bc" strokeWidth="1" strokeDasharray="4 4" />

          {/* 顶部三处阶段定位锚标（直线推进） */}
          <line x1="189" y1="30" x2="479" y2="30" stroke="#52504c" strokeWidth="1.2" strokeDasharray="3 3" />
          <line x1="479" y1="30" x2="742" y2="30" stroke="#1a365d" strokeWidth="1.2" strokeDasharray="3 3" />

          {/* 原来位置 */}
          <line x1="189" y1="44" x2="189" y2="250" stroke="#66635e" strokeWidth="1" strokeDasharray="3 3" />
          <rect x="143" y="16" width="92" height="26" fill="#fcfcfb" stroke="#787570" strokeWidth="1.2" />
          <text x="189" y="33.5" textAnchor="middle" fill="#52504c" fontSize="13" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
            原来位置
          </text>

          {/* 当前位置（唯一强调） */}
          <line x1="479" y1="44" x2="479" y2="250" stroke="#1a365d" strokeWidth="1.6" strokeDasharray="4 3" />
          <rect x="429" y="14" width="100" height="30" fill="#1a365d" />
          <text x="479" y="33.5" textAnchor="middle" fill="#fcfcfb" fontSize="13.5" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
            当前位置
          </text>

          {/* 目标方向 */}
          <line x1="742" y1="44" x2="742" y2="250" stroke="#1a365d" strokeWidth="1.2" strokeDasharray="3 3" />
          <rect x="696" y="16" width="92" height="26" fill="#fcfcfb" stroke="#1a365d" strokeWidth="1.2" />
          <text x="742" y="33.5" textAnchor="middle" fill="#1a365d" fontSize="13" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
            目标方向
          </text>

          {/* 水平底基准轴（无 Y 轴数值刻度，避免伪定量误解） */}
          <line x1="44" y1="250" x2="860" y2="250" stroke="#141413" strokeWidth="1.2" />

          {/* 1. 业务规模方向线（折线示意，高位平稳） */}
          <polyline
            points="64,178 240,124 390,92 848,92"
            fill="none"
            stroke="#5d7394"
            strokeWidth="1.8"
            strokeDasharray="6 4"
          />

          {/* 2. 客观套利方向线（潜在风险折线） */}
          <polyline
            points="64,218 240,174 390,128 624,186 848,214"
            fill="none"
            stroke="#52504c"
            strokeWidth="1.9"
            strokeDasharray="5 4"
          />

          {/* 3. 实际拦截方向线（防控落位折线，右端收窄贴近） */}
          <polyline
            points="64,242 240,210 390,154 624,198 848,220"
            fill="none"
            stroke="#8c2d19"
            strokeWidth="2.3"
          />

          {/* 发展期：差值较宽括号标注 */}
          <line x1="189" y1="187" x2="189" y2="220" stroke="#8c2d19" strokeWidth="1.6" />
          <line x1="183" y1="187" x2="195" y2="187" stroke="#8c2d19" strokeWidth="1.4" />
          <line x1="183" y1="220" x2="195" y2="220" stroke="#8c2d19" strokeWidth="1.4" />
          <text x="174" y="208" textAnchor="end" fill="#8c2d19" fontSize="12.5" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
            差值较宽
          </text>

          {/* 峰值关键拐点（明确标注已跨过） */}
          <circle cx="390" cy="128" r="4.5" fill="#8c2d19" stroke="#fcfcfb" strokeWidth="1.6" />
          <line x1="390" y1="133" x2="390" y2="198" stroke="#8c2d19" strokeWidth="1" strokeDasharray="2.5 2.5" />
          <rect x="304" y="198" width="172" height="42" fill="#fcfcfb" stroke="#d6d3cc" strokeWidth="1" />
          <text x="390" y="216" textAnchor="middle" fill="#8c2d19" fontSize="12.5" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
            风险峰值 · 已跨过
          </text>
          <text x="390" y="233" textAnchor="middle" fill="#52504c" fontSize="11.5" fontFamily="var(--font-sans, sans-serif)">
            常见套利成本与暴露抬升
          </text>

          {/* 当前位置节点 */}
          <circle cx="479" cy="167" r="5" fill="#1a365d" stroke="#fcfcfb" strokeWidth="1.8" />

          {/* 稳定期：差值明显收窄标注 */}
          <line x1="780" y1="205" x2="780" y2="213" stroke="#8c2d19" strokeWidth="1.6" />
          <line x1="780" y1="204" x2="780" y2="188" stroke="#8c2d19" strokeWidth="1" strokeDasharray="2 2" />
          <text x="780" y="182" textAnchor="middle" fill="#8c2d19" fontSize="12.5" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
            差值明显收窄
          </text>

          {/* 右侧图线直标 */}
          <g fontFamily="var(--font-sans, sans-serif)">
            <text x="872" y="96" fill="#526580" fontSize="13.5" fontWeight="700">
              业务规模
            </text>
            <text x="872" y="114" fill="#66635e" fontSize="12">
              高位平稳运行
            </text>

            <text x="872" y="212" fill="#52504c" fontSize="13" fontWeight="700">
              客观套利
            </text>
            <text x="872" y="232" fill="#8c2d19" fontSize="13" fontWeight="700">
              实际拦截
            </text>
            <text x="872" y="248" fill="#66635e" fontSize="11.5">
              趋近贴合
            </text>
          </g>

          {/* 底部三阶段标题与释义 */}
          <g fontFamily="var(--font-sans, sans-serif)">
            <text x="189" y="276" textAnchor="middle" fill="#52504c" fontSize="14.5" fontWeight="700">
              发展期 · 2025 及以前
            </text>
            <text x="189" y="297" textAnchor="middle" fill="#66635e" fontSize="12.5">
              人力逐笔追堵，漏控差值大
            </text>

            <text x="479" y="276" textAnchor="middle" fill="#1a365d" fontSize="14.5" fontWeight="700">
              成熟期 · 2026 年内
            </text>
            <text x="479" y="297" textAnchor="middle" fill="#52504c" fontSize="12.5">
              已跨过峰值，差值逐步收窄
            </text>

            <text x="742" y="276" textAnchor="middle" fill="#1a365d" fontSize="14.5" fontWeight="700">
              稳定期 · 2027 年起
            </text>
            <text x="742" y="297" textAnchor="middle" fill="#66635e" fontSize="12.5">
              贴近基准，低风险日常运行
            </text>
          </g>
        </svg>
      </div>
    </div>
  );
};
