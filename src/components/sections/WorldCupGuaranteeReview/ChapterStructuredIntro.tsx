import React from "react";
import { ReportSectionHeader, ReportBubbleList, SectionTrail, SectionTrailNode } from "../../ReportSections";
import { highlightNumbers } from "./utils";

const getChapterStageNodes = (prefix: string): SectionTrailNode[] => [
  { label: "01 面临问题", href: `#section-${prefix}-problems` },
  { label: "02 解决策略", href: `#section-${prefix}-strategies` },
  { label: "03 阶段成果", href: `#section-${prefix}-outcomes` },
];

interface ConcisePointDetail {
  label: string;
  text: string;
  accent?: boolean;
}

interface ConcisePointItem {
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

interface ChapterStructuredIntroProps {
  sectionIdPrefix: string;
  problems: ConciseStageBlock;
  strategies: ConciseStageBlock;
  outcomes: ConciseStageBlock;
  strategyChildren?: React.ReactNode;
  outcomeChildren?: React.ReactNode;
}

interface StageCardStyleOptions {
  isProblem: boolean;
  isPending: boolean;
  withTopAccentOnProblem?: boolean;
}

const getStageCardStyle = ({
  isProblem,
  isPending,
}: StageCardStyleOptions) => {
  const isAccent = !isProblem && !isPending;
  const surfaceClass = isAccent
    ? "bg-[#faf9f6] border-t border-t-[#1a365d] border-b border-b-[#e5e1d8]"
    : isPending
      ? "bg-[#faf9f6] border-t [border-top-style:dashed] border-t-[#8c877d] border-b border-b-[#e5e1d8]"
      : "bg-[#faf9f6] border-t border-t-[#262523] border-b border-b-[#e5e1d8]";

  return {
    isAccent,
    surfaceClass,
    headerBorderClass: "border-[#e5e1d8]",
    codeClass: isAccent ? "text-[#1a365d]" : "text-[#66635e]",
  };
};

const StagePointDetails: React.FC<{
  details: ConcisePointDetail[];
  detailLayout?: "stack" | "pair";
  isProblem: boolean;
}> = ({ details, detailLayout, isProblem }) => {
  if (detailLayout === "pair") {
    return (
      <div className="space-y-2.5 text-[14px] sm:text-[15px] leading-[1.66] flex-1">
        {details.map((d) => (
          <div
            key={d.label}
            className="grid grid-cols-1 sm:grid-cols-[68px_minmax(0,1fr)] gap-0.5 sm:gap-2.5 items-baseline"
          >
            <span
              className={`text-[14px] font-semibold whitespace-nowrap ${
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
    );
  }

  return (
    <div className="space-y-3 flex-1 flex flex-col justify-start">
      {details.map((d, dIdx) => (
        <div
          key={d.label}
          className={dIdx > 0 ? "pt-2.5 border-t border-[#ebe8e1]" : ""}
        >
          <div
            className={`text-[14px] font-semibold mb-0.5 ${
              d.accent ? "text-[#1a365d]" : "text-[#66635e]"
            }`}
          >
            {d.label}
          </div>
          <p
            className={`text-[14px] leading-[1.68] ${
              d.accent ? "text-[#141413]" : "text-[#262523]"
            }`}
          >
            {highlightNumbers(d.text)}
          </p>
        </div>
      ))}
    </div>
  );
};

const StagePointCard: React.FC<{
  point: ConcisePointItem;
  index: number;
  isProblem: boolean;
  variant: "stage" | "brief";
  isFive?: boolean;
  briefTitleClass?: string;
  briefTextClass?: string;
}> = ({
  point,
  index,
  isProblem,
  variant,
  isFive = false,
  briefTitleClass = "text-[#1a365d]",
  briefTextClass = "text-[#52504c]",
}) => {
  const isPending = point.statusTone === "pending";
  const cardIndex = point.code ?? `0${index + 1}`;
  const isStage = variant === "stage";
  const { surfaceClass, headerBorderClass, codeClass } = getStageCardStyle({
    isProblem,
    isPending,
    withTopAccentOnProblem: isStage,
  });

  const statusBadge = point.status ? (
    <span
      className={`text-[14px] whitespace-nowrap shrink-0 tabular-nums ${
        isPending
          ? "font-medium text-[#66635e]"
          : "font-semibold text-[#1a365d]"
      }`}
    >
      {point.status}
    </span>
  ) : null;

  if (isStage) {
    return (
      <div
        className={`${surfaceClass} ${
          isFive ? "px-4 py-5" : "px-5 py-6 sm:px-6 sm:py-6"
        } flex flex-col gap-3.5 min-w-0 h-full`}
      >
        <div
          className={`flex items-baseline justify-between gap-2 pb-2.5 border-b ${headerBorderClass}`}
        >
          <span
            className={`text-[14px] font-semibold tracking-[0.06em] tabular-nums ${codeClass}`}
          >
            {cardIndex}
          </span>
          {statusBadge}
        </div>

        <div className="space-y-2 flex-1 flex flex-col">
          <h4
            className={`font-bold leading-[1.4] tracking-[-0.01em] ${
              isFive
                ? "text-[16px] sm:text-[17px]"
                : "text-[18px] sm:text-[19px]"
            } ${!isProblem && isPending ? "text-[#2b2a27]" : !isProblem && !isPending ? "text-[#1a365d]" : "text-[#141413]"}`}
          >
            {point.label}
          </h4>
          {point.details && point.details.length > 0 ? (
            <StagePointDetails
              details={point.details}
              detailLayout={point.detailLayout}
              isProblem={isProblem}
            />
          ) : point.text ? (
            <p
              className={`${
                isFive ? "text-[14px] sm:text-[15px] leading-[1.7]" : "text-[15px] leading-[1.74]"
              } ${
                isPending ? "text-[#52504c]" : "text-[#2b2a27]"
              }`}
            >
              {highlightNumbers(point.text)}
            </p>
          ) : null}
        </div>
      </div>
    );
  }

  return (
    <div className={`${surfaceClass} px-4 py-5 sm:px-5 sm:py-5 flex flex-col gap-2.5 min-w-0 h-full`}>
      <div
        className={`flex items-baseline justify-between gap-2 pb-2.5 border-b ${headerBorderClass}`}
      >
        <div className="flex items-baseline gap-2 min-w-0">
          <span
            className={`text-[14px] font-semibold tracking-[0.06em] tabular-nums shrink-0 ${codeClass}`}
          >
            {cardIndex}
          </span>
          <span
            className={`text-[16px] sm:text-[17px] font-bold leading-[1.4] tracking-[-0.01em] ${
              isProblem ? "text-[#141413]" : briefTitleClass
            }`}
          >
            {point.label}
          </span>
        </div>
        {statusBadge}
      </div>

      {point.details && point.details.length > 0 ? (
        <StagePointDetails
          details={point.details}
          detailLayout={point.detailLayout}
          isProblem={isProblem}
        />
      ) : point.text ? (
        <p className={`text-[14px] sm:text-[15px] leading-[1.72] ${briefTextClass}`}>
          {highlightNumbers(point.text)}
        </p>
      ) : null}
    </div>
  );
};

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
  const isFive = block.points.length === 5;

  return (
    <section id={id} className="scroll-mt-18 report-module-stack tabular-nums">
      {/* 独立醒目标题行（置于容器外部，与全篇 0.1 / 0.2 / 2.x / 3.x / 4.x 统一） */}
      <ReportSectionHeader
        title={
          <span className="inline-flex items-baseline gap-2.5 tabular-nums">
            <span className={isOutcome ? "text-[#1a365d]" : "text-[#141413]"}>
              {index}
            </span>
            <span>{title}</span>
          </span>
        }
        rightContent={<SectionTrail nodes={trailNodes} currentIndex={currentIndex} />}
      />

      {/* 导语主旨句 */}
      <div className="report-thesis-rule space-y-2">
        <p>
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
              tone: isProblem || pt.statusTone === "pending" ? "neutral" : "accent",
              content: highlightNumbers(pt.text ?? ""),
            }))}
          />
        ) : (
          <div
            className={`grid grid-cols-1 items-stretch ${
              block.points.length === 2
                ? "md:grid-cols-2 gap-7 lg:gap-9"
                : block.points.length === 4
                  ? "sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-7"
                  : isFive
                    ? "sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-5 xl:gap-6"
                    : "md:grid-cols-3 gap-7 lg:gap-9"
            }`}
          >
            {block.points.map((pt, idx) => (
              <StagePointCard
                key={`${pt.code ?? idx}-${pt.label}`}
                point={pt}
                index={idx}
                isProblem={isProblem}
                variant="stage"
                isFive={isFive}
              />
            ))}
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
      <StageBlock
        id={`section-${sectionIdPrefix}-problems`}
        index="01"
        title="面临问题"
        tone="problem"
        block={problems}
        trailNodes={stageTrailNodes}
        currentIndex={0}
      />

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

interface SubsectionBriefStripProps {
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
    index: string;
    label: string;
    isProblem: boolean;
    indexClass: string;
    labelClass: string;
    summaryClass: string;
    pointLabelClass: string;
    pointTextClass: string;
    block: ConciseStageBlock;
    extra?: React.ReactNode;
  }> = [
    {
      index: "01",
      label: "面临问题",
      isProblem: true,
      indexClass: "text-[#66635e]",
      labelClass: "text-[#52504c]",
      summaryClass: "text-[15px] sm:text-[16px] text-[#52504c] leading-[1.72]",
      pointLabelClass: "text-[#262523]",
      pointTextClass: "text-[#52504c]",
      block: problems,
    },
    {
      index: "02",
      label: "解决策略",
      isProblem: false,
      indexClass: "text-[#45648e]",
      labelClass: "text-[#1a365d]",
      summaryClass: "text-[15px] sm:text-[16px] text-[#262523] font-normal leading-[1.72]",
      pointLabelClass: "text-[#1a365d]",
      pointTextClass: "text-[#262523]",
      block: strategies,
      extra: strategiesExtra,
    },
    {
      index: "03",
      label: "阶段成果",
      isProblem: false,
      indexClass: "text-[#1a365d]",
      labelClass: "text-[#1a365d] font-bold",
      summaryClass: "text-[16px] sm:text-[17px] font-normal text-[#141413] leading-[1.72]",
      pointLabelClass: "text-[#1a365d]",
      pointTextClass: "text-[#262523]",
      block: outcomes,
    },
  ];

  return (
    <div className="border-b border-b-[#d6d3cc] divide-y divide-[#e5e1d8] tabular-nums bg-[#fcfcfb]">
      {rows.map((row) => (
        <div
          key={row.label}
          className={`py-6 sm:py-7 px-3 sm:px-5 grid grid-cols-1 md:grid-cols-[124px_minmax(0,1fr)] gap-y-2.5 md:gap-x-6 items-baseline ${
            row.index === "03" ? "bg-[#faf9f6]" : ""
          }`}
        >
          <div
            className={`inline-flex items-baseline gap-2 pb-1.5 border-b border-[#ebe8e1] md:pb-0 md:border-b-0 text-[15px] font-semibold tracking-[0.015em] whitespace-nowrap ${row.labelClass}`}
          >
            <span className={`text-[14px] font-bold tabular-nums ${row.indexClass}`}>
              {row.index}
            </span>
            <span>{row.label}</span>
          </div>

          <div className="space-y-2.5 min-w-0 md:border-l md:border-[#ebe8e1] md:pl-6">
            {row.block.summary && (
              <p className={row.summaryClass}>
                {highlightNumbers(row.block.summary)}
              </p>
            )}

            {row.block.note && (
              <p className="text-[14px] sm:text-[15px] text-[#52504c] leading-[1.7]">
                {highlightNumbers(row.block.note)}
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
                      tone: row.isProblem || pt.statusTone === "pending" ? "neutral" : "accent",
                      content: highlightNumbers(pt.text ?? ""),
                    }))}
                  />
                </div>
              ) : (
                <div
                  className={`grid grid-cols-1 gap-x-6 gap-y-4 pt-1 ${
                    row.block.points.length === 3
                      ? "lg:grid-cols-3"
                      : "sm:grid-cols-2"
                  }`}
                >
                  {row.block.points.map((pt, idx) => (
                    <StagePointCard
                      key={`${pt.code ?? idx}-${pt.label}`}
                      point={pt}
                      index={idx}
                      isProblem={row.isProblem}
                      variant="brief"
                      briefTitleClass={row.pointLabelClass}
                      briefTextClass={row.pointTextClass}
                    />
                  ))}
                </div>
              ))}

            {row.extra && <div className="pt-1.5">{row.extra}</div>}
          </div>
        </div>
      ))}
    </div>
  );
};


