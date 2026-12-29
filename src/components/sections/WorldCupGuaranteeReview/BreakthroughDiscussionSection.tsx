import React from "react";
import { ReportSectionHeader, ReportSubmoduleHeader, SectionTrail } from "../../ReportSections";
import { highlightNumbers, BREAKTHROUGH_DISCUSSION_NODES } from "./utils";
import {
  HEADCOUNT,
  PER_CAPITA_ORDERS,
  TIMING_METRICS,
  QUALITY_METRICS,
  ASSETS,
} from "./reportMetrics";

const spineStages = [
  {
    step: "01",
    target: "#section-6.1",
    title: "经营判断：看全局账本",
    tag: "定方向",
    point: "收入看外部难把控；成本与风控损失在内部手中，做了就见效。",
  },
  {
    step: "02",
    target: "#section-6.2",
    title: "问题拆解：查损耗与惯性",
    tag: "找病灶",
    point: "复杂规则伤正常客户体验、推高跨地综合成本；存在不一定合理。",
  },
  {
    step: "03",
    target: "#section-6.3",
    title: "落地路径：以系统为核心",
    tag: "立解法",
    point: "建体系拆环节，删不必要，确需保留的逐步由系统替代人工。",
    accent: true,
  },
  {
    step: "04",
    target: "#section-6.3-proof",
    title: "风控实证：减人稳量质优",
    tag: "验结果",
    point: "理念转变带动人数减三成、单量稳 488.5 万/月且指标全向好。",
    accent: true,
  },
];

const pnlRows = [
  {
    code: "01",
    term: "收入",
    sign: "+",
    owner: "业绩部门",
    certainty: "外部受限 · 周期与空间不确定",
    analysis:
      "拆解三类客户来源：① 行业新受大政策、舆论及出入境制约，占比极低；② 行业老·平台新可挖价值有限；③ 平台老跨站多号套利，无实质净增量。整体拓展周期长且空间难定。",
  },
  {
    code: "02",
    term: "成本",
    sign: "−",
    owner: "所有部门（含风控）",
    certainty: "内部可控 · 做了即出收益",
    analysis:
      "横比行业竞争对手，我方人数控制与人效仍有较大提升空间。多地区人手还会连带场地、服务、管理、转移及签证等刚性支出；提效做了立刻产生收益，不做便是持续净支出。",
  },
  {
    code: "03",
    term: "损失",
    sign: "−",
    owner: "风控部门（直接对应）",
    certainty: "守住底线 · 直接决定净留存",
    analysis:
      "套利与差错金额直接表现为平台净损失，恰好完全由风控把关。风控既参与压降各部门共担的综合成本，又独力看守损失闸门，在全局经营中具有不可替代的关键分量。",
    emphasize: true,
  },
];

const reevaluationAxes = [
  { code: "01", label: "有效性", desc: "放到今天看，是否还真实解决核心风险、带来正收益？" },
  { code: "02", label: "综合 ROI", desc: "把跨地人力衍生的场地、服务、管理与签证计入后是否划算？" },
  { code: "03", label: "必要性", desc: "若今天重新设计，这一规则、流程或岗位是否压根不必保留？" },
];

const systemSteps = [
  {
    code: "01",
    title: "立体系、拆环节",
    desc: "不局限于单点打补丁，先建全局流程体系，把各环节逐层拆开找准切入点。",
    accent: true,
  },
  {
    code: "02",
    title: "删不必要",
    desc: "经有效性、ROI 与必要性核查，压根不必要的规则和流转直接裁撤，不搬上系统。",
  },
  {
    code: "03",
    title: "必要环节交系统",
    desc: "评估确有必要保留的关键环节，优先用系统判定与流转逐步取代人工操作。",
    accent: true,
  },
  {
    code: "04",
    title: "分步推进建设",
    desc: "按高频痛点与可控度排出建设顺序，成熟一环替换一环，一步步稳妥落地。",
  },
];

