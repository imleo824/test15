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
      {/* 1. 核心判断 + 三项环境挑战（克制汇报口吻，以事实体现更高难度） */}
      <div className="space-y-4">
        <div className="report-thesis-rule">
          <p className="text-[15.5px] sm:text-[16.5px] text-[#141413] leading-relaxed font-medium">
            {highlightNumbers(
              "受高体量、多站点与多轨红利叠加影响，我们面对的风控复杂度与风险敞口明显高于常规站点；在此前提下仍能精简人力并保持较低差错，当前模式已得到实际验证。"
            )}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 lg:gap-6 items-stretch">
          {difficultyFactors.map((item) => (
            <div
              key={item.index}
              className="p-6 sm:p-7 flex flex-col gap-3.5 bg-[#efece4] border-t border-t-[#d9d2c5] tabular-nums"
            >
              <div className="space-y-1.5">
                <div className="flex items-baseline justify-between gap-2">
                  <span className="inline-flex items-baseline gap-1.5 text-[14px] font-semibold text-[#423e3a]">
                    <span className="font-bold text-[#6e675e]">
                      {item.index}
                    </span>
                    <span>{item.dimension}</span>
                  </span>
                  <span className="text-[13px] font-medium text-[#5c554c]">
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

      {/* 2. 风控收敛演变图谱（阶段分带 + 差值收敛带 + 右侧直标，单一主焦点） */}
      <div className="flex flex-col gap-5 bg-[#efece4] p-5 sm:p-7 border-t border-t-[#d9d2c5]">
        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-2 sm:gap-6">
          <p className="text-[15px] sm:text-[15.5px] text-[#292524] leading-relaxed">
            {highlightNumbers(
              "按当前阶段走势判断，整体处于[[「成熟期」向「稳定期」过渡]]区间：主干机制已运行，[[风险峰值已跨过]]，常见套利的操作成本明显抬升；后续仍需补齐底层短板并跟进新型隐蔽手段。"
            )}
          </p>
          <span className="shrink-0 text-[13.5px] font-medium text-[#6e675e] whitespace-nowrap sm:pt-1">
            趋势示意图
          </span>
        </div>

        <svg
          viewBox="0 0 1000 340"
          className="w-full h-auto select-none block"
          role="img"
          aria-label="风控收敛趋势示意图：业务规模维持高位，原来位置、当前位置、目标方向逐级抬升，跨越风险峰值后客观套利与实际拦截之间的差值由宽变窄并趋近贴合。"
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

          {/* 顶部演进进度条（高度逐级抬升：中心 y = 86 → 58 → 30，等距 Δx=260 / Δy=-28，倾角 -9.63°） */}
          <line x1="291" y1="84.8" x2="438" y2="59.9" stroke="#4f4a45" strokeWidth="2" />
          <polygon points="0,0 -10,-4.6 -10,4.6" transform="translate(443,59) rotate(-9.63)" fill="#4f4a45" />
          <line x1="558" y1="56.8" x2="705" y2="31.9" stroke="#0f766e" strokeWidth="1.9" strokeDasharray="5 3.5" />
          <polygon points="0,0 -10,-4.6 -10,4.6" transform="translate(710,31) rotate(-9.63)" fill="#0f766e" />

          {/* 原来位置（低位起步：x = 240，中心 y = 86） */}
          <line
            x1="240"
            y1="106"
            x2="240"
            y2="282"
            stroke="#6e675e"
            strokeOpacity="0.7"
            strokeWidth="1.4"
            strokeDasharray="4 4"
          />
          <rect
            x="196"
            y="72"
            width="88"
            height="28"
            rx="2"
            fill="#e5dfd4"
            stroke="#bfb7a8"
            strokeWidth="1.2"
          />
          <polygon points="235,100 245,100 240,106" fill="#bfb7a8" />
          <text
            x="240"
            y="90.5"
            textAnchor="middle"
            fill="#423e3a"
            fontSize="13.5"
            fontWeight="700"
            fontFamily="var(--font-sans, sans-serif)"
          >
            原来位置
          </text>

          {/* 当前位置（中位抬升：x = 500，中心 y = 58，唯一视觉主焦点） */}
          <line
            x1="500"
            y1="80"
            x2="500"
            y2="282"
            stroke="#1b3b82"
            strokeWidth="2.1"
            strokeDasharray="5 3"
          />
          <rect
            x="449"
            y="42"
            width="102"
            height="32"
            rx="2"
            fill="#1b3b82"
          />
          <polygon points="494,74 506,74 500,81" fill="#1b3b82" />
          <text
            x="500"
            y="63"
            textAnchor="middle"
            fill="#faf9f6"
            fontSize="14.5"
            fontWeight="700"
            fontFamily="var(--font-sans, sans-serif)"
          >
            当前位置
          </text>

          {/* 目标方向（高位目标：x = 760，中心 y = 30） */}
          <line
            x1="760"
            y1="49"
            x2="760"
            y2="282"
            stroke="#0f766e"
            strokeOpacity="0.78"
            strokeWidth="1.5"
            strokeDasharray="4 4"
          />
          <rect
            x="716"
            y="16"
            width="88"
            height="28"
            rx="2"
            fill="#e4eeec"
            stroke="#0f766e"
            strokeWidth="1.2"
          />
          <polygon points="755,44 765,44 760,50" fill="#0f766e" />
          <text
            x="760"
            y="34.5"
            textAnchor="middle"
            fill="#0f766e"
            fontSize="13.5"
            fontWeight="700"
            fontFamily="var(--font-sans, sans-serif)"
          >
            目标方向
          </text>

          {/* 绘图区整体下移 38px，为上方逐级升高的阶段标签留出充裕空间 */}
          <g transform="translate(0, 38)">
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

            {/* 曲线上三处定位锚点 */}
            <line x1="240" y1="154.9" x2="240" y2="180.1" stroke="#a64b2a" strokeOpacity="0.75" strokeWidth="1.8" />
            <circle cx="240" cy="154.9" r="3" fill="#efece4" stroke="#5e5850" strokeWidth="1.5" />
            <circle cx="240" cy="180.1" r="7.5" fill="#6e675e" fillOpacity="0.14" />
            <circle cx="240" cy="180.1" r="4.2" fill="#efece4" stroke="#4f4a45" strokeWidth="1.9" />

            <circle cx="500" cy="131.0" r="3.4" fill="#efece4" stroke="#5e5850" strokeWidth="1.6" />
            <circle cx="500" cy="150.4" r="10" fill="#1b3b82" fillOpacity="0.16" />
            <circle cx="500" cy="150.4" r="5.2" fill="#1b3b82" stroke="#faf9f6" strokeWidth="2" />

            <circle cx="760" cy="204.0" r="8" fill="#0f766e" fillOpacity="0.12" />
            <circle cx="760" cy="204.0" r="4.4" fill="#faf9f6" stroke="#0f766e" strokeWidth="2" />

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
              x="300"
              y="178"
              width="196"
              height="52"
              rx="2"
              fill="#faf9f6"
              stroke="#d9d2c5"
              strokeWidth="1"
            />
            <rect x="300" y="178" width="3" height="52" rx="1" fill="#a64b2a" />
            <text x="313" y="199" fill="#7a321b" fontSize="13.5" fontWeight="700">
              风险峰值 · 已跨过
            </text>
            <text x="313" y="219" fill="#4f4a45" fontSize="12.5" fontWeight="500">
              常见套利成本与暴露抬升
            </text>
          </g>

          {/* 差值收窄对比标注（精准贴合曲线坐标，突出视觉差距收敛） */}
          <text
            x="229"
            y="171"
            textAnchor="end"
            fill="#7a402c"
            fontSize="13"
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
            fontSize="13"
            fontWeight="600"
            fontFamily="var(--font-sans, sans-serif)"
            paintOrder="stroke fill"
            stroke="#efece4"
            strokeWidth="3"
          >
            差距趋近收窄
          </text>

          {/* 右侧边缘直标（无图例往返查找、无遮挡） */}
          <g fontFamily="var(--font-sans, sans-serif)">
            <text x="876" y="68" fill="#526580" fontSize="14" fontWeight="700">
              业务规模
            </text>
            <text x="876" y="86" fill="#6e675e" fontSize="12.5">
              高位平稳运行
            </text>

            <line x1="864" y1="214" x2="872" y2="207" stroke="#5e5850" strokeWidth="0.9" strokeOpacity="0.55" />
            <text x="876" y="210" fill="#423e3a" fontSize="13.5" fontWeight="700">
              客观套利
            </text>

            <line x1="864" y1="217" x2="872" y2="225" stroke="#a64b2a" strokeWidth="0.9" strokeOpacity="0.65" />
            <text x="876" y="230" fill="#8f4226" fontSize="13.5" fontWeight="700">
              实际拦截
            </text>
            <text x="876" y="247" fill="#6e675e" fontSize="12.5">
              趋近贴合
            </text>
          </g>

          {/* 底部三阶段定位 */}
          <g fontFamily="var(--font-sans, sans-serif)">
            <text x="207" y="270" textAnchor="middle" fill="#4f4a45" fontSize="15" fontWeight="700">
              发展期 · 2025 及以前
            </text>
            <text x="207" y="291" textAnchor="middle" fill="#6e675e" fontSize="13">
              人力逐笔追堵，漏控差值大
            </text>

            <text x="515" y="270" textAnchor="middle" fill="#1b3b82" fontSize="15" fontWeight="700">
              成熟期 · 2026 年内
            </text>
            <text x="515" y="291" textAnchor="middle" fill="#423e3a" fontSize="13">
              已跨过峰值，差值逐步收窄
            </text>

            <text x="762" y="270" textAnchor="middle" fill="#4f6b67" fontSize="15" fontWeight="700">
              稳定期 · 2027 年起
            </text>
            <text x="762" y="291" textAnchor="middle" fill="#6e675e" fontSize="13">
              贴近基准，低风险日常运行
            </text>
          </g>
          </g>
        </svg>
      </div>
    </div>
  );
};
