import React from "react";

export const ChapterTitle: React.FC<{
  children: React.ReactNode;
  lead?: React.ReactNode;
  note?: React.ReactNode;
  rightContent?: React.ReactNode;
  className?: string;
}> = ({ children, lead, note, rightContent, className = "" }) => {
  return (
    <div className={`report-chapter-title ${className}`}>
      <div className="flex flex-col lg:flex-row lg:items-baseline justify-between gap-2.5">
        <h2>{children}</h2>
        {rightContent ? (
          <div className="shrink-0 max-w-full overflow-x-auto no-scrollbar text-[13px] sm:text-[14px] text-[#52504c]">
            {rightContent}
          </div>
        ) : null}
      </div>
      {lead && (
        <p className="mt-2.5 sm:mt-3 text-[15.5px] sm:text-[17px] text-[#262523] leading-[1.72] font-normal">
          {lead}
        </p>
      )}
      {note && (
        <div className="mt-3.5 text-[13.5px] sm:text-[14px] text-[#52504c] leading-[1.6]">
          {note}
        </div>
      )}
    </div>
  );
};

export const ReportSectionHeader: React.FC<{
  title: React.ReactNode;
  rightContent?: React.ReactNode;
  className?: string;
}> = ({ title, rightContent, className = "" }) => {
  return (
    <div
      className={`report-section-header flex flex-col lg:flex-row lg:items-baseline justify-between gap-x-6 gap-y-2 ${className}`}
    >
      <h3 className="font-bold text-[#141413] tracking-tight text-balance">
        {title}
      </h3>
      {rightContent ? (
        <div className="shrink-0 max-w-full overflow-x-auto no-scrollbar text-[13px] sm:text-[14px] text-[#52504c]">
          {rightContent}
        </div>
      ) : null}
    </div>
  );
};

export const ReportSubsectionHeader: React.FC<{
  title: React.ReactNode;
  rightContent?: React.ReactNode;
  className?: string;
}> = ({ title, rightContent, className = "" }) => {
  return (
    <div className={`report-subsection-header flex flex-col lg:flex-row lg:items-baseline justify-between gap-x-6 gap-y-1.5 sm:gap-y-2 ${className}`}>
      <h4 className="font-bold text-[#141413] tracking-tight">
        {title}
      </h4>
      {rightContent ? (
        <div className="shrink-0 max-w-full overflow-x-auto no-scrollbar text-[13px] sm:text-[14px] text-[#52504c]">
          {rightContent}
        </div>
      ) : null}
    </div>
  );
};

export interface SectionTrailNode {
  label: string;
  href?: string;
}

export const SectionTrail: React.FC<{
  nodes: SectionTrailNode[];
  currentIndex: number;
  className?: string;
}> = ({ nodes, currentIndex, className = "" }) => {
  return (
    <nav
      aria-label="章节节点进度"
      className={`flex flex-wrap items-baseline gap-y-1 text-[13px] sm:text-[14px] tabular-nums ${className}`}
    >
      {nodes.map((node, idx) => {
        const isCurrent = idx === currentIndex;
        const isPast = idx < currentIndex;

        const nodeContent = isCurrent ? (
          <span
            aria-current="step"
            className="font-bold text-[#1a365d] whitespace-nowrap"
          >
            {node.label}
          </span>
        ) : node.href ? (
          <a
            href={node.href}
            className={`whitespace-nowrap no-underline hover:text-[#1a365d] ${
              isPast ? "text-[#66635e] font-normal" : "text-[#52504c] font-medium"
            }`}
          >
            {node.label}
          </a>
        ) : (
          <span
            className={`whitespace-nowrap ${
              isPast ? "text-[#66635e] font-normal" : "text-[#52504c] font-medium"
            }`}
          >
            {node.label}
          </span>
        );

        return (
          <React.Fragment key={node.label}>
            {idx > 0 && (
              <span className="mx-2 text-[#66635e] select-none" aria-hidden="true">
                ·
              </span>
            )}
            {nodeContent}
          </React.Fragment>
        );
      })}
    </nav>
  );
};

