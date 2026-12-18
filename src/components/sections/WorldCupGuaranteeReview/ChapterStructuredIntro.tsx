import React from "react";
import { highlightNumbers } from "./utils";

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
  detailLinks: DetailLinkItem[];
  detailSummary: string;
}

const StageBlock: React.FC<{
  index: string;
  title: string;
  tag: string;
  tone: "problem" | "strategy" | "outcome";
  block: ConciseStageBlock;
}> = ({ index, title, tag, tone, block }) => {
  const isOutcome = tone === "outcome";
  const isProblem = tone === "problem";

  return (
    <div
      className={`border-t-[2px] border-b ${
        isOutcome
          ? "border-t-[#1b3b82] border-b-[#d6d2c8] bg-[#f3f1ec]/65"
          : "border-t-[#141413] border-b-[#e5e2da] bg-[#faf9f6]"
      }`}
    >
      {/* 标题行 */}
      <div className="bg-[#f3f1ec] border-b border-b-[#dcd8ce] px-4 sm:px-5 py-2.5 flex flex-wrap items-baseline justify-between gap-2">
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
        <span className="text-xs text-[#57534e]">{tag}</span>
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
}) => {
  return (
    <div id={`section-${sectionIdPrefix}-overview`} className="report-module-stack tabular-nums">
      {/* 01 核心问题 */}
      <StageBlock
        index="01"
        title="核心问题"
        tag="宏观痛点"
        tone="problem"
        block={problems}
      />

      {/* 02 解决策略 */}
      <StageBlock
        index="02"
        title="解决策略"
        tag="核心思路"
        tone="strategy"
        block={strategies}
      />

      {/* 03 取得成果 */}
      <StageBlock
        index="03"
        title="取得成果"
        tag="核心资产与成效"
        tone="outcome"
        block={outcomes}
      />

      {outcomeChildren && (
        <div className="report-module-stack pb-2">
          {outcomeChildren}
        </div>
      )}

      {/* 04 详细说明（与 01 / 02 / 03 完全并列的层级与视觉样式，下接本章已有核心内容） */}
      <div
        id={`section-${sectionIdPrefix}-details`}
        className="scroll-mt-14 border-t-[2px] border-t-[#141413] border-b border-b-[#e5e2da] bg-[#faf9f6]"
      >
        <div className="bg-[#f3f1ec] border-b border-b-[#dcd8ce] px-4 sm:px-5 py-2.5 flex flex-wrap items-baseline justify-between gap-2">
          <h3 className="text-[16px] sm:text-[17.5px] font-bold tracking-tight text-[#141413]">
            <span className="mr-1.5 tabular-nums">04</span>
            详细说明
          </h3>
          <span className="text-xs text-[#57534e]">架构与细则展开</span>
        </div>

        <div className="px-4 sm:px-5 py-3.5 space-y-3">
          <p className="text-[14.5px] sm:text-[15px] font-semibold text-[#141413] leading-relaxed">
            {highlightNumbers(detailSummary)}
          </p>

          <div className="border-t border-dashed border-[#dcd8ce] pt-2.5 flex flex-col sm:flex-row sm:items-baseline gap-1.5 sm:gap-3 text-[13.5px] leading-relaxed">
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
        </div>
      </div>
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
  return (
    <section id={sectionId} className="scroll-mt-14 report-module-stack tabular-nums">
      {/* 05 后续重点（与 01 / 02 / 03 / 04 完全并列的层级与视觉样式） */}
      <div className="border-t-[2px] border-t-[#141413] border-b border-b-[#e5e2da] bg-[#faf9f6]">
        <div className="bg-[#f3f1ec] border-b border-b-[#dcd8ce] px-4 sm:px-5 py-2.5 flex flex-wrap items-baseline justify-between gap-2">
          <h3 className="text-[16px] sm:text-[17.5px] font-bold tracking-tight text-[#9a3412]">
            <span className="mr-1.5 tabular-nums">05</span>
            后续重点
          </h3>
          <span className="text-xs text-[#57534e]">现存短板与下阶段攻坚</span>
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