const proofMetrics = [
  {
    label: "在职人数显著精简",
    main: `${HEADCOUNT.q1} → ${HEADCOUNT.q4} 人`,
    sub: `较峰值 ${HEADCOUNT.peak} 人净减 ${HEADCOUNT.peak - HEADCOUNT.q4} 人（较 Q1 ${HEADCOUNT.netPct}）`,
  },
  {
    label: "承接总单量平稳",
    main: "约 488.5 万单 / 月",
    sub: "全年总单量无明显缩水，业务承压不降反稳",
    accent: true,
  },
  {
    label: "效率与质量全面向好",
    main: `差错率 ${QUALITY_METRICS.rateQ4.toFixed(3)}% · 时长 ${TIMING_METRICS.overallQ4.toFixed(2)} 分`,
    sub: `差错率 ${QUALITY_METRICS.ratePct} · 差错额 ${QUALITY_METRICS.amountPct} · 时长 ${TIMING_METRICS.overallPct}`,
    accent: true,
  },
  {
    label: "人均产能与资产跃升",
    main: `${PER_CAPITA_ORDERS.q4.toLocaleString("en-US")} 单/人`,
    sub: `人均 ${PER_CAPITA_ORDERS.pct} · 规则 ${ASSETS.rulesQ4} 条 · 参数 ${ASSETS.paramsQ4} 项`,
  },
];

