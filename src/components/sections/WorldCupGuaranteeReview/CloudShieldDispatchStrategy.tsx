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
    weightNote: "权重占比 [[20%]]",
    rule: "依据提款金额分层：大额单派发给高权限审核员，小额单进入快速队列。",
  },
  {
    index: "02",
    side: "订单侧",
    name: "风险分档",
    weightNote: "权重占比 [[30%]]",
    rule: "依据风险评分和高危标签：高复杂度订单优先派发给经验丰富的骨干。",
  },
  {
    index: "03",
    side: "订单侧",
    name: "专长定向",
    weightNote: "体育/电竞 100% 专审",
    rule: "体育、电竞和代理套利单定向派发至对应专审组，减少转单与误判。",
  },
  {
    index: "04",
    side: "人员侧",
    name: "实时负载",
    weightNote: "在途上限 [[6 单]]（均 ≤3）",
    rule: "实时监测当前在途单量，避开高负载人员，保障 10 分钟内完结。",
  },
  {
    index: "05",
    side: "人员侧",
    name: "历史绩效",
    weightNote: "准确率 [[70%]] × 时效 [[30%]]",
    rule: "综合历史准确率与处理时效，高危单优先派发给稳定性更高的人员。",
  },
];

const dispatchExampleRows: DispatchExampleRow[] = [
  {
    scene: "例 1 · 大额体育高危",
    orderInfo: "金额 [[85,000 元]] · 风险 [[92 分]] · 体育滚球异动 + 关联账户",
    reviewerA: "A（体育骨干）：有专审认证，准确率 [[99.2%]]，在途 [[3 单]]",
    reviewerB: "B（常规全职）：无体育资质，准确率 [[94.5%]]，在途 [[0 单]]",
    dispatchedTo: "→ 派给 A",
    rationale: "质量优先：B 虽空闲但无体育专审资质且准度偏低；A 兼备专审能力、高准度且未满载，大额高危单优先派给 A。",
    emphasis: true,
  },
  {
    scene: "例 2 · 小额常规复核",
    orderInfo: "金额 [[2,600 元]] · 风险 [[58 分]] · 常规设备变更（无高危）",
    reviewerA: "A（资深骨干）：准确率 [[99.2%]]，在途 [[4 单]]（高负载）",
    reviewerB: "B（常规全职）：准确率 [[94.5%]] · 均单 [[3.1 分钟]]，在途 [[0 单]]",
    dispatchedTo: "→ 派给 B",
    rationale: "效率优先：常规复核单复杂度低、B 可稳定处置，直接派给空闲的 B 消化，避免挤压资深骨干高危队列。",
  },
  {
    scene: "例 3 · 高危强关联骗分",
    orderInfo: "金额 [[42,000 元]] · 风险 [[88 分]] · 跨站强关联 + 疑似骗分",
    reviewerA: "C（绩优骨干）：准确率 [[98.8%]] · 挽损前 [[10%]]，在途 [[2 单]]",
    reviewerB: "D（新转正）：准确率 [[91.0%]] · 均单 [[6.5 分钟]]，在途 [[1 单]]",
    dispatchedTo: "→ 派给 C",
    rationale: "绩效择优：强关联套利隐蔽性强，D 历史差错偏高，系统按历史绩效优先派给稳定性更高的 C。",
    emphasis: true,
  },
  {
    scene: "例 4 · 赛事波峰削峰",
    orderInfo: "金额 [[12,000 元]] · 风险 [[74 分]] · 电竞盘口异动（中度风险）",
    reviewerA: "E（体育专审）：准确率 [[98.5%]]，在途 [[6 单]]（临近上限）",
    reviewerB: "F（体育专审）：准确率 [[97.8%]]，在途 [[1 单]]（低负载）",
    dispatchedTo: "→ 派给 F",
    rationale: "负载分流：E 与 F 专审资质相近，系统避开临近在途上限的 E，派给负载仅 1 单的 F 以守住 10 分钟内完结。",
  },
  {
    scene: "例 5 · 代理连续提款",
    orderInfo: "金额 [[28,000 元]] · 风险 [[82 分]] · 同代理 [[10 分钟]]内第 [[3]] 笔",
    reviewerA: "G（代理专岗）：刚审过该代理上一笔，准确率 [[98.0%]]，在途 [[1 单]]",
    reviewerB: "H（代理专岗）：绩效达标，准确率 [[97.6%]]，在途 [[2 单]]",
    dispatchedTo: "→ 派给 H",
    rationale: "回避关联：G 虽在途更少，但刚审过同一代理上一笔；系统自动跳过 G 派给 H，阻断同人连审与固定对接风险。",
  },
];

