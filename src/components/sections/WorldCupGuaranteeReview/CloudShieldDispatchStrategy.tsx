import React from "react";
import { ReportSectionHeader, ReportTableFrame, SectionTrail } from "../../ReportSections";
import { SubsectionBriefStrip } from "./ChapterStructuredIntro";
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
    weightNote: "分级权限匹配",
    rule: "按提款金额分层，[[大额派高权限人员]]，小额进快速队列。",
  },
  {
    index: "02",
    side: "订单侧",
    name: "风险分档",
    weightNote: "高危优先骨干",
    rule: "按风险分与高危标签，[[高危复杂单优先派骨干处理]]。",
  },
  {
    index: "03",
    side: "订单侧",
    name: "专长定向",
    weightNote: "体育 100% 专审",
    rule: "体育等高专业度玩法单[[定向派体育专审组]]，降低误判率。",
  },
  {
    index: "04",
    side: "人员侧",
    name: "实时负载",
    weightNote: "在途上限 [[6 单]]",
    rule: "实时监测在途单量，避开高负载人员，均衡队列消化节奏。",
  },
  {
    index: "05",
    side: "人员侧",
    name: "历史绩效",
    weightNote: "准确率优先 · 兼顾时长",
    rule: "综合准确率与时长，高危单[[优先派稳定性高的人员]]。",
  },
];

const dispatchExampleRows: DispatchExampleRow[] = [
  {
    scene: "例 1 · 大额体育高危",
    orderInfo: "金额 85,000 元 · 风险 92 分 · 体育滚球异动 + 关联账户",
    reviewerA: "A（体育骨干）：有专审认证，准确率 99.2%，在途 3 单",
    reviewerB: "B（常规全职）：无体育资质，准确率 94.5%，在途 0 单",
    dispatchedTo: "→ 派给 A",
    rationale: "[[质量优先]]：B 无体育专审资质且准度偏低；A 兼备资质、高准度且未满载，优先派给 A。",
    emphasis: true,
  },
  {
    scene: "例 2 · 小额常规复核",
    orderInfo: "金额 2,600 元 · 风险 58 分 · 常规设备变更（无高危）",
    reviewerA: "A（资深骨干）：准确率 99.2%，在途 4 单（高负载）",
    reviewerB: "B（常规全职）：准确率 94.5% · 均单 3.1 分钟，在途 0 单",
    dispatchedTo: "→ 派给 B",
    rationale: "[[效率优先]]：常规单复杂度低，派给空闲的 B 消化，避免挤压资深骨干高危队列。",
  },
  {
    scene: "例 3 · 高危强关联骗分",
    orderInfo: "金额 42,000 元 · 风险 88 分 · 跨站强关联 + 疑似骗分",
    reviewerA: "C（绩优骨干）：准确率 98.8% · 挽损前 10%，在途 2 单",
    reviewerB: "D（新转正）：准确率 91.0% · 均单 6.5 分钟，在途 1 单",
    dispatchedTo: "→ 派给 C",
    rationale: "[[绩效择优]]：强关联套利隐蔽性强，D 历史差错偏高，优先派给稳定性更高的 C。",
    emphasis: true,
  },
  {
    scene: "例 4 · 赛事波峰削峰",
    orderInfo: "金额 12,000 元 · 风险 74 分 · 体育赛事滚球盘口异动（中度风险）",
    reviewerA: "E（体育专审）：准确率 98.5%，在途 6 单（临近上限）",
    reviewerB: "F（体育专审）：准确率 97.8%，在途 1 单（低负载）",
    dispatchedTo: "→ 派给 F",
    rationale: "[[负载分流]]：E 与 F 资质相近，避开临近上限的 E，派给低负载的 F 均衡队列消化。",
  },
  {
    scene: "例 5 · 同会员连续提款",
    orderInfo: "金额 28,000 元 · 风险 82 分 · 同一会员短时连续第 3 笔提款",
    reviewerA: "G（资深专员）：刚审过该会员上一笔，准确率 98.0%，在途 1 单",
    reviewerB: "H（资深专员）：绩效达标，准确率 97.6%，在途 2 单",
    dispatchedTo: "→ 派给 H",
    rationale: "[[回避连审]]：G 刚审过该会员上一笔，系统自动跳过 G 派给 H，防同人连审与固定对接。",
  },
];

