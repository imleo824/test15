import React from "react";
import { highlightNumbers } from "./utils";

const dimensionColumns = [
  {
    index: "01",
    dimension: "行业横向对比",
    verdict: "高复杂度下 · 行业 Top 行列",
    highlight: "多平台套利 · 复杂多元红利",
    detail:
      "跨平台账号关联、跨场馆套利与线上线下、免费及非免费等复杂红利形态交织，风控复杂度显著高于单一平台；在此条件下建成「云盾体系 + L0–L3 内控」，风控体系处于行业 Top 行列（行业定量基线【待补充】）。",
    emphasis: true,
  },
  {
    index: "02",
    dimension: "业务规模对比",
    verdict: "大盘体量下 · 高承载已验证",
    highlight: "月均 500 万单（Top 3 占 58.87%）",
    detail:
      "在月均 500 万单的高体量运行下，团队人数由 [[524 人]]压降至 [[356 人]]（年底目标 [[288 人]]），消除单量增长对人工规模的线性依赖。",
    emphasis: false,
  },
  {
    index: "03",
    dimension: "纵向自我对比",
    verdict: "越过峰值 · 良性剪刀差成型",
    highlight: "系统审核为主",
    detail:
      "外包（[[133 人]]）与远程（[[84 人]]）全部清零，质量与时效同步改善；防范金 Q2 [[2.724E]] ➔ Q3 [[2.98E]] 达峰后，8 月 [[1.057E]] 回落至 9 月 [[0.882E]]（[[-16.6%]]），反映套利行为呈收敛态势（Q1/Q4【待补充】）。",
    emphasis: false,
  },
];