export const CloudShieldDispatchStrategy: React.FC = () => {
  return (
    <section id="section-2.3" className="scroll-mt-18 report-module-stack">
      <ReportSectionHeader
        title="2.3 云盾体系：系统派单"
        rightContent={<SectionTrail nodes={CLOUD_SHIELD_NODES} currentIndex={2} />}
      />

      <SubsectionBriefStrip
        problems={{
          summary: "原为[[轮流平均分单]]且叠加[[外包混审]]，未区分订单复杂度与审核员资质。",
          points: [
            { label: "人单错配", text: "缺乏经验或资质的人员接到高危体育/关联单，易引发误放或重复转单。" },
            { label: "固定对接隐患", text: "代理或特定业务线易形成[[固定人员审核]]，存在熟人照顾与廉洁风险。" },
          ],
        }}
        strategies={{
          summary: "取消轮流平摊，派单时按[[订单 3 项 + 人员 2 项]]实时匹配，并在合格池内随机派发。",
          points: [
            { label: "5 项条件匹配", text: "综合金额([[20%]])、风险([[30%]])、专长([[100%]])、在途负载([[≤6单]])与历史准确率。" },
            { label: "防范固定对接", text: "清退 [[133 名]]外包，在合格池内[[随机派单]]，跳过刚审过同一代理的人员。" },
          ],
        }}
        outcomes={{
          summary: "高危单定向交由骨干处理，中低风险复核单由空闲全职快速消化，兼顾准确率与时效。",
          points: [
            { label: "高危专人处理", text: "高危和体育电竞单 [[100%]] 派给专审骨干，减少误放和漏审。" },
            { label: "负载保持均衡", text: "人均在途 [[≤3 单]]，高危人工单稳定控制在 [[10 分钟]]内完结。" },
          ],
        }}
      />

      {/* 派单分流比例示意（进单 100% → 系统直出 / 人工复核池 → 专审队列随机派发） */}
      <div className="bg-transparent py-5 border-t border-t-[#141413] border-b border-[#d6d3cc] space-y-3.5 tabular-nums">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <span className="text-[15.5px] sm:text-[16px] font-bold text-[#141413]">
            进单分流路径示意（以 26 年 12 月结构计）
          </span>
          <span className="text-[13.5px] text-[#52504c]">
            清退全部外包后，人工池 100% 为场地全职专岗
          </span>
        </div>

        <svg
          viewBox="0 0 960 116"
          className="w-full h-auto block select-none"
          role="img"
          aria-label="进单分流示意：100%进单经过云盾规则初筛后，65%进入系统自动直出放行，35%进入人工复核池，通过五维匹配随机派发给专审与常规全职队列，在途上限6单且规避连审"
        >
          {/* 节点 1：100% 进单 */}
          <rect x="2" y="24" width="144" height="68" fill="#fcfcfb" stroke="#141413" strokeWidth="1.2" />
          <text x="74" y="51" textAnchor="middle" fill="#52504c" fontSize="13" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">
            提款审单入口
          </text>
          <text x="74" y="75" textAnchor="middle" fill="#141413" fontSize="18" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
            100.0%
          </text>

          {/* 分流带：65% 上路 / 35% 下路（比例线宽克制表达） */}
          <path d="M 146 46 C 210 46, 210 34, 274 34" fill="none" stroke="#1a365d" strokeWidth="7" strokeOpacity="0.88" />
          <path d="M 146 72 C 210 72, 210 85, 274 85" fill="none" stroke="#8c2d19" strokeWidth="3.8" strokeOpacity="0.82" />
          <text x="210" y="22" textAnchor="middle" fill="#1a365d" fontSize="12.5" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
            65.0% 低风险
          </text>
          <text x="210" y="106" textAnchor="middle" fill="#8c2d19" fontSize="12.5" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
            35.0% 疑难 / 高危
          </text>

          {/* 上路终点：系统直出 */}
          <rect x="274" y="12" width="236" height="44" fill="#1a365d" />
          <text x="392" y="39" textAnchor="middle" fill="#fcfcfb" fontSize="13.5" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
            系统自动直出放行 · 0.25 分均长
          </text>

          {/* 下路中间：五维动态匹配引擎 */}
          <rect x="274" y="64" width="236" height="42" fill="#fcfcfb" stroke="#141413" strokeWidth="1" />
          <text x="392" y="89" textAnchor="middle" fill="#141413" fontSize="13.5" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
            订单 3 维 × 人员 2 维实时匹配
          </text>

          {/* 连接至专审与常规队列 */}
          <path d="M 510 85 L 550 85 L 550 40 L 578 40" fill="none" stroke="#141413" strokeWidth="1.2" />
          <polygon points="574,36.5 582,40 574,43.5" fill="#141413" />
          <path d="M 510 85 L 578 85" fill="none" stroke="#52504c" strokeWidth="1.2" />
          <polygon points="574,81.5 582,85 574,88.5" fill="#52504c" />

          {/* 专审队列 */}
          <rect x="582" y="18" width="208" height="44" fill="#fcfcfb" stroke="#141413" strokeWidth="1" />
          <text x="596" y="37" fill="#141413" fontSize="13" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
            体育 / 电竞 / 代理专审组
          </text>
          <text x="596" y="54" fill="#52504c" fontSize="12.5" fontWeight="500" fontFamily="var(--font-sans, sans-serif)">
            100% 定向 · 跳过同人连审
          </text>

          {/* 常规复核队列 */}
          <rect x="582" y="68" width="208" height="40" fill="#fcfcfb" stroke="#d6d3cc" strokeWidth="1" />
          <text x="596" y="86" fill="#141413" fontSize="13" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
            常规全职快速复核池
          </text>
          <text x="596" y="102" fill="#52504c" fontSize="12.5" fontWeight="500" fontFamily="var(--font-sans, sans-serif)">
            合格池内随机派单
          </text>

          {/* 终态保障 */}
          <line x1="790" y1="40" x2="820" y2="57" stroke="#c7c4bc" strokeWidth="1.1" />
          <line x1="790" y1="88" x2="820" y2="67" stroke="#c7c4bc" strokeWidth="1.1" />
          <rect x="820" y="30" width="136" height="62" fill="#fcfcfb" stroke="#141413" strokeWidth="1.2" />
          <text x="888" y="56" textAnchor="middle" fill="#141413" fontSize="13.5" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
            在途均 ≤ 3 单
          </text>
          <text x="888" y="77" textAnchor="middle" fill="#141413" fontSize="13" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">
            10 分钟内完结
          </text>
        </svg>
      </div>

      {/* 五维动态匹配核心因子（订单侧 3 维 + 人员侧 2 维） */}
      <div className="space-y-4">
        <div className="space-y-1.5 pb-1">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <span className="text-[16.5px] font-bold text-[#141413]">
              五维实时派单因子（订单侧需求 × 人员侧适配）
            </span>
            <span className="text-[14px] text-[#52504c] tabular-nums">
              <span className="text-[#1a365d] font-semibold">01–03 订单侧</span>
              <span className="mx-2 text-[#d6d3cc]">/</span>
              <span className="text-[#141413] font-semibold">04–05 人员侧</span>
            </span>
          </div>
          <p className="text-[15px] text-[#262523] leading-[1.72]">
            {highlightNumbers(
              "派单逻辑：综合评估订单金额、风险等级和专长要求，结合审核员实时负载与历史准确率——[[高危单派骨干保障质量，其余人工单派空闲全职保障效率]]，并在合格池内随机派单，防范固定对接风险。"
            )}
          </p>
        </div>

        {/* 对称双侧匹配账本：订单侧 3 维 × 人员侧 2 维 */}
        <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,3fr)_auto_minmax(0,2fr)] gap-5 items-stretch tabular-nums">
          {/* 订单侧 01-03 */}
          <div className="bg-transparent border-t border-t-[#141413] border-b border-[#d6d3cc] flex flex-col">
            <div className="py-3 border-b border-[#d6d3cc] flex items-baseline justify-between gap-2">
              <span className="text-[14px] font-bold text-[#1a365d]">订单侧特征需求（01–03）</span>
              <span className="text-[13px] text-[#52504c]">识别订单复杂度与专审归属</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-[#e7e4de] flex-1">
              {dispatchDimensions
                .filter((d) => d.side === "订单侧")
                .map((dim, idx) => (
                  <div
                    key={dim.index}
                    className={`py-4 flex flex-col justify-between gap-2.5 ${
                      idx === 0 ? "sm:pr-4" : idx === 2 ? "sm:pl-4" : "sm:px-4"
                    }`}
                  >
                    <div className="space-y-1.5">
                      <div className="flex items-baseline gap-1.5">
                        <span className="text-[13px] font-bold text-[#1a365d]">{dim.index}</span>
                        <span className="text-[15.5px] font-bold text-[#141413]">{dim.name}</span>
                      </div>
                      <p className="text-[13.5px] text-[#262523] leading-[1.64]">
                        {highlightNumbers(dim.rule)}
                      </p>
                    </div>
                    <div className="pt-2 border-t border-[#e7e4de] text-[13px] font-semibold text-[#1a365d]">
                      {highlightNumbers(dim.weightNote)}
                    </div>
                  </div>
                ))}
            </div>
          </div>

          {/* 实时匹配算子 */}
          <div className="flex items-center justify-center px-1 py-0.5 text-[20px] font-medium text-[#787570] select-none" aria-hidden="true">
            ×
          </div>

          {/* 人员侧 04-05 */}
          <div className="bg-transparent border-t border-t-[#141413] border-b border-[#d6d3cc] flex flex-col">
            <div className="py-3 border-b border-[#d6d3cc] flex items-baseline justify-between gap-2">
              <span className="text-[14px] font-bold text-[#141413]">人员侧供给状态（04–05）</span>
              <span className="text-[13px] text-[#52504c]">合格池内随机匹配</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 divide-y sm:divide-y-0 sm:divide-x divide-[#e7e4de] flex-1">
              {dispatchDimensions
                .filter((d) => d.side === "人员侧")
                .map((dim, idx) => (
                  <div
                    key={dim.index}
                    className={`py-4 flex flex-col justify-between gap-2.5 ${
                      idx === 0 ? "sm:pr-4" : "sm:pl-4"
                    }`}
                  >
                    <div className="space-y-1.5">
                      <div className="flex items-baseline gap-1.5">
                        <span className="text-[13px] font-bold text-[#141413]">{dim.index}</span>
                        <span className="text-[15.5px] font-bold text-[#141413]">{dim.name}</span>
                      </div>
                      <p className="text-[13.5px] text-[#262523] leading-[1.64]">
                        {highlightNumbers(dim.rule)}
                      </p>
                    </div>
                    <div className="pt-2 border-t border-[#e7e4de] text-[13px] font-semibold text-[#141413]">
                      {highlightNumbers(dim.weightNote)}
                    </div>
                  </div>
                ))}
            </div>
          </div>
        </div>
      </div>

      {/* 极简派单举例表格：覆盖 5 类典型场景 */}
      <div className="space-y-3">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <span className="text-[16.5px] font-bold text-[#141413]">
            派单场景示例
          </span>
          <span className="text-[14px] text-[#52504c]">
            模拟演算示例 · 表中「准确率」为历史质检无差错率示例值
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
                  <td className="text-[#141413] align-top leading-snug">
                    {highlightNumbers(row.orderInfo)}
                  </td>
                  <td className="text-[#52504c] align-top leading-snug space-y-1">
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
                  <td className="text-[#262523] align-top leading-snug">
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