export const ReportSubmoduleHeader: React.FC<{
  title: React.ReactNode;
  rightContent?: React.ReactNode;
  className?: string;
}> = ({ title, rightContent, className = "" }) => {
  return (
    <div className={`report-submodule-header ${className}`}>
      <h5 className="font-bold text-[#141413] tracking-tight tabular-nums">
        {title}
      </h5>
      {rightContent ? <div className="shrink-0 text-[13px] sm:text-[14px] text-[#52504c]">{rightContent}</div> : null}
    </div>
  );
};

export const ReportTableFrame: React.FC<{
  children: React.ReactNode;
  className?: string;
  scrollHint?: boolean | string;
}> = ({ children, className = "", scrollHint = false }) => {
  const hintText =
    typeof scrollHint === "string" ? scrollHint : "← 左右滑动查看完整明细 →";

  return (
    <>
      {scrollHint ? (
        <div className="report-table-hint mb-1.5 flex items-center justify-end text-[12px] text-[#66635e] lg:hidden print:hidden">
          {hintText}
        </div>
      ) : null}
      <div className={`report-table-frame overflow-x-auto ${className}`}>
        {children}
      </div>
    </>
  );
};


export interface ChartLegendItem {
  label: string;
  color: string;
  shape?: "rect" | "line" | "target" | "dashed-line";
}

export const ReportChartLegend: React.FC<{
  items: ChartLegendItem[];
  compact?: boolean;
  className?: string;
}> = ({ items, compact = false, className = "" }) => {
  return (
    <div
      className={`flex flex-wrap items-center ${
        compact ? "gap-x-3.5 gap-y-1 text-[13px]" : "gap-x-5 gap-y-1 text-[13.5px]"
      } text-[#262523] font-medium ${className}`}
    >
      {items.map((item, idx) => (
        <span key={idx} className="inline-flex items-center gap-1.5">
          {item.shape === "line" ? (
            <span className="w-4 h-0.5 inline-block shrink-0" style={{ backgroundColor: item.color }} />
          ) : item.shape === "dashed-line" ? (
            <span
              className="w-4 h-0 border-t-[1.5px] border-dashed inline-block shrink-0"
              style={{ borderColor: item.color }}
            />
          ) : item.shape === "target" ? (
            <span
              className="w-2.5 h-2.5 border border-dashed bg-[#fcfcfb] inline-block shrink-0"
              style={{ borderColor: item.color }}
            />
          ) : (
            <span className="w-2.5 h-2.5 inline-block shrink-0" style={{ backgroundColor: item.color }} />
          )}
          <span>{item.label}</span>
        </span>
      ))}
    </div>
  );
};

/* 全局统一数据语义标识条：约束基线、季度值、期末值、全年累计、目标值及 % / pp 口径 */
export const ReportDataSemanticsBar: React.FC<{
  items: ChartLegendItem[];
  unitNote?: string;
  className?: string;
}> = ({ items, unitNote, className = "" }) => {
  return (
    <div
      className={`flex flex-wrap items-center justify-between gap-x-6 gap-y-2 py-2.5 border-t border-t-[#ebe8e1] text-[12.5px] text-[#52504c] tabular-nums ${className}`}
    >
      <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5">
        <span className="font-semibold text-[#141413] tracking-[0.02em]">数据标识</span>
        <ReportChartLegend compact items={items} className="text-[12.5px] text-[#52504c]" />
      </div>
      {unitNote ? (
        <span className="text-[12px] text-[#52504c]">{unitNote}</span>
      ) : null}
    </div>
  );
};

