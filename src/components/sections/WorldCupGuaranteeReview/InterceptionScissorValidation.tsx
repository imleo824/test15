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

        <div className="border-t-2 border-t-[#141413] border-b border-[#d9d2c5] grid grid-cols-1 lg:grid-cols-3 divide-y lg:divide-y-0 lg:divide-x divide-[#d9d2c5] items-stretch">
          {difficultyFactors.map((item) => (
            <div
              key={item.index}
              className="py-5 lg:px-6 lg:first:pl-0 lg:last:pr-0 flex flex-col gap-3 tabular-nums"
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

      {/* 2. 风控收敛演变定性示意（三段时期 + 风险峰值 + 差值收敛方向，明确非实测数值刻度） */}
      <div className="flex flex-col gap-5 bg-[#efece4] p-5 sm:p-7 border-t-2 border-t-[#141413] report-print-keep">
        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-2 sm:gap-6">
          <p className="text-[15px] sm:text-[15.5px] text-[#292524] leading-relaxed">
            {highlightNumbers(
              "按当前阶段走势判断，整体处于[[「成熟期」向「稳定期」过渡]]区间：主干机制已运行，[[风险峰值已跨过]]，常见套利的操作成本明显抬升；后续仍需补齐底层短板并跟进新型隐蔽手段。"
            )}
          </p>
          <span className="shrink-0 text-[13px] font-bold text-[#9a3412] whitespace-nowrap sm:pt-0.5">
            定性阶段示意 · 非实测数值刻度
          </span>
        </div>

        <svg
          viewBox="0 0 1000 318"
          className="w-full h-auto select-none block"
          role="img"
          aria-label="风控收敛定性阶段示意图（无定量刻度）：展示发展期、成熟期、稳定期三个阶段，跨过风险峰值后客观套利与实际拦截之间的差值由宽变窄并趋近贴合。"
        >
          {/* 三段定性时期底带（明确区分阶段而非连续统计坐标系） */}
          <rect x="44" y="20" width="326" height="218" fill="#e6e0d5" fillOpacity="0.52" />
          <rect x="370" y="20" width="290" height="218" fill="#dfe5f0" fillOpacity="0.55" />
          <rect x="660" y="20" width="204" height="218" fill="#dfeae8" fillOpacity="0.5" />

          {/* 阶段分隔虚线 */}
          <line x1="370" y1="20" x2="370" y2="238" stroke="#bfb7a8" strokeWidth="1.2" strokeDasharray="4 4" />
          <line x1="660" y1="20" x2="660" y2="238" stroke="#bfb7a8" strokeWidth="1.2" strokeDasharray="4 4" />

          {/* 顶部三段状态标签（原来位置 → 当前位置 → 目标方向） */}
          <rect x="150" y="34" width="114" height="26" fill="#faf9f6" stroke="#bfb7a8" strokeWidth="1.1" />
          <text x="207" y="51.5" textAnchor="middle" fill="#423e3a" fontSize="13" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
            原来位置
          </text>

          <line x1="274" y1="47" x2="444" y2="47" stroke="#6e675e" strokeWidth="1.4" />
          <polygon points="443,43.5 450,47 443,50.5" fill="#6e675e" />

          <rect x="454" y="31" width="122" height="32" fill="#1b3b82" />
          <text x="515" y="52" textAnchor="middle" fill="#faf9f6" fontSize="14" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
            当前位置
          </text>

          <line x1="586" y1="47" x2="696" y2="47" stroke="#0f766e" strokeWidth="1.5" strokeDasharray="5 3.5" />
          <polygon points="695,43.5 702,47 695,50.5" fill="#0f766e" />

          <rect x="706" y="34" width="112" height="26" fill="#faf9f6" stroke="#0f766e" strokeWidth="1.2" />
          <text x="762" y="51.5" textAnchor="middle" fill="#0f766e" fontSize="13" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
            目标方向
          </text>

          {/* 阶段关系示意路径（明确无 Y 轴、无阴影面积，纯关系矢量） */}
          <g transform="translate(0, 12)">
            {/* 未覆盖差值收敛带 */}
            <path
              d="M 60 156 L 207 136 L 410 92 L 515 100 L 762 174 L 850 184 L 850 188 L 762 180 L 515 122 L 410 116 L 207 174 L 60 192 Z"
              fill="#a64b2a"
              fillOpacity="0.14"
            />

            {/* 业务规模参考方向 */}
            <polyline
              points="60,122 207,108 410,74 515,72 850,72"
              fill="none"
              stroke="#687c99"
              strokeWidth="1.8"
              strokeDasharray="2 4"
            />

            {/* 客观套利基准方向 */}
            <polyline
              points="60,156 207,136 410,92 515,100 762,174 850,184"
              fill="none"
              stroke="#5e5850"
              strokeWidth="2"
              strokeDasharray="6 4"
            />

            {/* 实际拦截贴合方向 */}
            <polyline
              points="60,192 207,174 410,116 515,122 762,180 850,188"
              fill="none"
              stroke="#a64b2a"
              strokeWidth="2.4"
            />

            {/* 差值对比括号示意（左宽 vs 右窄） */}
            <line x1="207" y1="136" x2="207" y2="174" stroke="#a64b2a" strokeWidth="2.2" />
            <circle cx="207" cy="136" r="3" fill="#5e5850" />
            <circle cx="207" cy="174" r="3.5" fill="#faf9f6" stroke="#a64b2a" strokeWidth="2" />
            <text
              x="196"
              y="159"
              textAnchor="end"
              fill="#7a321b"
              fontSize="13"
              fontWeight="700"
              fontFamily="var(--font-sans, sans-serif)"
            >
              差值较宽
            </text>

            {/* 当前位置节点 */}
            <line x1="515" y1="100" x2="515" y2="122" stroke="#1b3b82" strokeWidth="2.2" />
            <circle cx="515" cy="122" r="5" fill="#1b3b82" stroke="#faf9f6" strokeWidth="2" />

            {/* 峰值关键拐点 */}
            <line x1="410" y1="92" x2="410" y2="148" stroke="#a64b2a" strokeWidth="1.2" strokeDasharray="3 2.5" />
            <circle cx="410" cy="92" r="4.5" fill="#a64b2a" stroke="#faf9f6" strokeWidth="1.8" />
            <rect x="304" y="148" width="212" height="50" fill="#faf9f6" />
            <line x1="304" y1="148" x2="516" y2="148" stroke="#a64b2a" strokeWidth="2.2" />
            <text x="318" y="169" fill="#7a321b" fontSize="13.5" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
              风险峰值 · 已跨过
            </text>
            <text x="318" y="188" fill="#4f4a45" fontSize="12.5" fontWeight="500" fontFamily="var(--font-sans, sans-serif)">
              常见套利成本与暴露抬升
            </text>

            {/* 右侧收窄提示 */}
            <line x1="762" y1="174" x2="762" y2="180" stroke="#0f766e" strokeWidth="2.5" />
            <circle cx="762" cy="177" r="4" fill="#faf9f6" stroke="#0f766e" strokeWidth="2" />
            <text
              x="762"
              y="160"
              textAnchor="middle"
              fill="#0f766e"
              fontSize="13"
              fontWeight="700"
              fontFamily="var(--font-sans, sans-serif)"
            >
              差值明显收窄
            </text>
          </g>

          {/* 右侧直标（无图例往返查找） */}
          <g fontFamily="var(--font-sans, sans-serif)">
            <text x="876" y="88" fill="#526580" fontSize="13.5" fontWeight="700">
              业务规模
            </text>
            <text x="876" y="106" fill="#6e675e" fontSize="12">
              高位平稳运行
            </text>

            <text x="876" y="190" fill="#423e3a" fontSize="13.5" fontWeight="700">
              客观套利
            </text>
            <text x="876" y="210" fill="#8f4226" fontSize="13.5" fontWeight="700">
              实际拦截
            </text>
            <text x="876" y="227" fill="#6e675e" fontSize="12">
              趋近贴合
            </text>
          </g>

          {/* 底部阶段轴 */}
          <line x1="44" y1="238" x2="864" y2="238" stroke="#bfb7a8" strokeWidth="1.2" />
          <line x1="370" y1="238" x2="660" y2="238" stroke="#1b3b82" strokeWidth="2.4" />

          <g fontFamily="var(--font-sans, sans-serif)">
            <text x="207" y="266" textAnchor="middle" fill="#4f4a45" fontSize="15" fontWeight="700">
              发展期 · 2025 及以前
            </text>
            <text x="207" y="287" textAnchor="middle" fill="#6e675e" fontSize="13">
              人力逐笔追堵，漏控差值大
            </text>

            <text x="515" y="266" textAnchor="middle" fill="#1b3b82" fontSize="15" fontWeight="700">
              成熟期 · 2026 年内
            </text>
            <text x="515" y="287" textAnchor="middle" fill="#423e3a" fontSize="13">
              已跨过峰值，差值逐步收窄
            </text>

            <text x="762" y="266" textAnchor="middle" fill="#0f766e" fontSize="15" fontWeight="700">
              稳定期 · 2027 年起
            </text>
            <text x="762" y="287" textAnchor="middle" fill="#6e675e" fontSize="13">
              贴近基准，低风险日常运行
            </text>
          </g>
        </svg>
      </div>
    </div>
  );
};
