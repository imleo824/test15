import React from "react";
import { ReportSectionHeader, SectionTrail, SectionTrailNode } from "../../ReportSections";
import { highlightNumbers } from "./utils";

const getChapterStageNodes = (prefix: string, includeNextFocus = true): SectionTrailNode[] => {
  const nodes: SectionTrailNode[] = [
    { label: "01 面临问题", href: `#section-${prefix}-problems` },
    { label: "02 解决策略", href: `#section-${prefix}-strategies` },
    { label: "03 阶段成果", href: `#section-${prefix}-outcomes` },
    { label: "04 详细说明", href: `#section-${prefix}-details` },
  ];
  if (includeNextFocus) {
    nodes.push({ label: "05 后续重点", href: `#section-${prefix}-next-focus` });
  }
  return nodes;
};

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
  strategyChildren?: React.ReactNode;
  outcomeChildren?: React.ReactNode;
  detailLinks?: DetailLinkItem[];
  detailSummary?: string;
  detailChildren?: React.ReactNode;
  includeNextFocus?: boolean;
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
                  ? "text-[#141413]"
                  : isOutcome
                    ? "text-[#1a365d]"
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
        <p className="text-[15.5px] sm:text-[17px] text-[#141413] leading-[1.72] font-medium">
          {highlightNumbers(block.summary)}
        </p>
        {block.note && (
          <p className="text-[14px] sm:text-[15px] text-[#52504c] leading-[1.68]">
            {highlightNumbers(block.note)}
          </p>
        )}
      </div>

      {/* 01 / 02 / 03 统一极简书线排版：纯白纸面 + 1px 水平/垂直细线，杜绝彩条与大色块 */}
      {block.points.length > 0 && isProblem ? (
        <div className="border-t border-t-[#141413] border-b border-b-[#d6d3cc] divide-y divide-[#eeebe4]">
          {block.points.map((pt, idx) => (
            <div
              key={pt.label}
              className="py-4 sm:py-4.5 grid grid-cols-1 md:grid-cols-[240px_minmax(0,1fr)] gap-x-8 gap-y-1.5 items-baseline"
            >
              <div className="text-[15px] sm:text-[15.5px] font-bold text-[#141413] leading-snug">
                <span className="text-[#66635e] font-medium text-[12.5px] sm:text-[13px] mr-2.5 tabular-nums">
                  0{idx + 1}
                </span>
                {pt.label}
              </div>
              <p className="text-[14.5px] sm:text-[15.5px] text-[#262523] leading-[1.74]">
                {highlightNumbers(pt.text)}
              </p>
            </div>
          ))}
        </div>
      ) : block.points.length > 0 ? (
        <div
          className={`border-t border-t-[#141413] border-b border-b-[#d6d3cc] grid grid-cols-1 items-stretch ${
            block.points.length === 2 ? "md:grid-cols-2" : "md:grid-cols-3"
          } divide-y md:divide-y-0 md:divide-x divide-[#ebe8e1]`}
        >
          {block.points.map((pt, idx) => (
            <div
              key={pt.label}
              className="py-4 sm:py-5 md:px-6 first:md:pl-0 last:md:pr-0 flex flex-col gap-1.5"
            >
              <div
                className={`text-[15.5px] sm:text-[16px] font-bold leading-snug ${
                  isOutcome ? "text-[#1a365d]" : "text-[#141413]"
                }`}
              >
                <span className="text-[#66635e] font-medium text-[13px] mr-2 tabular-nums">
                  0{idx + 1}
                </span>
                {pt.label}
              </div>
              <p className="text-[14.5px] sm:text-[15px] text-[#262523] leading-[1.72]">
                {highlightNumbers(pt.text)}
              </p>
            </div>
          ))}
        </div>
      ) : null}

      {children ?? null}
    </section>
  );
};

