import React from "react";
import { ReportSectionHeader, SectionTrail, SectionTrailNode } from "../../ReportSections";
import { highlightNumbers } from "./utils";

const getChapterStageNodes = (prefix: string): SectionTrailNode[] => [
  { label: "01 面临问题", href: `#section-${prefix}-problems` },
  { label: "02 解决策略", href: `#section-${prefix}-strategies` },
  { label: "03 阶段成果", href: `#section-${prefix}-outcomes` },
  { label: "04 详细说明", href: `#section-${prefix}-details` },
  { label: "05 后续重点", href: `#section-${prefix}-next-focus` },
];

export interface ConcisePointItem {
  label: string;
  text: string;
}

export interface ConciseStageBlock {
  summary: string;
  note?: string;
  points: ConcisePointItem[];
}

export interface DetailLinkItem {
  label: string;
  href: string;
}

export interface ChapterStructuredIntroProps {
  sectionIdPrefix: string;
  problems: ConciseStageBlock;
  strategies: ConciseStageBlock;
  outcomes: ConciseStageBlock;
  outcomeChildren?: React.ReactNode;
  detailLinks?: DetailLinkItem[];
  detailSummary?: string;
  detailChildren?: React.ReactNode;
}

const StageBlock: React.FC<{
  id: string;
  index: string;
  title: string;
  tone: "problem" | "strategy" | "outcome";
  block: ConciseStageBlock;
  trailNodes: SectionTrailNode[];
  currentIndex: number;
  children?: React.ReactNode;
}> = ({ id, index, title, tone, block, trailNodes, currentIndex, children }) => {
  const isOutcome = tone === "outcome";
  const isProblem = tone === "problem";

  return (
    <section id={id} className="scroll-mt-18 report-module-stack tabular-nums">
      {/* 独立醒目标题行（置于容器外部，与全篇 0.1 / 0.2 / 2.x / 3.x / 4.x 统一） */}
      <ReportSectionHeader
        title={
          <span className="inline-flex items-baseline gap-2.5 tabular-nums">
            <span
              className={
                isProblem
                  ? "text-[#9a3412]"
                  : isOutcome
                    ? "text-[#1b3b82]"
                    : "text-[#141413]"
              }
            >
              {index}
            </span>
            <span>{title}</span>
          </span>
        }
        rightContent={<SectionTrail nodes={trailNodes} currentIndex={currentIndex} />}
      />

      {/* 导语主旨句 */}
      <div className="report-thesis-rule space-y-2">
        <p className="text-[16.5px] sm:text-[17.5px] text-[#141413] leading-relaxed font-medium">
          {highlightNumbers(block.summary)}
        </p>
        {block.note && (
          <p className="text-[14.5px] sm:text-[15px] text-[#423e3a] leading-[1.68]">
            {highlightNumbers(block.note)}
          </p>
        )}
      </div>

      {/* 01 面临问题：暖棕细线清单；02 解决策略：白纸分栏立柱；03 阶段成果：暖纸底色锚定带 */}
      {block.points.length > 0 && isProblem ? (
        <div className="border-y border-[#d9d2c5] divide-y divide-[#e5dfd4]">
          {block.points.map((pt, idx) => (
            <div
              key={pt.label}
              className="py-4 sm:py-4.5 grid grid-cols-1 md:grid-cols-[240px_minmax(0,1fr)] gap-x-8 gap-y-1.5 items-baseline"
            >
              <div className="text-[16px] sm:text-[16.5px] font-bold text-[#9a3412] leading-snug">
                <span className="text-[#6e675e] font-semibold text-[14px] mr-2.5 tabular-nums">
                  0{idx + 1}
                </span>
                {pt.label}
              </div>
              <p className="text-[15.5px] sm:text-[16px] text-[#292524] leading-[1.72]">
                {highlightNumbers(pt.text)}
              </p>
            </div>
          ))}
        </div>
      ) : block.points.length > 0 && !isOutcome ? (
        <div
          className={`border-t-2 border-t-[#141413] border-b border-[#d9d2c5] grid grid-cols-1 items-stretch ${
            block.points.length === 2 ? "md:grid-cols-2" : "md:grid-cols-3"
          } divide-y md:divide-y-0 md:divide-x divide-[#e5dfd4]`}
        >
          {block.points.map((pt, idx) => (
            <div
              key={pt.label}
              className="py-4 sm:py-5 md:px-5 first:md:pl-0 last:md:pr-0 flex flex-col gap-2"
            >
              <div className="text-[16.5px] sm:text-[17px] font-bold leading-snug text-[#141413]">
                <span className="text-[#1b3b82] font-semibold text-[14px] mr-2 tabular-nums">
                  0{idx + 1}
                </span>
                {pt.label}
              </div>
              <p className="text-[15px] sm:text-[15.5px] text-[#292524] leading-[1.72]">
                {highlightNumbers(pt.text)}
              </p>
            </div>
          ))}
        </div>
      ) : block.points.length > 0 ? (
        <div
          className={`bg-[#efece4] border-t-2 border-t-[#1b3b82] grid grid-cols-1 items-stretch ${
            block.points.length === 2 ? "md:grid-cols-2" : "md:grid-cols-3"
          } divide-y md:divide-y-0 md:divide-x divide-[#d9d2c5]`}
        >
          {block.points.map((pt, idx) => (
            <div
              key={pt.label}
              className="p-5 sm:p-6 flex flex-col gap-2"
            >
              <div className="text-[16.5px] sm:text-[17px] font-bold leading-snug text-[#1b3b82]">
                <span className="text-[#6e675e] font-semibold text-[14px] mr-2 tabular-nums">
                  0{idx + 1}
                </span>
                {pt.label}
              </div>
              <p className="text-[15px] sm:text-[15.5px] text-[#292524] leading-[1.72]">
                {highlightNumbers(pt.text)}
              </p>
            </div>
          ))}
        </div>
      ) : null}

      {children ? <div className="report-module-stack">{children}</div> : null}
    </section>
  );
};

