import React from "react";
import { ReportSubsectionHeader, ReportTableFrame } from "../../ReportSections";
import { highlightNumbers } from "./utils";

interface ReviewTriggerTrack {
  index: string;
  title: string;
  thresholdNote: string;
  logic: string;
  outcome: string;
}

interface ReviewControlItem {
  dimension: string;
  before: string;
  now: string;
}

const triggerTracks: ReviewTriggerTrack[] = [
  {
    index: "01",
    title: "高危大额必复（刚性强制）",
    thresholdNote: "大额/高危阈值【待补充】",
    logic:
      "初审结论为「通过」，但订单命中高风险等级、大额出款、代理高敏佣金或体育/电竞异常赢利等刚性标签时，网关自动拦截并强制转入 04 复审。",
    outcome: "流向高阶风控或体育二审组（10 人梯队）进行独立二次核验。",
  },
  {
    index: "02",
    title: "特征异动触发（偏差兜底）",
    thresholdNote: "偏离度参数【待补充】",
    logic:
      "初审放行结果与云盾风险评分或历史行为基线明显背离，或出现审单耗时过短、同账号短时连续通过等异常操作特征时，自动截留补审。",
    outcome: "及时兜住单点误判、疲劳漏放或潜在人情放水。",
  },
  {
    index: "03",
    title: "动态随机抽检（常态巡检）",
    thresholdNote: "各档抽检率【待补充】",
    logic:
      "对未触发强制规则的常规初审通过单，按班组历史质检差错率、时段流量与新规则灰度状态动态设定抽检池比例，随机抽入复审工单。",
    outcome: "保持一线全天候敬畏感，同时为每周 500+ 复盘样本提供实盘对照。",
  },
];

const reviewControlRows: ReviewControlItem[] = [
  {
    dimension: "触发与流转方式",
    before: "依赖群内人工“喊单复审”或主管临时经验抽查，易遗漏且无统一触发标准。",
    now: "初审通过必经[[复审策略网关]]自动判定，命中规则或落入抽检池 [[100%]] 自动转入后台 [[04 复审]]工单队列。",
  },
  {
    dimension: "人员回避与权限",
    before: "同班组内部可私下沟通代审，缺少强隔离限制与独立复核机制。",
    now: "强制执行[[初审人 ≠ 复审人]]跨人交叉核验（高敏资料及禁用需 2–3 人审批），屏蔽人情通气。",
  },
  {
    dimension: "工单留痕与追责",
    before: "线下聊天确认意见碎片化，事后发生风险赔付难追溯责任节点与依据。",
    now: "复审依据、驳回理由与最终结论 [[100%]] 后台工单不可篡改留痕；错放/驳回同步回写质检考核与 [[06 复盘]]迭代池。",
  },
];

