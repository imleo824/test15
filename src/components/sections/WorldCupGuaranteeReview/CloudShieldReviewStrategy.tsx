import React from "react";
import { ReportSectionHeader, SectionTrail } from "../../ReportSections";
import { SubsectionBriefStrip } from "./ChapterStructuredIntro";
import { highlightNumbers, CLOUD_SHIELD_NODES } from "./utils";

interface ReviewTriggerTrack {
  index: string;
  title: string;
  subtitle: string;
  basis: string;
  goal: string;
}

const triggerTracks: ReviewTriggerTrack[] = [
  {
    index: "01",
    title: "高危风险订单",
    subtitle: "止损 · 复核大额赔付",
    basis:
      "初审通过后，系统判为「高风险」且「盈利多或红利高」的订单[[转入复审]]。",
    goal:
      "二次审核通过后方可出款；发现异常则[[挂起并转二次复核]]裁定。",
  },
  {
    index: "02",
    title: "可能违规的出款单",
    subtitle: "稽查 · 随机抽查与追责",
    basis:
      "对疑似违规出款增加[[随机抽查]]（结论背离算分、审单过快、短时连过等）。",
    goal:
      "及时识别违规出款，处置[[高频差错人员]]，并纳入质检与复盘。",
  },
];

export const CloudShieldReviewStrategy: React.FC = () => {
  return (
    <section id="section-2.5" className="scroll-mt-18 report-module-stack">
      <ReportSectionHeader
        title="2.5 人工复审"
        rightContent={<SectionTrail nodes={CLOUD_SHIELD_NODES} currentIndex={4} />}
      />

      <SubsectionBriefStrip
        problems={{
          summary: "过去无二次复审与随机稽查，初审单边放行直达出款，高危漏放与违规只能在[[出款后常规质检]]，但损失已造成。",
          points: [],
        }}
        strategies={{
          summary: "新增出款前独立复审，兼顾高危二次止损与随机违规稽查，复审通过方可出款。",
          points: [],
        }}
        outcomes={{
          summary: "[[出款前独立复审已开发完成]]，包含双人核验与随机稽查，即将试运营，在[[放款前拦截错漏]]。",
          points: [],
        }}
      />

      <div className="space-y-10">
        {/* 01 · 为什么增加复审 */}
        <div className="report-module-stack tabular-nums">
          <div className="report-subsection-header flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
            <div className="flex items-baseline gap-2.5">
              <span className="text-[13.5px] sm:text-[14px] font-semibold text-[#1a365d] tabular-nums">01</span>
              <h4>为什么增加复审</h4>
            </div>
          </div>

          <div className="report-thesis-rule space-y-1.5">
            <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-1">
              <span className="text-[15px] sm:text-[16px] font-medium text-[#52504c] line-through decoration-[#66635e]">
                出款后再追责
              </span>
              <span className="text-[15px] sm:text-[16px] font-bold text-[#1a365d]" aria-hidden="true">
                →
              </span>
              <strong className="text-[18px] sm:text-[20px] font-bold text-[#1a365d] tracking-tight leading-snug">
                放款前直接减少损失
              </strong>
            </div>
            <p className="text-[14.5px] sm:text-[15px] text-[#262523] leading-[1.68] font-normal">
              {highlightNumbers(
                "风控节点前移：在 03 初审通过、资金划出前阻断异常单，做到[[放款前截停]]。"
              )}
            </p>
          </div>
        </div>

        {/* 02 · 哪些订单可能进入复审 */}
        <div className="report-module-stack tabular-nums">
          <div className="report-subsection-header flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
            <div className="flex items-baseline gap-2.5">
              <span className="text-[13.5px] sm:text-[14px] font-semibold text-[#1a365d] tabular-nums">02</span>
              <h4>哪些订单被复审</h4>
            </div>
          </div>

          <div className="bg-transparent border-t border-t-[#d6d3cc] border-b border-b-[#d6d3cc] grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:gap-x-10 divide-[#ebe8e1]">
            {triggerTracks.map((track) => (
              <div
                key={track.index}
                className="py-5 sm:py-6 flex flex-col gap-3.5"
              >
                <div className="flex flex-wrap items-baseline gap-2">
                  <span className="text-[13px] font-semibold text-[#1a365d] tabular-nums">{track.index}</span>
                  <span className="text-[17px] font-bold text-[#141413]">{track.title}</span>
                  <span className="text-[13.5px] text-[#52504c]">· {track.subtitle}</span>
                </div>

                <div className="space-y-2.5 text-[14.5px] leading-[1.68]">
                  <div className="grid grid-cols-[68px_minmax(0,1fr)] gap-2 items-baseline">
                    <span className="text-[13.5px] font-semibold text-[#52504c]">触发依据</span>
                    <p className="text-[#262523]">{highlightNumbers(track.basis)}</p>
                  </div>
                  <div className="grid grid-cols-[68px_minmax(0,1fr)] gap-2 items-baseline">
                    <span className="text-[13.5px] font-semibold text-[#1a365d]">拦截去向</span>
                    <p className="text-[#262523] font-normal">{highlightNumbers(track.goal)}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 03 · 复审流程 */}
        <div className="report-module-stack tabular-nums">
          <div className="report-subsection-header flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
          <div className="flex items-baseline gap-2.5">
            <span className="text-[13.5px] sm:text-[14px] font-semibold text-[#1a365d] tabular-nums">03</span>
            <h4>复审核心流程</h4>
          </div>
          <span className="text-[13px] sm:text-[14px] text-[#52504c]">
            承接 03 初审通过 → 复审策略 → 双人核验
          </span>
        </div>

        <div className="bg-transparent border-t border-t-[#d6d3cc] border-b border-b-[#d6d3cc] py-5">
          {/* 桌面端流程图（参照会员审核流程：复审仅通过或挂起，挂起后再判定通过或拒绝） */}
          <div className="hidden lg:block">
            <svg
              viewBox="0 0 1120 256"
              className="w-full h-auto select-none block"
              role="img"
              aria-label="复审流程图：03 初审通过进入复审策略网关，无需复审则直接通过出款；命中策略后进入 04 人工复审，结果仅为通过或挂起；挂起单经二次复核后再判定通过（出款放行）或拒绝（放款前截停降损并同步质检考核与复盘）"
            >
              {/* 03 初审通过 (cy=152) */}
              <rect x="2" y="118" width="132" height="68" fill="#fcfcfb" stroke="#141413" strokeWidth="1" />
              <text x="68" y="147" textAnchor="middle" fill="#141413" fontSize="14.5" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                03 初审通过
              </text>
              <text x="68" y="168" textAnchor="middle" fill="#52504c" fontSize="13" fontFamily="var(--font-sans, sans-serif)">
                初审单边放行
              </text>

              <line x1="134" y1="152" x2="172" y2="152" stroke="#52504c" strokeWidth="1" />
              <polygon points="171,148.8 178,152 171,155.2" fill="#52504c" />

              {/* 复审策略网关钻石 (cx=248, cy=152) */}
              <polygon
                points="248,106 318,152 248,198 178,152"
                fill="#fcfcfb"
                stroke="#1a365d"
                strokeWidth="1"
              />
              <text x="248" y="147" textAnchor="middle" fill="#1a365d" fontSize="14" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                复审策略
              </text>
              <text x="248" y="167" textAnchor="middle" fill="#52504c" fontSize="13" fontFamily="var(--font-sans, sans-serif)">
                双维策略动态判
              </text>

              {/* 上支路：无需复审 -> 通过出款 */}
              <path d="M 248 106 V 34 H 954" fill="none" stroke="#52504c" strokeWidth="1" />
              <polygon points="953,30.8 960,34 953,37.2" fill="#52504c" />
              <text x="264" y="24" textAnchor="start" fill="#262523" fontSize="13.5" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">
                无需复审
              </text>

              {/* 主干：转复审 -> 04 人工复审 */}
              <line x1="318" y1="152" x2="386" y2="152" stroke="#1a365d" strokeWidth="1" />
              <polygon points="385,148.8 392,152 385,155.2" fill="#1a365d" />
              <text x="355" y="141" textAnchor="middle" fill="#1a365d" fontSize="13" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">
                转复审
              </text>

              {/* 04 人工复审后台工单交叉核验 (x=392..592, y=110..194, cy=152) */}
              <rect x="392" y="110" width="200" height="84" fill="#fcfcfb" stroke="#1a365d" strokeWidth="1" />
              <text x="492" y="135" textAnchor="middle" fill="#1a365d" fontSize="13" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">
                04 人工复审
              </text>
              <text x="492" y="157" textAnchor="middle" fill="#141413" fontSize="14.5" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                初审人 ≠ 复审人
              </text>
              <text x="492" y="177" textAnchor="middle" fill="#52504c" fontSize="13" fontFamily="var(--font-sans, sans-serif)">
                全程留痕可追溯
              </text>

              {/* 04 复审 -> 通过（出款放行） */}
              <path d="M 492 110 V 64 H 954" fill="none" stroke="#1a365d" strokeWidth="1" />
              <polygon points="953,60.8 960,64 953,67.2" fill="#1a365d" />
              <text x="508" y="54" textAnchor="start" fill="#1a365d" fontSize="13.5" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">
                复审通过
              </text>

              {/* 04 复审 -> 挂起（水平同轴 cy=152） */}
              <line x1="592" y1="152" x2="682" y2="152" stroke="#141413" strokeWidth="1" />
              <polygon points="681,148.8 688,152 681,155.2" fill="#141413" />
              <text x="640" y="141" textAnchor="middle" fill="#141413" fontSize="13" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">
                挂起
              </text>

              {/* 挂起节点 (x=688..828, y=118..186, cy=152) */}
              <rect x="688" y="118" width="140" height="68" fill="#fcfcfb" stroke="#1a365d" strokeWidth="1" />
              <text x="758" y="147" textAnchor="middle" fill="#1a365d" fontSize="15" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                挂起
              </text>
              <text x="758" y="168" textAnchor="middle" fill="#52504c" fontSize="13" fontFamily="var(--font-sans, sans-serif)">
                二次复核裁定
              </text>

              {/* 挂起 -> 通过 */}
              <path d="M 758 118 V 94 H 954" fill="none" stroke="#1a365d" strokeWidth="1" />
              <polygon points="953,90.8 960,94 953,97.2" fill="#1a365d" />
              <text x="891" y="84" textAnchor="middle" fill="#1a365d" fontSize="13" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">
                通过
              </text>

              {/* 挂起 -> 拒绝 */}
              <path d="M 758 186 V 212 H 954" fill="none" stroke="#141413" strokeWidth="1" />
              <polygon points="953,208.8 960,212 953,215.2" fill="#141413" />
              <text x="891" y="202" textAnchor="middle" fill="#141413" fontSize="13" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">
                拒绝
              </text>
              <text x="891" y="232" textAnchor="middle" fill="#52504c" fontSize="13" fontWeight="500" fontFamily="var(--font-sans, sans-serif)">
                同步质检考核与复盘
              </text>

              {/* 右侧终局节点 */}
              <rect x="960" y="18" width="152" height="92" fill="#fcfcfb" stroke="#1a365d" strokeWidth="1" />
              <text x="1036" y="58" textAnchor="middle" fill="#1a365d" fontSize="16" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                通过
              </text>
              <text x="1036" y="81" textAnchor="middle" fill="#52504c" fontSize="13" fontFamily="var(--font-sans, sans-serif)">
                出款放行
              </text>

              <rect x="960" y="180" width="152" height="64" fill="#fcfcfb" stroke="#141413" strokeWidth="1.75" />
              <text x="1036" y="207" textAnchor="middle" fill="#141413" fontSize="15" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                拒绝
              </text>
              <text x="1036" y="227" textAnchor="middle" fill="#52504c" fontSize="13" fontFamily="var(--font-sans, sans-serif)">
                放款前截停 · 降损
              </text>
            </svg>
          </div>

          {/* 移动端极简步骤条 */}
          <div className="lg:hidden bg-[#fcfcfb] grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:gap-x-6 divide-[#ebe8e1] text-[14px]">
            <div className="py-4 space-y-1">
              <div className="font-bold text-[#141413]">03 初审通过 → 复审策略</div>
              <div className="text-[#52504c]">无需复审直接放行；命中策略转入 04 人工复审。</div>
            </div>
            <div className="py-4 space-y-1">
              <div className="font-bold text-[#1a365d]">04 人工复审 · 双人核验</div>
              <div className="text-[#52504c]">初审人 ≠ 复审人，仅输出「通过」或「挂起」并全程留痕。</div>
            </div>
            <div className="py-4 space-y-1">
              <div className="font-bold text-[#141413]">挂起复核 · 通过或拒绝</div>
              <div className="text-[#52504c]">挂起单二次裁定：通过则放行出款，拒绝则在放款前截停并同步复盘。</div>
            </div>
          </div>
        </div>
      </div>

        {/* 04 · 长期目标 */}
        <div className="report-module-stack tabular-nums">
          <div className="report-subsection-header flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
            <div className="flex items-baseline gap-2.5">
              <span className="text-[13.5px] sm:text-[14px] font-semibold text-[#1a365d] tabular-nums">04</span>
              <h4>长期目标规划</h4>
            </div>
          </div>

          <div className="report-thesis-rule space-y-2">
            <p className="text-[15.5px] sm:text-[17px] text-[#262523] leading-[1.72] font-normal">
              {highlightNumbers(
                "原仅[[放款后常规质检]]，现处[[事前与事后并行期]]，目标为[[放款前降损与提效]]。"
              )}
            </p>
            <p className="text-[13.5px] sm:text-[14px] text-[#52504c] leading-[1.64]">
              {highlightNumbers(
                "切换门槛：系统复审策略[[风险识别准确率稳定 ≥ 70%]] 后，系统强制挂起并转高级角色处置。"
              )}
            </p>
          </div>

        <div className="space-y-4">
        <div className="border-t border-t-[#d6d3cc] border-b border-b-[#d6d3cc] pt-7 pb-0">
          <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_56px_minmax(0,1fr)_168px_minmax(0,1fr)] items-end gap-0">
            {/* 柱 01：事后质检（最矮 · 过去） */}
            <div className="lg:min-h-[178px] bg-[#f5f3ef]/70 border-t border-t-[#78736a] border-x border-x-[#e4e1d9] p-5 flex flex-col justify-between gap-4">
              <div className="space-y-1.5">
                <div className="flex items-center justify-between gap-2 text-[13px] font-semibold text-[#52504c]">
                  <span>阶段 01 · 过去</span>
                  <span>已经损失</span>
                </div>
                <div className="text-[20px] xl:text-[22px] font-bold text-[#52504c] tracking-tight leading-tight pt-0.5">
                  单一事后质检
                </div>
                <p className="text-[13.5px] text-[#52504c] leading-[1.58]">
                  放款后再追查异常
                </p>
              </div>
              <div className="pt-2.5 border-t border-[#d6d3cc] space-y-1.5 text-[13px]">
                <div className="flex items-baseline justify-between gap-2">
                  <span className="text-[#66635e]">人力环节</span>
                  <span className="font-medium text-[#52504c]">事后抽查</span>
                </div>
                <div className="flex items-baseline justify-between gap-2">
                  <span className="text-[#66635e]">驱动主体</span>
                  <strong className="font-semibold text-[#52504c]">人工质检</strong>
                </div>
              </div>
            </div>

            {/* 过渡 01 → 02 */}
            <div className="py-3 lg:py-0 lg:px-1.5 lg:pb-16 flex flex-col items-center justify-center">
              <div className="hidden lg:flex items-center w-full" aria-hidden="true">
                <span className="h-[1px] flex-1 bg-[#78736a]" />
                <span className="w-0 h-0 border-y-[4px] border-y-transparent border-l-[6px] border-l-[#78736a]" />
              </div>
              <div className="flex lg:hidden flex-col items-center" aria-hidden="true">
                <span className="w-[1px] h-5 bg-[#78736a]" />
                <span className="w-0 h-0 border-x-[4px] border-x-transparent border-t-[6px] border-t-[#78736a]" />
              </div>
            </div>

            {/* 柱 02：事前复审 + 事后质检（居中 · 当前） */}
            <div className="lg:min-h-[228px] bg-[#fcfcfb] border-t border-t-[#1a365d] border-x border-x-[#d6dde8] p-5 flex flex-col justify-between gap-4">
              <div className="space-y-1.5">
                <div className="flex items-center justify-between gap-2 text-[13px] font-semibold text-[#1a365d]">
                  <span>阶段 02 · 当前</span>
                  <span>挽回损失</span>
                </div>
                <div className="text-[20px] xl:text-[22px] font-bold text-[#141413] tracking-tight leading-tight pt-0.5 xl:whitespace-nowrap">
                  事前复审 + 事后质检
                </div>
                <p className="text-[13.5px] text-[#262523] leading-[1.58]">
                  放款前二次复审拦截，放款后同步事后质检
                </p>
              </div>
              <div className="pt-2.5 border-t border-[#d6d3cc] space-y-1.5 text-[13px]">
                <div className="flex items-baseline justify-between gap-2">
                  <span className="text-[#52504c]">核心机制</span>
                  <span className="font-bold text-[#141413]">风险拦截</span>
                </div>
                <div className="flex items-baseline justify-between gap-2">
                  <span className="text-[#52504c]">驱动主体</span>
                  <strong className="font-semibold text-[#1a365d]">系统策略 + 人工复审</strong>
                </div>
              </div>
            </div>

            {/* 过渡 02 → 03（核心切换门槛：违规确认准确率 ≥ 70%） */}
            <div className="py-4 lg:py-0 lg:px-3 lg:pb-12 flex flex-col items-center justify-center text-center gap-1">
              <span className="text-[13px] font-semibold tracking-[0.04em] text-[#1a365d]">
                02 → 03 切换条件
              </span>
              <div className="text-[30px] sm:text-[32px] font-bold text-[#1a365d] leading-none tracking-tight pt-0.5">
                ≥ 70%
              </div>
              <div className="text-[13px] font-semibold text-[#141413] leading-snug">
                风险识别准确率
              </div>
              <div className="hidden lg:flex items-center w-full pt-2" aria-hidden="true">
                <span className="h-[1.5px] flex-1 bg-[#1a365d]" />
                <span className="w-0 h-0 border-y-[4.5px] border-y-transparent border-l-[7px] border-l-[#1a365d]" />
              </div>
              <div className="flex lg:hidden flex-col items-center pt-1" aria-hidden="true">
                <span className="w-[1.5px] h-5 bg-[#1a365d]" />
                <span className="w-0 h-0 border-x-[4.5px] border-x-transparent border-t-[7px] border-t-[#1a365d]" />
              </div>
            </div>

            {/* 柱 03：事前拦截（最高 · 长期目标） */}
            <div className="lg:min-h-[282px] bg-[#f6f8fb]/80 border-t border-t-[#1a365d] border-x border-x-[#d6dde8] p-5 flex flex-col justify-between gap-4">
              <div className="space-y-2">
                <div className="flex items-center justify-between gap-2 text-[13px] font-semibold text-[#1a365d]">
                  <span>阶段 03 · 长期目标</span>
                  <span>挽回损失 · 提升人效</span>
                </div>
                <div className="text-[20px] xl:text-[22px] font-bold text-[#1a365d] tracking-tight leading-tight pt-0.5">
                  事前拦截
                </div>
                <p className="text-[13.5px] text-[#262523] leading-[1.58]">
                  系统<strong className="font-semibold text-[#141413]">强制挂起</strong>，转交<strong className="font-semibold text-[#141413]">高级别角色</strong>处理
                </p>
              </div>
              <div className="pt-2.5 border-t border-[#d6dde8] space-y-1.5 text-[13px]">
                <div className="flex items-baseline justify-between gap-2">
                  <span className="text-[#52504c]">减少投入</span>
                  <span className="font-semibold text-[#141413]">释放事后质检与人工复审</span>
                </div>
                <div className="flex items-baseline justify-between gap-2">
                  <span className="text-[#52504c]">处置流向</span>
                  <span className="font-semibold text-[#141413]">高级别角色处理</span>
                </div>
                <div className="flex items-baseline justify-between gap-2">
                  <span className="text-[#52504c]">驱动主体</span>
                  <strong className="font-semibold text-[#1a365d]">系统策略</strong>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 风险识别准确率 · 口径说明与公式 */}
        <div className="space-y-2 tabular-nums">
          <div className="text-[13px] font-semibold tracking-[0.04em] text-[#52504c]">
            口径说明 · 风险识别准确率
          </div>
          <dl className="border-t border-[#d6d3cc] border-b border-[#d6d3cc] divide-y divide-[#eeebe4] text-[13.5px] leading-[1.64]">
            <div className="py-2.5 grid grid-cols-1 sm:grid-cols-[88px_minmax(0,1fr)] gap-1 sm:gap-4 items-baseline">
              <dt className="font-semibold text-[#141413]">计算公式</dt>
              <dd className="text-[#262523]">
                {highlightNumbers(
                  "**风险识别准确率** = 复审策略命中后经复核确认违规单数 ÷ 复审策略命中转复审总单数 × 100%"
                )}
              </dd>
            </div>
            <div className="py-2.5 grid grid-cols-1 sm:grid-cols-[88px_minmax(0,1fr)] gap-1 sm:gap-4 items-baseline">
              <dt className="font-semibold text-[#141413]">统计口径</dt>
              <dd className="text-[#52504c]">
                {highlightNumbers(
                  "按策略命中订单笔数核算；分子仅计入经 04 人工复审及二次复核最终裁定「违规」的真实风险单，用于衡量策略精准度与误拦控制水平——稳定 [[≥ 70%]] 后即可切换至系统强制挂起。"
                )}
              </dd>
            </div>
          </dl>
        </div>
        </div>
        </div>
      </div>
    </section>
  );
};
