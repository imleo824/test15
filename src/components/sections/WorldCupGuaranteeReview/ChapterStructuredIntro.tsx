import React from "react";
import { ReportSectionHeader, ReportBubbleList, SectionTrail, SectionTrailNode } from "../../ReportSections";
import { highlightNumbers } from "./utils";

const getChapterStageNodes = (prefix: string, includeNextFocus = true): SectionTrailNode[] => {
  const nodes: SectionTrailNode[] = [
    { label: "01 面临问题", href: `#section-${prefix}-problems` },
    { label: "02 解决策略", href: `#section-${prefix}-strategies` },
    { label: "03 阶段成果", href: `#section-${prefix}-outcomes` },
  ];
  if (includeNextFocus) {
    nodes.push({ label: "04 后续重点", href: `#section-${prefix}-next-focus` });
  }
  return nodes;
};

export interface ConcisePointItem {
  code?: string;
  label: string;
  text: string;
  status?: string;
  statusTone?: "done" | "pending";
}

export interface ConciseStageBlock {
  summary: string;
  note?: string;
  points: ConcisePointItem[];
  pointsLayout?: "grid" | "rows";
}

export interface ChapterStructuredIntroProps {
  sectionIdPrefix: string;
  problems: ConciseStageBlock;
  strategies: ConciseStageBlock;
  outcomes: ConciseStageBlock;
  strategyChildren?: React.ReactNode;
  outcomeChildren?: React.ReactNode;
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

      {/* 01 / 02 / 03 统一极简书线多栏或 4 行卡片排版 */}
      {block.points.length > 0 &&
        (block.pointsLayout === "rows" ? (
          <ReportBubbleList
            items={block.points.map((pt, idx) => ({
              code: pt.code ?? `0${idx + 1}`,
              label: pt.label,
              status: pt.status,
              tone: pt.statusTone === "pending" ? "neutral" : "accent",
              content: highlightNumbers(pt.text),
            }))}
          />
        ) : (
          <div
            className={`border-t border-t-[#141413] ${
              isProblem || !children ? "border-b border-b-[#d6d3cc]" : ""
            } grid grid-cols-1 items-stretch ${
              block.points.length === 2
                ? "md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-[#ebe8e1]"
                : block.points.length === 4
                  ? "md:grid-cols-2 lg:grid-cols-4"
                  : block.points.length === 5
                    ? "md:grid-cols-3 lg:grid-cols-5"
                    : "md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-[#ebe8e1]"
            }`}
          >
            {block.points.map((pt, idx) => {
              const isFour = block.points.length === 4;
              const isFive = block.points.length === 5;
              const cellClass = isFour
                ? `py-5 sm:py-6 flex flex-col gap-2 ${
                    idx > 0 ? "border-t border-[#ebe8e1]" : ""
                  } ${
                    idx >= 2 ? "md:border-t md:border-t-[#ebe8e1]" : "md:border-t-0"
                  } ${
                    idx % 2 === 1
                      ? "md:border-l md:border-l-[#ebe8e1] md:pl-6 md:pr-0"
                      : "md:pl-0 md:pr-6"
                  } lg:border-t-0 ${
                    idx > 0 ? "lg:border-l lg:border-l-[#ebe8e1]" : "lg:border-l-0"
                  } lg:px-5 lg:first:pl-0 lg:last:pr-0`
                : isFive
                  ? `py-5 sm:py-6 flex flex-col gap-2 min-w-0 ${
                      idx > 0 ? "border-t border-[#ebe8e1]" : ""
                    } ${
                      idx >= 3 ? "md:border-t md:border-t-[#ebe8e1]" : "md:border-t-0"
                    } ${
                      idx % 3 !== 0 ? "md:border-l md:border-l-[#ebe8e1] md:pl-5" : "md:pl-0"
                    } ${
                      idx % 3 !== 2 ? "md:pr-5" : "md:pr-0"
                    } lg:border-t-0 ${
                      idx > 0 ? "lg:border-l lg:border-l-[#ebe8e1]" : "lg:border-l-0"
                    } lg:px-4 lg:first:pl-0 lg:last:pr-0`
                  : "py-5 sm:py-6 md:px-6 first:md:pl-0 last:md:pr-0 flex flex-col gap-2";

              return (
                <div key={pt.label} className={cellClass}>
                  <div className="flex items-baseline justify-between gap-2">
                    <div
                      className={`font-bold leading-snug text-[#141413] ${
                        isFive
                          ? "text-[14.5px] sm:text-[15px]"
                          : "text-[15.5px] sm:text-[16px]"
                      }`}
                    >
                      <span
                        className={`font-semibold tabular-nums ${
                          isFive
                            ? "text-[12px] sm:text-[12.5px] mr-1.5"
                            : "text-[12.5px] sm:text-[13px] mr-2"
                        } ${
                          isProblem
                            ? "text-[#66635e]"
                            : isOutcome && pt.statusTone !== "pending"
                              ? "text-[#1a365d]"
                              : "text-[#52504c]"
                        }`}
                      >
                        {pt.code ?? `0${idx + 1}`}
                      </span>
                      {pt.label}
                    </div>
                    {pt.status && (
                      <span
                        className={`text-[12.5px] font-semibold whitespace-nowrap shrink-0 tabular-nums ${
                          pt.statusTone === "pending" ? "text-[#52504c]" : "text-[#1a365d]"
                        }`}
                      >
                        {pt.status}
                      </span>
                    )}
                  </div>
                  <p
                    className={`${
                      isFive
                        ? "text-[13.5px] sm:text-[14px] leading-[1.64]"
                        : "text-[14.5px] sm:text-[15px] leading-[1.68]"
                    } ${isProblem ? "text-[#52504c]" : "text-[#262523]"}`}
                  >
                    {highlightNumbers(pt.text)}
                  </p>
                </div>
              );
            })}
          </div>
        ))}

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

