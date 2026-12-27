import React from "react";
import { highlightNumbers } from "./utils";

const difficultyFactors = [
  {
    index: "01",
    dimension: "业务规模大",
    tag: "体量更大",
    highlight: "规模处于头部区间，单一人工模式难以承接",
    body: "按行业常规配置，同等体量通常需要 [[1,000 人以上]]承接。量级放大后，[[人员管理]]、[[判定一致性]]与[[泄密风险]]同步上升，中小站点依赖人工逐笔审核的做法在这里难以持续。",
  },
  {
    index: "02",
    dimension: "多站点运营",
    tag: "结构更复杂",
    highlight: "跨站多账号并行，关联识别难度更高",
    body: "多站同时运营，同一主体的行为分散在不同站点与账号之间。相比单站模式，[[跨站核查难度与时效压力成倍上升]]，需额外解决跨站关联、数据割裂与规则口径统一问题。",
  },
  {
    index: "03",
    dimension: "红利种类杂",
    tag: "约束更多",
    highlight: "多渠道规则叠加，判定边界更难把握",
    body: "红利覆盖线上线下多条渠道，前置、后置与超额限制并存，[[核查边界与时效压力同步放大]]。[[阈值过严影响体验]]，[[过松放大套利]]，策略调整余地更小。",
  },
];

