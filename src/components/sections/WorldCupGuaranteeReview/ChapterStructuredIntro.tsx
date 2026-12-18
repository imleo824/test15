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
        <p className="text-[14.5px] sm:text-[15.5px] text-[#141413] leading-relaxed font-medium">
          {highlightNumbers(block.summary)}
        </p>
      </div>

      {/* 精简分点（横排多栏结构，留白清晰） */}
      {block.points.length > 0 && (
        <div
          className={`border-t-[1.5px] ${
            isProblem
              ? "border-t-[#9a3412] bg-[#faf9f6]"
              : isOutcome
                ? "border-t-[#1b3b82] bg-[#f3f1ec]/65"
                : "border-t-[#141413] bg-[#faf9f6]"
          } border-b border-b-[#e5e2da] grid grid-cols-1 ${
            block.points.length === 2 ? "md:grid-cols-2" : "md:grid-cols-3"
          } divide-y md:divide-y-0 md:divide-x divide-[#e5e2da]`}
        >
          {block.points.map((pt, idx) => (
            <div key={pt.label} className="p-4 sm:p-5 space-y-1.5">
              <div
                className={`text-[14px] font-bold leading-snug ${
                  isProblem
                    ? "text-[#9a3412]"
                    : isOutcome
                      ? "text-[#1b3b82]"
                      : "text-[#141413]"
                }`}
              >
                <span className="text-[#635e59] font-semibold text-xs mr-1.5 tabular-nums">
                  0{idx + 1}
                </span>
                {pt.label}
              </div>
              <p className="text-[13.5px] text-[#292524] leading-[1.66]">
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
              <p className="text-[14.5px] sm:text-[15.5px] text-[#141413] leading-relaxed font-medium">
                {highlightNumbers(detailSummary)}
              </p>
            )}

            {detailLinks && detailLinks.length > 0 && (
              <nav aria-label="本章详细说明导航" className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-[13.5px] font-medium">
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
        <p className="text-[14.5px] sm:text-[15.5px] text-[#141413] leading-relaxed font-medium">
          {highlightNumbers(summary)}
        </p>
      </div>

      {points && points.length > 0 && (
        <div
          className={`border-t-[1.5px] border-t-[#9a3412] border-b border-b-[#e5e2da] bg-[#faf9f6] grid grid-cols-1 ${
            points.length === 2 ? "md:grid-cols-2" : "md:grid-cols-3"
          } divide-y md:divide-y-0 md:divide-x divide-[#e5e2da]`}
        >
          {points.map((pt, idx) => (
            <div key={pt.label} className="p-4 sm:p-5 space-y-1.5">
              <div className="text-[14px] font-bold text-[#9a3412] leading-snug">
                <span className="text-[#635e59] font-semibold text-xs mr-1.5 tabular-nums">
                  0{idx + 1}
                </span>
                {pt.label}
              </div>
              <p className="text-[13.5px] text-[#292524] leading-[1.66]">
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
        <div key={col.index} className={`p-4 sm:p-5 flex flex-col gap-3 ${col.bgClass}`}>
          <div className="space-y-1.5">
            <div className={`text-xs font-bold tracking-wide ${col.accentColor}`}>
              <span className="mr-1.5">{col.index}</span>
              {col.title}
            </div>
            <p className="text-[13.5px] sm:text-[14px] font-bold text-[#141413] leading-[1.5]">
              {highlightNumbers(col.block.summary)}
            </p>
          </div>

          <div className="border-t border-dashed border-[#dcd8ce] pt-2.5 space-y-1.5 text-[13px] leading-[1.62]">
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
  delta: string;
  change: string;
  accentChange?: boolean;
  /** True when the row represents a structural/composition milestone rather than a before-after numeric diff */
  milestoneMode?: boolean;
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
      {/* 移动端：diff 模式 4 列 / milestone 模式 3 列 */}
      <div className="sm:hidden">
        <div className="text-[13px] font-semibold text-[#57534e] mb-1.5">{item.target}</div>
        {item.milestoneMode ? (
          <div className="grid grid-cols-3 gap-2 tabular-nums">
            <div>
              <div className="text-[12px] text-[#635e59] mb-0.5">{beforeLabel}</div>
              <div className="text-[14.5px] font-medium text-[#635e59] leading-none">{item.before}</div>
            </div>
            <div>
              <div className="text-[12px] text-[#635e59] mb-0.5">{afterLabel}</div>
              <div className="text-[15.5px] font-bold text-[#141413] leading-none">{item.after}</div>
            </div>
            <div>
              <div className="text-[12px] text-[#635e59] mb-0.5">状态 / 构成</div>
              <div className={`text-[13px] font-bold leading-tight ${item.accentChange !== false ? "text-[#1b3b82]" : "text-[#141413]"}`}>
                {item.delta ? `${item.delta} · ${item.change}` : item.change}
              </div>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-4 gap-2 tabular-nums">
            <div>
              <div className="text-[12px] text-[#635e59] mb-0.5">{beforeLabel}</div>
              <div className="text-[15.5px] font-medium text-[#635e59] leading-none">{item.before}</div>
            </div>
            <div>
              <div className="text-[12px] text-[#635e59] mb-0.5">{afterLabel}</div>
              <div className="text-[16.5px] font-bold text-[#141413] leading-none">{item.after}</div>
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
              </div>
            </div>
          </div>
        )}
      </div>

      {/* 平板 / 桌面端：左文右数精密对齐（0.2 / 2.0 / 3.0 全篇统一） */}
      <div className={`hidden sm:grid ${METRIC_SUBGRID_CLASS} items-baseline`}>
        <div className="text-[13.5px] font-semibold text-[#57534e] whitespace-nowrap">
          {item.target}
        </div>

        <div
          className={`text-right tabular-nums tracking-tight leading-none whitespace-nowrap ${
            item.milestoneMode
              ? "text-[14.5px] xl:text-[15.5px] font-medium text-[#635e59]"
              : "text-[17px] xl:text-[18px] font-medium text-[#635e59]"
          }`}
        >
          {item.before}
        </div>

        <div className="text-right leading-none whitespace-nowrap tabular-nums">
          <span
            className={`font-bold text-[#141413] tracking-tight ${
              item.milestoneMode ? "text-[16px] xl:text-[17.5px]" : "text-[18px] xl:text-[19.5px]"
            }`}
          >
            {item.after}
          </span>
        </div>

        {item.milestoneMode ? (
          <div className="col-span-2 text-right leading-none whitespace-nowrap tabular-nums">
            {item.delta && (
              <span className="text-[13px] xl:text-[13.5px] font-medium text-[#57534e] mr-2">
                {item.delta}
              </span>
            )}
            <span
              className={`text-[13.5px] xl:text-[14px] font-bold ${
                item.accentChange !== false ? "text-[#1b3b82]" : "text-[#141413]"
              }`}
            >
              {item.change}
            </span>
          </div>
        ) : (
          <>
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
            </div>
          </>
        )}
      </div>
    </div>
  );
};