export const BreakthroughDiscussionSection: React.FC = () => {
  return (
    <div id="section-breakthrough-discussion" className="report-chapter-content">
      {/* 全章四步逻辑导览条 */}
      <nav
        aria-label="第六章逻辑主线"
        className="border-t border-t-[#141413] border-b border-b-[#141413] bg-[#fcfcfb] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:gap-x-6 divide-[#ebe8e1]"
      >
        {spineStages.map((s, idx) => (
          <a
            key={s.step}
            href={s.target}
            className={`group py-4 flex flex-col justify-between gap-1 no-underline ${
              idx >= 2 ? "sm:border-t sm:border-[#ebe8e1] lg:border-t-0" : ""
            }`}
          >
            <div className="flex items-baseline justify-between gap-2">
              <span
                className={`text-[12px] font-bold tracking-[0.02em] ${
                  s.accent ? "text-[#1a365d]" : "text-[#52504c]"
                }`}
              >
                {s.step} · {s.tag}
              </span>
              {idx < spineStages.length - 1 && (
                <span className="hidden lg:inline text-[12px] text-[#78736a]" aria-hidden="true">→</span>
              )}
            </div>
            <div
              className={`text-[15px] font-bold leading-snug group-hover:text-[#1a365d] ${
                s.accent ? "text-[#1a365d]" : "text-[#141413]"
              }`}
            >
              {s.title}
            </div>
            <p className="text-[12.5px] text-[#52504c] leading-[1.55] mt-0.5">
              {highlightNumbers(s.point)}
            </p>
          </a>
        ))}
      </nav>

      {/* 6.1 经营判断：算清全局账本，明确确定性抓手 */}
      <div id="section-6.1" className="report-module-stack scroll-mt-18">
        <ReportSectionHeader
          title="6.1 经营判断：算清账本，明确确定性抓手"
          rightContent={<SectionTrail nodes={BREAKTHROUGH_DISCUSSION_NODES} currentIndex={0} />}
        />

        <div className="report-exhibit-band border-t border-t-[#141413] border-b border-b-[#141413] bg-[#fcfcfb]">
          {/* 全局损益公式顶条 */}
          <div className="py-3 border-b border-[#141413] flex flex-wrap items-baseline justify-between gap-2 tabular-nums">
            <div className="text-[15px] font-bold text-[#141413]">
              <span>平台净收益 = 收入</span>
              <span className="text-[12.5px] font-normal text-[#52504c] ml-1">（业绩部门）</span>
              <span className="mx-1.5 text-[#66635e]">−</span>
              <span>综合成本</span>
              <span className="text-[12.5px] font-normal text-[#52504c] ml-1">（所有部门 · 含风控）</span>
              <span className="mx-1.5 text-[#1a365d]">−</span>
              <span className="text-[#1a365d]">风险损失</span>
              <span className="text-[12.5px] font-semibold text-[#1a365d] ml-1">（风控部门）</span>
            </div>
            <span className="text-[12.5px] font-semibold text-[#1a365d]">
              风控同管成本与损失两端，直接影响平台净留存
            </span>
          </div>

          {/* 收入 / 成本 / 损失 一体化明细表 */}
          <div className="overflow-x-auto">
            <table className="w-full min-w-[700px] border-collapse text-left text-[13.5px]">
              <thead>
                <tr className="border-b border-[#ebe8e1] text-[12.5px] font-semibold text-[#52504c]">
                  <th className="py-2.5 pl-0 pr-4 w-[14%]">损益构成</th>
                  <th className="py-2.5 px-4 w-[17%]">对应主体</th>
                  <th className="py-2.5 px-4 w-[21%]">可控性判断</th>
                  <th className="py-2.5 pl-4 pr-0 w-[48%]">经营现实分析</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#eeebe4]">
                {pnlRows.map((row) => (
                  <tr key={row.code}>
                    <td className="py-4 pl-0 pr-4 align-top whitespace-nowrap">
                      <span
                        className={`text-[15px] font-bold ${
                          row.emphasize ? "text-[#1a365d]" : "text-[#141413]"
                        }`}
                      >
                        <span className="text-[12.5px] mr-1.5 tabular-nums opacity-75">{row.code}</span>
                        {row.term}（{row.sign}）
                      </span>
                    </td>
                    <td
                      className={`py-4 px-4 align-top font-semibold whitespace-nowrap ${
                        row.emphasize ? "text-[#1a365d]" : "text-[#141413]"
                      }`}
                    >
                      {row.owner}
                    </td>
                    <td
                      className={`py-4 px-4 align-top font-semibold ${
                        row.emphasize ? "text-[#1a365d]" : "text-[#52504c]"
                      }`}
                    >
                      {row.certainty}
                    </td>
                    <td className="py-4 pl-4 pr-0 align-top text-[#262523] leading-[1.64]">
                      {highlightNumbers(row.analysis)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* 6.2 问题拆解：复杂规则损耗、综合成本与认知重估 */}
      <div id="section-6.2" className="report-module-stack scroll-mt-18">
        <ReportSectionHeader
          title="6.2 问题拆解：复杂规则损耗与综合成本真相"
          rightContent={<SectionTrail nodes={BREAKTHROUGH_DISCUSSION_NODES} currentIndex={1} />}
        />

        <div className="report-exhibit-band border-t border-t-[#141413] border-b border-b-[#141413] bg-[#fcfcfb] divide-y divide-[#d6d3cc]">
          {/* 一、具体现象 + 台前幕后两面影响 */}
          <div className="py-5 space-y-4">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <span className="text-[14px] font-bold text-[#141413]">
                典型现象 · 存在复杂规则及流程，拉高跨地人力也影响正常用户体验
              </span>
              <span className="text-[12.5px] text-[#52504c]">以发红利、体验金等场景为例</span>
            </div>

            <div className="hidden md:block">
              <svg
                viewBox="0 0 960 130"
                className="w-full h-auto block select-none"
                role="img"
                aria-label="复杂规则及流程引发客户不理解，客服运营风控来回转传解答链条"
              >
                <defs>
                  <marker id="rule-arrow-muted" viewBox="0 0 8 8" refX="6" refY="4" markerWidth="6" markerHeight="6" orient="auto">
                    <path d="M1 1.5 L6.5 4 L1 6.5" fill="none" stroke="#66635e" strokeWidth="1.35" strokeLinecap="round" strokeLinejoin="round" />
                  </marker>
                  <marker id="rule-arrow-return" viewBox="0 0 8 8" refX="6" refY="4" markerWidth="6" markerHeight="6" orient="auto">
                    <path d="M1 1.5 L6.5 4 L1 6.5" fill="none" stroke="#1a365d" strokeWidth="1.45" strokeLinecap="round" strokeLinejoin="round" />
                  </marker>
                </defs>
                <rect x="0" y="6" width="196" height="60" fill="#f5f3ef" stroke="#c7c4bc" strokeWidth="1.15" />
                <text x="98" y="27" textAnchor="middle" fill="#52504c" fontSize="11.5" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">01 规则与流程</text>
                <text x="98" y="48" textAnchor="middle" fill="#141413" fontSize="13.5" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">存在复杂红利等特殊规则</text>
                <line x1="196" y1="36" x2="218" y2="36" stroke="#66635e" strokeWidth="1.25" markerEnd="url(#rule-arrow-muted)" />

                <rect x="222" y="6" width="172" height="60" fill="#fcfcfb" stroke="#141413" strokeWidth="1.2" />
                <text x="308" y="27" textAnchor="middle" fill="#66635e" fontSize="11.5" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">02 体验受损</text>
                <text x="308" y="48" textAnchor="middle" fill="#141413" fontSize="13.5" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">客户不懂、需口头解释</text>
                <line x1="394" y1="36" x2="416" y2="36" stroke="#66635e" strokeWidth="1.25" markerEnd="url(#rule-arrow-muted)" />

                <rect x="420" y="6" width="164" height="60" fill="#fcfcfb" stroke="#66635e" strokeWidth="1.15" />
                <text x="502" y="27" textAnchor="middle" fill="#66635e" fontSize="11.5" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">03 前端承接</text>
                <text x="502" y="48" textAnchor="middle" fill="#141413" fontSize="13.5" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">客服 / 维护向上转交</text>
                <line x1="584" y1="36" x2="606" y2="36" stroke="#66635e" strokeWidth="1.25" markerEnd="url(#rule-arrow-muted)" />

                <rect x="610" y="6" width="148" height="60" fill="#fcfcfb" stroke="#66635e" strokeWidth="1.15" />
                <text x="684" y="27" textAnchor="middle" fill="#66635e" fontSize="11.5" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">04 中台流转</text>
                <text x="684" y="48" textAnchor="middle" fill="#141413" fontSize="13.5" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">运营跨组找风控</text>
                <line x1="758" y1="36" x2="780" y2="36" stroke="#66635e" strokeWidth="1.25" markerEnd="url(#rule-arrow-muted)" />

                <rect x="784" y="6" width="176" height="60" fill="#fcfcfb" stroke="#1a365d" strokeWidth="1.35" />
                <text x="872" y="27" textAnchor="middle" fill="#1a365d" fontSize="11.5" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">05 后端核实</text>
                <text x="872" y="48" textAnchor="middle" fill="#1a365d" fontSize="13.5" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">风控核查并回传</text>

                <path d="M 872 66 L 872 104 L 308 104 L 308 70" fill="none" stroke="#1a365d" strokeWidth="1.4" strokeDasharray="5 3" markerEnd="url(#rule-arrow-return)" />
                <rect x="338" y="92" width="504" height="24" fill="#fcfcfb" />
                <text x="590" y="108" textAnchor="middle" fill="#1a365d" fontSize="12.5" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                  ↺ 原路回传（风控 → 运营 → 维护 / 客服 → 客户）：全链条高负荷流转，实际增量有限
                </text>
              </svg>
            </div>

            <div className="md:hidden text-[13px] text-[#52504c] leading-[1.6]">
              复杂规则及流程 → 客户不懂体验不好 → 客服/维护 → 运营 → 风控核查 → 原路回传解答（多部门来回流转，实际增量有限）。
            </div>

            <div className="pt-3.5 border-t border-[#ebe8e1] grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:gap-x-10 divide-[#ebe8e1] text-[13.5px] leading-[1.64]">
              <div className="py-2.5 md:py-0 space-y-1">
                <div className="font-bold text-[#141413]">
                  <span className="text-[#1a365d] mr-1.5">01 客户体验负面影响</span>
                  刷子配合走完，正常与潜力客户体验不好
                </div>
                <p className="text-[#52504c]">
                  {highlightNumbers(
                    "发钱让用户体验并转化为优质客户时，规则一复杂：[[套利刷子]]为了套利反而会配合走完；而[[正常客户、有潜力的客户与非套利客户]]面对“这不能提、那不能提、还要补这补那”，整体体验不好，影响后续转化。"
                  )}
                </p>
              </div>

              <div className="py-2.5 md:py-0 space-y-1">
                <div className="font-bold text-[#141413]">
                  <span className="text-[#1a365d] mr-1.5">02 内部高昂综合成本</span>
                  人多 × 跨地区 = 远高于工资的综合支出
                </div>
                <p className="text-[#52504c]">
                  {highlightNumbers(
                    "为解释与适配繁琐流程需要多配专人对接；人数一多且分布在不同地区，开销绝不只是纯人力工资，而是[[场地、服务、管理乃至跨区转移与签证]]叠加的极高综合成本，最终拉低整体 ROI。"
                  )}
                </p>
              </div>
            </div>
          </div>

          {/* 二、破除惯性前置条件：存在不一定合理 */}
          <div className="py-5 grid grid-cols-1 lg:grid-cols-[minmax(0,38%)_minmax(0,1fr)] gap-4 lg:gap-10 items-baseline">
            <div className="space-y-1">
              <div className="text-[12.5px] font-bold text-[#1a365d]">
                认知前置 · 存在不一定合理
              </div>
              <p className="text-[14px] text-[#141413] font-medium leading-[1.6]">
                面对“[[原来就是这样]]”、“[[原来就有这规则流程]]”、“[[原来就需要 50 个人]]”等惯性反馈，必须反过来深度挖掘重估：
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6 text-[13px] leading-[1.6] border-t border-[#ebe8e1] pt-3 lg:border-t-0 lg:pt-0">
              {reevaluationAxes.map((a) => (
                <div key={a.code}>
                  <div className="font-bold text-[#141413]">
                    <span className="text-[#1a365d] mr-1.5 tabular-nums">{a.code}</span>
                    {a.label}
                  </div>
                  <p className="text-[#52504c]">{a.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* 6.3 路径与实证：以系统为核心，人效即竞争力 */}
      <div id="section-6.3" className="report-module-stack scroll-mt-18">
        <ReportSectionHeader
          title="6.3 路径与实证：以系统为核心，人效即竞争力"
          rightContent={<SectionTrail nodes={BREAKTHROUGH_DISCUSSION_NODES} currentIndex={2} />}
        />

        {/* 一、怎么干：以系统为核心，立体系拆环节分步替代 */}
        <div className="report-module-stack pt-1">
          <ReportSubmoduleHeader
            title="怎么落地 · 以系统为核心，立体系、拆环节、分步取代人工"
            rightContent="第一核心以系统为主轴 · 不搞一刀切"
          />

          <div className="border-t border-t-[#141413] border-b border-b-[#141413] bg-[#fcfcfb] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:gap-x-7 divide-[#ebe8e1]">
            {systemSteps.map((step, idx) => (
              <div
                key={step.code}
                className={`py-4 sm:py-5 space-y-1.5 ${
                  idx >= 2 ? "sm:border-t sm:border-[#ebe8e1] lg:border-t-0" : ""
                }`}
              >
                <div className="flex items-baseline justify-between">
                  <span
                    className={`text-[15px] font-bold ${
                      step.accent ? "text-[#1a365d]" : "text-[#141413]"
                    }`}
                  >
                    <span className="text-[12.5px] mr-1.5 tabular-nums">{step.code}</span>
                    {step.title}
                  </span>
                  {idx < systemSteps.length - 1 && (
                    <span className="hidden lg:inline text-[12px] text-[#78736a]" aria-hidden="true">→</span>
                  )}
                </div>
                <p className="text-[13px] text-[#52504c] leading-[1.6]">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* 二、内部实证与核心落点（一体化收口：风控实证 + 非单纯减员 + 组织竞争力） */}
        <div id="section-6.3-proof" className="report-module-stack pt-1 scroll-mt-18">
          <ReportSubmoduleHeader
            title="内部实证与结论 · 风控一年多“减人稳量质优”，人效即拿不走的竞争力"
            rightContent="靠的不是加班硬扛，而是理念转变"
          />

          <div className="border-t border-t-[#141413] border-b border-b-[#141413] bg-[#fcfcfb] divide-y divide-[#d6d3cc] tabular-nums">
            {/* 4项硬指标 */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:gap-x-7 divide-[#ebe8e1]">
              {proofMetrics.map((m, idx) => (
                <div
                  key={m.label}
                  className={`py-4 sm:py-5 space-y-1 ${
                    idx >= 2 ? "sm:border-t sm:border-[#ebe8e1] lg:border-t-0" : ""
                  }`}
                >
                  <div className="text-[12.5px] font-semibold text-[#52504c]">{m.label}</div>
                  <div
                    className={`text-[17px] font-bold leading-snug ${
                      m.accent ? "text-[#1a365d]" : "text-[#141413]"
                    }`}
                  >
                    {m.main}
                  </div>
                  <div className="text-[12.5px] text-[#52504c] leading-[1.5]">
                    {highlightNumbers(m.sub)}
                  </div>
                </div>
              ))}
            </div>

            {/* 归因 + 最终定调 */}
            <div className="py-4 grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-10 text-[13.5px] leading-[1.64]">
              <div>
                <div className="font-bold text-[#141413] mb-1">是如何做到的？——理念的转变</div>
                <p className="text-[#52504c]">
                  {highlightNumbers(
                    `人数减至 [[${HEADCOUNT.q4} 人]]、承接约 [[488.5 万单/月]]未减，核心指标反而全向好，靠的正是理念转变：不唯拦截额堆人头，低风险交由云盾直出，简化流程并沉淀为 [[${ASSETS.rulesQ4} 条]]规则与 [[${ASSETS.paramsQ4} 项]]参数。`
                  )}
                </p>
              </div>
              <div>
                <div className="font-bold text-[#1a365d] mb-1">不是为了减员而减员，而是拿不走的组织能力</div>
                <p className="text-[#141413]">
                  只砍人数不理顺规则与系统，人力必反弹；高人效背后体现的是系统成熟度与跨部门协同力，这种组织能力才是所有竞争对手拿不走、也比不了的核心竞争力。
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
