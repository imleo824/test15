import React from "react";
import { ReportSectionHeader, ReportTableFrame, SectionTrail } from "../../ReportSections";
import { SectionNarrativeTriad } from "./ChapterStructuredIntro";
import { highlightNumbers, CLOUD_SHIELD_NODES } from "./utils";

interface DispatchDimension {
  index: string;
  side: "订单侧" | "人员侧";
  name: string;
  weightNote: string;
  rule: string;
}

interface DispatchExampleRow {
  scene: string;
  orderInfo: string;
  reviewerA: string;
  reviewerB: string;
  dispatchedTo: string;
  rationale: string;
  emphasis?: boolean;
}

const dispatchDimensions: DispatchDimension[] = [
  {
    index: "01",
    side: "订单侧",
    name: "金额分层",
    weightNote: "权重占比 [[20%]]",
    rule: "按提款金额看可能赔付的大小，大额单自动配高权限风控，小额常规单进快速队列。",
  },
  {
    index: "02",
    side: "订单侧",
    name: "风险分档",
    weightNote: "权重占比 [[30%]]",
    rule: "按 02 算分和高危标签看排查难度，高危疑难单只派骨干组，不交给新手或低权限人员。",
  },
  {
    index: "03",
    side: "订单侧",
    name: "专长定向",
    weightNote: "体育/电竞 100% 专审",
    rule: "遇到体育、电竞盘口异动或代理线套利，直接派给对应专审组，减少外行误判和反复转单。",
  },
  {
    index: "04",
    side: "人员侧",
    name: "实时负载",
    weightNote: "单人在途上限 [[6 单]]（均值 ≤3 单）",
    rule: "实时看在岗人员手头压了多少单，避开忙不过来的人，保证全盘 10 分钟内审完。",
  },
  {
    index: "05",
    side: "人员侧",
    name: "人员历史绩效",
    weightNote: "准确率 [[70%]] × 时效 [[30%]]",
    rule: "结合历史准确率、挽损记录和审单速度；难单和高危单优先派给审得准、手头稳的人。",
  },
];

const dispatchExampleRows: DispatchExampleRow[] = [
  {
    scene: "例 1 · 大额体育高危",
    orderInfo: "金额 [[¥85,000]] · 风险 [[92 分]] · 体育滚球异动 + 关联账户",
    reviewerA: "A（体育骨干）：有专审认证，准确率 [[99.2%]]，在途 [[3 单]]",
    reviewerB: "B（常规全职）：无体育资质，准确率 [[94.5%]]，在途 [[0 单]]",
    dispatchedTo: "➔ 派给 A",
    rationale: "质量优先：B 虽然空闲但不懂体育且准度不够；A 懂体育、准确率最高且未满载，大额高危单必须给 A。",
    emphasis: true,
  },
  {
    scene: "例 2 · 小额常规复核",
    orderInfo: "金额 [[¥2,600]] · 风险 [[58 分]] · 常规设备变更（无高危）",
    reviewerA: "A（资深骨干）：准确率 [[99.2%]]，在途 [[4 单]]（偏忙）",
    reviewerB: "B（常规全职）：准确率 [[94.5%]] · 均单 [[3.1 分钟]]，在途 [[0 单]]",
    dispatchedTo: "➔ 派给 B",
    rationale: "效率优先：这单不难、B 完全能处理，直接派给空闲的 B 消化，免得把 A 塞满耽误高危单。",
  },
  {
    scene: "例 3 · 高危强关联骗分",
    orderInfo: "金额 [[¥42,000]] · 风险 [[88 分]] · 跨站强关联 + 疑似骗分",
    reviewerA: "C（绩优骨干）：准确率 [[98.8%]] · 挽损前 [[10%]]，在途 [[2 单]]",
    reviewerB: "D（新转正）：准确率 [[91.0%]] · 均单 [[6.5 分钟]]，在途 [[1 单]]",
    dispatchedTo: "➔ 派给 C",
    rationale: "绩效择优：强关联套利很隐蔽，D 历史差错偏高，系统按历史绩效直接派给更稳的 C。",
    emphasis: true,
  },
  {
    scene: "例 4 · 赛事波峰削峰",
    orderInfo: "金额 [[¥12,000]] · 风险 [[74 分]] · 电竞盘口异动（中度风险）",
    reviewerA: "E（体育专审）：准确率 [[98.5%]]，在途 [[6 单]]（临近上限）",
    reviewerB: "F（体育专审）：准确率 [[97.8%]]，在途 [[1 单]]（低负载）",
    dispatchedTo: "➔ 派给 F",
    rationale: "负载分流：E 和 F 能力差不多，系统绕开快满载的 E，派给手头只有 1 单的 F，守住 10 分钟内完结。",
  },
  {
    scene: "例 5 · 代理连续提款",
    orderInfo: "金额 [[¥28,000]] · 风险 [[82 分]] · 同代理 [[10 分钟]]内第 [[3]] 笔",
    reviewerA: "G（代理专岗）：刚审过该代理上一笔，准确率 [[98.0%]]，在途 [[1 单]]",
    reviewerB: "H（代理专岗）：绩效达标，准确率 [[97.6%]]，在途 [[2 单]]",
    dispatchedTo: "➔ 派给 H",
    rationale: "回避串通：G 虽然更闲，但刚审过同一个代理；系统跳过 G 派给 H，防止同人连审形成固定对接。",
  },
];

