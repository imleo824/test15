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
      "初审通过后，系统判定为「高风险」且「盈利多或红利高」的订单，自动转入复审列表。",
    goal:
      "二次审核通过后方可进入财务出款；如发现异常则[[挂起订单，交由二审处理]]。",
  },
  {
    index: "02",
    title: "可能违规的出款单",
    subtitle: "稽查 · 随机抽查与追责",
    basis:
      "对可能存在违规风险的出款订单增加随机抽查（如结论背离算分、审单过快、短时连过等）。",
    goal:
      "及时发现违规出款，并对[[经常出错的人员进行处理]]，结果同步纳入质检考核与复盘。",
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
          summary: "过去[[缺少复审环节]]，初审通过即进入财务出款，[[异常仅能在出款后追查]]。",
          points: [
            { label: "缺少出款前止损", text: "初审单边放行后直达财务出款，高风险且盈利多或红利高的订单缺少二次拦截。" },
            { label: "缺少随机稽查", text: "无随机抽查环节，难以及时发现违规出款，也难定位并处理经常出错的人员。" },
          ],
        }}
        strategies={{
          summary: "新增[[「复审环节」]]，围绕[[止损与稽查]]两项目标，复审通过后方可进入财务出款。",
          points: [
            { label: "高危二次审核止损", text: "初审通过后，「高风险且盈利多或红利高」订单进复审列表，异常则挂起交二审处理。" },
            { label: "随机抽查违规稽查", text: "对可能违规的出款增加随机抽查，强制「初审人 ≠ 复审人」，并对经常出错人员进行处理。" },
          ],
        }}
        outcomes={{
          summary: "抽取 [[3.2%]] 的订单进入复审，在放款前增加一层人工复核，并将结果回流复盘。",
          points: [
            { label: "低抽检精准拦截", text: "26 Q4 复审占比仅 [[3.2%]]，高危拦截挽损率 [[18.6%]]，不影响整体出款时效。" },
            { label: "结果纳入考核", text: "复审驳回直接在放款前拦截，结果同步纳入质检考核与每周 [[500+]] 样本复盘。" },
          ],
        }}
      />

      {/* 01 · 为什么增加复审 */}
      <div className="space-y-3.5 tabular-nums">
        <div className="flex flex-wrap items-baseline justify-between gap-2 pb-1">
          <div className="flex items-baseline gap-2.5">
            <span className="text-[14px] font-bold text-[#1b3b82]">01</span>
            <h4 className="text-[18px] sm:text-[19px] font-bold text-[#141413]">为什么增加复审</h4>
          </div>
          <span className="text-[14px] text-[#423e3a]">
            放款前直接拦截，避免出款后再追责
          </span>
        </div>

        <div className="bg-[#efece4] border-t-2 border-t-[#1b3b82] px-5 py-5 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-8 items-center">
          <div className="lg:col-span-6 space-y-1.5">
            <div className="text-[13.5px] font-semibold text-[#423e3a]">
              风控节点前移 · 放款前拦截
            </div>
            <div className="flex flex-wrap items-center gap-x-3.5 gap-y-1">
              <span className="text-[16px] font-medium text-[#4f4a45] line-through decoration-[#4f4a45]">
                出款后再追责
              </span>
              <span className="text-[16px] font-bold text-[#1b3b82]">→</span>
              <strong className="text-[22px] sm:text-[24px] font-bold text-[#1b3b82] leading-tight tracking-tight">
                放款前直接减少损失
              </strong>
            </div>
          </div>

          <p className="lg:col-span-6 text-[15px] text-[#292524] leading-[1.7] pt-3 lg:pt-0 border-t lg:border-t-0 lg:border-l border-[#d9d2c5] lg:pl-7">
            {highlightNumbers(
              "将处置节点由「出款后追责」前移至[[「放款前拦截」]]，在 [[03 初审]]通过、资金出款前完成异常单拦截。"
            )}
          </p>
        </div>
      </div>

      {/* 02 · 哪些订单可能进入复审 */}
      <div className="space-y-3.5 tabular-nums">
        <div className="flex flex-wrap items-baseline justify-between gap-2 pb-1">
          <div className="flex items-baseline gap-2.5">
            <span className="text-[14px] font-bold text-[#1b3b82]">02</span>
            <h4 className="text-[18px] sm:text-[19px] font-bold text-[#141413]">哪些订单被复审</h4>
          </div>
          <span className="text-[14px] font-medium text-[#1b3b82]">
            双维策略筛单 · 动态控制复审范围
          </span>
        </div>

        <div className="bg-[#efece4] border-t-2 border-t-[#1b3b82] grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-[#d9d2c5]">
          {triggerTracks.map((track) => (
            <div
              key={track.index}
              className="px-5 py-5 flex flex-col gap-3.5"
            >
              <div className="flex flex-wrap items-baseline gap-2 pb-2 border-b border-[#d9d2c5]">
                <span className="text-[13.5px] font-bold text-[#1b3b82]">{track.index}</span>
                <span className="text-[17px] font-bold text-[#141413]">{track.title}</span>
                <span className="text-[13.5px] text-[#423e3a]">· {track.subtitle}</span>
              </div>

              <div className="space-y-2.5 text-[14.5px] leading-[1.7]">
                <div className="grid grid-cols-[68px_minmax(0,1fr)] gap-2 items-baseline">
                  <span className="text-[13.5px] font-semibold text-[#423e3a]">触发依据</span>
                  <p className="text-[#292524]">{highlightNumbers(track.basis)}</p>
                </div>
                <div className="grid grid-cols-[68px_minmax(0,1fr)] gap-2 items-baseline">
                  <span className="text-[13.5px] font-semibold text-[#1b3b82]">拦截去向</span>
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
            <span className="text-[14px] font-bold text-[#1b3b82]">03</span>
            <h4 className="text-[18px] sm:text-[19px] font-bold text-[#141413]">复审流程</h4>
          </div>
          <span className="text-[14px] text-[#423e3a]">
            {highlightNumbers("承接 03 初审通过 → 复审策略网关 → 双人交叉核验（Q4 复审触发占比 [[3.2%]]，高危拦截挽损率 [[18.6%]]）")}
          </span>
        </div>

        <div className="bg-[#efece4] px-4 py-5 sm:px-6">
          {/* 桌面端极简清晰流程图 */}
          <div className="hidden lg:block">
            <svg
              viewBox="0 0 1120 202"
              className="w-full h-auto select-none block"
              role="img"
              aria-label="复审流程图：03 初审通过进入复审策略网关，未命中策略的绝大多数订单无需复审直接放行出款；极低比例命中策略后进入 04 复审由不同人员交叉核验，确认无误放行出款，驳回则在放款前直接降损并留痕同步质检与复盘"
            >
              {/* 03 初审通过 (cy=107) */}
              <rect x="12" y="76" width="136" height="62" fill="#faf9f6" stroke="#d9d2c5" strokeWidth="1" />
              <line x1="12" y1="76" x2="148" y2="76" stroke="#141413" strokeWidth="2" />
              <text x="80" y="103" textAnchor="middle" fill="#141413" fontSize="15" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                03 初审通过
              </text>
              <text x="80" y="124" textAnchor="middle" fill="#423e3a" fontSize="13" fontFamily="var(--font-sans, sans-serif)">
                初审单边放行
              </text>

              <line x1="148" y1="107" x2="196" y2="107" stroke="#423e3a" strokeWidth="1.25" />
              <polygon points="195,103.8 202,107 195,110.2" fill="#423e3a" />

              {/* 复审策略网关钻石 (cy=107, top=61, bottom=153) */}
              <polygon
                points="280,61 358,107 280,153 202,107"
                fill="#faf9f6"
                stroke="#1b3b82"
                strokeWidth="1.6"
              />
              <text x="280" y="102" textAnchor="middle" fill="#1b3b82" fontSize="14.5" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                复审策略网关
              </text>
              <text x="280" y="122" textAnchor="middle" fill="#423e3a" fontSize="13" fontFamily="var(--font-sans, sans-serif)">
                双维策略动态判
              </text>

              {/* 上支路：未命中策略 -> 直接放行（文字严格在线上方，无重叠） */}
              <path d="M 280 61 V 32 H 952" fill="none" stroke="#4f4a45" strokeWidth="1.25" />
              <polygon points="951,28.8 958,32 951,35.2" fill="#4f4a45" />
              <text x="296" y="21" textAnchor="start" fill="#292524" fontSize="13.5" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">
                未命中策略（绝大多数）· 无需复审直放
              </text>

              {/* 主干：极低比例命中策略 -> 04 复审 */}
              <line x1="358" y1="107" x2="438" y2="107" stroke="#1b3b82" strokeWidth="1.4" />
              <polygon points="437,103.8 444,107 437,110.2" fill="#1b3b82" />
              <text x="401" y="96" textAnchor="middle" fill="#1b3b82" fontSize="13" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                极低比例触发
              </text>

              {/* 04 复审后台工单交叉核验 (y=67..147, cy=107) */}
              <rect x="444" y="67" width="246" height="80" fill="#faf9f6" stroke="#1b3b82" strokeWidth="1.4" />
              <line x1="444" y1="67" x2="690" y2="67" stroke="#1b3b82" strokeWidth="2.5" />
              <text x="567" y="92" textAnchor="middle" fill="#1b3b82" fontSize="13.5" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                04 复审 · 后台工单核验
              </text>
              <text x="567" y="114" textAnchor="middle" fill="#141413" fontSize="15" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                初审人 ≠ 复审人
              </text>
              <text x="567" y="134" textAnchor="middle" fill="#423e3a" fontSize="13" fontFamily="var(--font-sans, sans-serif)">
                全程留痕不可篡改
              </text>

              {/* 04 复审 -> 通过出款（文字严格置于 y=64 线下方，居中于 x=726..958 空白带） */}
              <path d="M 690 88 H 726 V 64 H 952" fill="none" stroke="#1b3b82" strokeWidth="1.3" />
              <polygon points="951,60.8 958,64 951,67.2" fill="#1b3b82" />
              <text x="842" y="85" textAnchor="middle" fill="#1b3b82" fontSize="13.5" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                确认无误 → 放行出款
              </text>
              <text x="842" y="103" textAnchor="middle" fill="#4f4a45" fontSize="13" fontWeight="500" fontFamily="var(--font-sans, sans-serif)">
                （进入 05 巡检）
              </text>

              {/* 04 复审 -> 放款前截停（文字分置 y=164 线上下，居中于 x=726..958 空白带） */}
              <path d="M 690 126 H 726 V 164 H 952" fill="none" stroke="#141413" strokeWidth="1.4" />
              <polygon points="951,160.8 958,164 951,167.2" fill="#141413" />
              <text x="842" y="152" textAnchor="middle" fill="#141413" fontSize="13.5" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                复审驳回 → 出款前截停
              </text>
              <text x="842" y="183" textAnchor="middle" fill="#423e3a" fontSize="13" fontWeight="500" fontFamily="var(--font-sans, sans-serif)">
                同步质检考核与复盘
              </text>

              {/* 右侧终局节点 */}
              <rect x="958" y="18" width="148" height="60" fill="#faf9f6" stroke="#141413" strokeWidth="1.4" />
              <text x="1032" y="53" textAnchor="middle" fill="#141413" fontSize="15" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                通过出款
              </text>

              <rect x="958" y="140" width="148" height="48" fill="#141413" />
              <text x="1032" y="169" textAnchor="middle" fill="#faf9f6" fontSize="14" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                放款前截停 · 降损
              </text>
            </svg>
          </div>

          {/* 移动端极简步骤条 */}
          <div className="lg:hidden bg-[#faf9f6] border-t border-b border-[#d9d2c5] grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-[#e5dfd4] text-[14px]">
            <div className="p-4 space-y-1">
              <div className="font-bold text-[#141413]">03 初审通过 → 策略网关</div>
              <div className="text-[#423e3a]">绝大多数无需复审直放；仅极低比例触发 04 复审。</div>
            </div>
            <div className="p-4 space-y-1">
              <div className="font-bold text-[#1b3b82]">04 复审 · 双人背靠背</div>
              <div className="text-[#423e3a]">初审人 ≠ 复审人，后台工单 100% 留痕核验。</div>
            </div>
            <div className="p-4 space-y-1">
              <div className="font-bold text-[#141413]">终局 · 放行或截停降损</div>
              <div className="text-[#423e3a]">确认无误出款；驳回则在放款前直接降损并同步复盘。</div>
            </div>
          </div>
        </div>
      </div>

      {/* 04 · 长期目标 */}
      <div className="space-y-4 tabular-nums">
        <div className="flex flex-wrap items-baseline justify-between gap-2 pb-1">
          <div className="flex items-baseline gap-2.5">
            <span className="text-[14px] font-bold text-[#1b3b82]">04</span>
            <h4 className="text-[18px] sm:text-[19px] font-bold text-[#141413]">长期目标</h4>
          </div>
          <span className="text-[14px] text-[#423e3a]">
            从人工复核升级为系统拦截与自动质检
          </span>
        </div>

        <div className="space-y-0">
          {/* 上半区：三阶段演进主轴（开放纸面，去嵌叠） */}
          <div className="bg-[#faf9f6] border-t-2 border-t-[#141413] border-b border-[#d9d2c5] grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-[#e5dfd4]">
            {/* 阶段 01 */}
            <div className="p-5 sm:p-6 flex flex-col justify-between gap-3">
              <div className="space-y-2">
                <div className="flex items-center justify-between gap-2 text-[13px] font-semibold text-[#4f4a45]">
                  <span>阶段 01 · 过去</span>
                  <span className="text-[#9a3412]">已经损失</span>
                </div>
                <div className="text-[20px] font-bold text-[#423e3a] tracking-tight">事后质检</div>
                <p className="text-[14px] text-[#4f4a45] leading-relaxed">
                  放款后再追查异常
                </p>
              </div>
              <div className="pt-2.5 border-t border-[#e5dfd4] flex items-baseline justify-between text-[13.5px]">
                <span className="text-[#6e675e]">驱动主体</span>
                <strong className="font-semibold text-[#423e3a]">靠人</strong>
              </div>
            </div>

            {/* 阶段 02（当前） */}
            <div className="p-5 sm:p-6 flex flex-col justify-between gap-3">
              <div className="space-y-2">
                <div className="flex items-center justify-between gap-2 text-[13px] font-bold text-[#0f766e]">
                  <span>阶段 02 · 当前</span>
                  <span>降低损失</span>
                </div>
                <div className="text-[20px] font-bold text-[#141413] tracking-tight">事前复审</div>
                <p className="text-[14px] text-[#292524] leading-relaxed">
                  放款前人工复核拦截
                </p>
              </div>
              <div className="pt-2.5 border-t border-[#e5dfd4] flex items-baseline justify-between text-[13.5px]">
                <span className="text-[#6e675e]">驱动主体</span>
                <strong className="font-bold text-[#0f766e]">靠人（达标切换 →）</strong>
              </div>
            </div>

            {/* 阶段 03（目标） */}
            <div className="p-5 sm:p-6 flex flex-col justify-between gap-3 bg-[#eff2f7]/55">
              <div className="space-y-2">
                <div className="flex items-center justify-between gap-2 text-[13px] font-bold text-[#1b3b82]">
                  <span>阶段 03 · 终极目标</span>
                  <span>降低损失</span>
                </div>
                <div className="text-[20px] font-bold text-[#1b3b82] tracking-tight">事前拦截</div>
                <p className="text-[14px] text-[#141413] font-medium leading-relaxed">
                  命中后直接强制挂起
                </p>
              </div>
              <div className="pt-2.5 border-t border-[#d9d2c5] flex items-baseline justify-between text-[13.5px]">
                <span className="text-[#423e3a]">驱动主体</span>
                <strong className="font-bold text-[#1b3b82]">靠系统</strong>
              </div>
            </div>
          </div>

          {/* 下半区：单一阈值锚点 + 两项终局变更（暖石底带承接切换门槛） */}
          <div className="bg-[#efece4] px-6 py-6 sm:px-7 grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-10 items-start border-b border-[#d9d2c5]">
            {/* 左列：核心切换门槛 */}
            <div className="lg:col-span-4 space-y-2.5 lg:pr-6 lg:border-r lg:border-[#d9d2c5]">
              <div className="text-[13.5px] font-semibold text-[#423e3a]">
                切换门槛 · 阶段 02 → 03
              </div>
              <div className="text-[40px] sm:text-[44px] font-bold text-[#1b3b82] leading-none tracking-tight">
                ≥ 70%
              </div>
              <div className="text-[15px] font-bold text-[#141413] pt-0.5">
                违规确认准确率
              </div>
              <p className="text-[14px] text-[#423e3a] leading-[1.65]">
                持续校准复审命中质量；指标稳定达标后，切换至系统前置拦截。
              </p>
            </div>

            {/* 右列：达标后的两项变化 */}
            <div className="lg:col-span-8 divide-y divide-[#d9d2c5]">
              <div className="pb-5 grid grid-cols-1 sm:grid-cols-[112px_minmax(0,1fr)] gap-2 sm:gap-6 items-baseline">
                <div className="flex items-baseline gap-2">
                  <span className="text-[13.5px] font-bold text-[#1b3b82]">01</span>
                  <span className="text-[15.5px] font-bold text-[#141413]">流程调整</span>
                </div>
                <div className="space-y-1">
                  <div className="text-[15px] font-semibold text-[#1b3b82]">
                    不再转入人工复审，直接强制挂起
                  </div>
                  <p className="text-[14.5px] text-[#292524] leading-[1.7]">
                    同类命中订单由系统直接挂起处置，减少重复人工复核。
                  </p>
                </div>
              </div>

              <div className="pt-5 grid grid-cols-1 sm:grid-cols-[112px_minmax(0,1fr)] gap-2 sm:gap-6 items-baseline">
                <div className="flex items-baseline gap-2">
                  <span className="text-[13.5px] font-bold text-[#0f766e]">02</span>
                  <span className="text-[15.5px] font-bold text-[#141413]">质检升级</span>
                </div>
                <div className="space-y-1">
                  <div className="text-[15px] font-semibold text-[#0f766e]">
                    由人工抽样转为系统自动全量质检
                  </div>
                  <p className="text-[14.5px] text-[#292524] leading-[1.7]">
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
