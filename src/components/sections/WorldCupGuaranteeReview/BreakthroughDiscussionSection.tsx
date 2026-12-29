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
    tag: "客观环境",
    title: "认清账本、客源与人效现状",
    point: "存量新增受限、同行人效差距明显，且风控同时牵动成本与损失两端。",
  },
  {
    step: "02",
    target: "#section-6.2",
    tag: "方向选择",
    title: "在开源节流中推导主抓节流",
    point: "开源周期空间不确定；向内压降跨地综合成本与损失确定可控、立竿见影。",
    accent: true,
  },
  {
    step: "03",
    target: "#section-6.3",
    tag: "症结剖析",
    title: "查清可优化点与惯性原因",
    point: "复杂规则伤正常客户体验、养多地人力；破除“原来如此”，三维重估。",
  },
  {
    step: "04",
    target: "#section-6.4",
    tag: "落地方向",
    title: "以系统为核心＋风控一年实证",
    point: "立体系拆环节、删冗代人分步建；风控人降量稳指标全优，靠理念转变。",
    accent: true,
  },
];

const trafficSources = [
  {
    code: "01",
    type: "行业新",
    detail: "受大政策、国内舆论及出入境收紧制约，纯新客占比极有限，难成规模增量。",
  },
  {
    code: "02",
    type: "行业老 · 平台新",
    detail: "行业存量迁移客户熟悉机制、黏性偏弱，可深度挖掘的价值相对有限。",
  },
  {
    code: "03",
    type: "平台老",
    detail: "本体系老客户在多平台反复开号寻找套利空间，无净增量且增审核压力。",
  },
];

const systemSteps = [
  {
    code: "01",
    title: "立体系、拆环节",
    desc: "不搞零敲碎打打补丁，先建全局流程体系，把各环节逐一拆解找准系统切入点。",
    accent: true,
  },
  {
    code: "02",
    title: "删不必要",
    desc: "经有效性、ROI 与必要性重审，压根多余的规则和流转节点直接裁撤，不搬上系统。",
  },
  {
    code: "03",
    title: "必要环节交系统",
    desc: "对确有必要保留的关键环节，不再靠堆人消化，优先用系统判定与流转取代人工。",
    accent: true,
  },
  {
    code: "04",
    title: "一步步推进建设",
    desc: "按高频痛点与可控度排出先后节奏，成熟一环替换一环，稳步完成能力切换。",
  },
];

