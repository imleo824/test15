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
    <section id={id} className="scroll-mt-16 report-module-stack tabular-nums">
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
      <div className="report-thesis-rule">
        <p className="text-[15.5px] sm:text-[16.5px] text-[#141413] leading-relaxed font-medium">
          {highlightNumbers(block.summary)}
        </p>
      </div>

      {/* 精简分点（横排多栏结构，无边框留白面块） */}
      {block.points.length > 0 && (
        <div
          className={`grid grid-cols-1 ${
            block.points.length === 2 ? "md:grid-cols-2" : "md:grid-cols-3"
          } gap-4 sm:gap-5`}
        >
          {block.points.map((pt, idx) => (
            <div
              key={pt.label}
              className={`p-5 sm:p-6 space-y-2 ${
                isOutcome ? "bg-[#f3f1ec]/80" : "bg-[#f3f1ec]/55"
              }`}
            >
              <div
                className={`text-[16px] sm:text-[16.5px] font-bold leading-snug ${
                  isProblem
                    ? "text-[#9a3412]"
                    : isOutcome
                      ? "text-[#1b3b82]"
                      : "text-[#141413]"
                }`}
              >
                <span className="text-[#635e59] font-semibold text-[13.5px] mr-2 tabular-nums">
                  0{idx + 1}
                </span>
                {pt.label}
              </div>
              <p className="text-[14.5px] sm:text-[15px] text-[#292524] leading-[1.72]">
                {highlightNumbers(pt.text)}
              </p>
            </div>
          ))}
        </div>
      )}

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
        className="scroll-mt-16 report-module-stack"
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
              <p className="text-[15.5px] sm:text-[16.5px] text-[#141413] leading-relaxed font-medium">
                {highlightNumbers(detailSummary)}
              </p>
            )}

            {detailLinks && detailLinks.length > 0 && (
              <nav aria-label="本章详细说明导航" className="flex flex-wrap items-center gap-x-5 gap-y-2 text-[14.5px] font-medium">
                {detailLinks.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    className="text-[#1b3b82] hover:text-[#141413] no-underline whitespace-nowrap"
                  >
                    {link.label} ↘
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
    <section id={sectionId} className="scroll-mt-16 report-module-stack tabular-nums">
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
        <p className="text-[15.5px] sm:text-[16.5px] text-[#141413] leading-relaxed font-medium">
          {highlightNumbers(summary)}
        </p>
      </div>

      {points && points.length > 0 && (
        <div
          className={`grid grid-cols-1 ${
            points.length === 2 ? "md:grid-cols-2" : "md:grid-cols-3"
          } gap-4 sm:gap-5`}
        >
          {points.map((pt, idx) => (
            <div key={pt.label} className="bg-[#f3f1ec]/55 p-5 sm:p-6 space-y-2">
              <div className="text-[16px] sm:text-[16.5px] font-bold text-[#9a3412] leading-snug">
                <span className="text-[#635e59] font-semibold text-[13.5px] mr-2 tabular-nums">
                  0{idx + 1}
                </span>
                {pt.label}
              </div>
              <p className="text-[14.5px] sm:text-[15px] text-[#292524] leading-[1.72]">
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
  const columns = [
    {
      index: "01",
      title: "面临问题",
      accentColor: "text-[#9a3412]",
      bgClass: "bg-[#f3f1ec]/50",
      block: problems,
    },
    {
      index: "02",
      title: "解决策略",
      accentColor: "text-[#141413]",
      bgClass: "bg-[#f3f1ec]/50",
      block: strategies,
    },
    {
      index: "03",
      title: "阶段成果",
      accentColor: "text-[#1b3b82]",
      bgClass: "bg-[#f3f1ec]/85",
      block: outcomes,
    },
  ];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 lg:gap-5 tabular-nums">
      {columns.map((col) => (
        <div key={col.index} className={`p-5 sm:p-6 flex flex-col gap-3.5 ${col.bgClass}`}>
          <div className="space-y-1.5">
            <div className={`text-[13.5px] font-bold tracking-wide ${col.accentColor}`}>
              <span className="mr-1.5">{col.index}</span>
              {col.title}
            </div>
            <div className="text-[15px] sm:text-[16px] font-bold text-[#141413] leading-[1.52]">
              {highlightNumbers(col.block.summary)}
            </div>
          </div>

          <div className="pt-1 space-y-2 text-[14.5px] leading-[1.68]">
            {col.block.points.map((pt) => (
              <div key={pt.label} className="text-[#57534e]">
                <span className="font-bold text-[#141413] mr-1">{pt.label}：</span>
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
  delta: string;
  change: string;
  accentChange?: boolean;
  /** True when the row represents a structural/composition milestone rather than a before-after numeric diff */
  milestoneMode?: boolean;
}

export const METRIC_SUBGRID_CLASS =
  "sm:grid-cols-[108px_78px_82px_76px_80px] xl:grid-cols-[116px_84px_88px_84px_88px] gap-x-3.5 xl:gap-x-4.5";

export const METRIC_OUTER_GRID_CLASS =
  "lg:grid-cols-[488px_minmax(0,1fr)] xl:grid-cols-[544px_minmax(0,1fr)] gap-x-6 xl:gap-x-7";

export const OutcomeMetricRow: React.FC<{
  item: OutcomeMetricRowData;
  isSecondary?: boolean;
  beforeLabel?: string;
  afterLabel?: string;
}> = ({ item, isSecondary = false, beforeLabel = "过去", afterLabel = "现在" }) => {
  const isTextualChange = !item.change.startsWith("+") && !item.change.startsWith("-");

  return (
    <div
      className={isSecondary ? "pt-3.5 mt-3.5 border-t border-[#ebe7df]" : ""}
    >
      {/* 移动端：diff 模式 4 列 / milestone 模式 3 列 */}
      <div className="sm:hidden">
        <div className="text-[14.5px] font-semibold text-[#57534e] mb-2">{item.target}</div>
        {item.milestoneMode ? (
          <div className="grid grid-cols-3 gap-2 tabular-nums">
            <div>
              <div className="text-[13.5px] text-[#57534e] mb-0.5">{beforeLabel}</div>
              <div className="text-[15.5px] font-medium text-[#635e59] leading-none">{item.before}</div>
            </div>
            <div>
              <div className="text-[13.5px] text-[#57534e] mb-0.5">{afterLabel}</div>
              <div className="text-[16.5px] font-bold text-[#141413] leading-none">{item.after}</div>
            </div>
            <div>
              <div className="text-[13.5px] text-[#57534e] mb-0.5">状态 / 构成</div>
              <div className={`text-[14px] font-bold leading-tight ${item.accentChange !== false ? "text-[#1b3b82]" : "text-[#141413]"}`}>
                {item.delta ? `${item.delta} · ${item.change}` : item.change}
              </div>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-4 gap-2 tabular-nums">
            <div>
              <div className="text-[13.5px] text-[#57534e] mb-0.5">{beforeLabel}</div>
              <div className="text-[16px] font-medium text-[#635e59] leading-none">{item.before}</div>
            </div>
            <div>
              <div className="text-[13.5px] text-[#57534e] mb-0.5">{afterLabel}</div>
              <div className="text-[17px] font-bold text-[#141413] leading-none">{item.after}</div>
            </div>
            <div>
              <div className="text-[13.5px] text-[#57534e] mb-0.5">变化</div>
              <div className="text-[16px] font-semibold text-[#292524] leading-none">{item.delta}</div>
            </div>
            <div>
              <div className="text-[13.5px] text-[#57534e] mb-0.5">幅度</div>
              <div className="leading-none">
                <span
                  className={`font-bold ${
                    isTextualChange ? "text-[14px]" : "text-[16.5px]"
                  } ${item.accentChange !== false ? "text-[#1b3b82]" : "text-[#141413]"}`}
                >
                  {item.change}
                </span>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* 平板 / 桌面端：左文右数精密对齐（0.2 / 2.0 / 3.0 全篇统一） */}
      <div className={`hidden sm:grid ${METRIC_SUBGRID_CLASS} items-baseline`}>
        <div className="text-[14px] xl:text-[14.5px] font-semibold text-[#57534e] whitespace-nowrap">
          {item.target}
        </div>

        <div
          className={`text-right tabular-nums tracking-tight leading-none whitespace-nowrap ${
            item.milestoneMode
              ? "text-[15.5px] xl:text-[16.5px] font-medium text-[#635e59]"
              : "text-[17.5px] xl:text-[18.5px] font-medium text-[#635e59]"
          }`}
        >
          {item.before}
        </div>

        <div className="text-right leading-none whitespace-nowrap tabular-nums">
          <span
            className={`font-bold text-[#141413] tracking-tight ${
              item.milestoneMode ? "text-[16.5px] xl:text-[18px]" : "text-[18.5px] xl:text-[20px]"
            }`}
          >
            {item.after}
          </span>
        </div>

        {item.milestoneMode ? (
          <div className="col-span-2 text-right leading-none whitespace-nowrap tabular-nums">
            {item.delta && (
              <span className="text-[13.5px] xl:text-[14px] font-medium text-[#57534e] mr-2">
                {item.delta}
              </span>
            )}
            <span
              className={`text-[14px] xl:text-[14.5px] font-bold ${
                item.accentChange !== false ? "text-[#1b3b82]" : "text-[#141413]"
              }`}
            >
              {item.change}
            </span>
          </div>
        ) : (
          <>
            <div className="text-right text-[17.5px] xl:text-[18.5px] font-semibold text-[#292524] tabular-nums tracking-tight leading-none whitespace-nowrap">
              {item.delta}
            </div>

            <div className="text-right leading-none whitespace-nowrap tabular-nums">
              <span
                className={`font-bold tracking-tight ${
                  isTextualChange
                    ? "text-[14.5px] xl:text-[15.5px]"
                    : "text-[18px] xl:text-[19px]"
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