export const ChapterStructuredIntro: React.FC<ChapterStructuredIntroProps> = ({
  sectionIdPrefix,
  problems,
  strategies,
  outcomes,
  outcomeChildren,
  detailLinks,
  detailSummary,
  detailChildren,
}) => {
  const stageTrailNodes = getChapterStageNodes(sectionIdPrefix);

  return (
    <div id={`section-${sectionIdPrefix}-overview`} className="report-subsection-stack tabular-nums">
      {/* 01 面临问题 */}
      <StageBlock
        id={`section-${sectionIdPrefix}-problems`}
        index="01"
        title="面临问题"
        tone="problem"
        block={problems}
        trailNodes={stageTrailNodes}
        currentIndex={0}
      />

      {/* 02 解决策略 */}
      <StageBlock
        id={`section-${sectionIdPrefix}-strategies`}
        index="02"
        title="解决策略"
        tone="strategy"
        block={strategies}
        trailNodes={stageTrailNodes}
        currentIndex={1}
      />

      {/* 03 阶段成果 */}
      <StageBlock
        id={`section-${sectionIdPrefix}-outcomes`}
        index="03"
        title="阶段成果"
        tone="outcome"
        block={outcomes}
        trailNodes={stageTrailNodes}
        currentIndex={2}
      >
        {outcomeChildren}
      </StageBlock>

      {/* 04 详细说明 */}
      <section
        id={`section-${sectionIdPrefix}-details`}
        className="scroll-mt-18 report-module-stack"
      >
        <ReportSectionHeader
          title={
            <span className="inline-flex items-baseline gap-2.5 tabular-nums">
              <span className="text-[#141413]">04</span>
              <span>详细说明</span>
            </span>
          }
          rightContent={<SectionTrail nodes={stageTrailNodes} currentIndex={3} />}
        />

        {(detailSummary || (detailLinks && detailLinks.length > 0)) && (
          <div className="report-thesis-rule space-y-2.5">
            {detailSummary && (
              <p className="text-[16.5px] sm:text-[17.5px] text-[#141413] leading-relaxed font-medium">
                {highlightNumbers(detailSummary)}
              </p>
            )}

            {detailLinks && detailLinks.length > 0 && (
              <nav aria-label="本章详细说明导航" className="flex flex-wrap items-center gap-x-5 gap-y-2 text-[15px] font-medium">
                {detailLinks.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    className="text-[#1b3b82] hover:text-[#141413] border-b border-[#9cb0d4] hover:border-[#141413] pb-0.5 no-underline whitespace-nowrap"
                  >
                    {link.label}
                  </a>
                ))}
              </nav>
            )}
          </div>
        )}

        {detailChildren && <div>{detailChildren}</div>}
      </section>
    </div>
  );
};