const proofMetrics = [
  {
    label: "在职人数显著压降",
    main: `${HEADCOUNT.q1} → ${HEADCOUNT.q4} 人`,
    sub: `较峰值 ${HEADCOUNT.peak} 人净减 ${HEADCOUNT.peak - HEADCOUNT.q4} 人（较 Q1 ${HEADCOUNT.netPct}）`,
  },
  {
    label: "承接总单量平稳",
    main: "约 488.5 万单 / 月",
    sub: "全年总单量无明显缩水，同体量压力未减",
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
      {/* 全章四步推演总览条 */}
      <nav
        aria-label="第六章四步推演主线"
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

      {/* 6.1 第一部分：先分析客观环境 */}
      <div id="section-6.1" className="report-module-stack scroll-mt-18">
        <ReportSectionHeader
          title="6.1 客观环境：平台损益结构、外部客源与同行对标"
          rightContent={<SectionTrail nodes={BREAKTHROUGH_DISCUSSION_NODES} currentIndex={0} />}
        />

        <div className="report-exhibit-band border-t border-t-[#141413] border-b border-b-[#141413] bg-[#fcfcfb] divide-y divide-[#d6d3cc]">
          {/* 一、先摆清平台损益公式及部门权责 */}
          <div className="py-4 sm:py-5 space-y-3">
            <div className="flex flex-wrap items-baseline justify-between gap-2 tabular-nums">
              <div className="text-[15px] font-bold text-[#141413]">
                <span>平台经营账本：净收益 = 收入</span>
                <span className="text-[12.5px] font-normal text-[#52504c] ml-1">（业绩部门）</span>
                <span className="mx-1.5 text-[#66635e]">−</span>
                <span>成本</span>
                <span className="text-[12.5px] font-normal text-[#52504c] ml-1">（所有部门 · 含风控）</span>
                <span className="mx-1.5 text-[#1a365d]">−</span>
                <span className="text-[#1a365d]">损失</span>
                <span className="text-[12.5px] font-semibold text-[#1a365d] ml-1">（风控部门）</span>
              </div>
              <span className="text-[12.5px] font-semibold text-[#1a365d]">
                风控既在成本盘中，又直接对应损失项
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:gap-x-8 divide-[#ebe8e1] text-[13.5px] leading-[1.6]">
              <div className="py-2 md:py-0">
                <span className="font-bold text-[#141413]">收入端（业绩部门）：</span>
                <span className="text-[#52504c]">直接关联市场、运营等业绩部门，受外部流量与行业政策约束大。</span>
              </div>
              <div className="py-2 md:py-0">
                <span className="font-bold text-[#141413]">成本端（所有部门含风控）：</span>
                <span className="text-[#52504c]">涵盖全平台各部门日常用人与运营投入，风控部门同样身处其中。</span>
              </div>
              <div className="py-2 md:py-0">
                <span className="font-bold text-[#1a365d]">损失端（恰好对应风控）：</span>
                <span className="text-[#141413]">套利与差错直接冲减净收益，风控在全局中起着不可替代的守门作用。</span>
              </div>
            </div>
          </div>

          {/* 二、再看外部客源现状 + 横向人效现实 */}
          <div className="py-4 sm:py-5 space-y-3">
            <div className="text-[13.5px] font-bold text-[#141413]">
              外部存量市场三类客户来源（收入端拓展面临的现实限制）
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:gap-x-8 divide-[#ebe8e1] text-[13px] leading-[1.6]">
              {trafficSources.map((src) => (
                <div key={src.code} className="py-2 md:py-0 space-y-1">
                  <div className="font-bold text-[#141413]">
                    <span className="text-[#1a365d] mr-1.5 tabular-nums">{src.code}</span>
                    {src.type}
                  </div>
                  <p className="text-[#52504c]">{src.detail}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="py-3.5 text-[13.5px] text-[#262523] leading-[1.64]">
            <strong className="text-[#1a365d] mr-2">内部横向对标现实：</strong>
            相比行业竞争对手与其他主流平台，我方整体人数规模与人均效能目前仍偏低，具备明显的内生优化空间。
          </div>
        </div>
      </div>

      {/* 6.2 第二部分：在客观环境挑战下，推导出主要选“节流” */}
      <div id="section-6.2" className="report-module-stack scroll-mt-18">
        <ReportSectionHeader
          title="6.2 方向选择：为何在开源与节流之间主抓节流"
          rightContent={<SectionTrail nodes={BREAKTHROUGH_DISCUSSION_NODES} currentIndex={1} />}
        />

        <div className="report-exhibit-band border-t border-t-[#141413] border-b border-b-[#141413] bg-[#fcfcfb]">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[680px] border-collapse text-left text-[13.5px]">
              <thead>
                <tr className="border-b border-[#141413] text-[12.5px] font-semibold text-[#52504c]">
                  <th className="py-2.5 pl-0 pr-4 w-[18%]">推演维度</th>
                  <th className="py-2.5 px-4 w-[39%]">开源路径（向外部要增量）</th>
                  <th className="py-2.5 pl-4 pr-0 w-[43%] text-[#1a365d] font-bold">
                    节流路径（压降综合成本 · 守住风控损失）
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#eeebe4]">
                <tr>
                  <td className="py-3.5 pl-0 pr-4 align-top font-bold text-[#141413] whitespace-nowrap">
                    确定性与周期
                  </td>
                  <td className="py-3.5 px-4 align-top text-[#52504c] leading-[1.62]">
                    {highlightNumbers("受政策与存量结构制约，挑战大且[[周期多久、空间多少皆不确定]]。")}
                  </td>
                  <td className="py-3.5 pl-4 pr-0 align-top text-[#141413] leading-[1.62] border-l border-[#ebe8e1]">
                    {highlightNumbers("完全可控、无需看外部脸色——[[做了立刻就有收益]]，不做便是每天发生的刚性支出。")}
                  </td>
                </tr>
                <tr>
                  <td className="py-3.5 pl-0 pr-4 align-top font-bold text-[#141413] whitespace-nowrap">
                    真实经营代价
                  </td>
                  <td className="py-3.5 px-4 align-top text-[#52504c] leading-[1.62]">
                    拉新与活动投入回本慢，若前端体验与后端流失没控住，投入极易被摊薄。
                  </td>
                  <td className="py-3.5 pl-4 pr-0 align-top text-[#141413] leading-[1.62] border-l border-[#ebe8e1]">
                    {highlightNumbers("成本绝不只是“纯人头费”——人多且分散不同地区，带来的[[场地、服务、管理乃至转移与签证]]等综合成本极高，节流收益成倍放大。")}
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
          <div className="py-3 border-t border-[#d6d3cc] text-[13.5px] font-medium text-[#141413]">
            <strong className="text-[#1a365d] mr-2">推导结论：</strong>
            外部开源高度不确定，内部既有明显人效差距、又背负高昂跨地综合成本，因此当下阶段必须优先主抓<span className="font-bold text-[#1a365d]">节流</span>（降综合成本 + 减风控损失）。
          </div>
        </div>
      </div>

      {/* 6.3 第三部分：怎么去节流？分析当前可优化的点及原因 */}
      <div id="section-6.3" className="report-module-stack scroll-mt-18">
        <ReportSectionHeader
          title="6.3 症结剖析：当前可优化的点及背后原因"
          rightContent={<SectionTrail nodes={BREAKTHROUGH_DISCUSSION_NODES} currentIndex={2} />}
        />

        <div className="report-exhibit-band border-t border-t-[#141413] border-b border-b-[#141413] bg-[#fcfcfb] divide-y divide-[#d6d3cc]">
          {/* 一、可优化点：复杂规则及流程造成的“内部高成本 + 正常用户体验不好” */}
          <div className="py-5 space-y-4">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <span className="text-[14px] font-bold text-[#141413]">
                可优化点 · 存在复杂的规则及流程，同时拖累内部人效与外部用户体验
              </span>
              <span className="text-[12.5px] text-[#52504c]">以发红利体验金为例</span>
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
                  ↺ 原路回传（风控 → 运营 → 维护 / 客服 → 客户）：多部门高负荷流转，实际增量有限
                </text>
              </svg>
            </div>

            <div className="md:hidden text-[13px] text-[#52504c] leading-[1.6]">
              复杂规则及流程 → 客户不懂体验不好 → 客服/维护 → 运营 → 风控核查 → 原路回传解答（多部门来回流转，实际增量有限）。
            </div>

            <div className="pt-3.5 border-t border-[#ebe8e1] grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:gap-x-10 divide-[#ebe8e1] text-[13.5px] leading-[1.64]">
              <div className="py-2.5 md:py-0 space-y-1">
                <div className="font-bold text-[#141413]">为什么服务了流程，还产生高人力与低 ROI？</div>
                <p className="text-[#52504c]">
                  为解释与适配这些复杂规则和流程，各部门不得不配专人来回对齐、充当“传话筒”；人多且分散各地，直接推高综合成本，实际净增量有限、ROI 偏低。
                </p>
              </div>
              <div className="py-2.5 md:py-0 space-y-1">
                <div className="font-bold text-[#1a365d]">发红利场景下，对两类客户究竟带来了什么效果？</div>
                <p className="text-[#141413]">
                  {highlightNumbers(
                    "发钱送体验本为发展优质客户，但规则一复杂：[[套利刷子]]会为获利配合走完流程；而[[正常客户、有潜力的客户与非套利客户]]面对“这不能提、那不能提、还要补这补那”，整体体验明显不好。"
                  )}
                </p>
              </div>
            </div>
          </div>

          {/* 二、背后认知原因：存在不一定合理 */}
          <div className="py-5 grid grid-cols-1 lg:grid-cols-[minmax(0,38%)_minmax(0,1fr)] gap-4 lg:gap-10 items-baseline">
            <div className="space-y-1">
              <div className="text-[12.5px] font-bold text-[#1a365d]">
                认知原因 · 习惯了“原来如此”，忽视了存在不一定合理
              </div>
              <p className="text-[13.5px] text-[#262523] leading-[1.62]">
                {highlightNumbers(
                  "日常常见“[[原来就是这样]]”、“[[原来就有这规则流程]]”、“[[原来就需要 50 个人]]”的反馈。必须反过来深挖，按三把尺子重新评估："
                )}
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6 text-[13px] leading-[1.6] border-t border-[#ebe8e1] pt-3 lg:border-t-0 lg:pt-0">
              <div>
                <div className="font-bold text-[#141413]">01 有效性</div>
                <p className="text-[#52504c]">放到今天看，是否还真能解决风险或产出价值？</p>
              </div>
              <div>
                <div className="font-bold text-[#141413]">02 综合 ROI</div>
                <p className="text-[#52504c]">把跨地场地、服务、管理与签证算进去划不划算？</p>
              </div>
              <div>
                <div className="font-bold text-[#1a365d]">03 必要性</div>
                <p className="text-[#52504c]">以今天条件重设，这条规则或配置是否压根不必存在？</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 6.4 第四部分：最终要往哪个方向做才能去节流？ */}
      <div id="section-6.4" className="report-module-stack scroll-mt-18">
        <ReportSectionHeader
          title="6.4 落地方向：往哪做才能真正做到节流"
          rightContent={<SectionTrail nodes={BREAKTHROUGH_DISCUSSION_NODES} currentIndex={3} />}
        />

        {/* 一、做法方向：以系统为核心，建体系、拆环节、分步取代人工 */}
        <div className="report-module-stack pt-1">
          <ReportSubmoduleHeader
            title="核心方向 · 以系统为核心，建体系、拆环节、一步步建设替代"
            rightContent="先去掉压根不必要的，再用系统接管必要的"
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

        {/* 二、内部实证：风控过去一年多已经跑通，靠的是理念转变 */}
        <div className="report-module-stack pt-1">
          <ReportSubmoduleHeader
            title="风控实证 · 人数压降、单量不减、指标全向好，人效即拿不走的能力"
            rightContent="实绩印证这条节流方向走得通"
          />

          <div className="border-t border-t-[#141413] border-b border-b-[#141413] bg-[#fcfcfb] divide-y divide-[#d6d3cc] tabular-nums">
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

            <div className="py-4 grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-10 text-[13.5px] leading-[1.64]">
              <div>
                <div className="font-bold text-[#141413] mb-1">是如何做到的？——回到理念的转变</div>
                <p className="text-[#52504c]">
                  {highlightNumbers(
                    `团队从 [[${HEADCOUNT.peak} 人]]降至 [[${HEADCOUNT.q4} 人]]，承接约 [[488.5 万单/月]]未见明显变化而指标全部变好，靠的正是理念转变：不唯拦截额堆人头，低风险交由云盾系统直出，简化冗余流转并固化为 [[${ASSETS.rulesQ4} 条]]规则与 [[${ASSETS.paramsQ4} 项]]参数。`
                  )}
                </p>
              </div>
              <div>
                <div className="font-bold text-[#1a365d] mb-1">不是为了减员而减员，而是拿不走的竞争力</div>
                <p className="text-[#141413]">
                  只硬砍人数不理顺规则与系统，人力很快会反弹；提升人效真正体现的是体系清晰度与组织协同力，这才是所有其他平台拿不走、也比不了的核心竞争力。
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