export const ChapterStructuredIntro: React.FC<ChapterStructuredIntroProps> = ({
  sectionIdPrefix,
  problems,
  strategies,
  outcomes,
  strategyChildren,
  outcomeChildren,
  detailLinks,
  detailSummary,
  detailChildren,
  includeNextFocus = true,
}) => {
  const stageTrailNodes = getChapterStageNodes(sectionIdPrefix, includeNextFocus);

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
      >
        {strategyChildren}
      </StageBlock>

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
              <p className="text-[15.5px] sm:text-[17px] text-[#141413] leading-[1.72] font-medium">
                {highlightNumbers(detailSummary)}
              </p>
            )}

            {detailLinks && detailLinks.length > 0 && (
              <nav aria-label="本章详细说明导航" className="flex flex-wrap items-baseline gap-y-1.5 text-[13.5px] sm:text-[14px] font-medium tabular-nums">
                {detailLinks.map((link, idx) => (
                  <React.Fragment key={link.href}>
                    {idx > 0 && (
                      <span className="mx-2 sm:mx-2.5 text-[#8a857d] select-none" aria-hidden="true">
                        ·
                      </span>
                    )}
                    <a
                      href={link.href}
                      className="text-[#1a365d] hover:text-[#141413] no-underline whitespace-nowrap"
                    >
                      {link.label}
                    </a>
                  </React.Fragment>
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
            <span className="text-[#141413]">05</span>
            <span>后续重点</span>
          </span>
        }
        rightContent={<SectionTrail nodes={stageTrailNodes} currentIndex={4} />}
      />

      <div className="report-thesis-rule">
        <p className="text-[15.5px] sm:text-[17px] text-[#141413] leading-[1.72] font-medium">
          {highlightNumbers(summary)}
        </p>
      </div>

      {points && points.length > 0 && (
        <div
          className={`border-t border-t-[#141413] border-b border-b-[#d6d3cc] grid grid-cols-1 items-stretch ${
            points.length === 2 ? "md:grid-cols-2" : "md:grid-cols-3"
          } divide-y md:divide-y-0 md:divide-x divide-[#ebe8e1]`}
        >
          {points.map((pt, idx) => (
            <div key={pt.label} className="py-4 sm:py-5 md:px-6 first:md:pl-0 last:md:pr-0 flex flex-col gap-1.5">
              <div className="text-[15.5px] sm:text-[16px] font-bold text-[#141413] leading-snug">
                <span className="text-[#52504c] font-medium text-[13px] mr-2 tabular-nums">
                  0{idx + 1}
                </span>
                {pt.label}
              </div>
              <p className="text-[14.5px] sm:text-[15px] text-[#262523] leading-[1.72]">
                {highlightNumbers(pt.text)}
              </p>
            </div>
          ))}
        </div>
      )}

      {/* 下接本章仍存在问题与待加固项明细（如有） */}
      {children ?? null}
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
  const rows: Array<{
    key: "outcome" | "problem" | "strategy";
    label: string;
    labelClass: string;
    rowClass: string;
    block: ConciseStageBlock;
  }> = [
    {
      key: "outcome",
      label: "本节结论",
      labelClass: "text-[#1a365d]",
      rowClass: "border-t border-t-[#1a365d] bg-[#fcfcfb] py-4 sm:py-4.5 px-0",
      block: outcomes,
    },
    {
      key: "problem",
      label: "面临问题",
      labelClass: "text-[#141413]",
      rowClass: "py-4 px-0 bg-[#fcfcfb]",
      block: problems,
    },
    {
      key: "strategy",
      label: "解决策略",
      labelClass: "text-[#141413]",
      rowClass: "py-4 px-0 bg-[#fcfcfb]",
      block: strategies,
    },
  ];

  return (
    <div className="border-b border-b-[#d6d3cc] divide-y divide-[#eeebe4] tabular-nums bg-[#fcfcfb]">
      {rows.map(({ key, label, labelClass, rowClass, block }) => {
        const isOutcome = key === "outcome";
        const gridCols =
          block.points.length >= 3 ? "md:grid-cols-3" : "md:grid-cols-2";

        return (
          <div
            key={key}
            className={`${rowClass} grid grid-cols-1 md:grid-cols-[100px_minmax(0,1fr)] gap-y-2 md:gap-x-6 items-baseline`}
          >
            {/* 统一左侧标签纵轴 */}
            <div
              className={`text-[13px] font-bold tracking-[0.06em] whitespace-nowrap ${labelClass}`}
            >
              {label}
            </div>

            {/* 统一右侧内容纵轴：先主结论句，后对齐子要点（去掉多余内横线，改用极弱竖线分隔各列） */}
            <div className="space-y-2.5 min-w-0 md:border-l md:border-[#ebe8e1] md:pl-6">
              <p
                className={`leading-[1.64] ${
                  isOutcome
                    ? "text-[15.5px] sm:text-[16.5px] font-semibold text-[#141413]"
                    : "text-[14.5px] sm:text-[15px] font-semibold text-[#141413]"
                }`}
              >
                {highlightNumbers(block.summary)}
              </p>

              {block.points.length > 0 && (
                <div
                  className={`grid grid-cols-1 ${gridCols} divide-y md:divide-y-0 md:divide-x divide-[#ebe8e1] pt-1`}
                >
                  {block.points.map((pt, idx) => (
                    <div key={pt.label} className="py-2.5 md:py-0.5 md:px-5 first:md:pl-0 last:md:pr-0 space-y-1 min-w-0">
                      <div
                        className={`text-[13.5px] sm:text-[13px] font-bold leading-snug ${
                          isOutcome ? "text-[#1a365d]" : "text-[#262523]"
                        }`}
                      >
                        <span className="text-[#66635e] font-semibold mr-1.5 tabular-nums">
                          0{idx + 1}
                        </span>
                        {pt.label}
                      </div>
                      <p className="text-[14px] sm:text-[13.5px] text-[#52504c] leading-[1.68]">
                        {highlightNumbers(pt.text)}
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        );
      })}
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
      className={isSecondary ? "pt-2.5 mt-2.5 border-t border-[#f0ede6]" : ""}
    >
      {/* 移动端：diff 模式 4 列 / milestone 模式 3 列 */}
      <div className="sm:hidden">
        <div className="text-[14.5px] font-medium text-[#52504c] mb-2">{item.target}</div>
        {item.milestoneMode ? (
          <div className="grid grid-cols-3 gap-2 tabular-nums">
            <div>
              <div className="text-[13px] text-[#52504c] mb-0.5">{beforeLabel}</div>
              <div className="text-[15px] font-normal text-[#52504c] leading-none">{item.before}</div>
            </div>
            <div>
              <div className="text-[13px] text-[#52504c] mb-0.5">{afterLabel}</div>
              <div className="text-[16px] font-bold text-[#141413] leading-none">{item.after}</div>
            </div>
            <div>
              <div className="text-[13px] text-[#52504c] mb-0.5">状态 / 构成</div>
              <div className={`text-[14.5px] font-bold leading-tight ${item.accentChange !== false ? "text-[#1a365d]" : "text-[#141413]"}`}>
                {item.delta ? `${item.delta} · ${item.change}` : item.change}
              </div>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-4 gap-2 tabular-nums">
            <div>
              <div className="text-[13px] text-[#52504c] mb-0.5">{beforeLabel}</div>
              <div className="text-[15px] font-normal text-[#52504c] leading-none">{item.before}</div>
            </div>
            <div>
              <div className="text-[13px] text-[#52504c] mb-0.5">{afterLabel}</div>
              <div className="text-[16px] font-bold text-[#141413] leading-none">{item.after}</div>
            </div>
            <div>
              <div className="text-[13px] text-[#52504c] mb-0.5">变化</div>
              <div className="text-[15px] font-medium text-[#262523] leading-none">{item.delta}</div>
            </div>
            <div>
              <div className="text-[13px] text-[#52504c] mb-0.5">幅度</div>
              <div className="leading-none">
                <span
                  className={`font-bold ${
                    isTextualChange ? "text-[14px]" : "text-[15.5px]"
                  } ${item.accentChange !== false ? "text-[#1a365d]" : "text-[#141413]"}`}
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
        <div className="text-[14.5px] font-medium text-[#52504c] text-left whitespace-nowrap">
          {item.target}
        </div>

        <div className="text-right text-[15.5px] xl:text-[16px] font-normal text-[#52504c] tabular-nums tracking-tight leading-none whitespace-nowrap">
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
              <span className="text-[14px] font-normal text-[#52504c] mr-2">
                {item.delta}
              </span>
            )}
            <span
              className={`text-[14.5px] font-bold ${
                item.accentChange !== false ? "text-[#1a365d]" : "text-[#141413]"
              }`}
            >
              {item.change}
            </span>
          </div>
        ) : (
          <>
            <div className="text-right text-[15.5px] xl:text-[16px] font-medium text-[#262523] tabular-nums tracking-tight leading-none whitespace-nowrap">
              {item.delta}
            </div>

            <div className="text-right leading-none whitespace-nowrap tabular-nums">
              <span
                className={`font-bold tracking-tight ${
                  isTextualChange
                    ? "text-[14px] xl:text-[14.5px]"
                    : "text-[16px] xl:text-[17px]"
                } ${item.accentChange !== false ? "text-[#1a365d]" : "text-[#141413]"}`}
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

