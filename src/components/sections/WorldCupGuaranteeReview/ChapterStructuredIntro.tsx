import React from "react";
import { ReportSectionHeader, ReportBubbleList, SectionTrail, SectionTrailNode } from "../../ReportSections";
import { highlightNumbers } from "./utils";

const getChapterStageNodes = (prefix: string): SectionTrailNode[] => [
  { label: "01 面临问题", href: `#section-${prefix}-problems` },
  { label: "02 解决策略", href: `#section-${prefix}-strategies` },
  { label: "03 阶段成果", href: `#section-${prefix}-outcomes` },
];

export interface ConcisePointDetail {
  label: string;
  text: string;
  accent?: boolean;
}

export interface ConcisePointItem {
  code?: string;
  label: string;
  text?: string;
  status?: string;
  statusTone?: "done" | "pending";
  detailLayout?: "stack" | "pair";
  details?: ConcisePointDetail[];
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

      {/* 01 / 02 / 03 结构化行列表或清晰区隔的多栏卡片矩阵 */}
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
            className={`grid grid-cols-1 items-stretch ${
              block.points.length === 2
                ? "md:grid-cols-2 gap-3.5 sm:gap-4"
                : block.points.length === 4
                  ? "sm:grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-4"
                  : block.points.length === 5
                    ? "sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-3 sm:gap-3.5"
                    : "md:grid-cols-3 gap-3.5 sm:gap-4"
            }`}
          >
            {block.points.map((pt, idx) => {
              const isFive = block.points.length === 5;
              const isPending = pt.statusTone === "pending";
              const isDoneOutcome = isOutcome && !isPending;
              const cardIndex = pt.code ?? `0${idx + 1}`;

              const cardSurfaceClass = isDoneOutcome
                ? "bg-[#f6f8fb] border border-[#c8d4e3] border-t-2 border-t-[#1a365d]"
                : isOutcome && isPending
                  ? "bg-[#f5f3ef] border border-dashed border-[#c7c4bc]"
                  : isProblem
                    ? "bg-[#f5f3ef] border border-[#d6d3cc] border-t-2 border-t-[#52504c]"
                    : "bg-[#f6f8fb] border border-[#d6dde8] border-t-2 border-t-[#1a365d]";

              const metaBorderClass =
                isDoneOutcome || (!isProblem && !isPending)
                  ? "border-[#d6dde8]"
                  : "border-[#ebe8e1]";

              return (
                <div
                  key={pt.label}
                  className={`${cardSurfaceClass} ${
                    isFive ? "p-3.5 sm:p-4" : "p-4 sm:p-5"
                  } flex flex-col gap-3 min-w-0`}
                >
                  {/* 顶部序号与状态栏（清晰分离编号、状态与标题） */}
                  <div
                    className={`flex items-center justify-between gap-2 pb-2.5 border-b ${metaBorderClass}`}
                  >
                    <span
                      className={`text-[12px] font-bold tracking-[0.06em] tabular-nums ${
                        isDoneOutcome || (!isProblem && !isPending)
                          ? "text-[#1a365d]"
                          : "text-[#66635e]"
                      }`}
                    >
                      {cardIndex}
                    </span>

                    {pt.status && (
                      <span
                        className={`inline-flex items-center gap-1.5 text-[12px] whitespace-nowrap shrink-0 tabular-nums ${
                          isPending
                            ? "font-semibold text-[#52504c]"
                            : "font-bold text-[#1a365d]"
                        }`}
                      >
                        <span
                          className={`inline-block w-1.5 h-1.5 shrink-0 ${
                            isPending
                              ? "border border-[#78736a] bg-[#fcfcfb]"
                              : "bg-[#1a365d]"
                          }`}
                          aria-hidden="true"
                        />
                        <span>{pt.status}</span>
                      </span>
                    )}
                  </div>

                  {/* 标题与正文 */}
                  <div className="space-y-1.5 flex-1">
                    <h5
                      className={`font-bold leading-snug tracking-tight ${
                        isFive
                          ? "text-[14.5px] sm:text-[15px]"
                          : "text-[15.5px] sm:text-[16px]"
                      } ${isOutcome && isPending ? "text-[#262523]" : "text-[#141413]"}`}
                    >
                      {pt.label}
                    </h5>
                    {pt.text && (
                      <p
                        className={`${
                          isFive
                            ? "text-[13.5px] leading-[1.64]"
                            : "text-[13.5px] sm:text-[14px] leading-[1.68]"
                        } ${
                          isProblem || (isOutcome && isPending)
                            ? "text-[#52504c]"
                            : "text-[#262523]"
                        }`}
                      >
                        {highlightNumbers(pt.text)}
                      </p>
                    )}
                  </div>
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
                      content: highlightNumbers(pt.text ?? ""),
                    }))}
                  />
                </div>
              ) : (
                <div
                  className={`grid grid-cols-1 gap-3 pt-1 ${
                    row.block.points.length === 3
                      ? "lg:grid-cols-3"
                      : "sm:grid-cols-2"
                  }`}
                >
                  {row.block.points.map((pt, idx) => {
                    const isPending = pt.statusTone === "pending";
                    const isProblemRow = row.label === "面临问题";
                    const cellClass = isProblemRow
                      ? "bg-[#f5f3ef] border border-[#d6d3cc]"
                      : isPending
                        ? "bg-[#f5f3ef] border border-dashed border-[#c7c4bc]"
                        : "bg-[#f6f8fb] border border-[#d6dde8] border-t-2 border-t-[#1a365d]";
                    const headerBorder = isProblemRow || isPending ? "border-[#ebe8e1]" : "border-[#d6dde8]";
                    return (
                      <div key={pt.label} className={`${cellClass} p-3.5 sm:p-4 flex flex-col gap-2.5 min-w-0`}>
                        <div className={`flex items-baseline justify-between gap-2 pb-2 border-b ${headerBorder}`}>
                          <div className="flex items-baseline gap-2 min-w-0">
                            <span className={`text-[12px] font-bold tabular-nums shrink-0 ${isProblemRow || isPending ? "text-[#66635e]" : "text-[#1a365d]"}`}>
                              {pt.code ?? `0${idx + 1}`}
                            </span>
                            <span className={`text-[14.5px] font-bold leading-snug ${isProblemRow ? "text-[#141413]" : row.pointLabelClass}`}>
                              {pt.label}
                            </span>
                          </div>
                          {pt.status && (
                            <span
                              className={`text-[12px] whitespace-nowrap shrink-0 tabular-nums ${
                                isPending ? "font-semibold text-[#52504c]" : "font-semibold text-[#52504c]"
                              }`}
                            >
                              {pt.status}
                            </span>
                          )}
                        </div>

                        {pt.details && pt.details.length > 0 ? (
                          pt.detailLayout === "pair" ? (
                            <div className="space-y-2.5 text-[13.5px] leading-[1.62] flex-1">
                              {pt.details.map((d) => (
                                <div
                                  key={d.label}
                                  className="grid grid-cols-1 sm:grid-cols-[58px_minmax(0,1fr)] gap-0.5 sm:gap-2.5 items-baseline"
                                >
                                  <span
                                    className={`text-[12px] font-semibold whitespace-nowrap ${
                                      d.accent ? "text-[#1a365d]" : "text-[#52504c]"
                                    }`}
                                  >
                                    {d.label}
                                  </span>
                                  <p className={d.accent ? "text-[#141413]" : "text-[#262523]"}>
                                    {highlightNumbers(d.text)}
                                  </p>
                                </div>
                              ))}
                            </div>
                          ) : (
                            <div className="space-y-2 flex-1 flex flex-col justify-between">
                              {pt.details.map((d, dIdx) => (
                                <React.Fragment key={d.label}>
                                  {dIdx > 0 && (
                                    <div className="flex items-center gap-2 text-[#78736a]" aria-hidden="true">
                                      <span className="h-[1px] w-3 bg-[#c8d4e3]" />
                                      <span className="text-[12px] leading-none">↓</span>
                                      <span className="h-[1px] flex-1 bg-[#d6dde8]" />
                                    </div>
                                  )}
                                  <div>
                                    <div
                                      className={`text-[12px] font-semibold mb-0.5 ${
                                        d.accent ? "text-[#1a365d]" : "text-[#66635e]"
                                      }`}
                                    >
                                      {d.label}
                                    </div>
                                    <p
                                      className={`text-[13px] sm:text-[13.5px] leading-[1.6] ${
                                        d.accent ? "text-[#141413]" : "text-[#52504c]"
                                      }`}
                                    >
                                      {highlightNumbers(d.text)}
                                    </p>
                                  </div>
                                </React.Fragment>
                              ))}
                            </div>
                          )
                        ) : (
                          pt.text && (
                            <p className={`text-[13.5px] leading-[1.64] ${row.pointTextClass}`}>
                              {highlightNumbers(pt.text)}
                            </p>
                          )
                        )}
                      </div>
                    );
                  })}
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


