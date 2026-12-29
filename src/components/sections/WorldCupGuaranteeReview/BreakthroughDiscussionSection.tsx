import React from "react";
import { ReportSectionHeader, SectionTrail } from "../../ReportSections";
import { highlightNumbers, BREAKTHROUGH_DISCUSSION_NODES } from "./utils";

interface RootCauseRow {
  code: string;
  dimension: string;
  symptom: string;
  direction: string;
  focusQuestion: string;
}

const rootCauseRows: RootCauseRow[] = [
  {
    code: "01",
    dimension: "协作机制",
    symptom:
      "习惯依赖大量线下口头约定的特殊协作规则，需要不少人充当[[“传话筒”]]反复同步与转达，人力浪费大、整体效率低。",
    direction:
      "将特殊协作规则从线下口头转为[[线上明确标准与统一流程]]，缩短传递链路，减少人为中转节点。",
    focusQuestion:
      "优先盘点高频依赖口头约定、群内转达和人工盯防的特殊协作规则。",
  },
  {
    code: "02",
    dimension: "治理思维",
    symptom:
      "惯用[[单点思维]]打补丁：出现一个问题补一道人工环节，问题反复发生，人力规模随之不断叠加。",
    direction:
      "以[[体系性思维]]从根源治理，把分散的人工动作沉淀为一套可闭环、可演进的[[自动化体系]]。",
    focusQuestion:
      "评估每个重复动作能否上升为规则、流程与系统能力，从源头消减工作量。",
  },
];

interface DiscussionPrompt {
  code: string;
  topic: string;
  question: string;
  hint: string;
}

const discussionPrompts: DiscussionPrompt[] = [
  {
    code: "01",
    topic: "思维共识",
    question: "是否已真正达成共识：不再默认靠“堆人”消化流程与风控问题？",
    hint: "不改思维，局部降本只会演变为短期紧缩。",
  },
  {
    code: "02",
    topic: "去传话筒",
    question: "哪些线下口头约定的特殊协作规则，最值得优先取消或线上化？",
    hint: "先拆掉消耗人力的中转层，再谈精简规模。",
  },
  {
    code: "03",
    topic: "体系根治",
    question: "哪些高频重复的单点事项，最适合纳入体系化、自动化建设？",
    hint: "以自动化替代重复人工，实现可持续的效率跃升。",
  },
];

