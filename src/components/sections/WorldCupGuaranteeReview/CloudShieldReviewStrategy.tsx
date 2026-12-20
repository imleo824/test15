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
    subtitle: "止损 · 盯住大额赔付",
    basis:
      "初审通过后，系统判定为「高风险」且「盈利多或红利高」的订单，自动转入复审列表。",
    goal:
      "二次审核通过后方可进入财务出款；如发现异常则[[挂起订单，交由二审进一步处理]]。",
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
          summary: "过去[[没有复审环节]]，初审通过即直接进入财务出款，[[异常只能等钱放出去后再追查]]。",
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
            { label: "少抽单也能拦住", text: "26 Q4 复审占比只有 [[3.2%]]，高危拦截挽损率 [[18.6%]]，不拖慢整体出款。" },
            { label: "结果记入考核", text: "复审驳回直接在放款前截住，结果同步进质检考核和每周 [[500+]] 样本复盘。" },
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
            核心变化：放款前直接拦下，而不是放完再追责
          </span>
        </div>

        <div className="bg-[#efece4]/80 px-5 py-5 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
          <div className="lg:col-span-6 space-y-2">
            <div className="text-[13.5px] font-semibold text-[#423e3a]">
              风控动作提前 · 放款前拦下
            </div>
            <div className="flex flex-wrap items-center gap-x-3.5 gap-y-1.5">
              <span className="text-[15.5px] font-medium text-[#4f4a45] line-through decoration-[#4f4a45]/75">
                钱出去了再追责
              </span>
              <span className="text-[14px] font-bold text-[#1b3b82]">➔</span>
              <strong className="text-[22px] sm:text-[24px] font-bold text-[#1b3b82] leading-tight tracking-tight">
                放款前直接减少损失
              </strong>
            </div>
          </div>

          <p className="lg:col-span-6 text-[15px] text-[#292524] leading-[1.7] lg:pl-4">
            {highlightNumbers(
              "把处理时机从「出款后追责」提前到[[「放款前拦截」]]，在 [[03 初审]]通过、钱还没打出去之前先把异常单拦下。"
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
            双维策略筛单 · 没有固定「必复」，全靠策略动态控制
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {triggerTracks.map((track) => (
            <div
              key={track.index}
              className="bg-[#efece4]/70 px-5 py-5 flex flex-col gap-3.5"
            >
              <div className="flex flex-wrap items-baseline gap-2">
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
            {highlightNumbers("承接 03 初审通过 ➔ 复审策略网关 ➔ 双人交叉核验（Q4 复审触发占比 [[3.2%]]，高危拦截挽损率 [[18.6%]]）")}
          </span>
        </div>

        <div className="bg-[#efece4]/60 px-4 py-5 sm:px-6">
          {/* 桌面端极简清晰流程图 */}
          <div className="hidden lg:block">
            <svg
              viewBox="0 0 1120 148"
              className="w-full h-auto select-none block"
              role="img"
              aria-label="复审流程图：03 初审通过进入复审策略网关，未命中策略的绝大多数订单无需复审直接放行出款；极低比例命中策略后进入 04 复审由不同人员交叉核验，确认无误放行出款，驳回则在放款前直接降损并留痕联动质检与复盘"
            >
              {/* 03 初审通过 */}
              <rect x="12" y="46" width="136" height="58" fill="#faf9f6" stroke="#d9d2c5" strokeWidth="1" />
              <line x1="12" y1="46" x2="148" y2="46" stroke="#141413" strokeWidth="2" />
              <text x="80" y="72" textAnchor="middle" fill="#141413" fontSize="15" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                03 初审通过
              </text>
              <text x="80" y="92" textAnchor="middle" fill="#423e3a" fontSize="13" fontFamily="var(--font-sans, sans-serif)">
                初审单边放行
              </text>

              <line x1="148" y1="75" x2="196" y2="75" stroke="#423e3a" strokeWidth="1.25" />
              <polygon points="195,71.8 202,75 195,78.2" fill="#423e3a" />

              {/* 复审策略网关钻石 */}
              <polygon
                points="280,29 358,75 280,121 202,75"
                fill="#faf9f6"
                stroke="#1b3b82"
                strokeWidth="1.6"
              />
              <text x="280" y="70" textAnchor="middle" fill="#1b3b82" fontSize="14.5" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                复审策略网关
              </text>
              <text x="280" y="90" textAnchor="middle" fill="#423e3a" fontSize="12.5" fontFamily="var(--font-sans, sans-serif)">
                双维策略动态判
              </text>

              {/* 上支路：未命中策略 -> 直接放行 */}
              <path d="M 280 29 V 18 H 952" fill="none" stroke="#4f4a45" strokeWidth="1.2" />
              <polygon points="951,14.8 958,18 951,21.2" fill="#4f4a45" />
              <rect x="306" y="7" width="272" height="20" fill="#faf9f6" />
              <text x="312" y="21" textAnchor="start" fill="#292524" fontSize="13.5" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">
                未命中策略（绝大多数）· 无需复审直放
              </text>

              {/* 主干：极低比例命中策略 -> 04 复审 */}
              <line x1="358" y1="75" x2="438" y2="75" stroke="#1b3b82" strokeWidth="1.4" />
              <polygon points="437,71.8 444,75 437,78.2" fill="#1b3b82" />
              <text x="398" y="65" textAnchor="middle" fill="#1b3b82" fontSize="13" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                极低比例触发
              </text>

              {/* 04 复审后台工单交叉核验 */}
              <rect x="444" y="37" width="246" height="76" fill="#efece4" stroke="#1b3b82" strokeWidth="1.4" />
              <line x1="444" y1="37" x2="690" y2="37" stroke="#1b3b82" strokeWidth="2.5" />
              <text x="567" y="60" textAnchor="middle" fill="#1b3b82" fontSize="13.5" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                04 复审 · 后台工单核验
              </text>
              <text x="567" y="81" textAnchor="middle" fill="#141413" fontSize="15" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                初审人 ≠ 复审人
              </text>
              <text x="567" y="100" textAnchor="middle" fill="#423e3a" fontSize="13" fontFamily="var(--font-sans, sans-serif)">
                全程留痕不可篡改
              </text>

              {/* 04 复审分支 -> 通过 / 拦截 */}
              <path d="M 690 58 H 752 V 30 H 952" fill="none" stroke="#1b3b82" strokeWidth="1.25" />
              <polygon points="951,26.8 958,30 951,33.2" fill="#1b3b82" />
              <text x="768" y="23" textAnchor="start" fill="#1b3b82" fontSize="13.5" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                确认无误 ➔ 放行出款（进 05 巡检）
              </text>

              <path d="M 690 92 H 752 V 120 H 952" fill="none" stroke="#141413" strokeWidth="1.4" />
              <polygon points="951,116.8 958,120 951,123.2" fill="#141413" />
              <text x="768" y="113" textAnchor="start" fill="#141413" fontSize="13.5" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                复审驳回 ➔ 出款前截停 + 联动复盘
              </text>

              {/* 右侧终局节点 */}
              <rect x="958" y="10" width="148" height="42" fill="#faf9f6" stroke="#141413" strokeWidth="1.4" />
              <text x="1032" y="36" textAnchor="middle" fill="#141413" fontSize="14.5" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                通过出款
              </text>

              <rect x="958" y="98" width="148" height="42" fill="#141413" />
              <text x="1032" y="124" textAnchor="middle" fill="#faf9f6" fontSize="14" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                放款前截停 · 降损
              </text>
            </svg>
          </div>

          {/* 移动端极简步骤条 */}
          <div className="lg:hidden grid grid-cols-1 sm:grid-cols-3 gap-3 text-[14.5px]">
            <div className="bg-[#faf9f6] p-4 space-y-1">
              <div className="font-bold text-[#141413]">03 初审通过 ➔ 策略网关</div>
              <div className="text-[#423e3a]">绝大多数无需复审直放；仅极低比例触发 04 复审。</div>
            </div>
            <div className="bg-[#faf9f6] p-4 space-y-1">
              <div className="font-bold text-[#1b3b82]">04 复审 · 双人背靠背</div>
              <div className="text-[#423e3a]">初审人 ≠ 复审人，后台工单 100% 留痕核验。</div>
            </div>
            <div className="bg-[#faf9f6] p-4 space-y-1">
              <div className="font-bold text-[#141413]">终局 · 放行或截停降损</div>
              <div className="text-[#423e3a]">确认无误出款；驳回则在放款前直接降损并联动复盘。</div>
            </div>
          </div>
        </div>
      </div>

      {/* 04 · 终极目标 */}
      <div className="space-y-3.5 tabular-nums">
        <div className="flex flex-wrap items-baseline justify-between gap-2 pb-1">
          <div className="flex items-baseline gap-2.5">
            <span className="text-[14px] font-bold text-[#1b3b82]">04</span>
            <h4 className="text-[18px] sm:text-[19px] font-bold text-[#141413]">终极目标</h4>
          </div>
          <span className="text-[14px] text-[#423e3a]">
            长期方向：从「人工复审」升级为「系统自动质检」
          </span>
        </div>

        <div className="bg-[#efece4]/80 px-5 py-5 sm:px-6 space-y-5">
          {/* 演进过程：事后质检 → 事前复审 → 事前拦截 */}
          <div className="space-y-2.5">
            <div className="text-[13.5px] font-semibold text-[#423e3a]">
              演进过程（从靠人兜底到靠系统拦截）
            </div>
            <div className="grid grid-cols-1 md:grid-cols-[1fr_auto_1fr_auto_1fr] items-stretch gap-2.5 sm:gap-3">
              <div className="bg-[#faf9f6] border-t-2 border-[#8a8275] p-4 flex flex-col gap-1.5">
                <div className="flex items-baseline justify-between gap-2">
                  <span className="text-[13px] font-semibold text-[#4f4a45]">阶段 01 · 过去</span>
                  <span className="text-[13px] font-semibold text-[#4f4a45]">靠人</span>
                </div>
                <div className="text-[17px] font-bold text-[#423e3a]">事后质检</div>
                <div className="text-[14px] text-[#4f4a45]">已经损失，放款后再追查</div>
              </div>

              <div className="flex items-center justify-center text-[#4f4a45] font-bold text-[18px] py-0.5 md:py-0" aria-hidden="true">
                <span className="md:hidden">↓</span>
                <span className="hidden md:inline">→</span>
              </div>

              <div className="bg-[#faf9f6] border-t-2 border-[#0f766e] p-4 flex flex-col gap-1.5">
                <div className="flex items-baseline justify-between gap-2">
                  <span className="text-[13px] font-semibold text-[#0f766e]">阶段 02 · 当前</span>
                  <span className="text-[13px] font-semibold text-[#0f766e]">靠人</span>
                </div>
                <div className="text-[17px] font-bold text-[#141413]">事前复审</div>
                <div className="text-[14px] text-[#292524]">降低损失，人工放款前兜底</div>
              </div>

              <div className="flex items-center justify-center text-[#1b3b82] font-bold text-[18px] py-0.5 md:py-0" aria-hidden="true">
                <span className="md:hidden">↓</span>
                <span className="hidden md:inline">→</span>
              </div>

              <div className="bg-[#faf9f6] border-t-2 border-[#1b3b82] p-4 flex flex-col gap-1.5">
                <div className="flex items-baseline justify-between gap-2">
                  <span className="text-[13px] font-semibold text-[#1b3b82]">阶段 03 · 终极目标</span>
                  <span className="text-[13px] font-bold text-[#1b3b82]">靠系统</span>
                </div>
                <div className="text-[17px] font-bold text-[#1b3b82]">事前拦截</div>
                <div className="text-[14px] text-[#141413] font-medium">降低损失，命中直接强制挂起</div>
              </div>
            </div>
          </div>

          <div className="pt-4 border-t border-[#d9d2c5] grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
            <div className="lg:col-span-6 space-y-2">
              <div className="text-[13.5px] font-semibold text-[#423e3a]">
                长期演进 · 命中即直接挂起
              </div>
              <div className="flex flex-wrap items-center gap-x-3.5 gap-y-1.5">
                <span className="text-[15.5px] font-medium text-[#4f4a45] line-through decoration-[#4f4a45]/75">
                  转入人工复审再确认
                </span>
                <span className="text-[14px] font-bold text-[#1b3b82]">➔</span>
                <strong className="text-[20px] sm:text-[22px] font-bold text-[#1b3b82] leading-tight tracking-tight">
                  实锤 ≥ 70% 直接强制挂起
                </strong>
              </div>
            </div>

            <p className="lg:col-span-6 text-[15px] text-[#292524] leading-[1.7] lg:pl-4">
              {highlightNumbers(
                "当前转到复审的单子，实锤有问题的准确率要逐步提升；直到达到 [[70% 以上]] 后，这类单子不再进入复审，直接由系统[[强制挂起处理]]。"
              )}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-stretch">
            <div className="bg-[#faf9f6] border-t-2 border-[#1b3b82] p-4 sm:p-5 flex flex-col gap-2">
              <div className="text-[14px] font-bold text-[#1b3b82]">
                01 · 流程跃迁（不再绕道复审）
              </div>
              <p className="text-[14.5px] text-[#292524] leading-[1.7]">
                {highlightNumbers(
                  "现阶段命中策略的单子先转人工复审兜底；当实锤问题准确率稳在 [[70% 以上]]，同类单子直接强制挂起处置，减少重复人工复核。"
                )}
              </p>
            </div>

            <div className="bg-[#faf9f6] border-t-2 border-[#0f766e] p-4 sm:p-5 flex flex-col gap-2">
              <div className="text-[14px] font-bold text-[#0f766e]">
                02 · 本质升级（系统自动全量质检）
              </div>
              <p className="text-[14.5px] text-[#292524] leading-[1.7]">
                {highlightNumbers(
                  "本质是把人审质检升级为[[系统自动质检]]：系统按既定规则运行，[[可减少人工状态波动并覆盖全量订单]]，但前提仍是规则本身准确、无重大盲区。"
                )}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
