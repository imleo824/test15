import React from "react";
import { SectionTrail, SectionTrailNode } from "../../ReportSections";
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
                <span className="text-[#635e59] font-semibold text-xs mr-1.5 tabular-nums">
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

        <div className="px-4 sm:px-5 py-3.5 space-y-3">
          <p className="text-[14.5px] sm:text-[15px] font-semibold text-[#141413] leading-relaxed">
            {highlightNumbers(summary)}
          </p>

          {points && points.length > 0 && (
            <div className="border-t border-dashed border-[#dcd8ce] pt-2.5 space-y-1.5">
              {points.map((pt, idx) => (
                <div
                  key={pt.label}
                  className="flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-2.5 text-[13.5px] leading-relaxed"
                >
                  <span className="font-bold shrink-0 whitespace-nowrap text-[#141413]">
                    <span className="text-[#635e59] font-semibold text-xs mr-1.5 tabular-nums">
                      0{idx + 1}
                    </span>
                    {pt.label}：
                  </span>
                  <span className="text-[#57534e]">{highlightNumbers(pt.text)}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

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
  const columns = [
    {
      index: "01",
      title: "面临问题",
      accentColor: "text-[#9a3412]",
      bgClass: "",
      block: problems,
    },
    {
      index: "02",
      title: "解决策略",
      accentColor: "text-[#141413]",
      bgClass: "",
      block: strategies,
    },
    {
      index: "03",
      title: "阶段成果",
      accentColor: "text-[#1b3b82]",
      bgClass: "bg-[#f3f1ec]/55",
      block: outcomes,
    },
  ];

  return (
    <div className="border-t-[2px] border-t-[#141413] border-b border-b-[#e5e2da] bg-[#faf9f6] grid grid-cols-1 lg:grid-cols-3 divide-y lg:divide-y-0 lg:divide-x divide-[#e5e2da] tabular-nums">
      {columns.map((col) => (
        <div key={col.index} className={`p-4 sm:p-5 space-y-2.5 flex flex-col justify-between ${col.bgClass}`}>
          <div className="space-y-2">
            <div className={`text-xs font-bold tracking-wide ${col.accentColor}`}>
              <span className="mr-1.5">{col.index}</span>
              {col.title}
            </div>
            <p className="text-[13.5px] sm:text-[14px] font-bold text-[#141413] leading-snug">
              {highlightNumbers(col.block.summary)}
            </p>
          </div>

          <div className="border-t border-dashed border-[#dcd8ce] pt-2.5 space-y-1.5 text-[13px] leading-relaxed">
            {col.block.points.map((pt) => (
              <div key={pt.label} className="text-[#57534e]">
                <span className="font-semibold text-[#141413] mr-1">{pt.label}：</span>
                <span>{highlightNumbers(pt.text)}</span>
              </div>
            ))}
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
  afterNote?: string;
  delta: string;
  change: string;
  changeNote?: string;
  accentChange?: boolean;
}

export const METRIC_SUBGRID_CLASS =
  "sm:grid-cols-[100px_78px_82px_76px_78px] xl:grid-cols-[108px_84px_88px_84px_86px] gap-x-3.5 xl:gap-x-4.5";

export const METRIC_OUTER_GRID_CLASS =
  "lg:grid-cols-[476px_minmax(0,1fr)] xl:grid-cols-[532px_minmax(0,1fr)] gap-x-6 xl:gap-x-7";

export const OutcomeMetricRow: React.FC<{
  item: OutcomeMetricRowData;
  isSecondary?: boolean;
  beforeLabel?: string;
  afterLabel?: string;
}> = ({ item, isSecondary = false, beforeLabel = "过去", afterLabel = "现在" }) => {
  const isTextualChange = !item.change.startsWith("+") && !item.change.startsWith("-");

  return (
    <div
      className={isSecondary ? "pt-3.5 mt-3.5 border-t border-dashed border-[#dcd8ce]" : ""}
    >
      {/* 移动端：4 列紧凑对齐 */}
      <div className="sm:hidden">
        <div className="text-[13px] font-semibold text-[#57534e] mb-1.5">{item.target}</div>
        <div className="grid grid-cols-4 gap-2 tabular-nums">
          <div>
            <div className="text-[12px] text-[#635e59] mb-0.5">{beforeLabel}</div>
            <div className="text-[15.5px] font-medium text-[#635e59] leading-none">{item.before}</div>
          </div>
          <div>
            <div className="text-[12px] text-[#635e59] mb-0.5">{afterLabel}</div>
            <div className="text-[16.5px] font-bold text-[#141413] leading-none">{item.after}</div>
            {item.afterNote && (
              <div className="text-[12px] font-medium text-[#635e59] mt-1 leading-tight">{item.afterNote}</div>
            )}
          </div>
          <div>
            <div className="text-[12px] text-[#635e59] mb-0.5">变化</div>
            <div className="text-[15.5px] font-semibold text-[#292524] leading-none">{item.delta}</div>
          </div>
          <div>
            <div className="text-[12px] text-[#635e59] mb-0.5">幅度</div>
            <div className="leading-none">
              <span
                className={`font-bold ${
                  isTextualChange ? "text-[13px]" : "text-[16px]"
                } ${item.accentChange !== false ? "text-[#1b3b82]" : "text-[#141413]"}`}
              >
                {item.change}
              </span>
              {item.changeNote && (
                <div className="text-[12px] font-medium text-[#635e59] mt-1 leading-tight">{item.changeNote}</div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* 平板 / 桌面端：左文右数精密对齐（0.2 / 2.0 / 3.0 全篇统一） */}
      <div className={`hidden sm:grid ${METRIC_SUBGRID_CLASS} items-baseline`}>
        <div className="text-[13.5px] font-semibold text-[#57534e] whitespace-nowrap">
          {item.target}
        </div>

        <div className="text-right text-[17px] xl:text-[18px] font-medium text-[#635e59] tabular-nums tracking-tight leading-none whitespace-nowrap">
          {item.before}
        </div>

        <div className="text-right leading-none whitespace-nowrap tabular-nums">
          <span className="text-[18px] xl:text-[19.5px] font-bold text-[#141413] tracking-tight">
            {item.after}
          </span>
          {item.afterNote && (
            <span className="block text-[12px] font-medium text-[#635e59] mt-1">
              {item.afterNote}
            </span>
          )}
        </div>

        <div className="text-right text-[17px] xl:text-[18px] font-semibold text-[#292524] tabular-nums tracking-tight leading-none whitespace-nowrap">
          {item.delta}
        </div>

        <div className="text-right leading-none whitespace-nowrap tabular-nums">
          <span
            className={`font-bold tracking-tight ${
              isTextualChange
                ? "text-[14px] xl:text-[15px]"
                : "text-[17.5px] xl:text-[18.5px]"
            } ${item.accentChange !== false ? "text-[#1b3b82]" : "text-[#141413]"}`}
          >
            {item.change}
          </span>
          {item.changeNote && (
            <span className="block text-[12px] font-medium text-[#635e59] mt-1">
              {item.changeNote}
            </span>
          )}
        </div>
      </div>
    </div>
  );
};