export const CloudShieldReviewStrategy: React.FC = () => {
  return (
    <section id="section-4.2.3" className="scroll-mt-6 report-module-stack">
      <ReportSubsectionHeader
        title="4.2.3 云盾体系：复审策略"
        rightContent="初审后网关筛滤 · 跨人交叉 · 100% 工单留痕"
      />

      <div className="report-thesis-rule">
        {highlightNumbers(
          "初审“通过”并非放款终点——所有初审放行单均须经[[复审策略网关]]按「高危必复 + 异动兜底 + 动态抽检」三轨二次筛滤并强制迁入 [[100% 留痕]]后台工单交叉核验，彻底堵死群内喊单复审与单人误放盲区。"
        )}
      </div>

      {/* 复审策略网关分流示意（紧凑编辑式决策图） */}
      <div className="bg-[#f3f1ec]/65 border-t-[1.5px] border-t-[#141413] border-b border-b-[#e5e2da] p-5 sm:p-6 space-y-5">
        <div className="flex flex-wrap items-baseline justify-between gap-2 pb-3 border-b border-[#e5e2da]">
          <span className="text-sm font-bold text-[#141413]">
            初审后复审策略判定与闭环机制
          </span>
          <span className="text-xs text-[#57534e] tabular-nums">
            {highlightNumbers("承接 4.1 流程节点：03 初审通过 ➔ 复审策略网关 ➔ 04 复审 · 挽损拦截率【待补充】")}
          </span>
        </div>

        {/* 桌面端紧凑决策示意图 */}
        <div className="hidden lg:block">
          <svg
            viewBox="0 0 1120 156"
            className="w-full h-auto select-none block"
            role="img"
            aria-label="复审策略网关流程图：03 初审通过进入复审策略网关，未命中则无需复审直接放行出款；命中高危大额必复、特征异动或动态随机抽检则转入 04 复审后台工单交叉核验，复审通过放行、复审拒绝拦截，同时驳回与误放结果联动质检考核及 06 复盘校准"
          >
            {/* 03 初审通过 */}
            <rect x="12" y="48" width="142" height="64" fill="#faf9f6" stroke="#cfcbc2" strokeWidth="1" />
            <line x1="12" y1="48" x2="154" y2="48" stroke="#141413" strokeWidth="2" />
            <text x="83" y="76" textAnchor="middle" fill="#141413" fontSize="14" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
              03 初审通过
            </text>
            <text x="83" y="96" textAnchor="middle" fill="#57534e" fontSize="11.5" fontFamily="var(--font-sans, sans-serif)">
              初审人单边结论
            </text>

            <line x1="154" y1="80" x2="202" y2="80" stroke="#57534e" strokeWidth="1.25" />
            <polygon points="201,76.8 208,80 201,83.2" fill="#57534e" />

            {/* 复审策略网关钻石 */}
            <polygon
              points="286,34 364,80 286,126 208,80"
              fill="#faf9f6"
              stroke="#1b3b82"
              strokeWidth="1.6"
            />
            <text x="286" y="76" textAnchor="middle" fill="#1b3b82" fontSize="13.5" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
              复审策略网关
            </text>
            <text x="286" y="95" textAnchor="middle" fill="#57534e" fontSize="11" fontFamily="var(--font-sans, sans-serif)">
              三轨命中判定
            </text>

            {/* 上支路：无需复审 -> 直接放行 */}
            <path d="M 286 34 V 18 H 952" fill="none" stroke="#57534e" strokeWidth="1.2" />
            <polygon points="951,14.8 958,18 951,21.2" fill="#57534e" />
            <rect x="310" y="7" width="184" height="20" fill="#f3f1ec" />
            <text x="316" y="21" textAnchor="start" fill="#292524" fontSize="12" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">
              未命中强制与抽检 ➔ 无需复审
            </text>

            {/* 主干：命中三轨 -> 04 复审 */}
            <line x1="364" y1="80" x2="438" y2="80" stroke="#1b3b82" strokeWidth="1.35" />
            <polygon points="437,76.8 444,80 437,83.2" fill="#1b3b82" />
            <text x="401" y="70" textAnchor="middle" fill="#1b3b82" fontSize="11.5" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
              转复审
            </text>

            {/* 04 复审后台工单交叉核验 */}
            <rect x="444" y="40" width="246" height="80" fill="#faf9f6" stroke="#1b3b82" strokeWidth="1.5" />
            <line x1="444" y1="40" x2="690" y2="40" stroke="#1b3b82" strokeWidth="3" />
            <text x="567" y="65" textAnchor="middle" fill="#1b3b82" fontSize="12.5" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
              04 复审 · 后台工单交叉核验
            </text>
            <text x="567" y="87" textAnchor="middle" fill="#141413" fontSize="14.5" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
              初审人 ≠ 复审人（双人背靠背）
            </text>
            <text x="567" y="107" textAnchor="middle" fill="#57534e" fontSize="11.5" fontFamily="var(--font-sans, sans-serif)">
              100% 工单留痕 · 高阶/二审独立定责
            </text>

            {/* 04 复审分支 -> 通过 / 拒绝 */}
            <path d="M 690 62 H 752 V 32 H 952" fill="none" stroke="#1b3b82" strokeWidth="1.25" />
            <polygon points="951,28.8 958,32 951,35.2" fill="#1b3b82" />
            <text x="772" y="25" textAnchor="start" fill="#1b3b82" fontSize="12" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
              复审确认无误 ➔ 放行出款（进 05 违规巡检）
            </text>

            <path d="M 690 98 H 752 V 126 H 952" fill="none" stroke="#141413" strokeWidth="1.35" />
            <polygon points="951,122.8 958,126 951,129.2" fill="#141413" />
            <text x="772" y="118" textAnchor="start" fill="#141413" fontSize="12" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
              复审驳回拦截 ➔ 拒绝出款 + 记档质检/复盘
            </text>

            {/* 右侧终局节点 */}
            <rect x="958" y="8" width="148" height="44" fill="#faf9f6" stroke="#141413" strokeWidth="1.4" />
            <text x="1032" y="35" textAnchor="middle" fill="#141413" fontSize="14" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
              通过出款
            </text>

            <rect x="958" y="102" width="148" height="44" fill="#141413" />
            <text x="1032" y="129" textAnchor="middle" fill="#faf9f6" fontSize="14" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
              拦截止损 · 闭环追责
            </text>
          </svg>
        </div>

        {/* 三轨触发机制 */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 tabular-nums">
          {triggerTracks.map((track) => (
            <div key={track.index} className="bg-[#faf9f6] border-t-2 border-t-[#1b3b82] px-4 py-4 flex flex-col justify-between gap-3">
              <div className="space-y-2">
                <div className="flex flex-wrap items-baseline justify-between gap-2 pb-1.5 border-b border-[#e5e2da]">
                  <div className="text-[15px] font-bold text-[#141413]">
                    <span className="text-[#1b3b82] text-xs font-semibold mr-1.5">{track.index}</span>
                    {track.title}
                  </div>
                </div>
                <div className="text-xs font-medium text-[#9a3412]">
                  {track.thresholdNote}
                </div>
                <p className="text-[13.5px] text-[#292524] leading-[1.65]">
                  {highlightNumbers(track.logic)}
                </p>
              </div>
              <div className="pt-2 border-t border-[#f0ede6] text-xs font-medium text-[#57534e]">
                去向：{highlightNumbers(track.outcome)}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 复审机制治理对比 */}
      <ReportTableFrame>
        <table className="report-standard-table report-standard-table--compact w-full text-left border-collapse min-w-[700px]">
          <thead>
            <tr>
              <th className="w-[18%]">管控环节</th>
              <th className="w-[36%]">原来做法</th>
              <th className="w-[46%]">现在复审策略机制</th>
            </tr>
          </thead>
          <tbody className="tabular-nums text-[13.5px]">
            {reviewControlRows.map((row) => (
              <tr key={row.dimension}>
                <td className="font-bold text-[#141413] align-top whitespace-nowrap">
                  {row.dimension}
                </td>
                <td className="text-[#57534e] align-top leading-snug">
                  {row.before}
                </td>
                <td className="text-[#141413] align-top leading-snug">
                  {highlightNumbers(row.now)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </ReportTableFrame>
    </section>
  );
};
