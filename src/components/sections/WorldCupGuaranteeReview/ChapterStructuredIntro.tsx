import React from "react";
import { ReportSectionHeader, ReportBubbleList, SectionTrail, SectionTrailNode } from "../../ReportSections";
import { highlightNumbers } from "./utils";

const getChapterStageNodes = (prefix: string): SectionTrailNode[] => [
  { label: "01 面临问题", href: `#section-${prefix}-problems` },
  { label: "02 解决策略", href: `#section-${prefix}-strategies` },
  { label: "03 阶段成果", href: `#section-${prefix}-outcomes` },
];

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
        <p className="text-[15.5px] sm:text-[17px] text-[#262523] leading-[1.72] font-normal">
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
    </div>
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
      summaryClass: "text-[14.5px] sm:text-[15px] text-[#262523] font-normal leading-[1.68]",
      pointLabelClass: "text-[#1a365d]",
      pointTextClass: "text-[#262523]",
      block: strategies,
      extra: strategiesExtra,
    },
    {
      label: "阶段成果",
      labelClass: "text-[#1a365d]",
      summaryClass: "text-[15px] sm:text-[16px] font-normal text-[#141413] leading-[1.66]",
      pointLabelClass: "text-[#1a365d]",
      pointTextClass: "text-[#52504c]",
      block: outcomes,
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
            {row.block.summary && (
              <p className={row.summaryClass}>
                {highlightNumbers(row.block.summary)}
              </p>
            )}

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