export const ReportChartCard: React.FC<{
  title: React.ReactNode;
  subtitle?: React.ReactNode;
  value?: React.ReactNode;
  badge?: React.ReactNode;
  description?: React.ReactNode;
  legend?: React.ReactNode;
  children: React.ReactNode;
  footnote?: React.ReactNode;
  className?: string;
  bodyHeight?: string;
}> = ({
  title,
  subtitle,
  value,
  badge,
  description,
  legend,
  children,
  footnote,
  className = "",
  bodyHeight,
}) => {
  return (
    <div className={`report-chart-card flex flex-col justify-between h-full ${className}`}>
      <div className={bodyHeight ? "flex flex-col min-w-0" : "flex-1 flex flex-col min-h-0 min-w-0"}>
        <div className="report-chart-card-head">
          <div className="min-w-0">
            <span className="report-exhibit-title leading-snug block">{title}</span>
            {subtitle && <p className="text-[13px] sm:text-[13.5px] text-[#52504c] font-normal mt-0.5">{subtitle}</p>}
          </div>
          <div className="flex items-baseline gap-2.5 shrink-0">
            {badge}
            {value && <strong className="text-[20px] sm:text-[24px] text-[#141413] font-bold tabular-nums tracking-tight">{value}</strong>}
          </div>
        </div>

        {description && (
          <div className="text-[14px] sm:text-[14.5px] text-[#262523] font-normal leading-[1.64] pb-3 mb-1 block w-full">
            {description}
          </div>
        )}

        {legend && (
          <div className="flex items-center justify-end pb-2.5 mb-1">
            {legend}
          </div>
        )}

        <div className={`report-chart-card-body w-full min-w-0 ${bodyHeight ? `shrink-0 ${bodyHeight}` : "flex-1"}`}>{children}</div>
      </div>

      {footnote && (
        <div className="mt-3 text-[12.5px] sm:text-[13px] text-[#52504c] font-normal leading-[1.6]">
          <span>{footnote}</span>
        </div>
      )}
    </div>
  );
};


export interface ReportBubbleItem {
  code?: string;
  label?: string;
  status?: string;
  tone?: "accent" | "neutral";
  content: React.ReactNode;
}

/* 全局轻量条目气泡列表：淡雅纸底 + 极细边线，用于提示注记与分层要点 */
export const ReportBubbleList: React.FC<{
  items: ReportBubbleItem[];
  compact?: boolean;
  labelWidthClass?: string;
  className?: string;
}> = ({
  items,
  compact = false,
  labelWidthClass,
  className = "",
}) => {
  const hasStatus = items.some((item) => Boolean(item.status));
  const hasLabel = items.some((item) => Boolean(item.label));

  const gridCols =
    labelWidthClass ??
    (hasStatus
      ? "sm:grid-cols-[128px_88px_minmax(0,1fr)]"
      : hasLabel
        ? "sm:grid-cols-[124px_minmax(0,1fr)]"
        : "sm:grid-cols-[52px_minmax(0,1fr)]");

  return (
    <div className={`space-y-1.5 tabular-nums ${className}`}>
      {items.map((item, idx) => {
        const isAccent = item.tone === "accent";
        return (
          <div
            key={`${item.code ?? ""}-${item.label ?? idx}`}
            className={`border grid grid-cols-1 ${gridCols} gap-1 sm:gap-4 items-baseline ${
              compact ? "px-3 py-1.5" : "px-3.5 py-2"
            } ${
              isAccent
                ? "bg-[#f6f8fb] border-[#d6dde8]"
                : "bg-[#f5f3ef] border-[#ebe8e1]"
            }`}
          >
            {(item.code || item.label) && (
              <div className="text-[13.5px] sm:text-[14px] font-semibold text-[#141413] leading-[1.45] whitespace-nowrap">
                {item.code && (
                  <span
                    className={`font-semibold text-[12px] tabular-nums ${
                      item.label ? "mr-2" : ""
                    } ${isAccent ? "text-[#1a365d]" : "text-[#66635e]"}`}
                  >
                    {item.code}
                  </span>
                )}
                {item.label}
              </div>
            )}

            {hasStatus && (
              <div
                className={`text-[12px] font-medium leading-[1.45] whitespace-nowrap tabular-nums ${
                  isAccent ? "text-[#1a365d]" : "text-[#52504c]"
                }`}
              >
                {item.status}
              </div>
            )}

            <div className="text-[13.5px] sm:text-[14px] text-[#262523] font-normal leading-[1.48]">
              {item.content}
            </div>
          </div>
        );
      })}
    </div>
  );
};