export const CloudShieldDispatchStrategy: React.FC = () => {
  return (
    <section id="section-2.3" className="scroll-mt-6 report-module-stack">
      <ReportSectionHeader
        title="2.3 云盾体系：系统派单"
        rightContent={<SectionTrail nodes={CLOUD_SHIELD_NODES} currentIndex={2} />}
      />

      <SectionNarrativeTriad
        problems={{
          tag: "平均分单失配",
          summary: "过去机械轮流平均分单且外包混审，不区分订单难度与审核员专长状态。",
          points: [
            { label: "人单错配", text: "新手或无资质人员接高危体育/关联单，易误判放行或反复转单。" },
            { label: "固定对接隐患", text: "代理或特定线别易形成固定审核对接，存在人情通气与廉洁风险。" },
          ],
        }}
        strategies={{
          tag: "五维匹配 · 随机隔离",
          summary: "废除轮流平摊，在派单瞬间按订单侧 3 维与人员侧 2 维即时匹配并在池内随机派发。",
          points: [
            { label: "五维即时算配", text: "按金额([[20%]])、风险([[30%]])、专长(体育电竞[[100%]]专审)及负载([[≤6单]])、绩效([[70%]]准×[[30%]]效)配人。" },
            { label: "防串通隔离", text: "清退 [[133 名]]外包，并在合格审核池内随机派单，自动回避同代理连审。" },
          ],
        }}
        outcomes={{
          tag: "质量与时效双保",
          summary: "高危疑难单稳派骨干专审，常规单由空闲全职快速消化，兼顾拦截精度与处理时效。",
          points: [
            { label: "高危精准承接", text: "高危与体育电竞 100% 匹配专审骨干，避免外行误放与跨站漏审。" },
            { label: "负载均衡可控", text: "在途均值稳控 [[≤3 单]]，支撑全盘高危人工审单时效稳在 [[10 分钟]]以内。" },
          ],
        }}
      />

      {/* 派单逻辑变化：通栏极简对照 */}
      <div className="bg-[#f3f1ec] border-t-[2px] border-t-[#141413] px-5 py-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-4 items-center tabular-nums">
        <div className="lg:col-span-6 space-y-1.5">
          <div className="text-xs font-bold tracking-wide text-[#57534e]">
            派单方式变化 · 从平均摊派到即时找对人
          </div>
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5">
            <span className="text-[15.5px] sm:text-[16.5px] font-semibold text-[#78716c]">
              机械轮流平均分单
            </span>
            <svg
              className="w-5 h-3 text-[#78716c] shrink-0"
              viewBox="0 0 24 12"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M1 6H22" />
              <path d="M17.5 1.5L22 6L17.5 10.5" />
            </svg>
            <strong className="text-[19px] sm:text-[21px] font-bold text-[#1b3b82] leading-tight">
              那一刻找最合适的人
            </strong>
          </div>
        </div>

        <p className="lg:col-span-6 text-[13px] text-[#292524] leading-[1.65] lg:pl-5 lg:border-l lg:border-[#e2ded5]">
          {highlightNumbers(
            "不再“谁闲就均摊给谁”（过去 [[133 名]]外包混审、盲目轮流经常派错人），而是在订单进队那一刻，挑出懂这单、手头不压单且历史准度高的人来接，并在合格池里随机派单防人情。"
          )}
        </p>
      </div>

      {/* 五维动态匹配核心因子（订单侧 3 维 + 人员侧 2 维） */}
      <div className="bg-[#f3f1ec]/65 border-t-[1.5px] border-t-[#141413] border-b border-b-[#e5e2da] p-5 sm:p-6 space-y-4">
        <div className="space-y-1.5 pb-3 border-b border-[#e5e2da]">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <span className="text-sm font-bold text-[#141413]">
              五维瞬时派单因子（订单侧需求 × 人员侧适配）
            </span>
            <span className="text-xs text-[#57534e] tabular-nums">
              01–03 看订单要什么人 · 04–05 看谁当下最合适
            </span>
          </div>
          <p className="text-[12.5px] text-[#292524] leading-relaxed">
            {highlightNumbers(
              "派单逻辑：先看订单金额、风险和专长，再看审核员当下负载和历史准确率——高危单派骨干保质量，常规单派空闲全职保速度，并在合格池里随机派防人情。"
            )}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 tabular-nums">
          {dispatchDimensions.map((dim) => {
            const isPersonnelSide = dim.side === "人员侧";
            return (
              <div
                key={dim.index}
                className={`bg-[#faf9f6] border-t-2 px-4 py-3.5 flex flex-col justify-between gap-2.5 ${
                  isPersonnelSide ? "border-t-[#0f766e]" : "border-t-[#1b3b82]"
                }`}
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`text-[11px] font-bold tracking-wide ${
                        isPersonnelSide ? "text-[#0f766e]" : "text-[#1b3b82]"
                      }`}
                    >
                      {dim.index} · {dim.side}
                    </span>
                  </div>
                  <div className="text-[15px] font-bold text-[#141413]">
                    {dim.name}
                  </div>
                  <p className="text-[12.5px] text-[#292524] leading-[1.65]">
                    {highlightNumbers(dim.rule)}
                  </p>
                </div>

                <div className="pt-2 border-t border-[#f0ede6] text-[11.5px] text-[#57534e] font-medium">
                  {highlightNumbers(dim.weightNote)}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* 极简派单举例表格：覆盖 5 类典型场景 */}
      <div className="space-y-2.5">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <span className="text-sm font-bold text-[#141413]">
            派单场景举例（订单与 2 名候选人现场状态 ➔ 系统派单说明）
          </span>
          <span className="text-xs text-[#57534e]">
            模拟场景示例 · 数值仅作派单演算演示
          </span>
        </div>

        <ReportTableFrame>
          <table className="report-standard-table report-standard-table--compact w-full text-left border-collapse min-w-[860px]">
            <thead>
              <tr>
                <th className="w-[14%]">典型场景</th>
                <th className="w-[21%]">此刻订单情况</th>
                <th className="w-[30%]">候选 2 人情况对比</th>
                <th className="w-[10%]">系统派给谁</th>
                <th className="w-[25%]">派单决策说明</th>
              </tr>
            </thead>
            <tbody className="tabular-nums text-[13px]">
              {dispatchExampleRows.map((row) => (
                <tr key={row.scene}>
                  <td
                    className={`font-bold align-top whitespace-nowrap ${
                      row.emphasis ? "text-[#1b3b82]" : "text-[#141413]"
                    }`}
                  >
                    {row.scene}
                  </td>
                  <td className="text-[#141413] align-top leading-snug">
                    {highlightNumbers(row.orderInfo)}
                  </td>
                  <td className="text-[#57534e] align-top leading-snug space-y-1">
                    <div>{highlightNumbers(row.reviewerA)}</div>
                    <div>{highlightNumbers(row.reviewerB)}</div>
                  </td>
                  <td
                    className={`font-bold align-top whitespace-nowrap ${
                      row.emphasis ? "text-[#1b3b82]" : "text-[#0f766e]"
                    }`}
                  >
                    {row.dispatchedTo}
                  </td>
                  <td className="text-[#292524] align-top leading-snug">
                    {highlightNumbers(row.rationale)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </ReportTableFrame>
      </div>
    </section>
  );
};