export const InterceptionScissorValidation: React.FC = () => {
  return (
    <div className="space-y-6">
      {/* 1. 核心定位结论 + 三维并列对照矩阵 */}
      <div className="space-y-4">
        <div className="report-thesis-rule">
          <p className="text-[14.5px] sm:text-[15.5px] text-[#141413] leading-relaxed font-medium">
            {highlightNumbers(
              "在[[多平台套利交织、线上线下及免费与非免费红利形态复杂多样、业务体量较高]]的运行背景下，风控体系已越过拦截峰值，步入[[「业务高、套利降」的良性收敛阶段]]，整体能力处于[[风控体系 Top 行列]]，并持续向低风险稳态推进。"
            )}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 border-t-[2px] border-t-[#141413] border-b border-b-[#e5e2da] bg-[#faf9f6] divide-y lg:divide-y-0 lg:divide-x divide-[#e5e2da]">
          {dimensionColumns.map((col) => (
            <div
              key={col.index}
              className={`p-4 sm:p-5 space-y-2 tabular-nums ${
                col.emphasis ? "bg-[#eef2f7]/55" : ""
              }`}
            >
              <div className="flex items-baseline justify-between gap-2">
                <span className="inline-flex items-baseline gap-1.5 text-xs font-semibold text-[#57534e]">
                  <span className="font-bold text-[#1b3b82]">{col.index}</span>
                  <span>{col.dimension}</span>
                </span>
                <span
                  className={`text-xs font-bold ${
                    col.emphasis ? "text-[#1b3b82]" : "text-[#0f766e]"
                  }`}
                >
                  {col.verdict}
                </span>
              </div>

              <div className="text-[14px] font-bold text-[#141413] pb-2 border-b border-dashed border-[#dcd8ce]">
                {highlightNumbers(col.highlight)}
              </div>

              <p className="text-[13px] text-[#292524] leading-[1.62] pt-0.5">
                {highlightNumbers(col.detail)}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* 2. 通栏风控演变图谱（去除冗余标题与图例条，曲线直接内联标注） */}
      <div className="flex flex-col gap-4 bg-[#f3f1ec] p-5 sm:p-7">
        <p className="text-[13.5px] sm:text-[14px] text-[#292524] leading-relaxed border-b border-[#e5e2da] pb-3 tabular-nums">
          {highlightNumbers(
            "判断依据：业务规模持续保持高位，而实际拦截金额开始回落，形成健康的「[[剪刀差]]」——如同安保越严、劫匪越少，这表明风控全面收紧推高了黑产套利成本与风险，致使套利行为主动退场，而非防线松懈。接下来随着会员云盾直出占比稳步提升至 [[75%]]–[[80%]] 并持续夯实代理云盾管控，整体体系将全面步入低风险稳态。"
          )}
        </p>

        <svg
          viewBox="0 0 1000 300"
          className="w-full h-auto select-none block"
          role="img"
          aria-label="风控演变图谱：从发展期原来阶段跨越套利与拦截峰值进入成熟期当前阶段，并持续向稳定期目标阶段逼近，呈现业务高位平稳与风险收敛的良性剪刀差"
        >
          <defs>
            <linearGradient id="scissor-blue-wash" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#1b3b82" stopOpacity="0.09" />
              <stop offset="100%" stopColor="#1b3b82" stopOpacity="0.0" />
            </linearGradient>
            <linearGradient id="scissor-alert-wash" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#9a3412" stopOpacity="0.14" />
              <stop offset="100%" stopColor="#9a3412" stopOpacity="0.01" />
            </linearGradient>
          </defs>

          {/* 阶段纵向微分隔参考线 */}
          <line x1="420" y1="26" x2="420" y2="240" stroke="#d6d2c8" strokeWidth="1" strokeDasharray="3 4" />
          <line x1="708" y1="26" x2="708" y2="240" stroke="#d6d2c8" strokeWidth="1" strokeDasharray="3 4" />

          {/* 业务规模蓝色渐变底影 */}
          <path
            d="M 36 130 C 190 116, 315 70, 470 52 C 625 46, 795 45, 964 45 L 964 106 C 795 106, 625 108, 470 120 C 315 142, 175 154, 36 158 Z"
            fill="url(#scissor-blue-wash)"
          />

          {/* 拦截金额赭红渐变底影 */}
          <path
            d="M 36 232 C 190 228, 315 202, 470 148 C 610 160, 755 208, 964 230 L 964 240 L 36 240 Z"
            fill="url(#scissor-alert-wash)"
          />

          {/* 基线 */}
          <line x1="36" y1="240" x2="964" y2="240" stroke="#cfcbc2" strokeWidth="1.2" />

          {/* 曲线 1：提款金额（业务规模） */}
          <path
            d="M 36 130 C 190 116, 315 70, 470 52 C 625 46, 795 45, 964 45"
            fill="none"
            stroke="#1b3b82"
            strokeWidth="3.2"
            strokeLinecap="round"
          />
          <text
            x="832"
            y="68"
            textAnchor="middle"
            fill="#1b3b82"
            fontSize="12"
            fontWeight="700"
            fontFamily="var(--font-sans, sans-serif)"
          >
            业务规模
          </text>

          {/* 曲线 2：客观套利（潜在风险） */}
          <path
            d="M 36 208 C 190 192, 320 138, 470 110 C 605 120, 740 190, 964 214"
            fill="none"
            stroke="#57534e"
            strokeWidth="2.2"
            strokeDasharray="6 5"
            strokeLinecap="round"
          />
          <text
            x="832"
            y="186"
            textAnchor="middle"
            fill="#57534e"
            fontSize="11.5"
            fontWeight="700"
            fontFamily="var(--font-sans, sans-serif)"
          >
            客观套利
          </text>

          {/* 曲线 3：拦截金额（实际拦截） */}
          <path
            d="M 36 232 C 190 228, 315 202, 470 148 C 610 160, 755 208, 964 230"
            fill="none"
            stroke="#9a3412"
            strokeWidth="2.8"
            strokeLinecap="round"
          />
          <text
            x="832"
            y="231"
            textAnchor="middle"
            fill="#9a3412"
            fontSize="11.5"
            fontWeight="700"
            fontFamily="var(--font-sans, sans-serif)"
          >
            实际拦截
          </text>

          {/* 阶段演进方向连线：原来阶段 ➔ 当前阶段 ➔ 目标阶段 */}
          <line x1="386" y1="16" x2="522" y2="16" stroke="#9a958b" strokeWidth="1.2" strokeDasharray="3 3" />
          <polygon points="520,12.5 528,16 520,19.5" fill="#9a958b" />
          <line x1="624" y1="16" x2="712" y2="16" stroke="#0f766e" strokeWidth="1.4" strokeDasharray="4 2.5" />
          <polygon points="710,12.5 718,16 710,19.5" fill="#0f766e" />

          {/* 原来阶段 */}
          <line x1="340" y1="30" x2="340" y2="240" stroke="#78716c" strokeWidth="1.35" strokeDasharray="4 4" />
          <text
            x="340"
            y="20"
            textAnchor="middle"
            fill="#57534e"
            fontSize="12"
            fontWeight="700"
            fontFamily="var(--font-sans, sans-serif)"
          >
            ▼ 原来阶段
          </text>

          {/* 当前阶段 */}
          <line x1="577" y1="30" x2="577" y2="240" stroke="#1b3b82" strokeWidth="1.8" strokeDasharray="5 3" />
          <text
            x="577"
            y="20"
            textAnchor="middle"
            fill="#1b3b82"
            fontSize="12.5"
            fontWeight="700"
            fontFamily="var(--font-sans, sans-serif)"
          >
            ▼ 当前阶段
          </text>
          <circle cx="577" cy="162.8" r="4.8" fill="#1b3b82" stroke="#f3f1ec" strokeWidth="1.8" />

          {/* 目标阶段 */}
          <line x1="765.5" y1="30" x2="765.5" y2="240" stroke="#0f766e" strokeWidth="1.8" strokeDasharray="5 3" />
          <text
            x="765.5"
            y="20"
            textAnchor="middle"
            fill="#0f766e"
            fontSize="12.5"
            fontWeight="700"
            fontFamily="var(--font-sans, sans-serif)"
          >
            ▼ 目标阶段
          </text>
          <circle cx="765.5" cy="200" r="4.8" fill="#0f766e" stroke="#f3f1ec" strokeWidth="1.8" />

          {/* 套利峰值 */}
          <circle cx="470" cy="110" r="4" fill="#57534e" stroke="#f3f1ec" strokeWidth="1.5" />
          <text
            x="470"
            y="94"
            textAnchor="middle"
            fill="#57534e"
            fontSize="11.5"
            fontWeight="700"
            fontFamily="var(--font-sans, sans-serif)"
            paintOrder="stroke fill"
            stroke="#f3f1ec"
            strokeWidth="3.5"
          >
            套利峰值
          </text>

          {/* 拦截峰值 */}
          <circle cx="470" cy="148" r="4" fill="#9a3412" stroke="#f3f1ec" strokeWidth="1.5" />
          <text
            x="470"
            y="172"
            textAnchor="middle"
            fill="#9a3412"
            fontSize="11.5"
            fontWeight="700"
            fontFamily="var(--font-sans, sans-serif)"
            paintOrder="stroke fill"
            stroke="#f3f1ec"
            strokeWidth="3.5"
          >
            拦截峰值
          </text>

          {/* 良性剪刀差 */}
          <line x1="904" y1="60" x2="904" y2="200" stroke="#57534e" strokeWidth="1.25" strokeDasharray="4 3" />
          <polygon points="900.5,62 907.5,62 904,54" fill="#57534e" />
          <polygon points="900.5,198 907.5,198 904,206" fill="#57534e" />
          <text
            x="904"
            y="134"
            textAnchor="middle"
            fill="#141413"
            fontSize="12"
            fontWeight="700"
            fontFamily="var(--font-sans, sans-serif)"
            paintOrder="stroke fill"
            stroke="#f3f1ec"
            strokeWidth="4"
          >
            剪刀差
          </text>

          {/* 底部三阶段标题与精炼释义 */}
          <g>
            <text x="228" y="266" textAnchor="middle" fill="#57534e" fontSize="13.5" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
              发展期
            </text>
            <text x="228" y="285" textAnchor="middle" fill="#78716c" fontSize="11.5" fontFamily="var(--font-sans, sans-serif)">
              人海追堵，存在风险漏斗
            </text>

            <text x="564" y="266" textAnchor="middle" fill="#1b3b82" fontSize="13.5" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
              成熟期
            </text>
            <text x="564" y="285" textAnchor="middle" fill="#57534e" fontSize="11.5" fontFamily="var(--font-sans, sans-serif)">
              越过峰值，威慑拉开剪刀差
            </text>

            <text x="836" y="266" textAnchor="middle" fill="#0f766e" fontSize="13.5" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
              稳定期
            </text>
            <text x="836" y="285" textAnchor="middle" fill="#57534e" fontSize="11.5" fontFamily="var(--font-sans, sans-serif)">
              持续逼近，低风险稳态运行
            </text>
          </g>
        </svg>
      </div>
    </div>
  );
};