export interface ChapterNextFocusSectionProps {
  sectionId: string;
  summary: string;
  points?: ConcisePointItem[];
  children?: React.ReactNode;
}

export const ChapterNextFocusSection: React.FC<ChapterNextFocusSectionProps> = ({
  sectionId,
  summary,
  points,
  children,
}) => {
  const prefix = sectionId.replace(/^section-/, "").replace(/-next-focus$/, "");
  const stageTrailNodes = getChapterStageNodes(prefix);

  return (
    <section id={sectionId} className="scroll-mt-18 report-module-stack tabular-nums">
      {/* 05 后续重点 */}
      <ReportSectionHeader
        title={
          <span className="inline-flex items-baseline gap-2.5 tabular-nums">
            <span className="text-[#9a3412]">05</span>
            <span>后续重点</span>
          </span>
        }
        rightContent={<SectionTrail nodes={stageTrailNodes} currentIndex={4} />}
      />

      <div className="report-thesis-rule">
        <p className="text-[16.5px] sm:text-[17.5px] text-[#141413] leading-relaxed font-medium">
          {highlightNumbers(summary)}
        </p>
      </div>

      {points && points.length > 0 && (
        <div
          className={`bg-[#efece4] border-t-2 border-t-[#9a3412] grid grid-cols-1 items-stretch ${
            points.length === 2 ? "md:grid-cols-2" : "md:grid-cols-3"
          } divide-y md:divide-y-0 md:divide-x divide-[#d9d2c5]`}
        >
          {points.map((pt, idx) => (
            <div key={pt.label} className="p-5 sm:p-6 flex flex-col gap-2">
              <div className="text-[16.5px] sm:text-[17px] font-bold text-[#9a3412] leading-snug">
                <span className="text-[#6e675e] font-semibold text-[14px] mr-2 tabular-nums">
                  0{idx + 1}
                </span>
                {pt.label}
              </div>
              <p className="text-[15px] sm:text-[15.5px] text-[#292524] leading-[1.72]">
                {highlightNumbers(pt.text)}
              </p>
            </div>
          ))}
        </div>
      )}

      {/* 下接本章仍存在问题与待加固项明细（如有） */}
      {children ? <div className="report-module-stack">{children}</div> : null}
    </section>
  );
};

export interface SubsectionBriefStripProps {
  problems: ConciseStageBlock;
  strategies: ConciseStageBlock;
  outcomes: ConciseStageBlock;
}