export const InterceptionScissorValidation: React.FC = () => {
  return (
    <div className="space-y-7">
      {/* 1. 三项环境挑战（克制开放纸面三栏） */}
      <div className="report-exhibit-band">

        <div className="border-t border-t-[#141413] grid grid-cols-1 lg:grid-cols-3 divide-y lg:divide-y-0 lg:divide-x divide-[#ebe8e1] items-stretch">
          {difficultyFactors.map((item) => (
            <div
              key={item.index}
              className="py-5 lg:px-6 first:lg:pl-0 last:lg:pr-0 flex flex-col gap-3 tabular-nums"
            >
              <div className="space-y-1.5">
                <div className="flex items-baseline justify-between gap-2">
                  <span className="inline-flex items-baseline gap-1.5 text-[14px] font-semibold text-[#52504c]">
                    <span className="font-bold text-[#66635e]">
                      {item.index}
                    </span>
                    <span>{item.dimension}</span>
                  </span>
                  <span className="text-[12.5px] font-medium text-[#52504c]">
                    {item.tag}
                  </span>
                </div>

                <div className="text-[16px] font-bold text-[#141413] leading-snug">
                  {item.highlight}
                </div>
              </div>

              <p className="text-[14.5px] text-[#262523] leading-[1.72]">
                {highlightNumbers(item.body)}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* 2. 定性阶段演进示意图（纯白档案纸面 + 单一普鲁士蓝重点） */}
      <div className="report-exhibit-band flex flex-col gap-4 border-t border-t-[#141413] border-b border-b-[#d6d3cc] py-5 sm:py-6 bg-[#fcfcfb]">
        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-2 sm:gap-6">
          <div className="space-y-2 min-w-0">
            <p className="text-[15.5px] sm:text-[16.5px] text-[#141413] leading-[1.72] font-medium">
              {highlightNumbers(
                "受[[高体量]]、[[多站点]]与[[多轨红利]]叠加影响，我们面对的风控复杂度与风险敞口明显高于一般站点；在此前提下仍能精简人力并保持较低差错，[[当前云盾模式已见成效]]。"
              )}
            </p>
            <p className="text-[15px] sm:text-[15.5px] text-[#262523] leading-[1.68]">
              {highlightNumbers(
                "按当前阶段走势判断，整体处于「[[成熟期]]」向「[[稳定期]]」过渡区间：主干机制已运行，[[阶段高点已过]]，[[常见套利的操作成本明显抬升]]；后续仍需补齐底层短板并跟进新型隐蔽手段。"
              )}
            </p>
          </div>
          <span className="shrink-0 text-[13px] font-medium text-[#52504c] whitespace-nowrap sm:mt-0.5">
            定性示意 · 非实测数值刻度
          </span>
        </div>

        <svg
          viewBox="0 0 1000 320"
          className="w-full h-auto select-none block bg-[#fcfcfb]"
          role="img"
          aria-label="风控阶段收敛定性示意图：不含实测数值刻度，分发展期、成熟期、稳定期三个阶段，展示原来位置、当前位置与目标方向的相对演进关系。"
        >
          <defs>
            <linearGradient id="scissorGapGrad" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#52504c" stopOpacity="0.16" />
              <stop offset="48%" stopColor="#1a365d" stopOpacity="0.12" />
              <stop offset="100%" stopColor="#1a365d" stopOpacity="0.06" />
            </linearGradient>
          </defs>

          {/* 顶部三处阶段定位锚标 */}
          <line x1="189" y1="30" x2="479" y2="30" stroke="#66635e" strokeWidth="1" strokeDasharray="3 3" />
          <line x1="479" y1="30" x2="742" y2="30" stroke="#1a365d" strokeWidth="1" strokeDasharray="3 3" />

          {/* 原来位置 */}
          <line x1="189" y1="44" x2="189" y2="250" stroke="#66635e" strokeWidth="1" strokeDasharray="3 3" />
          <rect x="143" y="16" width="92" height="26" fill="#fcfcfb" stroke="#66635e" strokeWidth="1" />
          <text x="189" y="33.5" textAnchor="middle" fill="#52504c" fontSize="13" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
            原来位置
          </text>

          {/* 当前位置（唯一强调） */}
          <line x1="479" y1="44" x2="479" y2="250" stroke="#1a365d" strokeWidth="1" strokeDasharray="4 3" />
          <rect x="429" y="14" width="100" height="30" fill="#fcfcfb" stroke="#1a365d" strokeWidth="1" />
          <rect x="433" y="18" width="92" height="22" fill="none" stroke="#1a365d" strokeWidth="1" />
          <text x="479" y="33.5" textAnchor="middle" fill="#1a365d" fontSize="13.5" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
            当前位置
          </text>

          {/* 目标方向 */}
          <line x1="742" y1="44" x2="742" y2="250" stroke="#1a365d" strokeWidth="1" strokeDasharray="3 3" />
          <rect x="696" y="16" width="92" height="26" fill="#fcfcfb" stroke="#1a365d" strokeWidth="1" />
          <text x="742" y="33.5" textAnchor="middle" fill="#1a365d" fontSize="13" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
            目标方向
          </text>

          {/* 水平底基准轴（无 Y 轴数值刻度） */}
          <line x1="44" y1="250" x2="860" y2="250" stroke="#141413" strokeWidth="1" />

          {/* 客观套利与实际拦截之间的漏控差值带：初期最宽，过峰后逐步收窄贴合 */}
          <polygon
            points="64,190 189,162 390,124 479,152 624,186 848,214 848,220 624,198 479,170 390,154 290,184 189,212 64,244"
            fill="url(#scissorGapGrad)"
          />

          {/* 1. 业务规模方向线（折线示意，高位平稳） */}
          <polyline
            points="64,174 240,118 390,90 848,90"
            fill="none"
            stroke="#9c968c"
            strokeWidth="1.4"
            strokeDasharray="6 4"
          />

          {/* 2. 客观套利方向线（潜在风险折线） */}
          <polyline
            points="64,190 189,162 390,124 479,152 624,186 848,214"
            fill="none"
            stroke="#141413"
            strokeWidth="1.6"
            strokeDasharray="5 4"
          />

          {/* 3. 实际拦截方向线（单一普鲁士蓝重点线，由初期低位逐步追近贴合） */}
          <polyline
            points="64,244 189,212 290,184 390,154 479,170 624,198 848,220"
            fill="none"
            stroke="#1a365d"
            strokeWidth="2.2"
          />

          {/* 峰值左侧（发展期）：初期差值最大、逐步收窄标注 */}
          <line x1="152" y1="171" x2="152" y2="221" stroke="#52504c" strokeWidth="1" />
          <line x1="147" y1="171" x2="157" y2="171" stroke="#52504c" strokeWidth="1" />
          <line x1="147" y1="221" x2="157" y2="221" stroke="#52504c" strokeWidth="1" />
          <text
            x="144"
            y="201"
            textAnchor="end"
            fill="#52504c"
            fontSize="12"
            fontWeight="700"
            fontFamily="var(--font-sans, sans-serif)"
          >
            差值较宽
          </text>
          <text
            x="144"
            y="216"
            textAnchor="end"
            fill="#66635e"
            fontSize="12"
            fontWeight="600"
            fontFamily="var(--font-sans, sans-serif)"
          >
            逐步收窄 →
          </text>

          {/* 峰值关键拐点（明确标注已跨过） */}
          <circle cx="390" cy="124" r="4.5" fill="#141413" stroke="#fcfcfb" strokeWidth="1.5" />
          <line x1="390" y1="129" x2="390" y2="198" stroke="#52504c" strokeWidth="1" strokeDasharray="2.5 2.5" />
          <rect x="309" y="198" width="162" height="42" fill="#fcfcfb" stroke="#d6d3cc" strokeWidth="1" />
          <text x="390" y="216" textAnchor="middle" fill="#141413" fontSize="12.5" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
            阶段高点 · 已回落
          </text>
          <text x="390" y="233" textAnchor="middle" fill="#52504c" fontSize="12" fontFamily="var(--font-sans, sans-serif)">
            常见套利成本与暴露抬升
          </text>

          {/* 当前位置节点 */}
          <circle cx="479" cy="170" r="5" fill="#1a365d" stroke="#fcfcfb" strokeWidth="1.5" />

          {/* 稳定期：差值明显收窄标注 */}
          <line x1="780" y1="205.5" x2="780" y2="213.5" stroke="#1a365d" strokeWidth="1" />
          <line x1="776" y1="205.5" x2="784" y2="205.5" stroke="#1a365d" strokeWidth="1" />
          <line x1="776" y1="213.5" x2="784" y2="213.5" stroke="#1a365d" strokeWidth="1" />
          <line x1="780" y1="205" x2="780" y2="188" stroke="#1a365d" strokeWidth="1" strokeDasharray="2 2" />
          <text x="780" y="182" textAnchor="middle" fill="#1a365d" fontSize="12.5" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
            差值明显收窄
          </text>

          {/* 右侧图线直标 */}
          <g fontFamily="var(--font-sans, sans-serif)">
            <text x="872" y="96" fill="#66635e" fontSize="13.5" fontWeight="700">
              业务规模
            </text>
            <text x="872" y="114" fill="#66635e" fontSize="12">
              高位平稳运行
            </text>

            <text x="872" y="212" fill="#141413" fontSize="13" fontWeight="700">
              客观套利
            </text>
            <text x="872" y="232" fill="#1a365d" fontSize="13" fontWeight="700">
              实际拦截
            </text>
            <text x="872" y="248" fill="#52504c" fontSize="12">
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
              阶段高点已过，差值逐步收窄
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
