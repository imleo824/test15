import React from "react";
import { highlightNumbers } from "./utils";

const difficultyFactors = [
  {
    index: "01",
    dimension: "业务规模",
    tag: "量级前提",
    highlight: "量变带来质变，通用经验容易失效",
    detail:
      "业务体量处于行业头部区间，按常规同类做法，[[至少需要 1,000 人规模才能承接]]；量级上去后，中小站点的经验很难套用，[[需要换一套解法]]。",
  },
  {
    index: "02",
    dimension: "多站点运营",
    tag: "生态结构",
    highlight: "跨站多账号并存，关联链路变复杂",
    detail:
      "多站点并行运行，同一主体的行为会分散在不同站点与账号之间，路径彼此交错，[[单站视角很难看清全貌，排查难度明显抬升]]。",
  },
  {
    index: "03",
    dimension: "红利种类",
    tag: "红利叠加",
    highlight: "线上线下多轨，门槛类型繁杂",
    detail:
      "红利覆盖线上、线下多个渠道，前置、后置与超额限制等条件并存；规则相互叠加后，[[正常体验与套利行为的边界更难切分]]。",
  },
];

export const InterceptionScissorValidation: React.FC = () => {
  return (
    <div className="space-y-6">
      {/* 1. 客观定性判断 + 三项结构性背景因素（克制中性配色，不抢下方主图焦点） */}
      <div className="space-y-4">
        <div className="report-thesis-rule">
          <p className="text-[15.5px] sm:text-[16.5px] text-[#141413] leading-relaxed font-medium">
            {highlightNumbers(
              "受业务体量、多站结构与红利形态叠加影响，[[常规中小站点的经验难以直接复用，需要更贴合自身条件的做法]]。"
            )}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 lg:gap-5">
          {difficultyFactors.map((item) => (
            <div
              key={item.index}
              className="p-5 sm:p-6 space-y-2.5 bg-[#efece4] border-t-2 border-t-[#bfb7a8]"
            >
              <div className="flex items-baseline justify-between gap-2">
                <span className="inline-flex items-baseline gap-1.5 text-[14px] font-semibold text-[#423e3a]">
                  <span className="font-bold tabular-nums text-[#6e675e]">
                    {item.index}
                  </span>
                  <span>{item.dimension}</span>
                </span>
                <span className="text-[13px] font-medium text-[#6e675e]">
                  {item.tag}
                </span>
              </div>

              <div className="text-[16px] font-bold text-[#141413]">
                {item.highlight}
              </div>

              <p className="text-[14.5px] text-[#292524] leading-[1.7]">
                {highlightNumbers(item.detail)}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* 2. 风控收敛演变图谱（阶段分带 + 差值收敛带 + 右侧直标，单一主焦点） */}
      <div className="flex flex-col gap-5 bg-[#efece4] p-5 sm:p-7 border-t border-t-[#d9d2c5]">
        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-2 sm:gap-6">
          <p className="text-[15px] sm:text-[15.5px] text-[#292524] leading-relaxed">
            {highlightNumbers(
              "按当前阶段走势判断，整体处于[[「成熟期」向「稳定期」过渡]]的区间：主干防线已跑起来，[[风险峰值已跨过]]，对常见套利形成约束并抬升其操作成本；同时新型隐蔽手段与底层短板仍在，距离稳定低风险尚有距离。"
            )}
          </p>
          <span className="shrink-0 text-[12.5px] font-medium text-[#6e675e] whitespace-nowrap sm:pt-1">
            趋势示意图
          </span>
        </div>

        <svg
          viewBox="0 0 1000 302"
          className="w-full h-auto select-none block"
          role="img"
          aria-label="风控收敛趋势示意图：业务规模维持高位，从左侧发展期的原来位置跨越风险峰值推进至成熟期的当前位置，并继续向稳定期的目标方向演进，客观套利与实际拦截之间的差值由宽变窄并趋近贴合。"
        >
          <defs>
            {/* 业务规模极淡参考底影 */}
            <linearGradient id="scale-quiet-wash" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#5d7394" stopOpacity="0.065" />
              <stop offset="100%" stopColor="#5d7394" stopOpacity="0" />
            </linearGradient>
            {/* 差值收敛带（由左宽到右极窄） */}
            <linearGradient id="gap-narrow-wash" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#a64b2a" stopOpacity="0.16" />
              <stop offset="55%" stopColor="#a64b2a" stopOpacity="0.11" />
              <stop offset="100%" stopColor="#a64b2a" stopOpacity="0.06" />
            </linearGradient>
          </defs>

          {/* 绘图区底轴 + 底部阶段分段刻度（无纵向遮挡与色块框，画面更通透） */}
          <line x1="44" y1="244" x2="864" y2="244" stroke="#bfb7a8" strokeWidth="1.2" />
          <line x1="370" y1="244" x2="660" y2="244" stroke="#1b3b82" strokeWidth="2.2" />
          <line x1="370" y1="244" x2="370" y2="252" stroke="#bfb7a8" strokeWidth="1.2" />
          <line x1="660" y1="244" x2="660" y2="252" stroke="#bfb7a8" strokeWidth="1.2" />

          {/* 业务规模淡底影 */}
          <path
            d="M 44 150 C 180 140, 290 84, 410 74 C 540 65, 690 64, 864 64 L 864 244 L 44 244 Z"
            fill="url(#scale-quiet-wash)"
          />

          {/* 未覆盖差值收敛带：客观套利(上) 与 实际拦截(下) 之间由宽变极窄 */}
          <path
            d="M 44 206 C 170 194, 290 120, 410 120 C 535 120, 650 194, 864 214 L 864 217 C 650 198, 535 142, 410 142 C 290 142, 170 224, 44 232 Z"
            fill="url(#gap-narrow-wash)"
          />

          {/* 曲线 1：业务规模（背景参考线，低饱和灰蓝） */}
          <path
            d="M 44 150 C 180 140, 290 84, 410 74 C 540 65, 690 64, 864 64"
            fill="none"
            stroke="#687c99"
            strokeWidth="1.9"
            strokeLinecap="round"
          />

          {/* 曲线 2：客观套利（潜在风险基准，沉稳炭灰虚线） */}
          <path
            d="M 44 206 C 170 194, 290 120, 410 120 C 535 120, 650 194, 864 214"
            fill="none"
            stroke="#5e5850"
            strokeWidth="1.8"
            strokeDasharray="5 4"
            strokeLinecap="round"
          />

          {/* 曲线 3：实际拦截（防控落位线，柔和赭红实线，向右贴合客观套利） */}
          <path
            d="M 44 232 C 170 224, 290 142, 410 142 C 535 142, 650 198, 864 217"
            fill="none"
            stroke="#a64b2a"
            strokeWidth="2.3"
            strokeLinecap="round"
          />

          {/* 顶部演进进度条（严格视觉等距：中心距均为 260px，边框间距均为 165px） */}
          <line x1="289" y1="23" x2="436" y2="23" stroke="#4f4a45" strokeWidth="2" />
          <polygon points="434,18.5 443,23 434,27.5" fill="#4f4a45" />
          <line x1="556" y1="23" x2="703" y2="23" stroke="#0f766e" strokeWidth="1.9" strokeDasharray="5 3.5" />
          <polygon points="701,18.5 710,23 701,27.5" fill="#0f766e" />

          {/* 原来位置（发展期内 x = 240，沉稳灰褐标签，与当前形成清晰对比） */}
          <line
            x1="240"
            y1="42"
            x2="240"
            y2="244"
            stroke="#6e675e"
            strokeOpacity="0.7"
            strokeWidth="1.4"
            strokeDasharray="4 4"
          />
          <line x1="240" y1="154.9" x2="240" y2="180.1" stroke="#a64b2a" strokeOpacity="0.75" strokeWidth="1.8" />
          <circle cx="240" cy="154.9" r="3" fill="#efece4" stroke="#5e5850" strokeWidth="1.5" />
          <circle cx="240" cy="180.1" r="7.5" fill="#6e675e" fillOpacity="0.14" />
          <circle cx="240" cy="180.1" r="4.2" fill="#efece4" stroke="#4f4a45" strokeWidth="1.9" />
          <rect
            x="196"
            y="9"
            width="88"
            height="28"
            rx="2"
            fill="#e5dfd4"
            stroke="#bfb7a8"
            strokeWidth="1.2"
          />
          <polygon points="235,37 245,37 240,43" fill="#bfb7a8" />
          <text
            x="240"
            y="27.5"
            textAnchor="middle"
            fill="#423e3a"
            fontSize="13.5"
            fontWeight="700"
            fontFamily="var(--font-sans, sans-serif)"
          >
            原来位置
          </text>

          {/* 唯一视觉主焦点：当前位置（成熟期内 x = 500，实心钴蓝主标签 + 锚点光晕） */}
          <line
            x1="500"
            y1="44"
            x2="500"
            y2="244"
            stroke="#1b3b82"
            strokeWidth="2.1"
            strokeDasharray="5 3"
          />
          <circle cx="500" cy="131.0" r="3.4" fill="#efece4" stroke="#5e5850" strokeWidth="1.6" />
          <circle cx="500" cy="150.4" r="10" fill="#1b3b82" fillOpacity="0.16" />
          <circle cx="500" cy="150.4" r="5.2" fill="#1b3b82" stroke="#faf9f6" strokeWidth="2" />
          <rect
            x="449"
            y="7"
            width="102"
            height="32"
            rx="2"
            fill="#1b3b82"
          />
          <polygon points="494,39 506,39 500,46" fill="#1b3b82" />
          <text
            x="500"
            y="28"
            textAnchor="middle"
            fill="#faf9f6"
            fontSize="14.5"
            fontWeight="700"
            fontFamily="var(--font-sans, sans-serif)"
          >
            当前位置
          </text>

          {/* 远端目标参照（稳定期内 x = 760，青灰描边标签） */}
          <line
            x1="760"
            y1="42"
            x2="760"
            y2="244"
            stroke="#0f766e"
            strokeOpacity="0.78"
            strokeWidth="1.5"
            strokeDasharray="4 4"
          />
          <circle cx="760" cy="204.0" r="8" fill="#0f766e" fillOpacity="0.12" />
          <circle cx="760" cy="204.0" r="4.4" fill="#faf9f6" stroke="#0f766e" strokeWidth="2" />
          <rect
            x="716"
            y="9"
            width="88"
            height="28"
            rx="2"
            fill="#e4eeec"
            stroke="#0f766e"
            strokeWidth="1.2"
          />
          <polygon points="755,37 765,37 760,43" fill="#0f766e" />
          <text
            x="760"
            y="27.5"
            textAnchor="middle"
            fill="#0f766e"
            fontSize="13.5"
            fontWeight="700"
            fontFamily="var(--font-sans, sans-serif)"
          >
            目标方向
          </text>

          {/* 峰值关键拐点（已跨过：移至曲线下方开阔区，采用左竖线批注卡，清晰不拥挤） */}
          <line
            x1="410"
            y1="126"
            x2="410"
            y2="178"
            stroke="#a64b2a"
            strokeOpacity="0.6"
            strokeWidth="1.2"
            strokeDasharray="3 2.5"
          />
          <circle cx="410" cy="120" r="7.5" fill="#a64b2a" fillOpacity="0.14" />
          <circle cx="410" cy="120" r="4" fill="#a64b2a" stroke="#faf9f6" strokeWidth="1.6" />
          <circle cx="410" cy="178" r="2.2" fill="#a64b2a" />
          <g fontFamily="var(--font-sans, sans-serif)">
            <rect
              x="308"
              y="178"
              width="180"
              height="48"
              rx="2"
              fill="#faf9f6"
              stroke="#d9d2c5"
              strokeWidth="1"
            />
            <rect x="308" y="178" width="3" height="48" rx="1" fill="#a64b2a" />
            <text x="321" y="198" fill="#7a321b" fontSize="12.5" fontWeight="700">
              风险峰值 · 已跨过
            </text>
            <text x="321" y="216" fill="#4f4a45" fontSize="11" fontWeight="500">
              常见套利成本与暴露风险抬升
            </text>
          </g>

          {/* 差值收窄对比标注（精准贴合曲线坐标，突出视觉差距收敛） */}
          <text
            x="229"
            y="171"
            textAnchor="end"
            fill="#7a402c"
            fontSize="11.5"
            fontWeight="600"
            fontFamily="var(--font-sans, sans-serif)"
            paintOrder="stroke fill"
            stroke="#efece4"
            strokeWidth="3.5"
          >
            差值较宽
          </text>

          <line x1="803" y1="206.5" x2="803" y2="210.3" stroke="#a64b2a" strokeOpacity="0.75" strokeWidth="1.4" />
          <line x1="803" y1="205.5" x2="803" y2="191" stroke="#a64b2a" strokeOpacity="0.4" strokeWidth="1" strokeDasharray="2 2" />
          <text
            x="803"
            y="185"
            textAnchor="middle"
            fill="#7a402c"
            fontSize="11.5"
            fontWeight="600"
            fontFamily="var(--font-sans, sans-serif)"
            paintOrder="stroke fill"
            stroke="#efece4"
            strokeWidth="3"
          >
            差距趋近收窄
          </text>

          {/* 右侧边缘直标（Economist / Tufte 风格：无图例往返查找、无遮挡） */}
          <g fontFamily="var(--font-sans, sans-serif)">
            <text x="876" y="68" fill="#526580" fontSize="13.5" fontWeight="700">
              业务规模
            </text>
            <text x="876" y="85" fill="#6e675e" fontSize="11.5">
              高位平稳运行
            </text>

            <line x1="864" y1="214" x2="872" y2="207" stroke="#5e5850" strokeWidth="0.9" strokeOpacity="0.55" />
            <text x="876" y="210" fill="#423e3a" fontSize="13" fontWeight="700">
              客观套利
            </text>

            <line x1="864" y1="217" x2="872" y2="225" stroke="#a64b2a" strokeWidth="0.9" strokeOpacity="0.65" />
            <text x="876" y="230" fill="#8f4226" fontSize="13" fontWeight="700">
              实际拦截
            </text>
            <text x="876" y="246" fill="#6e675e" fontSize="11.5">
              趋近贴合
            </text>
          </g>

          {/* 底部三阶段定位 */}
          <g fontFamily="var(--font-sans, sans-serif)">
            <text x="207" y="270" textAnchor="middle" fill="#4f4a45" fontSize="14.5" fontWeight="700">
              发展期
            </text>
            <text x="207" y="290" textAnchor="middle" fill="#6e675e" fontSize="12.5">
              人力逐笔追堵，漏控差值大
            </text>

            <text x="515" y="270" textAnchor="middle" fill="#1b3b82" fontSize="14.5" fontWeight="700">
              成熟期
            </text>
            <text x="515" y="290" textAnchor="middle" fill="#423e3a" fontSize="12.5">
              已跨过峰值，差值逐步收窄
            </text>

            <text x="762" y="270" textAnchor="middle" fill="#4f6b67" fontSize="14.5" fontWeight="700">
              稳定期
            </text>
            <text x="762" y="290" textAnchor="middle" fill="#6e675e" fontSize="12.5">
              贴近基准，低风险常态运行
            </text>
          </g>
        </svg>
      </div>
    </div>
  );
};