      {/* 直接衔接本章具体小节内容（移除 04 详细说明过渡标题与导语） */}
      {detailChildren ? <div>{detailChildren}</div> : null}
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
      {/* 04 后续重点 */}
      <ReportSectionHeader
        title={
          <span className="inline-flex items-baseline gap-2.5 tabular-nums">
            <span className="text-[#141413]">04</span>
            <span>后续重点</span>
          </span>
        }
        rightContent={<SectionTrail nodes={stageTrailNodes} currentIndex={3} />}
      />

      <div className="report-thesis-rule">
        <p className="text-[15.5px] sm:text-[17px] text-[#141413] leading-[1.72] font-medium">
          {highlightNumbers(summary)}
        </p>
      </div>

      {points && points.length > 0 && (
        <div
          className={`border-t border-t-[#141413] grid grid-cols-1 items-stretch ${
            points.length === 2 ? "md:grid-cols-2" : "md:grid-cols-3"
          } divide-y md:divide-y-0 md:divide-x divide-[#ebe8e1]`}
        >
          {points.map((pt, idx) => (
            <div key={pt.label} className="py-4 sm:py-5 md:px-6 first:md:pl-0 last:md:pr-0 flex flex-col gap-1.5">
              <div className="text-[15.5px] sm:text-[16px] font-bold text-[#141413] leading-snug">
                <span className="text-[#66635e] font-semibold text-[12.5px] sm:text-[13px] mr-2 tabular-nums">
                  0{idx + 1}
                </span>
                {pt.label}
              </div>
              <p className="text-[14.5px] sm:text-[15px] text-[#262523] leading-[1.68]">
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
  strategiesExtra?: React.ReactNode;
}

export const SubsectionBriefStrip: React.FC<SubsectionBriefStripProps> = ({
  problems,
  strategies,
  outcomes,
  strategiesExtra,
}) => {
  const rows: Array<{
    label: string;
    labelClass: string;
    summaryClass: string;
    pointLabelClass: string;
    pointTextClass: string;
    block: ConciseStageBlock;
    extra?: React.ReactNode;
  }> = [
    {
      label: "当前状态",
      labelClass: "text-[#1a365d]",
      summaryClass: "text-[15.5px] sm:text-[16.5px] font-semibold text-[#141413] leading-[1.64]",
      pointLabelClass: "text-[#1a365d]",
      pointTextClass: "text-[#52504c]",
      block: outcomes,
    },
    {
      label: "面临问题",
      labelClass: "text-[#52504c]",
      summaryClass: "text-[14.5px] sm:text-[15px] text-[#52504c] leading-[1.68]",
      pointLabelClass: "text-[#262523]",
      pointTextClass: "text-[#52504c]",
      block: problems,
    },
    {
      label: "解决策略",
      labelClass: "text-[#1a365d]",
      summaryClass: "text-[14.5px] sm:text-[15px] text-[#141413] font-medium leading-[1.68]",
      pointLabelClass: "text-[#1a365d]",
      pointTextClass: "text-[#262523]",
      block: strategies,
      extra: strategiesExtra,
    },
  ];

  return (
    <div className="border-t border-t-[#1a365d] border-b border-b-[#d6d3cc] divide-y divide-[#ebe8e1] tabular-nums bg-[#fcfcfb]">
      {rows.map((row) => (
        <div
          key={row.label}
          className="py-4 sm:py-[18px] grid grid-cols-1 md:grid-cols-[88px_minmax(0,1fr)] gap-y-1.5 md:gap-x-5 items-baseline"
        >
          <div className={`text-[13px] font-bold tracking-[0.04em] whitespace-nowrap ${row.labelClass}`}>
            {row.label}
          </div>

          <div className="space-y-2.5 min-w-0 md:border-l md:border-[#ebe8e1] md:pl-6">
            <p className={row.summaryClass}>
              {highlightNumbers(row.block.summary)}
            </p>

            {row.block.points.length > 0 &&
              (row.block.pointsLayout === "rows" ? (
                <div className="pt-0.5">
                  <ReportBubbleList
                    items={row.block.points.map((pt, idx) => ({
                      code: pt.code ?? `0${idx + 1}`,
                      label: pt.label,
                      status: pt.status,
                      tone: pt.statusTone === "pending" ? "neutral" : "accent",
                      content: highlightNumbers(pt.text),
                    }))}
                  />
                </div>
              ) : (
                <div
                  className={`grid grid-cols-1 gap-x-6 gap-y-2 pt-0.5 ${
                    row.block.points.length === 3
                      ? "md:grid-cols-3"
                      : "sm:grid-cols-2"
                  }`}
                >
                  {row.block.points.map((pt, idx) => (
                    <p
                      key={pt.label}
                      className={`text-[13.5px] leading-[1.64] ${row.pointTextClass}`}
                    >
                      <span className={`font-bold mr-1 tabular-nums ${row.pointLabelClass}`}>
                        <span className="text-[#66635e] font-semibold mr-1.5">
                          0{idx + 1}
                        </span>
                        {pt.label}：
                      </span>
                      {highlightNumbers(pt.text)}
                    </p>
                  ))}
                </div>
              ))}

            {row.extra && (
              <div className="pt-1.5">
                {row.extra}
              </div>
            )}
          </div>
        </div>
      ))}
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
      className={isSecondary ? "pt-2.5 mt-2.5" : ""}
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

