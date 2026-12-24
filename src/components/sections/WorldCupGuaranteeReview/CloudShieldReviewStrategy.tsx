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
      "初审通过后，系统判为「[[高风险]]」且「[[盈利多或红利高]]」的订单自动转入复审。",
    goal:
      "二次审核通过后方可出款；发现异常则[[挂起并转二审]]处理。",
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
        title="2.5 云盾体系：人工复审"
        rightContent={<SectionTrail nodes={CLOUD_SHIELD_NODES} currentIndex={4} />}
      />

      <SubsectionBriefStrip
        problems={{
          summary: "过去[[缺少复审环节]]，初审通过即进入财务出款，异常仅能在[[出款后追查]]。",
          points: [
            { label: "缺少出款前止损", text: "初审单边放行直达出款，高危大额或高红利单[[缺少二次拦截]]。" },
            { label: "缺少随机稽查", text: "无随机抽查环节，难以及时发现违规出款及[[高频差错人员]]。" },
          ],
        }}
        strategies={{
          summary: "新增[[复审环节]]，围绕[[止损与稽查]]两项目标，[[复审通过方可出款]]。",
          points: [
            { label: "高危二次审核止损", text: "初审通过后，高危且盈利或红利偏高订单转复审，异常[[挂起转二审]]。" },
            { label: "随机抽查违规稽查", text: "疑似违规单随机抽查，强制「[[初审 ≠ 复审]]」，追踪高频差错人员。" },
          ],
        }}
        outcomes={{
          summary: "抽取 [[3.2%]] 的订单进入复审，在[[放款前]]增加人工复核并回流复盘。",
          points: [
            { label: "低抽检放款前拦截", text: "Q4 复审占比仅 [[3.2%]]，高危拦截挽损率 [[18.6%]]，不拖慢出款。" },
            { label: "结果纳入考核", text: "驳回在[[放款前直接拦截]]，结果同步质检考核与周度 500+ 复盘。" },
          ],
        }}
      />

      {/* 01 · 为什么增加复审 */}
      <div className="space-y-3.5 tabular-nums">
        <div className="flex flex-wrap items-baseline justify-between gap-2 pb-1">
          <div className="flex items-baseline gap-2.5">
            <span className="text-[14px] font-bold text-[#1a365d]">01</span>
            <h4 className="text-[18px] sm:text-[19px] font-bold text-[#141413]">为什么增加复审</h4>
          </div>
          <span className="text-[14px] text-[#52504c]">
            放款前直接拦截，避免出款后再追责
          </span>
        </div>

        <div className="bg-transparent border-t border-t-[#141413] border-b border-[#d6d3cc] py-5 grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-8 items-center">
          <div className="lg:col-span-6 space-y-1.5">
            <div className="text-[13.5px] font-semibold text-[#52504c]">
              风控节点前移 · 放款前拦截
            </div>
            <div className="flex flex-wrap items-center gap-x-3.5 gap-y-1">
              <span className="text-[16px] font-medium text-[#52504c] line-through decoration-[#52504c]">
                出款后再追责
              </span>
              <span className="text-[16px] font-bold text-[#1a365d]">→</span>
              <strong className="text-[22px] sm:text-[24px] font-bold text-[#1a365d] leading-tight tracking-tight">
                放款前直接减少损失
              </strong>
            </div>
          </div>

          <p className="lg:col-span-6 text-[15px] text-[#262523] leading-[1.7] pt-3 lg:pt-0 border-t lg:border-t-0 border-[#d6d3cc]">
            {highlightNumbers(
              "将处置节点由「出款后追责」前移至「[[放款前拦截]]」，在 03 初审通过、资金出款前完成异常单拦截。"
            )}
          </p>
        </div>
      </div>

      {/* 02 · 哪些订单可能进入复审 */}
      <div className="space-y-3.5 tabular-nums">
        <div className="flex flex-wrap items-baseline justify-between gap-2 pb-1">
          <div className="flex items-baseline gap-2.5">
            <span className="text-[14px] font-bold text-[#1a365d]">02</span>
            <h4 className="text-[18px] sm:text-[19px] font-bold text-[#141413]">哪些订单被复审</h4>
          </div>
          <span className="text-[14px] font-medium text-[#1a365d]">
            双维策略筛单 · 动态控制复审范围
          </span>
        </div>

        <div className="bg-transparent border-t border-t-[#141413] border-b border-[#d6d3cc] grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-[#ebe8e1]">
          {triggerTracks.map((track) => (
            <div
              key={track.index}
              className="py-5 md:px-7 first:md:pl-0 last:md:pr-0 flex flex-col gap-3.5"
            >
              <div className="flex flex-wrap items-baseline gap-2 pb-2 border-b border-[#ebe8e1]">
                <span className="text-[13.5px] font-bold text-[#1a365d]">{track.index}</span>
                <span className="text-[17px] font-bold text-[#141413]">{track.title}</span>
                <span className="text-[13.5px] text-[#52504c]">· {track.subtitle}</span>
              </div>

              <div className="space-y-2.5 text-[14.5px] leading-[1.7]">
                <div className="grid grid-cols-[68px_minmax(0,1fr)] gap-2 items-baseline">
                  <span className="text-[13.5px] font-semibold text-[#52504c]">触发依据</span>
                  <p className="text-[#262523]">{highlightNumbers(track.basis)}</p>
                </div>
                <div className="grid grid-cols-[68px_minmax(0,1fr)] gap-2 items-baseline">
                  <span className="text-[13.5px] font-semibold text-[#1a365d]">拦截去向</span>
                  <p className="text-[#141413] font-medium">{highlightNumbers(track.goal)}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 03 · 复审流程 */}
      <div className="space-y-3.5 tabular-nums">
        <div className="flex flex-wrap items-baseline justify-between gap-2 pb-1">
          <div className="flex items-baseline gap-2.5">
            <span className="text-[14px] font-bold text-[#1a365d]">03</span>
            <h4 className="text-[18px] sm:text-[19px] font-bold text-[#141413]">复审流程</h4>
          </div>
          <span className="text-[14px] text-[#52504c]">
            {highlightNumbers("承接 03 初审通过 → 复审策略网关 → 双人交叉核验（Q4 复审触发占比 [[3.2%]]，高危拦截挽损率 [[18.6%]]）")}
          </span>
        </div>

        <div className="bg-transparent border-t border-t-[#141413] border-b border-[#d6d3cc] py-5">
          {/* 桌面端极简清晰流程图 */}
          <div className="hidden lg:block">
            <svg
              viewBox="0 0 1120 202"
              className="w-full h-auto select-none block"
              role="img"
              aria-label="复审流程图：03 初审通过进入复审策略网关，约 96.8% 未命中策略的订单无需复审直接放行出款；约 3.2% 命中策略后进入 04 复审由不同人员交叉核验，确认无误放行出款，驳回则在放款前直接降损并留痕同步质检与复盘"
            >
              {/* 03 初审通过 (cy=107) */}
              <rect x="2" y="76" width="146" height="62" fill="#fcfcfb" stroke="#141413" strokeWidth="1" />
              <text x="75" y="103" textAnchor="middle" fill="#141413" fontSize="15" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                03 初审通过
              </text>
              <text x="75" y="124" textAnchor="middle" fill="#52504c" fontSize="13" fontFamily="var(--font-sans, sans-serif)">
                初审单边放行
              </text>

              <line x1="148" y1="107" x2="196" y2="107" stroke="#52504c" strokeWidth="1" />
              <polygon points="195,103.8 202,107 195,110.2" fill="#52504c" />

              {/* 复审策略网关钻石 (cy=107, top=61, bottom=153) */}
              <polygon
                points="280,61 358,107 280,153 202,107"
                fill="#fcfcfb"
                stroke="#1a365d"
                strokeWidth="1"
              />
              <text x="280" y="102" textAnchor="middle" fill="#1a365d" fontSize="14.5" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                复审策略网关
              </text>
              <text x="280" y="122" textAnchor="middle" fill="#52504c" fontSize="13" fontFamily="var(--font-sans, sans-serif)">
                双维策略动态判
              </text>

              {/* 上支路：未命中策略 -> 直接放行（文字严格在线上方，无重叠） */}
              <path d="M 280 61 V 32 H 952" fill="none" stroke="#52504c" strokeWidth="1" />
              <polygon points="951,28.8 958,32 951,35.2" fill="#52504c" />
              <text x="296" y="21" textAnchor="start" fill="#262523" fontSize="13.5" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">
                未命中策略（约 96.8%）· 无需复审直放
              </text>

              {/* 主干：约 3.2% 命中策略 -> 04 复审 */}
              <line x1="358" y1="107" x2="438" y2="107" stroke="#1a365d" strokeWidth="1" />
              <polygon points="437,103.8 444,107 437,110.2" fill="#1a365d" />
              <text x="401" y="96" textAnchor="middle" fill="#1a365d" fontSize="13" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                约 3.2% 触发
              </text>

              {/* 04 复审后台工单交叉核验 (y=67..147, cy=107) */}
              <rect x="444" y="67" width="246" height="80" fill="#fcfcfb" stroke="#1a365d" strokeWidth="1" />
              <text x="567" y="92" textAnchor="middle" fill="#1a365d" fontSize="13.5" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                04 复审 · 后台工单核验
              </text>
              <text x="567" y="114" textAnchor="middle" fill="#141413" fontSize="15" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                初审人 ≠ 复审人
              </text>
              <text x="567" y="134" textAnchor="middle" fill="#52504c" fontSize="13" fontFamily="var(--font-sans, sans-serif)">
                全程留痕可追溯
              </text>

              {/* 04 复审 -> 通过出款（文字严格置于 y=64 线下方，居中于 x=726..958 空白带） */}
              <path d="M 690 88 H 726 V 64 H 952" fill="none" stroke="#1a365d" strokeWidth="1" />
              <polygon points="951,60.8 958,64 951,67.2" fill="#1a365d" />
              <text x="842" y="85" textAnchor="middle" fill="#1a365d" fontSize="13.5" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                确认无误 → 放行出款
              </text>
              <text x="842" y="103" textAnchor="middle" fill="#52504c" fontSize="13" fontWeight="500" fontFamily="var(--font-sans, sans-serif)">
                （进入 05 巡检）
              </text>

              {/* 04 复审 -> 放款前截停（文字分置 y=164 线上下，居中于 x=726..958 空白带） */}
              <path d="M 690 126 H 726 V 164 H 952" fill="none" stroke="#141413" strokeWidth="1" />
              <polygon points="951,160.8 958,164 951,167.2" fill="#141413" />
              <text x="842" y="152" textAnchor="middle" fill="#141413" fontSize="13.5" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                复审驳回 → 出款前截停
              </text>
              <text x="842" y="183" textAnchor="middle" fill="#52504c" fontSize="13" fontWeight="500" fontFamily="var(--font-sans, sans-serif)">
                同步质检考核与复盘
              </text>

              {/* 右侧终局节点 */}
              <rect x="958" y="18" width="148" height="60" fill="#fcfcfb" stroke="#1a365d" strokeWidth="1" />
              <text x="1032" y="53" textAnchor="middle" fill="#1a365d" fontSize="15" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                通过出款
              </text>

              <rect x="958" y="140" width="148" height="48" fill="#fcfcfb" stroke="#141413" strokeWidth="1" />
              <rect x="962" y="144" width="140" height="40" fill="none" stroke="#141413" strokeWidth="1" />
              <text x="1032" y="169" textAnchor="middle" fill="#141413" fontSize="14" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                放款前截停 · 降损
              </text>
            </svg>
          </div>

          {/* 移动端极简步骤条 */}
          <div className="lg:hidden bg-[#fcfcfb] grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-[#ebe8e1] text-[14px]">
            <div className="py-4 sm:pr-5 space-y-1">
              <div className="font-bold text-[#141413]">03 初审通过 → 策略网关</div>
              <div className="text-[#52504c]">约 96.8% 无需复审直放；约 3.2% 触发 04 复审。</div>
            </div>
            <div className="py-4 sm:px-5 space-y-1">
              <div className="font-bold text-[#1a365d]">04 复审 · 双人独立核验</div>
              <div className="text-[#52504c]">初审人 ≠ 复审人，后台工单 100% 留痕核验。</div>
            </div>
            <div className="py-4 sm:pl-5 space-y-1">
              <div className="font-bold text-[#141413]">终局 · 放行或截停降损</div>
              <div className="text-[#52504c]">确认无误出款；驳回则在放款前直接降损并同步复盘。</div>
            </div>
          </div>
        </div>
      </div>

      {/* 04 · 长期目标 */}
      <div className="space-y-4 tabular-nums">
        <div className="flex flex-wrap items-baseline justify-between gap-2 pb-1">
          <div className="flex items-baseline gap-2.5">
            <span className="text-[14px] font-bold text-[#1a365d]">04</span>
            <h4 className="text-[18px] sm:text-[19px] font-bold text-[#141413]">长期目标</h4>
          </div>
          <span className="text-[14px] text-[#52504c]">
            由人工复核逐步转向系统拦截与自动质检
          </span>
        </div>

        <div className="space-y-0">
          {/* 上半区：三阶段演进主轴（开放纸面，去嵌叠） */}
          <div className="border-t border-t-[#141413] border-b border-[#d6d3cc] grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-[#ebe8e1]">
            {/* 阶段 01 */}
            <div className="py-5 md:pr-6 flex flex-col justify-between gap-3">
              <div className="space-y-2">
                <div className="flex items-center justify-between gap-2 text-[13px] font-semibold text-[#52504c]">
                  <span>阶段 01 · 过去</span>
                  <span className="text-[#52504c]">已经损失</span>
                </div>
                <div className="text-[20px] font-bold text-[#52504c] tracking-tight">事后质检</div>
                <p className="text-[14px] text-[#52504c] leading-relaxed">
                  放款后再追查异常
                </p>
              </div>
              <div className="pt-2.5 border-t border-[#f0ede6] flex items-baseline justify-between text-[13.5px]">
                <span className="text-[#66635e]">驱动主体</span>
                <strong className="font-semibold text-[#52504c]">靠人</strong>
              </div>
            </div>

            {/* 阶段 02（当前） */}
            <div className="py-5 md:px-6 flex flex-col justify-between gap-3">
              <div className="space-y-2">
                <div className="flex items-center justify-between gap-2 text-[13px] font-bold text-[#1a365d]">
                  <span>阶段 02 · 当前</span>
                  <span>降低损失</span>
                </div>
                <div className="text-[20px] font-bold text-[#141413] tracking-tight">事前复审</div>
                <p className="text-[14px] text-[#262523] leading-relaxed">
                  放款前人工复核拦截
                </p>
              </div>
              <div className="pt-2.5 border-t border-[#f0ede6] flex items-baseline justify-between text-[13.5px]">
                <span className="text-[#66635e]">驱动主体</span>
                <strong className="font-bold text-[#1a365d]">靠人（达标切换 →）</strong>
              </div>
            </div>

            {/* 阶段 03（目标） */}
            <div className="py-5 md:pl-6 flex flex-col justify-between gap-3">
              <div className="space-y-2">
                <div className="flex items-center justify-between gap-2 text-[13px] font-bold text-[#1a365d]">
                  <span>阶段 03 · 长期目标</span>
                  <span>降低损失</span>
                </div>
                <div className="text-[20px] font-bold text-[#1a365d] tracking-tight">事前拦截</div>
                <p className="text-[14px] text-[#141413] font-medium leading-relaxed">
                  命中后直接强制挂起
                </p>
              </div>
              <div className="pt-2.5 border-t border-[#f0ede6] flex items-baseline justify-between text-[13.5px]">
                <span className="text-[#52504c]">驱动主体</span>
                <strong className="font-bold text-[#1a365d]">靠系统</strong>
              </div>
            </div>
          </div>

          {/* 下半区：单一阈值锚点 + 两项终局变更 */}
          <div className="bg-transparent py-6 grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-10 items-start border-b border-[#e7e4de]">
            {/* 左列：核心切换门槛 */}
            <div className="lg:col-span-4 space-y-2.5">
              <div className="text-[13.5px] font-semibold text-[#52504c]">
                切换门槛 · 阶段 02 → 03
              </div>
              <div className="text-[40px] sm:text-[44px] font-bold text-[#1a365d] leading-none tracking-tight">
                ≥ 70%
              </div>
              <div className="text-[15px] font-bold text-[#141413] pt-0.5">
                违规确认准确率
              </div>
              <p className="text-[14px] text-[#52504c] leading-[1.65]">
                持续校准复审命中质量；指标稳定达标后，切换至系统前置拦截。
              </p>
            </div>

            {/* 右列：达标后的两项变化 */}
            <div className="lg:col-span-8 divide-y divide-[#d6d3cc]">
              <div className="pb-5 grid grid-cols-1 sm:grid-cols-[112px_minmax(0,1fr)] gap-2 sm:gap-6 items-baseline">
                <div className="flex items-baseline gap-2">
                  <span className="text-[13.5px] font-bold text-[#1a365d]">01</span>
                  <span className="text-[15.5px] font-bold text-[#141413]">流程调整</span>
                </div>
                <div className="space-y-1">
                  <div className="text-[15px] font-semibold text-[#1a365d]">
                    不再转入人工复审，直接强制挂起
                  </div>
                  <p className="text-[14.5px] text-[#262523] leading-[1.7]">
                    同类命中订单由系统直接挂起处置，减少重复人工复核。
                  </p>
                </div>
              </div>

              <div className="pt-5 grid grid-cols-1 sm:grid-cols-[112px_minmax(0,1fr)] gap-2 sm:gap-6 items-baseline">
                <div className="flex items-baseline gap-2">
                  <span className="text-[13.5px] font-bold text-[#1a365d]">02</span>
                  <span className="text-[15.5px] font-bold text-[#141413]">自动质检</span>
                </div>
                <div className="space-y-1">
                  <div className="text-[15px] font-semibold text-[#1a365d]">
                    由人工抽样转为系统自动全量质检
                  </div>
                  <p className="text-[14.5px] text-[#262523] leading-[1.7]">
                    按既定规则全量运行，减少人工参与；前提是规则准确且无重大盲区。
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
