import React from "react";
import { ReportSectionHeader, SectionTrail } from "../../ReportSections";
import { SectionNarrativeTriad } from "./ChapterStructuredIntro";
import { highlightNumbers, CLOUD_SHIELD_NODES } from "./utils";

interface ReviewTriggerTrack {
  index: string;
  title: string;
  subtitle: string;
  thresholdNote?: string;
  basis: string;
  goal: string;
}

const triggerTracks: ReviewTriggerTrack[] = [
  {
    index: "01",
    title: "高危风险订单",
    subtitle: "盯住大额潜在赔付",
    basis:
      "按风险等级、大额出款、代理高敏佣金和体育/电竞异常盈利等因子组合动态触发。",
    goal:
      "派给高阶风控或体育二审组（[[10 人]]）交叉核验，在钱放出去前直接拦下大额损失。",
  },
  {
    index: "02",
    title: "潜在初审不规范订单",
    subtitle: "纠偏误判与草率放行",
    basis:
      "初审结论明显背离云盾算分、审单过快、短时连过或班组差错波动时，叠加动态抽检触发。",
    goal:
      "兜住单点误判、疲劳漏放或人情通气，结果同时记入质检考核与每周 [[500+]] 样本复盘。",
  },
];

export const CloudShieldReviewStrategy: React.FC = () => {
  return (
    <section id="section-2.5" className="scroll-mt-6 report-module-stack">
      <ReportSectionHeader
        title="2.5 云盾体系：人工复审"
        rightContent={<SectionTrail nodes={CLOUD_SHIELD_NODES} currentIndex={4} />}
      />

      <SectionNarrativeTriad
        problems={{
          tag: "事后追责滞后",
          summary: "过往仅靠群内临时喊人或经验抽查，缺乏放款前独立复核，风险往往出款后才暴露。",
          points: [
            { label: "损失已造成", text: "仅靠出款后定责无法追回资金，大额高危单缺乏放款前最后一道闸门。" },
            { label: "复核无留痕", text: "群聊喊审难追溯复审依据，易出现初审草率放行、疲劳漏判或人情通气。" },
          ],
        }}
        strategies={{
          tag: "双维策略 · 放前止损",
          summary: "取消固定“必复”，由系统双维策略动态筛单触发独立工单交叉复审，直接放款前止损。",
          points: [
            { label: "双轨动态触发", text: "仅针对高危大额赔付单与初审疑似不规范单触发，全靠策略动态控比。" },
            { label: "背靠背留痕", text: "强制「初审人 ≠ 复审人」，派高阶风控/体育二审组([[10 人]]) [[100%]] 工单核验。" },
          ],
        }}
        outcomes={{
          tag: "3.2% 触发 · 18.6% 挽损",
          summary: "以极低额外审单比例守住资金出款前最后防线，实现事前直接止损并反哺质检复盘。",
          points: [
            { label: "低扰动高止损", text: "Q4 复审触发占比仅 [[3.2%]]，高危拦截挽损率达 [[18.6%]]，不拖慢大盘时效。" },
            { label: "闭环纠偏考核", text: "复审驳回直接放款前截停降损，结果同步记入质检考核与每周 [[500+]] 样本复盘。" },
          ],
        }}
      />

      {/* 01 · 为什么增加复审 */}
      <div className="space-y-3.5 tabular-nums">
        <div className="flex flex-wrap items-baseline justify-between gap-2 pb-2 border-b-[1.5px] border-[#141413]">
          <div className="flex items-baseline gap-2.5">
            <span className="text-xs font-bold text-[#1b3b82]">01</span>
            <h4 className="text-[15px] font-bold text-[#141413]">为什么增加复审</h4>
          </div>
          <span className="text-xs text-[#57534e]">
            核心定位升级：事前直接止损，而非事后追责
          </span>
        </div>

        <div className="bg-[#f3f1ec]/80 border-t-[2.5px] border-t-[#141413] px-5 py-5 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
          <div className="lg:col-span-6 space-y-2">
            <div className="text-xs font-semibold text-[#57534e]">
              核心防线升级 · 事前直接止损
            </div>
            <div className="flex flex-wrap items-center gap-x-3.5 gap-y-1.5">
              <span className="text-[15px] font-medium text-[#78716c] line-through decoration-[#a8a29e]">
                已损失后定责（事后追责）
              </span>
              <span className="text-xs font-bold text-[#1b3b82]">➔</span>
              <strong className="text-[22px] sm:text-[24px] font-bold text-[#1b3b82] leading-tight tracking-tight">
                放款前直接降低损失
              </strong>
            </div>
          </div>

          <p className="lg:col-span-6 text-[13.5px] text-[#292524] leading-[1.68] lg:pl-5 lg:border-l lg:border-[#e2ded5]">
            {highlightNumbers(
              "把风险处置从「出款后追责」前移到「放款前止损」，在 [[03 初审]]放行后、资金出款前直接拦下异常单。"
            )}
          </p>
        </div>
      </div>

      {/* 02 · 哪些订单可能进入复审 */}
      <div className="space-y-3.5 tabular-nums">
        <div className="flex flex-wrap items-baseline justify-between gap-2 pb-2 border-b-[1.5px] border-[#141413]">
          <div className="flex items-baseline gap-2.5">
            <span className="text-xs font-bold text-[#1b3b82]">02</span>
            <h4 className="text-[15px] font-bold text-[#141413]">哪些订单被复审</h4>
          </div>
          <span className="text-xs font-medium text-[#1b3b82]">
            双维策略筛单 · 没有固定“必复”，全靠策略动态控制
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {triggerTracks.map((track) => (
            <div
              key={track.index}
              className="bg-[#f3f1ec]/55 border-t-[2px] border-t-[#1b3b82] border-b border-b-[#e5e2da] px-5 py-4 flex flex-col justify-between gap-3.5"
            >
              <div className="flex flex-wrap items-baseline justify-between gap-2 pb-2.5 border-b border-[#e2ded5]">
                <div className="flex items-baseline gap-2">
                  <span className="text-xs font-bold text-[#1b3b82]">{track.index}</span>
                  <span className="text-[16px] font-bold text-[#141413]">{track.title}</span>
                  <span className="text-xs text-[#57534e]">· {track.subtitle}</span>
                </div>
                <span className="text-xs font-medium text-[#9a3412]">
                  {track.thresholdNote}
                </span>
              </div>

              <div className="space-y-2.5 text-[13px] leading-[1.65]">
                <div className="grid grid-cols-[64px_minmax(0,1fr)] gap-2 items-baseline">
                  <span className="text-xs font-semibold text-[#78716c]">触发依据</span>
                  <p className="text-[#292524]">{highlightNumbers(track.basis)}</p>
                </div>
                <div className="grid grid-cols-[64px_minmax(0,1fr)] gap-2 items-baseline">
                  <span className="text-xs font-semibold text-[#1b3b82]">拦截去向</span>
                  <p className="text-[#141413] font-medium">{highlightNumbers(track.goal)}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 03 · 复审流程 */}
      <div className="space-y-3.5 tabular-nums">
        <div className="flex flex-wrap items-baseline justify-between gap-2 pb-2 border-b-[1.5px] border-[#141413]">
          <div className="flex items-baseline gap-2.5">
            <span className="text-xs font-bold text-[#1b3b82]">03</span>
            <h4 className="text-[15px] font-bold text-[#141413]">复审流程</h4>
          </div>
          <span className="text-xs text-[#57534e]">
            {highlightNumbers("承接 03 初审通过 ➔ 复审策略网关 ➔ 双人交叉核验（Q4 复审触发占比 [[3.2%]]，高危拦截挽损率 [[18.6%]]）")}
          </span>
        </div>

        <div className="bg-[#faf9f6] border border-[#e5e2da] px-4 py-4 sm:px-5">
          {/* 桌面端极简清晰流程图 */}
          <div className="hidden lg:block">
            <svg
              viewBox="0 0 1120 148"
              className="w-full h-auto select-none block"
              role="img"
              aria-label="复审流程图：03 初审通过进入复审策略网关，未命中策略的绝大多数订单无需复审直接放行出款；极低比例命中策略后进入 04 复审由不同人员交叉核验，确认无误放行出款，驳回则在放款前直接降损并留痕联动质检与复盘"
            >
              {/* 03 初审通过 */}
              <rect x="12" y="46" width="136" height="58" fill="#faf9f6" stroke="#cfcbc2" strokeWidth="1" />
              <line x1="12" y1="46" x2="148" y2="46" stroke="#141413" strokeWidth="2" />
              <text x="80" y="72" textAnchor="middle" fill="#141413" fontSize="14" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                03 初审通过
              </text>
              <text x="80" y="92" textAnchor="middle" fill="#57534e" fontSize="11.5" fontFamily="var(--font-sans, sans-serif)">
                初审单边放行
              </text>

              <line x1="148" y1="75" x2="196" y2="75" stroke="#57534e" strokeWidth="1.25" />
              <polygon points="195,71.8 202,75 195,78.2" fill="#57534e" />

              {/* 复审策略网关钻石 */}
              <polygon
                points="280,29 358,75 280,121 202,75"
                fill="#faf9f6"
                stroke="#1b3b82"
                strokeWidth="1.6"
              />
              <text x="280" y="71" textAnchor="middle" fill="#1b3b82" fontSize="13.5" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                复审策略网关
              </text>
              <text x="280" y="90" textAnchor="middle" fill="#57534e" fontSize="11" fontFamily="var(--font-sans, sans-serif)">
                双维策略动态判
              </text>

              {/* 上支路：未命中策略 -> 直接放行 */}
              <path d="M 280 29 V 18 H 952" fill="none" stroke="#78716c" strokeWidth="1.2" />
              <polygon points="951,14.8 958,18 951,21.2" fill="#78716c" />
              <rect x="306" y="7" width="236" height="20" fill="#faf9f6" />
              <text x="312" y="21" textAnchor="start" fill="#292524" fontSize="12" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">
                未命中策略（绝大多数）· 无需复审直放
              </text>

              {/* 主干：极低比例命中策略 -> 04 复审 */}
              <line x1="358" y1="75" x2="438" y2="75" stroke="#1b3b82" strokeWidth="1.4" />
              <polygon points="437,71.8 444,75 437,78.2" fill="#1b3b82" />
              <text x="398" y="65" textAnchor="middle" fill="#1b3b82" fontSize="11" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                极低比例触发
              </text>

              {/* 04 复审后台工单交叉核验 */}
              <rect x="444" y="37" width="246" height="76" fill="#f3f1ec" stroke="#1b3b82" strokeWidth="1.5" />
              <line x1="444" y1="37" x2="690" y2="37" stroke="#1b3b82" strokeWidth="3" />
              <text x="567" y="60" textAnchor="middle" fill="#1b3b82" fontSize="12" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                04 复审 · 后台工单核验
              </text>
              <text x="567" y="81" textAnchor="middle" fill="#141413" fontSize="14.5" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                初审人 ≠ 复审人
              </text>
              <text x="567" y="100" textAnchor="middle" fill="#57534e" fontSize="11.5" fontFamily="var(--font-sans, sans-serif)">
                全程留痕不可篡改
              </text>

              {/* 04 复审分支 -> 通过 / 拦截 */}
              <path d="M 690 58 H 752 V 30 H 952" fill="none" stroke="#1b3b82" strokeWidth="1.25" />
              <polygon points="951,26.8 958,30 951,33.2" fill="#1b3b82" />
              <text x="768" y="23" textAnchor="start" fill="#1b3b82" fontSize="12" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                确认无误 ➔ 放行出款（进 05 巡检）
              </text>

              <path d="M 690 92 H 752 V 120 H 952" fill="none" stroke="#141413" strokeWidth="1.4" />
              <polygon points="951,116.8 958,120 951,123.2" fill="#141413" />
              <text x="768" y="113" textAnchor="start" fill="#141413" fontSize="12" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                复审驳回 ➔ 出款前截停 + 联动复盘
              </text>

              {/* 右侧终局节点 */}
              <rect x="958" y="10" width="148" height="42" fill="#faf9f6" stroke="#141413" strokeWidth="1.4" />
              <text x="1032" y="36" textAnchor="middle" fill="#141413" fontSize="14" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                通过出款
              </text>

              <rect x="958" y="98" width="148" height="42" fill="#141413" />
              <text x="1032" y="124" textAnchor="middle" fill="#faf9f6" fontSize="13.5" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                放款前截停 · 降损
              </text>
            </svg>
          </div>

          {/* 移动端极简步骤条 */}
          <div className="lg:hidden grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
            <div className="bg-[#f3f1ec] p-3 space-y-1">
              <div className="font-bold text-[#141413]">03 初审通过 ➔ 策略网关</div>
              <div className="text-[#57534e]">绝大多数无需复审直放；仅极低比例触发 04 复审。</div>
            </div>
            <div className="bg-[#f3f1ec] p-3 space-y-1">
              <div className="font-bold text-[#1b3b82]">04 复审 · 双人背靠背</div>
              <div className="text-[#57534e]">初审人 ≠ 复审人，后台工单 100% 留痕核验。</div>
            </div>
            <div className="bg-[#f3f1ec] p-3 space-y-1">
              <div className="font-bold text-[#141413]">终局 · 放行或截停降损</div>
              <div className="text-[#57534e]">确认无误出款；驳回则在放款前直接降损并联动复盘。</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
