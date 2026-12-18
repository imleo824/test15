import React from "react";
import { SectionTrail, SectionTrailNode } from "../../ReportSections";
import { highlightNumbers } from "./utils";

const getChapterStageNodes = (prefix: string): SectionTrailNode[] => [
  { label: "01 核心问题", href: `#section-${prefix}-problems` },
  { label: "02 解决策略", href: `#section-${prefix}-strategies` },
  { label: "03 取得成果", href: `#section-${prefix}-outcomes` },
  { label: "04 详细说明", href: `#section-${prefix}-details` },
  { label: "05 后续重点", href: `#section-${prefix}-next-focus` },
];

export interface ConcisePointItem {
  label: string;
  text: string;
}

export interface ConciseStageBlock {
  summary: string;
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
}> = ({ id, index, title, tone, block, trailNodes, currentIndex }) => {
  const isOutcome = tone === "outcome";
  const isProblem = tone === "problem";

  return (
    <div
      id={id}
      className={`scroll-mt-14 border-t-[2px] border-b ${
        isOutcome
          ? "border-t-[#1b3b82] border-b-[#d6d2c8] bg-[#f3f1ec]/65"
          : "border-t-[#141413] border-b-[#e5e2da] bg-[#faf9f6]"
      }`}
    >
      {/* 标题行 */}
      <div className="bg-[#f3f1ec] border-b border-b-[#dcd8ce] px-4 sm:px-5 py-2.5 flex flex-col lg:flex-row lg:items-baseline justify-between gap-2">
        <h3
          className={`text-[16px] sm:text-[17.5px] font-bold tracking-tight ${
            isProblem
              ? "text-[#9a3412]"
              : isOutcome
                ? "text-[#1b3b82]"
                : "text-[#141413]"
          }`}
        >
          <span className="mr-1.5 tabular-nums">{index}</span>
          {title}
        </h3>
        <SectionTrail nodes={trailNodes} currentIndex={currentIndex} />
      </div>

      {/* 主旨句 + 精简三点 */}
      <div className="px-4 sm:px-5 py-3.5 space-y-3">
        <p className="text-[14.5px] sm:text-[15px] font-semibold text-[#141413] leading-relaxed">
          {highlightNumbers(block.summary)}
        </p>

        <div className="border-t border-dashed border-[#dcd8ce] pt-2.5 space-y-1.5">
          {block.points.map((pt, idx) => (
            <div
              key={pt.label}
              className="flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-2.5 text-[13.5px] leading-relaxed"
            >
              <span
                className={`font-bold shrink-0 whitespace-nowrap ${
                  isOutcome ? "text-[#1b3b82]" : "text-[#141413]"
                }`}
              >
                <span className="text-[#78716c] font-semibold text-xs mr-1.5 tabular-nums">
                  0{idx + 1}
                </span>
                {pt.label}：
              </span>
              <span className={isProblem ? "text-[#57534e]" : "text-[#292524]"}>
                {highlightNumbers(pt.text)}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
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
    <div id={`section-${sectionIdPrefix}-overview`} className="report-module-stack tabular-nums">
      {/* 01 核心问题 */}
      <StageBlock
        id={`section-${sectionIdPrefix}-problems`}
        index="01"
        title="核心问题"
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

      {/* 03 取得成果 */}
      <StageBlock
        id={`section-${sectionIdPrefix}-outcomes`}
        index="03"
        title="取得成果"
        tone="outcome"
        block={outcomes}
        trailNodes={stageTrailNodes}
        currentIndex={2}
      />

      {outcomeChildren && (
        <div className="report-module-stack pb-2">
          {outcomeChildren}
        </div>
      )}

      {/* 04 详细说明（与 01 / 02 / 03 完全并列的层级与视觉样式，下接本章已有核心内容） */}
      <div className="space-y-5">
        <div
          id={`section-${sectionIdPrefix}-details`}
          className="scroll-mt-14 border-t-[2px] border-t-[#141413] border-b border-b-[#e5e2da] bg-[#faf9f6]"
        >
          <div
            className={`bg-[#f3f1ec] px-4 sm:px-5 py-2.5 flex flex-col lg:flex-row lg:items-baseline justify-between gap-2 ${
              detailSummary || (detailLinks && detailLinks.length > 0)
                ? "border-b border-b-[#dcd8ce]"
                : ""
            }`}
          >
            <h3 className="text-[16px] sm:text-[17.5px] font-bold tracking-tight text-[#141413]">
              <span className="mr-1.5 tabular-nums">04</span>
              详细说明
            </h3>
            <SectionTrail nodes={stageTrailNodes} currentIndex={3} />
          </div>

          {(detailSummary || (detailLinks && detailLinks.length > 0)) && (
            <div className="px-4 sm:px-5 py-3.5 space-y-3">
              {detailSummary && (
                <p className="text-[14.5px] sm:text-[15px] font-semibold text-[#141413] leading-relaxed">
                  {highlightNumbers(detailSummary)}
                </p>
              )}

              {detailLinks && detailLinks.length > 0 && (
                <div
                  className={`${
                    detailSummary ? "border-t border-dashed border-[#dcd8ce] pt-2.5 " : ""
                  }flex flex-col sm:flex-row sm:items-baseline gap-1.5 sm:gap-3 text-[13.5px] leading-relaxed`}
                >
                  <span className="font-bold text-[#141413] shrink-0 whitespace-nowrap">
                    目录索引：
                  </span>
                  <nav aria-label="本章详细说明导航" className="flex flex-wrap items-center gap-x-4 gap-y-1.5 font-medium">
                    {detailLinks.map((link) => (
                      <a
                        key={link.href}
                        href={link.href}
                        className="text-[#1b3b82] hover:underline underline-offset-4 no-underline whitespace-nowrap"
                      >
                        {link.label} ↘
                      </a>
                    ))}
                  </nav>
                </div>
              )}
            </div>
          )}
        </div>

        {detailChildren && <div>{detailChildren}</div>}
      </div>
    </div>
  );
};

export interface NarrativeTriadProps {
  problems: ConciseStageBlock & { tag?: string };
  strategies: ConciseStageBlock & { tag?: string };
  outcomes: ConciseStageBlock & { tag?: string };
}

export const SectionNarrativeTriad: React.FC<NarrativeTriadProps> = ({
  problems,
  strategies,
  outcomes,
}) => {
  const columns = [
    {
      index: "01",
      title: "核心问题",
      tag: problems.tag ?? "痛点",
      tone: "problem" as const,
      block: problems,
    },
    {
      index: "02",
      title: "解决策略",
      tag: strategies.tag ?? "思路",
      tone: "strategy" as const,
      block: strategies,
    },
    {
      index: "03",
      title: "取得成果",
      tag: outcomes.tag ?? "成效",
      tone: "outcome" as const,
      block: outcomes,
    },
  ];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 tabular-nums">
      {columns.map((col) => {
        const isOutcome = col.tone === "outcome";
        const isProblem = col.tone === "problem";
        return (
          <div
            key={col.index}
            className={`border-t-[2px] border-b flex flex-col ${
              isOutcome
                ? "border-t-[#1b3b82] border-b-[#d6d2c8] bg-[#f3f1ec]/65"
                : "border-t-[#141413] border-b-[#e5e2da] bg-[#faf9f6]"
            }`}
          >
            <div className="bg-[#f3f1ec] border-b border-b-[#dcd8ce] px-4 py-2 flex flex-wrap items-baseline justify-between gap-2">
              <h4
                className={`text-[14.5px] sm:text-[15.5px] font-bold tracking-tight ${
                  isProblem
                    ? "text-[#9a3412]"
                    : isOutcome
                      ? "text-[#1b3b82]"
                      : "text-[#141413]"
                }`}
              >
                <span className="mr-1.5 tabular-nums">{col.index}</span>
                {col.title}
              </h4>
              <span className="text-[11.5px] text-[#57534e]">{col.tag}</span>
            </div>

            <div className="px-4 py-3 flex-1 flex flex-col justify-between gap-2.5">
              <p className="text-[13.5px] sm:text-[14px] font-semibold text-[#141413] leading-relaxed">
                {highlightNumbers(col.block.summary)}
              </p>

              <div className="border-t border-dashed border-[#dcd8ce] pt-2 space-y-1.5">
                {col.block.points.map((pt, idx) => (
                  <div key={pt.label} className="text-[12.5px] leading-relaxed">
                    <span
                      className={`font-bold mr-1 ${
                        isOutcome ? "text-[#1b3b82]" : "text-[#141413]"
                      }`}
                    >
                      <span className="text-[#78716c] font-semibold text-[11px] mr-1 tabular-nums">
                        0{idx + 1}
                      </span>
                      {pt.label}：
                    </span>
                    <span className={isProblem ? "text-[#57534e]" : "text-[#292524]"}>
                      {highlightNumbers(pt.text)}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export interface ChapterNextFocusSectionProps {
  sectionId: string;
  summary: string;
  children: React.ReactNode;
}

export const ChapterNextFocusSection: React.FC<ChapterNextFocusSectionProps> = ({
  sectionId,
  summary,
  children,
}) => {
  const prefix = sectionId.replace(/^section-/, "").replace(/-next-focus$/, "");
  const stageTrailNodes = getChapterStageNodes(prefix);

  return (
    <section id={sectionId} className="scroll-mt-14 report-module-stack tabular-nums">
      {/* 05 后续重点（与 01 / 02 / 03 / 04 完全并列的层级与视觉样式） */}
      <div className="border-t-[2px] border-t-[#141413] border-b border-b-[#e5e2da] bg-[#faf9f6]">
        <div className="bg-[#f3f1ec] border-b border-b-[#dcd8ce] px-4 sm:px-5 py-2.5 flex flex-col lg:flex-row lg:items-baseline justify-between gap-2">
          <h3 className="text-[16px] sm:text-[17.5px] font-bold tracking-tight text-[#9a3412]">
            <span className="mr-1.5 tabular-nums">05</span>
            后续重点
          </h3>
          <SectionTrail nodes={stageTrailNodes} currentIndex={4} />
        </div>

        <div className="px-4 sm:px-5 py-3.5">
          <p className="text-[14.5px] sm:text-[15px] font-semibold text-[#141413] leading-relaxed">
            {highlightNumbers(summary)}
          </p>
        </div>
      </div>

      {/* 下接本章仍存在问题与待加固项明细 */}
      <div className="report-module-stack">
        {children}
      </div>
    </section>
  );
};