export const BreakthroughDiscussionSection: React.FC = () => {
  return (
    <div id="section-breakthrough-discussion" className="report-chapter-content">
      {/* 6.1 现实约束：开源受阻，唯有节流 */}
      <div id="section-6.1" className="report-module-stack scroll-mt-18">
        <ReportSectionHeader
          title="6.1 现实约束：开源难，唯有节流"
          rightContent={<SectionTrail nodes={BREAKTHROUGH_DISCUSSION_NODES} currentIndex={0} />}
        />

        <div className="report-thesis-rule">
          <p className="text-[15.5px] sm:text-[17px] text-[#262523] leading-[1.72] font-normal">
            {highlightNumbers(
              "当行业步入存量阶段且目标市场政策持续收紧，外部增长空间被显著压缩；[[开源相对艰难，破局重心只能落回节流]]。"
            )}
          </p>
        </div>

        {/* 逻辑推演横轨（SVG） */}
        <div className="report-exhibit-band border-t border-t-[#141413] border-b border-b-[#d6d3cc] bg-[#fcfcfb] py-5 sm:py-6">
          <div className="hidden md:block">
            <svg
              viewBox="0 0 960 96"
              className="w-full h-auto block select-none"
              role="img"
              aria-label="破局推演链条：存量市场与政策收紧导致开源受阻，只能转向节流，而节流前提是转变靠堆人的惯性思维，从根因推进精简。"
            >
              <defs>
                <marker
                  id="bt-arrow-muted"
                  viewBox="0 0 8 8"
                  refX="6"
                  refY="4"
                  markerWidth="6"
                  markerHeight="6"
                  orient="auto"
                >
                  <path d="M1 1.5 L6.5 4 L1 6.5" fill="none" stroke="#66635e" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
                </marker>
                <marker
                  id="bt-arrow-accent"
                  viewBox="0 0 8 8"
                  refX="6"
                  refY="4"
                  markerWidth="6"
                  markerHeight="6"
                  orient="auto"
                >
                  <path d="M1 1.5 L6.5 4 L1 6.5" fill="none" stroke="#1a365d" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </marker>
              </defs>

              {/* 节点 1：外部环境 */}
              <rect x="0" y="14" width="212" height="68" fill="#fcfcfb" stroke="#66635e" strokeWidth="1.15" />
              <text x="106" y="39" textAnchor="middle" fill="#66635e" fontSize="11.5" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">
                大环境约束
              </text>
              <text x="106" y="61" textAnchor="middle" fill="#141413" fontSize="14.5" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                存量市场 · 政策收紧
              </text>

              <line x1="212" y1="48" x2="246" y2="48" stroke="#66635e" strokeWidth="1.25" markerEnd="url(#bt-arrow-muted)" />

              {/* 节点 2：开源难 */}
              <rect x="250" y="14" width="186" height="68" fill="#f5f3ef" stroke="#c7c4bc" strokeWidth="1.15" />
              <text x="343" y="39" textAnchor="middle" fill="#66635e" fontSize="11.5" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">
                开源角度
              </text>
              <text x="343" y="61" textAnchor="middle" fill="#52504c" fontSize="14.5" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                新客少 · 入金受压
              </text>

              <line x1="436" y1="48" x2="470" y2="48" stroke="#1a365d" strokeWidth="1.35" markerEnd="url(#bt-arrow-accent)" />

              {/* 节点 3：转向节流 */}
              <rect x="474" y="14" width="196" height="68" fill="#fcfcfb" stroke="#1a365d" strokeWidth="1.35" />
              <text x="572" y="39" textAnchor="middle" fill="#1a365d" fontSize="11.5" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">
                唯一破局方向
              </text>
              <text x="572" y="61" textAnchor="middle" fill="#1a365d" fontSize="14.5" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                聚焦内部节流
              </text>

              <line x1="670" y1="48" x2="704" y2="48" stroke="#1a365d" strokeWidth="1.5" markerEnd="url(#bt-arrow-accent)" />

              {/* 节点 4：思维转变 */}
              <rect x="708" y="14" width="252" height="68" fill="#1a365d" stroke="#1a365d" strokeWidth="1.5" />
              <text x="834" y="39" textAnchor="middle" fill="#d8e2ee" fontSize="11.5" fontWeight="600" fontFamily="var(--font-sans, sans-serif)">
                核心前提
              </text>
              <text x="834" y="61" textAnchor="middle" fill="#fcfcfb" fontSize="14.5" fontWeight="700" fontFamily="var(--font-sans, sans-serif)">
                打破“靠堆人”思维惯性
              </text>
            </svg>
          </div>

          <div className="md:hidden grid grid-cols-1 divide-y divide-[#ebe8e1] text-[13.5px]">
            <div className="pb-2.5">
              <span className="text-[#66635e] font-semibold mr-2">01 大环境</span>
              <span className="font-bold text-[#141413]">存量市场 · 政策收紧</span>
            </div>
            <div className="py-2.5">
              <span className="text-[#66635e] font-semibold mr-2">02 开源难</span>
              <span className="font-medium text-[#52504c]">新客少 · 入金受压</span>
            </div>
            <div className="py-2.5">
              <span className="text-[#1a365d] font-semibold mr-2">03 破局点</span>
              <span className="font-bold text-[#1a365d]">聚焦内部节流</span>
            </div>
            <div className="pt-2.5">
              <span className="text-[#1a365d] font-semibold mr-2">04 前提</span>
              <span className="font-bold text-[#1a365d]">打破“靠堆人”思维惯性</span>
            </div>
          </div>
        </div>

        {/* 开源 vs 节流 对照双栏 */}
        <div className="border-b border-b-[#141413] grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:gap-x-10 divide-[#ebe8e1] items-stretch">
          <div className="py-5 sm:py-6 flex flex-col justify-between gap-4">
            <div className="space-y-3">
              <div className="flex items-baseline justify-between gap-2 pb-2 border-b border-[#ebe8e1]">
                <h4 className="text-[16px] font-bold text-[#141413]">
                  <span className="text-[13px] font-semibold text-[#66635e] mr-2">01</span>
                  开源角度
                </h4>
                <span className="text-[12.5px] font-medium text-[#52504c]">外部约束 · 空间有限</span>
              </div>
              <dl className="space-y-2.5 text-[14px] leading-[1.64]">
                <div>
                  <dt className="font-semibold text-[#141413]">进入存量市场</dt>
                  <dd className="text-[#52504c]">行业新增客户明显减少，增长越来越难依靠自然获客拉动。</dd>
                </div>
                <div>
                  <dt className="font-semibold text-[#141413]">目标市场政策收紧</dt>
                  <dd className="text-[#52504c]">外部监管与通道政策趋严，对客户入金造成极大冲击。</dd>
                </div>
              </dl>
            </div>
            <p className="pt-3 border-t border-[#ebe8e1] text-[13.5px] text-[#52504c] leading-[1.58]">
              结论：开源短期受制于大环境，难以作为当下破局主线。
            </p>
          </div>

          <div className="py-5 sm:py-6 flex flex-col justify-between gap-4">
            <div className="space-y-3">
              <div className="flex items-baseline justify-between gap-2 pb-2 border-b border-[#1a365d]/30">
                <h4 className="text-[16px] font-bold text-[#1a365d]">
                  <span className="text-[13px] font-semibold text-[#1a365d] mr-2">02</span>
                  节流角度
                </h4>
                <span className="text-[12.5px] font-semibold text-[#1a365d]">内部可为 · 破局关键</span>
              </div>
              <dl className="space-y-2.5 text-[14px] leading-[1.64]">
                <div>
                  <dt className="font-semibold text-[#141413]">当前核心问题在思维</dt>
                  <dd className="text-[#262523]">
                    {highlightNumbers("惯性没有转变，依然依赖[[“依靠人的思维”与“靠堆人”]]去兜底问题。")}
                  </dd>
                </div>
                <div>
                  <dt className="font-semibold text-[#141413]">思维不变则无解</dt>
                  <dd className="text-[#262523]">如果不先切换这一底层认知，仅靠表面压缩难以找到真正出路。</dd>
                </div>
              </dl>
            </div>
            <p className="pt-3 border-t border-[#ebe8e1] text-[13.5px] font-semibold text-[#1a365d] leading-[1.58]">
              结论：节流的前提不是硬省，而是彻底改变“靠堆人”的解决方式。
            </p>
          </div>
        </div>
      </div>

      {/* 6.2 精简切入点：先找根因，而非硬砍人数 */}
      <div id="section-6.2" className="report-module-stack scroll-mt-18">
        <ReportSectionHeader
          title="6.2 精简切入点：先找根因，而非简单减员"
          rightContent={<SectionTrail nodes={BREAKTHROUGH_DISCUSSION_NODES} currentIndex={1} />}
        />

        <div className="report-thesis-rule">
          <p className="text-[15.5px] sm:text-[17px] text-[#262523] leading-[1.72] font-normal">
            {highlightNumbers(
              "精简人员不是简单粗暴地定一个减员目标，而是先看清[[切入点与根因在哪]]：哪些人力耗散在“传话筒”式协作里，哪些问题仍停留在单点修补。"
            )}
          </p>
        </div>

        {/* 新旧模式对照图（SVG） */}
        <div className="report-exhibit-band border-t border-t-[#141413] border-b border-b-[#d6d3cc] bg-[#fcfcfb] py-5 sm:py-6">
          <div className="flex flex-wrap items-baseline justify-between gap-2 pb-4">
            <span className="text-[13.5px] font-bold text-[#141413]">模式转向对照</span>
            <span className="text-[12.5px] text-[#52504c]">从消耗人力的中转与补丁，转向体系化自动闭环</span>
          </div>

          <div className="space-y-4">
            {/* 旧模式 */}
            <div className="grid grid-cols-1 lg:grid-cols-[110px_minmax(0,1fr)] gap-2 lg:gap-4 items-center">
              <span className="text-[12.5px] font-semibold text-[#66635e] whitespace-nowrap">过去做法</span>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 sm:gap-3 items-stretch text-[13px]">
                {[
                  { step: "01", text: "线下口头约定特殊规则" },
                  { step: "02", text: "人工充当传话筒转达" },
                  { step: "03", text: "单点打补丁、重复兜底" },
                  { step: "结果", text: "堆人 · 低效 · 难精简" },
                ].map((item, idx) => (
                  <div
                    key={item.step}
                    className={`border px-3 py-2.5 flex flex-col justify-center gap-0.5 ${
                      idx === 3
                        ? "bg-[#f5f3ef] border-[#c7c4bc] text-[#52504c]"
                        : "bg-[#fcfcfb] border-[#ebe8e1] text-[#262523]"
                    }`}
                  >
                    <span className="text-[11px] font-semibold text-[#66635e] tabular-nums">{item.step}</span>
                    <span className="font-medium leading-snug">{item.text}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* 新模式 */}
            <div className="grid grid-cols-1 lg:grid-cols-[110px_minmax(0,1fr)] gap-2 lg:gap-4 items-center">
              <span className="text-[12.5px] font-bold text-[#1a365d] whitespace-nowrap">探讨方向</span>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 sm:gap-3 items-stretch text-[13px]">
                {[
                  { step: "01", text: "特殊规则线上化、标准化" },
                  { step: "02", text: "去掉传话筒、系统直达" },
                  { step: "03", text: "体系性思维从根源治理" },
                  { step: "结果", text: "自动化 · 提效 · 可持续" },
                ].map((item, idx) => (
                  <div
                    key={item.step}
                    className={`border px-3 py-2.5 flex flex-col justify-center gap-0.5 ${
                      idx === 3
                        ? "bg-[#1a365d] border-[#1a365d] text-[#fcfcfb]"
                        : "bg-[#f6f8fb] border-[#d6dde8] text-[#141413]"
                    }`}
                  >
                    <span
                      className={`text-[11px] font-semibold tabular-nums ${
                        idx === 3 ? "text-[#d8e2ee]" : "text-[#1a365d]"
                      }`}
                    >
                      {item.step}
                    </span>
                    <span className="font-semibold leading-snug">{item.text}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* 两大根因对照表 */}
        <div className="overflow-x-auto border-t border-t-[#141413] border-b border-b-[#141413] bg-[#fcfcfb]">
          <table className="w-full min-w-[680px] border-collapse text-left text-[14px]">
            <thead>
              <tr className="border-b border-[#141413] text-[13px] font-semibold tracking-[0.03em] text-[#52504c]">
                <th className="py-2.5 pl-0 pr-4 w-[18%]">核心切入点</th>
                <th className="py-2.5 px-4 w-[31%]">根因与现状损耗</th>
                <th className="py-2.5 px-4 w-[31%]">破局方向</th>
                <th className="py-2.5 pl-4 pr-0 w-[20%]">探讨抓手</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#eeebe4]">
              {rootCauseRows.map((row) => (
                <tr key={row.code}>
                  <td className="py-4 pl-0 pr-4 align-top whitespace-nowrap">
                    <div className="flex items-baseline gap-2">
                      <span className="text-[13px] font-bold text-[#1a365d] tabular-nums">{row.code}</span>
                      <span className="text-[15.5px] font-bold text-[#141413]">{row.dimension}</span>
                    </div>
                  </td>
                  <td className="py-4 px-4 align-top text-[#52504c] leading-[1.68]">
                    {highlightNumbers(row.symptom)}
                  </td>
                  <td className="py-4 px-4 align-top text-[#141413] leading-[1.68]">
                    {highlightNumbers(row.direction)}
                  </td>
                  <td className="py-4 pl-4 pr-0 align-top text-[#262523] leading-[1.64]">
                    {row.focusQuestion}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* 6.3 开放讨论议题 */}
      <div id="section-6.3" className="report-module-stack scroll-mt-18">
        <ReportSectionHeader
          title="6.3 开放讨论：待共识的三个关键问题"
          rightContent={<SectionTrail nodes={BREAKTHROUGH_DISCUSSION_NODES} currentIndex={2} />}
        />

        <div className="border-t border-t-[#141413] border-b border-b-[#141413] divide-y divide-[#eeebe4] bg-[#fcfcfb]">
          {discussionPrompts.map((item) => (
            <div
              key={item.code}
              className="py-4 sm:py-5 grid grid-cols-1 md:grid-cols-[140px_minmax(0,1fr)_240px] gap-2 md:gap-6 items-baseline"
            >
              <div className="flex items-baseline gap-2 whitespace-nowrap">
                <span className="text-[13px] font-bold text-[#1a365d] tabular-nums">{item.code}</span>
                <span className="text-[15px] font-bold text-[#141413]">{item.topic}</span>
              </div>
              <p className="text-[15px] font-medium text-[#141413] leading-[1.6]">
                {item.question}
              </p>
              <p className="text-[13px] text-[#52504c] leading-[1.58] md:text-right">
                {item.hint}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