export const CloudShieldDispatchStrategy: React.FC = () => {
  return (
    <section id="section-2.3" className="scroll-mt-18 report-module-stack">
      <ReportSectionHeader
        title="2.3 系统派单"
        rightContent={<SectionTrail nodes={CLOUD_SHIELD_NODES} currentIndex={2} />}
      />

      <SubsectionBriefStrip
        problems={{
          summary: "过去轮流平均分单并混用外包远程，未区分风险与专长，固定对接存在[[熟人照顾与违规隐患]]。",
          points: [],
        }}
        strategies={{
          summary: "取消轮流平均分单与外包混审，[[每笔订单到来时，实时匹配此刻最合适的人接单]]——结合金额、风险、专长、负载与绩效综合择优。",
          points: [],
        }}
        outcomes={{
          summary: "高危及体育单 [[100% 定向专审]]，严控单人负载上限并防同人连审，兼顾审核质量与处理效率。",
          points: [],
        }}
      />

      {/* 01 · 统一派单架构图：进单分流（67%直出 / 33%人工）× 五维动态匹配引擎 × 队列去向 */}
      <div className="report-module-stack tabular-nums">
        <div className="report-subsection-header flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
          <div className="flex flex-wrap items-baseline gap-2.5">
            <span className="text-[13.5px] sm:text-[14px] font-semibold text-[#1a365d] tabular-nums">01</span>
            <h4>分流与五维实时派单机制</h4>
          </div>
          <span className="text-[13px] sm:text-[14px] text-[#52504c]">
            最新结构 · 清退外包后 100% 场地全职专岗
          </span>
        </div>

        <div className="report-thesis-rule">
          <p className="text-[15.5px] sm:text-[17px] text-[#262523] leading-[1.72] font-normal">
            {highlightNumbers(
              "提款进单先经风险初筛分流（[[67.0%]] 低风险自动直出）；其余 [[33.0%]] 疑难/高危单由订单侧 3 维 × 人员侧 2 维实时匹配引擎接管——核心在于[[订单到来时，精准找到在此刻最合适的人接单]]。"
            )}
          </p>
        </div>

        {/* 桌面端（lg+）一体化全链路图解；移动端清晰纵向流转 */}
        <div className="bg-transparent border-t border-t-[#141413] border-b border-[#d6d3cc] py-5 sm:py-6">
          {/* Desktop unified flow schematic */}
          <div className="hidden lg:grid lg:grid-cols-[136px_92px_minmax(0,1fr)] lg:grid-rows-[auto_auto] gap-y-4">
            {/* 左侧进单入口（跨两行垂直居中，发出分流干线） */}
            <div className="row-span-2 flex items-center relative">
              <div className="w-full border border-[#141413] bg-[#fcfcfb] px-3 py-4 text-center">
                <div className="text-[12.5px] font-semibold text-[#52504c] leading-tight">
                  提款审单入口
                </div>
                <div className="text-[20px] font-bold text-[#141413] mt-1 leading-none">
                  100.0%
                </div>
                <div className="text-[11.5px] text-[#66635e] mt-1.5 leading-none">
                  全量提款进单
                </div>
              </div>
              <span
                aria-hidden="true"
                className="w-4 h-[2px] bg-[#141413] shrink-0"
              />
            </div>

            {/* 第 1 行连接线：分流干线上半段 → 67.0% 直出通道 */}
            <div className="col-start-2 row-start-1 relative flex items-center" aria-hidden="true">
              {/* 上半段竖向主干：从行中点（50%）延伸到底部连接第 2 行 */}
              <span className="absolute left-0 top-1/2 bottom-[-16px] w-[2px] bg-[#141413]" />
              {/* 上路粗蓝线（67.0% 低风险） */}
              <div className="w-full flex items-center relative">
                <span className="w-full h-[4px] bg-[#1a365d]" />
                <svg width="8" height="10" viewBox="0 0 8 10" className="shrink-0 text-[#1a365d] -ml-px">
                  <polygon points="0,0 8,5 0,10" fill="currentColor" />
                </svg>
                <span className="absolute left-2 -top-5 text-[12px] font-bold text-[#1a365d] whitespace-nowrap">
                  67.0% 低风险
                </span>
              </div>
            </div>

            {/* 第 1 行右侧：系统自动直出通道 */}
            <div className="col-start-3 row-start-1">
              <div className="border border-[#1a365d] p-[3px] bg-[#fcfcfb]">
                <div className="border border-[#1a365d] bg-[#f8f9fb]/70 px-5 py-3 flex flex-wrap items-center justify-between gap-x-6 gap-y-1">
                  <div className="flex items-baseline gap-2.5">
                    <span className="text-[14.5px] font-bold text-[#1a365d]">
                      系统自动直出放行 · 0.25 分均长
                    </span>
                  </div>
                  <span className="text-[13px] text-[#52504c]">
                    规则直连场馆核验放行，免人工排队与派单
                  </span>
                </div>
              </div>
            </div>

            {/* 第 2 行连接线：分流干线下半段 → 33.0% 人工五维派单通道 */}
            <div className="col-start-2 row-start-2 relative flex items-center" aria-hidden="true">
              {/* 下半段竖向主干：从顶部（接续第 1 行）至行中点（50%） */}
              <span className="absolute left-0 top-0 bottom-1/2 w-[2px] bg-[#141413]" />
              {/* 下路炭灰线（33.0% 疑难 / 高危） */}
              <div className="w-full flex items-center relative">
                <span className="w-full h-[2px] bg-[#52504c]" />
                <svg width="8" height="10" viewBox="0 0 8 10" className="shrink-0 text-[#52504c] -ml-px">
                  <polygon points="0,0 8,5 0,10" fill="currentColor" />
                </svg>
                <span className="absolute left-2 -top-5 text-[12px] font-bold text-[#52504c] whitespace-nowrap">
                  33.0% 疑难/高危
                </span>
              </div>
            </div>

            {/* 第 2 行右侧：五维动态匹配引擎 → 队列输出 */}
            <div className="col-start-3 row-start-2 grid grid-cols-[minmax(0,1fr)_32px_228px] items-stretch">
              {/* 中核：五维动态匹配引擎（订单 3 维 × 人员 2 维） */}
              <div className="border border-[#141413] bg-[#fcfcfb] flex flex-col">
                <div className="px-4 py-2 border-b border-[#141413] bg-[#f8f7f4]/90 flex flex-wrap items-baseline justify-between gap-2">
                  <span className="text-[13.5px] font-bold text-[#141413]">
                    五维动态匹配引擎（订单 3 维 × 人员 2 维实时匹配）
                  </span>
                  <span className="text-[12px] font-medium text-[#1a365d]">
                    订单到来 · 找到此刻最合适的人接单
                  </span>
                </div>

                <div className="grid grid-cols-[minmax(0,1fr)_28px_minmax(0,1fr)] flex-1">
                  {/* 订单侧 01–03 */}
                  <div className="px-3.5 py-2.5 flex flex-col">
                    <div className="text-[12px] font-bold text-[#1a365d] pb-1.5 border-b border-[#ebe8e1] flex items-baseline justify-between gap-2">
                      <span>订单侧特征（01–03）</span>
                      <span className="font-normal text-[#66635e]">定难度与专审</span>
                    </div>
                    <div className="divide-y divide-[#ebe8e1] flex-1 flex flex-col justify-between">
                      {dispatchDimensions
                        .filter((d) => d.side === "订单侧")
                        .map((dim) => (
                          <div key={dim.index} className="py-2 space-y-0.5">
                            <div className="flex items-baseline justify-between gap-2">
                              <span className="text-[13px] font-bold text-[#141413]">
                                <span className="text-[#1a365d] mr-1">{dim.index}</span>
                                {dim.name}
                              </span>
                              <span className="text-[11.5px] font-semibold text-[#1a365d] whitespace-nowrap">
                                {highlightNumbers(dim.weightNote)}
                              </span>
                            </div>
                            <p className="text-[12px] text-[#52504c] leading-[1.45]">
                              {highlightNumbers(dim.rule)}
                            </p>
                          </div>
                        ))}
                    </div>
                  </div>

                  {/* 匹配算子 × */}
                  <div className="flex items-center justify-center border-x border-[#ebe8e1] bg-[#f8f7f4]/50" aria-hidden="true">
                    <svg viewBox="0 0 24 24" className="w-5 h-5 text-[#1a365d]" fill="none">
                      <line x1="5" y1="5" x2="19" y2="19" stroke="currentColor" strokeWidth="2.2" strokeLinecap="square" />
                      <line x1="19" y1="5" x2="5" y2="19" stroke="currentColor" strokeWidth="2.2" strokeLinecap="square" />
                    </svg>
                  </div>

                  {/* 人员侧 04–05 */}
                  <div className="px-3.5 py-2.5 flex flex-col">
                    <div className="text-[12px] font-bold text-[#141413] pb-1.5 border-b border-[#ebe8e1] flex items-baseline justify-between gap-2">
                      <span>人员侧供给（04–05）</span>
                      <span className="font-normal text-[#66635e]">全职专岗池</span>
                    </div>
                    <div className="divide-y divide-[#ebe8e1] flex-1 flex flex-col justify-around">
                      {dispatchDimensions
                        .filter((d) => d.side === "人员侧")
                        .map((dim) => (
                          <div key={dim.index} className="py-2.5 space-y-1">
                            <div className="flex items-baseline justify-between gap-2">
                              <span className="text-[13px] font-bold text-[#141413]">
                                <span className="text-[#52504c] mr-1">{dim.index}</span>
                                {dim.name}
                              </span>
                              <span className="text-[11.5px] font-semibold text-[#141413] whitespace-nowrap">
                                {highlightNumbers(dim.weightNote)}
                              </span>
                            </div>
                            <p className="text-[12px] text-[#52504c] leading-[1.48]">
                              {highlightNumbers(dim.rule)}
                            </p>
                          </div>
                        ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* 分叉连线：匹配引擎 → 专审队列 & 常规队列 */}
              <div className="relative h-full" aria-hidden="true">
                <span className="absolute left-0 top-1/2 w-1/2 h-[1.5px] bg-[#141413]" />
                <span className="absolute left-1/2 top-[24%] bottom-[24%] w-[1.5px] bg-[#52504c]" />
                <span className="absolute left-1/2 right-1.5 top-[24%] h-[1.5px] bg-[#141413]" />
                <svg width="7" height="9" viewBox="0 0 7 9" className="absolute right-0 top-[24%] -translate-y-1/2 text-[#141413]">
                  <polygon points="0,0 7,4.5 0,9" fill="currentColor" />
                </svg>
                <span className="absolute left-1/2 right-1.5 bottom-[24%] h-[1.5px] bg-[#52504c]" />
                <svg width="7" height="9" viewBox="0 0 7 9" className="absolute right-0 bottom-[24%] translate-y-1/2 text-[#52504c]">
                  <polygon points="0,0 7,4.5 0,9" fill="currentColor" />
                </svg>
              </div>

              {/* 队列去向：专审组 / 常规池 */}
              <div className="grid grid-rows-2 gap-3 h-full">
                <div className="border border-[#141413] bg-[#fcfcfb] px-4 py-3 flex flex-col justify-center gap-1">
                  <div className="text-[13.5px] font-bold text-[#141413] leading-snug">
                    体育专审组
                  </div>
                  <div className="text-[12px] font-medium text-[#1a365d] leading-snug">
                    100% 定向 · 跳过同人连审
                  </div>
                </div>
                <div className="border border-[#d6d3cc] bg-[#fcfcfb] px-4 py-3 flex flex-col justify-center gap-1">
                  <div className="text-[13.5px] font-bold text-[#141413] leading-snug">
                    常规全职快速复核池
                  </div>
                  <div className="text-[12px] text-[#52504c] leading-snug">
                    合格池内随机派单
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* 移动端 / 平板纵向一体化视图 */}
          <div className="lg:hidden space-y-3 text-[13.5px]">
            <div className="border border-[#141413] bg-[#fcfcfb] px-3.5 py-2.5 flex items-baseline justify-between gap-3">
              <span className="font-bold text-[#141413]">提款审单入口 · 100.0%</span>
              <span className="text-[12.5px] text-[#52504c]">风控初筛分流</span>
            </div>

            <div className="border border-[#1a365d] bg-[#f8f9fb]/70 px-3.5 py-2.5 space-y-0.5">
              <div className="font-bold text-[#1a365d]">67.0% 低风险 → 系统自动直出（0.25 分均长）</div>
              <div className="text-[12.5px] text-[#52504c]">规则直连场馆核验放行，免人工排队</div>
            </div>

            <div className="border border-[#141413] bg-[#fcfcfb] p-3.5 space-y-3">
              <div className="flex flex-wrap items-baseline justify-between gap-2 pb-2 border-b border-[#ebe8e1]">
                <span className="font-bold text-[#141413]">33.0% 疑难/高危 → 五维动态匹配引擎</span>
                <span className="text-[12px] text-[#1a365d]">找到此刻最合适的人接单</span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="space-y-1.5">
                  <div className="text-[12px] font-bold text-[#1a365d]">订单侧特征（01–03）</div>
                  {dispatchDimensions
                    .filter((d) => d.side === "订单侧")
                    .map((dim) => (
                      <div key={dim.index} className="text-[12.5px] text-[#262523]">
                        <span className="font-bold text-[#141413]">{dim.index} {dim.name}</span>
                        <span className="text-[#1a365d] mx-1.5">· {highlightNumbers(dim.weightNote)}</span>
                        <span className="text-[#52504c]">{highlightNumbers(dim.rule)}</span>
                      </div>
                    ))}
                </div>
                <div className="space-y-1.5">
                  <div className="text-[12px] font-bold text-[#141413]">人员侧供给（04–05）</div>
                  {dispatchDimensions
                    .filter((d) => d.side === "人员侧")
                    .map((dim) => (
                      <div key={dim.index} className="text-[12.5px] text-[#262523]">
                        <span className="font-bold text-[#141413]">{dim.index} {dim.name}</span>
                        <span className="text-[#141413] mx-1.5">· {highlightNumbers(dim.weightNote)}</span>
                        <span className="text-[#52504c]">{highlightNumbers(dim.rule)}</span>
                      </div>
                    ))}
                </div>
              </div>
              <div className="pt-2 border-t border-[#ebe8e1] grid grid-cols-1 sm:grid-cols-2 gap-2 text-[12.5px]">
                <div className="border border-[#ebe8e1] px-2.5 py-1.5">
                  <span className="font-bold text-[#141413]">体育专审组：</span>
                  <span className="text-[#52504c]">100% 定向 · 跳过同人连审</span>
                </div>
                <div className="border border-[#ebe8e1] px-2.5 py-1.5">
                  <span className="font-bold text-[#141413]">常规全职池：</span>
                  <span className="text-[#52504c]">合格池内随机派单</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 极简派单举例表格：覆盖 5 类典型场景 */}
      <div className="report-module-stack">
        <div className="report-subsection-header flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
          <div className="flex flex-wrap items-baseline gap-2.5">
            <span className="text-[13.5px] sm:text-[14px] font-semibold text-[#1a365d] tabular-nums">02</span>
            <h4>五类典型场景派单演算</h4>
          </div>
          <span className="text-[13px] sm:text-[14px] text-[#52504c]">
            模拟演算示例 · 表中「准确率」为历史无差错率示例值
          </span>
        </div>

        <ReportTableFrame>
          <table className="report-standard-table report-standard-table--compact w-full text-left border-collapse min-w-[860px]">
            <thead>
              <tr>
                <th className="w-[14%]">典型场景</th>
                <th className="w-[21%]">订单特征</th>
                <th className="w-[30%]">候选人状态对比</th>
                <th className="w-[10%]">派单结果</th>
                <th className="w-[25%]">派单决策说明</th>
              </tr>
            </thead>
            <tbody className="tabular-nums">
              {dispatchExampleRows.map((row) => (
                <tr key={row.scene}>
                  <td
                    className={`font-semibold align-top whitespace-nowrap ${
                      row.emphasis ? "text-[#1a365d]" : "text-[#141413]"
                    }`}
                  >
                    {row.scene}
                  </td>
                  <td className="text-[#141413] align-top leading-[1.58]">
                    {highlightNumbers(row.orderInfo)}
                  </td>
                  <td className="text-[#52504c] align-top leading-[1.58] space-y-1">
                    <div>{highlightNumbers(row.reviewerA)}</div>
                    <div>{highlightNumbers(row.reviewerB)}</div>
                  </td>
                  <td
                    className={`font-bold align-top whitespace-nowrap ${
                      row.emphasis ? "text-[#1a365d]" : "text-[#141413]"
                    }`}
                  >
                    {row.dispatchedTo}
                  </td>
                  <td className="text-[#262523] align-top leading-[1.58]">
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
