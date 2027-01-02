import React from "react";
import { ReportChartLegend } from "../../ReportSections";

export const InterceptionScissorValidation: React.FC = () => {
  return (
    <div className="bg-[#fcfcfb] divide-y divide-[#e5e1d8]">
      <div className="pt-2 pb-7 sm:pt-3 sm:pb-8">
        <div className="bg-[#f6f8fb] border-l-[1.5px] border-l-[#9cb0ca] pl-5 pr-4 py-3.5 sm:py-4">
          <p className="text-[16px] sm:text-[17px] text-[#2b2a27] leading-[1.78]">
            从拦截金额、差错金额与日常审核看，套利高点已过、漏控差持续收窄，成本抬升推动整体进入「
            <strong className="font-semibold text-[#1a365d]">稳定期：套利者不敢来，来即被发现</strong>
            」，把资源留给潜力与优质客户。
          </p>
        </div>
      </div>

      {/* 定性阶段演进示意图（纯白档案纸面 + 单一普鲁士蓝重点） */}
      <div className="flex flex-col gap-6 pt-8 pb-3 sm:pt-10 sm:pb-4 bg-[#fcfcfb]">
        <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2 pb-3.5 border-b border-[#e5e1d8]">
          <h5 className="report-exhibit-title">
            风控阶段演进与收敛趋势：「套利者不敢来，来即被发现」
          </h5>
          <ReportChartLegend
            compact
            items={[
              { label: "业务规模", color: "#66635e", shape: "dashed-line" },
              { label: "客观套利", color: "#141413", shape: "dashed-line" },
              { label: "实际拦截", color: "#1a365d", shape: "line" },
            ]}
          />
        </div>

        <svg
          viewBox="0 0 1000 330"
          className="hidden md:block w-full h-auto select-none bg-[#fcfcfb]"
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

          {/* 顶部三处阶段定位锚标（190 / 466 / 742，严格等距 276px） */}
          <line x1="236" y1="30" x2="416" y2="30" stroke="#66635e" strokeWidth="1" strokeDasharray="3 3" />
          <line x1="516" y1="29" x2="686" y2="29" stroke="#1a365d" strokeWidth="1.2" strokeDasharray="3 3" />

          {/* 原来位置 (x=190) */}
          <line x1="190" y1="44" x2="190" y2="258" stroke="#66635e" strokeWidth="1" strokeDasharray="3 3" />
          <rect x="144" y="16" width="92" height="26" fill="#fcfcfb" stroke="#66635e" strokeWidth="1" />
          <text x="190" y="33.5" textAnchor="middle" fill="#52504c" fontSize="13" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">
            原来位置
          </text>

          {/* 当前位置 (x=466) */}
          <line x1="466" y1="44" x2="466" y2="258" stroke="#1a365d" strokeWidth="1" strokeDasharray="4 3" />
          <rect x="416" y="14" width="100" height="30" fill="#fcfcfb" stroke="#1a365d" strokeWidth="1.75" />
          <text x="466" y="33.5" textAnchor="middle" fill="#1a365d" fontSize="13" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">
            当前位置
          </text>

          {/* 目标方向 (x=742，普鲁士蓝实心框与同色系灯塔徽标) */}
          <line x1="742" y1="43" x2="742" y2="258" stroke="#1a365d" strokeWidth="1.2" strokeDasharray="3 3" />
          <rect x="686" y="15" width="112" height="28" fill="#1a365d" stroke="#1a365d" strokeWidth="1.2" />
          <g transform="translate(-2, 0)" aria-hidden="true">
            <line x1="713" y1="19.5" x2="713" y2="21.2" stroke="#fcfcfb" strokeWidth="1.2" strokeLinecap="round" />
            <line x1="706.8" y1="22.1" x2="708" y2="23.3" stroke="#fcfcfb" strokeWidth="1.2" strokeLinecap="round" />
            <line x1="719.2" y1="22.1" x2="718" y2="23.3" stroke="#fcfcfb" strokeWidth="1.2" strokeLinecap="round" />
            <path
              d="M709.4 29.3a4.3 4.3 0 1 1 7.2 0c-.7.8-1.2 1.6-1.3 2.5h-4.6c-.1-.9-.6-1.7-1.3-2.5z"
              fill="#fcfcfb"
              stroke="#fcfcfb"
              strokeWidth="1.1"
              strokeLinejoin="round"
            />
            <line x1="711" y1="33.8" x2="715" y2="33.8" stroke="#fcfcfb" strokeWidth="1.2" strokeLinecap="round" />
            <line x1="711.7" y1="35.6" x2="714.3" y2="35.6" stroke="#fcfcfb" strokeWidth="1.2" strokeLinecap="round" />
          </g>
          <text x="725" y="33.5" textAnchor="start" fill="#fcfcfb" fontSize="13" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">
            目标方向
          </text>

          {/* 水平底基准轴（无 Y 轴数值刻度） */}
          <line x1="44" y1="258" x2="860" y2="258" stroke="#141413" strokeWidth="1" />

          {/* 客观套利与实际拦截之间的漏控差值带：初期最宽，过峰后逐步收窄贴合 */}
          <polygon
            points="64,190 190,162 378,124 466,152 624,186 848,214 848,220 624,198 466,170 378,154 286,184 190,212 64,244"
            fill="url(#scissorGapGrad)"
          />

          {/* 1. 业务规模方向线（折线示意，高位平稳） */}
          <polyline
            points="64,174 236,118 378,90 848,90"
            fill="none"
            stroke="#66635e"
            strokeWidth="1.4"
            strokeDasharray="6 4"
          />

          {/* 2. 客观套利方向线（潜在风险折线） */}
          <polyline
            points="64,190 190,162 378,124 466,152 624,186 848,214"
            fill="none"
            stroke="#141413"
            strokeWidth="1.6"
            strokeDasharray="5 4"
          />

          {/* 3. 实际拦截方向线（单一普鲁士蓝重点线，由初期低位逐步追近贴合） */}
          <polyline
            points="64,244 190,212 286,184 378,154 466,170 624,198 848,220"
            fill="none"
            stroke="#1a365d"
            strokeWidth="2.2"
          />

          {/* 峰值左侧（发展期）：初期差值最大、逐步收窄标注 */}
          <line x1="154" y1="171" x2="154" y2="221" stroke="#52504c" strokeWidth="1" />
          <line x1="149" y1="171" x2="159" y2="171" stroke="#52504c" strokeWidth="1" />
          <line x1="149" y1="221" x2="159" y2="221" stroke="#52504c" strokeWidth="1" />
          <text
            x="140"
            y="201"
            textAnchor="end"
            fill="#52504c"
            fontSize="13"
            fontWeight="600"
            fontFamily="var(--font-sans, sans-serif)"
          >
            差值较宽
          </text>
          <text
            x="140"
            y="216"
            textAnchor="end"
            fill="#66635e"
            fontSize="13"
            fontWeight="600"
            fontFamily="var(--font-sans, sans-serif)"
          >
            逐步收窄 →
          </text>

          {/* 峰值关键拐点（加宽标签盒确保左右留白充足，右侧停于 x=458，距 x=466 竖线留白 8px） */}
          <circle cx="378" cy="124" r="4.5" fill="#141413" stroke="#fcfcfb" strokeWidth="1.5" />
          <line x1="378" y1="129" x2="378" y2="196" stroke="#52504c" strokeWidth="1" strokeDasharray="2.5 2.5" />
          <rect x="266" y="196" width="192" height="46" fill="#fcfcfb" stroke="#d6d3cc" strokeWidth="1" />
          <text x="362" y="215" textAnchor="middle" fill="#141413" fontSize="13" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">
            套利者高点 · 已回落
          </text>
          <text x="362" y="233" textAnchor="middle" fill="#52504c" fontSize="13" fontFamily="var(--font-sans, sans-serif)">
            常见套利成本与风险明显抬升
          </text>

          {/* 当前位置节点 */}
          <circle cx="466" cy="170" r="5" fill="#1a365d" stroke="#fcfcfb" strokeWidth="1.5" />

          {/* 稳定期：差值明显收窄标注 */}
          <line x1="780" y1="205.5" x2="780" y2="213.5" stroke="#1a365d" strokeWidth="1" />
          <line x1="776" y1="205.5" x2="784" y2="205.5" stroke="#1a365d" strokeWidth="1" />
          <line x1="776" y1="213.5" x2="784" y2="213.5" stroke="#1a365d" strokeWidth="1" />
          <line x1="780" y1="205" x2="780" y2="188" stroke="#1a365d" strokeWidth="1" strokeDasharray="2 2" />
          <text x="780" y="182" textAnchor="middle" fill="#1a365d" fontSize="13" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">
            差值持续收窄
          </text>

          {/* 右侧图线直标 */}
          <g fontFamily="var(--font-sans, sans-serif)">
            <text x="872" y="96" fill="#66635e" fontSize="13" fontWeight="600">
              业务规模
            </text>
            <text x="872" y="114" fill="#66635e" fontSize="13">
              高位平稳运行
            </text>

            <text x="872" y="212" fill="#141413" fontSize="13" fontWeight="600">
              客观套利
            </text>
            <text x="872" y="232" fill="#1a365d" fontSize="13" fontWeight="600">
              实际拦截
            </text>
            <text x="872" y="248" fill="#52504c" fontSize="13">
              趋近贴合
            </text>
          </g>

          {/* 底部三阶段标题与释义（严格对齐 190 / 466 / 742） */}
          <g fontFamily="var(--font-sans, sans-serif)">
            <text x="190" y="286" textAnchor="middle" fill="#52504c" fontSize="14" fontWeight="700">
              发展期 · 2025 及以前
            </text>
            <text x="190" y="308" textAnchor="middle" fill="#66635e" fontSize="13">
              人力逐笔追堵，漏控差值大
            </text>

            <text x="466" y="286" textAnchor="middle" fill="#1a365d" fontSize="14" fontWeight="700">
              成熟期 · 2026 年内
            </text>
            <text x="466" y="308" textAnchor="middle" fill="#52504c" fontSize="13">
              阶段高点已过，差值逐步收窄
            </text>

            <text x="742" y="286" textAnchor="middle" fill="#1a365d" fontSize="14" fontWeight="700">
              稳定期 · 2027 年起
            </text>
            <text x="742" y="308" textAnchor="middle" fill="#66635e" fontSize="13">
              贴近基准，低风险日常运行
            </text>
          </g>
        </svg>

        <div className="md:hidden space-y-5">
          <div className="bg-[#faf9f6] border-t-[2px] border-t-[#8c877d] border-b border-b-[#e5e1d8] px-5 py-5 space-y-2.5">
            <div className="flex flex-wrap items-baseline justify-between gap-2 pb-2.5 border-b border-[#e5e1d8]">
              <span className="text-[17px] font-bold text-[#52504c]">发展期 · 2025 及以前</span>
              <span className="text-[14px] font-medium text-[#66635e]">
                原来位置
              </span>
            </div>
            <p className="text-[15px] text-[#52504c] leading-[1.72]">人力逐笔追堵，实际拦截与客观套利差值较宽。</p>
          </div>
          <div className="bg-[#faf9f6] border-t-[2px] border-t-[#45648e] border-b border-b-[#e5e1d8] px-5 py-5 space-y-2.5">
            <div className="flex flex-wrap items-baseline justify-between gap-2 pb-2.5 border-b border-[#d4dde8]">
              <span className="text-[17px] font-bold text-[#1a365d]">成熟期 · 2026 年内</span>
              <span className="text-[14px] font-semibold text-[#45648e]">
                当前位置
              </span>
            </div>
            <p className="text-[15px] text-[#2b2a27] leading-[1.72]">阶段高点已过并回落，漏控差逐步收窄。</p>
          </div>
          <div className="bg-[#f4f7fa] border-t-[2px] border-t-[#1a365d] border-b border-b-[#d4dde8] px-5 py-5 space-y-2.5">
            <div className="flex flex-wrap items-baseline justify-between gap-2 pb-2.5 border-b border-[#d4dde8]">
              <span className="text-[17px] font-bold text-[#1a365d]">稳定期 · 2027 年起</span>
              <span className="inline-block px-2.5 py-[4px] text-[14px] font-medium bg-[#1a365d] text-[#fcfcfb] leading-[1.35]">
                目标方向
              </span>
            </div>
            <p className="text-[15px] text-[#2b2a27] leading-[1.72]">实际拦截贴近基准，保持低风险日常运行。</p>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-end pt-1">
          <span className="text-[13px] text-[#66635e]">
            定性示意 · 非实测数值刻度
          </span>
        </div>
      </div>
    </div>
  );
};