export const SubsectionBriefStrip: React.FC<SubsectionBriefStripProps> = ({
  problems,
  strategies,
  outcomes,
}) => {
  return (
    <div className="border-t-2 border-t-[#1b3b82] border-b border-[#d9d2c5] tabular-nums divide-y divide-[#e5dfd4]">
      {/* 主结论行：开放纸面排版 + 细线分层，消除连续 10 节厚重嵌套框感 */}
      <div className="py-4 sm:py-5 space-y-2.5">
        <div className="flex flex-col sm:flex-row sm:items-baseline gap-1.5 sm:gap-3.5">
          <span className="text-[13.5px] font-bold text-[#1b3b82] tracking-wide whitespace-nowrap shrink-0">
            本节结论
          </span>
          <p className="text-[16.5px] sm:text-[17.5px] font-bold text-[#141413] leading-[1.52]">
            {highlightNumbers(outcomes.summary)}
          </p>
        </div>

        {outcomes.points.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-1.5 pt-2.5 border-t border-dashed border-[#e5dfd4] text-[14.5px] leading-[1.68]">
            {outcomes.points.map((pt) => (
              <div key={pt.label} className="text-[#292524]">
                <strong className="text-[#1b3b82] font-semibold">{pt.label}：</strong>
                <span>{highlightNumbers(pt.text)}</span>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* 因果对照行：问题与策略单层并置，中间以 1px 竖线隔断 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 divide-y lg:divide-y-0 lg:divide-x divide-[#e5dfd4]">
        <div className="py-3.5 sm:py-4 lg:pr-6 flex flex-col gap-1.5">
          <div className="flex items-baseline gap-2.5 text-[14.5px] leading-[1.6]">
            <span className="text-[13.5px] font-bold text-[#9a3412] whitespace-nowrap shrink-0">
              问题
            </span>
            <span className="font-semibold text-[#141413]">{highlightNumbers(problems.summary)}</span>
          </div>
          {problems.points.length > 0 && (
            <div className="flex flex-col gap-1 text-[14px] text-[#423e3a] leading-[1.65]">
              {problems.points.map((pt) => (
                <div key={pt.label}>
                  <strong className="font-semibold text-[#292524]">{pt.label}：</strong>
                  <span>{highlightNumbers(pt.text)}</span>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="py-3.5 sm:py-4 lg:pl-6 flex flex-col gap-1.5">
          <div className="flex items-baseline gap-2.5 text-[14.5px] leading-[1.6]">
            <span className="text-[13.5px] font-bold text-[#141413] whitespace-nowrap shrink-0">
              策略
            </span>
            <span className="font-semibold text-[#141413]">{highlightNumbers(strategies.summary)}</span>
          </div>
          {strategies.points.length > 0 && (
            <div className="flex flex-col gap-1 text-[14px] text-[#423e3a] leading-[1.65]">
              {strategies.points.map((pt) => (
                <div key={pt.label}>
                  <strong className="font-semibold text-[#292524]">{pt.label}：</strong>
                  <span>{highlightNumbers(pt.text)}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export interface OutcomeMetricRowData {
  target: string;
  before: string;
  after: string;
  delta: string;
  change: string;
  accentChange?: boolean;
  /** True when the row represents a structural/composition milestone rather than a before-after numeric diff */
  milestoneMode?: boolean;
}

export const METRIC_SUBGRID_CLASS =
  "sm:grid-cols-[minmax(124px,1.5fr)_repeat(4,minmax(78px,1fr))] gap-x-3 xl:gap-x-4";

export const METRIC_OUTER_GRID_CLASS =
  "lg:grid-cols-[minmax(480px,54%)_minmax(0,46%)] xl:grid-cols-[minmax(560px,52%)_minmax(0,48%)]";

export const OutcomeMetricRow: React.FC<{
  item: OutcomeMetricRowData;
  isSecondary?: boolean;
  beforeLabel?: string;
  afterLabel?: string;
}> = ({ item, isSecondary = false, beforeLabel = "过去", afterLabel = "现在" }) => {
  const isTextualChange = !item.change.startsWith("+") && !item.change.startsWith("-");

  return (
    <div
      className={isSecondary ? "pt-3 mt-3 border-t border-dashed border-[#d9d2c5]" : ""}
    >
      {/* 移动端：diff 模式 4 列 / milestone 模式 3 列 */}
      <div className="sm:hidden">
        <div className="text-[14.5px] font-medium text-[#423e3a] mb-2">{item.target}</div>
        {item.milestoneMode ? (
          <div className="grid grid-cols-3 gap-2 tabular-nums">
            <div>
              <div className="text-[13px] text-[#4f4a45] mb-0.5">{beforeLabel}</div>
              <div className="text-[15px] font-normal text-[#4f4a45] leading-none">{item.before}</div>
            </div>
            <div>
              <div className="text-[13px] text-[#4f4a45] mb-0.5">{afterLabel}</div>
              <div className="text-[16px] font-bold text-[#141413] leading-none">{item.after}</div>
            </div>
            <div>
              <div className="text-[13px] text-[#4f4a45] mb-0.5">状态 / 构成</div>
              <div className={`text-[14.5px] font-bold leading-tight ${item.accentChange !== false ? "text-[#1b3b82]" : "text-[#141413]"}`}>
                {item.delta ? `${item.delta} · ${item.change}` : item.change}
              </div>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-4 gap-2 tabular-nums">
            <div>
              <div className="text-[13px] text-[#4f4a45] mb-0.5">{beforeLabel}</div>
              <div className="text-[15px] font-normal text-[#4f4a45] leading-none">{item.before}</div>
            </div>
            <div>
              <div className="text-[13px] text-[#4f4a45] mb-0.5">{afterLabel}</div>
              <div className="text-[16px] font-bold text-[#141413] leading-none">{item.after}</div>
            </div>
            <div>
              <div className="text-[13px] text-[#4f4a45] mb-0.5">变化</div>
              <div className="text-[15px] font-medium text-[#292524] leading-none">{item.delta}</div>
            </div>
            <div>
              <div className="text-[13px] text-[#4f4a45] mb-0.5">幅度</div>
              <div className="leading-none">
                <span
                  className={`font-bold ${
                    isTextualChange ? "text-[14px]" : "text-[15.5px]"
                  } ${item.accentChange !== false ? "text-[#1b3b82]" : "text-[#141413]"}`}
                >
                  {item.change}
                </span>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* 平板 / 桌面端：左文右数等宽对齐、统一字号层级与基线 */}
      <div className={`hidden sm:grid ${METRIC_SUBGRID_CLASS} items-baseline py-0.5`}>
        <div className="text-[14.5px] font-medium text-[#423e3a] text-left whitespace-nowrap">
          {item.target}
        </div>

        <div className="text-right text-[15.5px] xl:text-[16px] font-normal text-[#4f4a45] tabular-nums tracking-tight leading-none whitespace-nowrap">
          {item.before}
        </div>

        <div className="text-right leading-none whitespace-nowrap tabular-nums">
          <span className="text-[17px] xl:text-[18px] font-bold text-[#141413] tracking-tight">
            {item.after}
          </span>
        </div>

        {item.milestoneMode ? (
          <div className="col-span-2 text-right leading-none whitespace-nowrap tabular-nums">
            {item.delta && (
              <span className="text-[14px] font-normal text-[#423e3a] mr-2">
                {item.delta}
              </span>
            )}
            <span
              className={`text-[14.5px] font-bold ${
                item.accentChange !== false ? "text-[#1b3b82]" : "text-[#141413]"
              }`}
            >
              {item.change}
            </span>
          </div>
        ) : (
          <>
            <div className="text-right text-[15.5px] xl:text-[16px] font-medium text-[#292524] tabular-nums tracking-tight leading-none whitespace-nowrap">
              {item.delta}
            </div>

            <div className="text-right leading-none whitespace-nowrap tabular-nums">
              <span
                className={`font-bold tracking-tight ${
                  isTextualChange
                    ? "text-[14px] xl:text-[14.5px]"
                    : "text-[16px] xl:text-[17px]"
                } ${item.accentChange !== false ? "text-[#1b3b82]" : "text-[#141413]"}`}
              >
                {item.change}
              </span>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

