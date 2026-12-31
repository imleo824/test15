import React from "react";

const HeaderRightSlot: React.FC<{ children?: React.ReactNode }> = ({ children }) => {
  if (!children) return null;
  return (
    <div className="min-w-0 max-w-full shrink-0 text-[13px] sm:text-[14px] text-[#52504c] lg:text-right">
      {children}
    </div>
  );
};

export const ChapterTitle: React.FC<{
  children: React.ReactNode;
  lead?: React.ReactNode;
  note?: React.ReactNode;
  rightContent?: React.ReactNode;
  className?: string;
}> = ({ children, lead, note, rightContent, className = "" }) => {
  return (
    <div className={`report-chapter-title ${className}`}>
      <div className="flex flex-col lg:flex-row lg:items-baseline justify-between gap-x-6 gap-y-2">
        <h2 className="text-balance">{children}</h2>
        <HeaderRightSlot>{rightContent}</HeaderRightSlot>
      </div>
      {lead && (
        <p className="mt-3 sm:mt-3.5 text-[15.5px] sm:text-[17px] text-[#262523] leading-[1.74] font-normal">
          {lead}
        </p>
      )}
      {note && (
        <div className="mt-3 pt-2.5 border-t border-[#eeebe4] text-[13.5px] sm:text-[14px] text-[#52504c] leading-[1.64]">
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
      <HeaderRightSlot>{rightContent}</HeaderRightSlot>
    </div>
  );
};

export const ReportSubsectionHeader: React.FC<{
  title: React.ReactNode;
  rightContent?: React.ReactNode;
  className?: string;
}> = ({ title, rightContent, className = "" }) => {
  return (
    <div
      className={`report-subsection-header flex flex-col lg:flex-row lg:items-baseline justify-between gap-x-6 gap-y-1.5 sm:gap-y-2 ${className}`}
    >
      <h4 className="font-bold text-[#141413] tracking-tight text-balance">
        {title}
      </h4>
      <HeaderRightSlot>{rightContent}</HeaderRightSlot>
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
  if (!nodes || nodes.length === 0) return null;

  return (
    <nav aria-label="章节节点进度" className={className}>
      <ol className="flex flex-wrap items-center gap-y-1 text-[13px] sm:text-[13.5px] tabular-nums">
        {nodes.map((node, idx) => {
          const isCurrent = idx === currentIndex;
          const isPast = idx < currentIndex;

          const nodeContent = isCurrent ? (
            <span
              aria-current="step"
              className="inline-block py-0.5 font-bold text-[#1a365d] border-b border-[#1a365d] whitespace-nowrap"
            >
              {node.label}
            </span>
          ) : node.href ? (
            <a
              href={node.href}
              className={`inline-block py-0.5 whitespace-nowrap no-underline hover:text-[#1a365d] hover:underline underline-offset-4 decoration-[#1a365d]/45 ${
                isPast ? "text-[#66635e] font-normal" : "text-[#52504c] font-medium"
              }`}
            >
              {node.label}
            </a>
          ) : (
            <span
              className={`inline-block py-0.5 whitespace-nowrap ${
                isPast ? "text-[#66635e] font-normal" : "text-[#52504c] font-medium"
              }`}
            >
              {node.label}
            </span>
          );

          return (
            <li key={node.label} className="inline-flex items-center">
              {idx > 0 && (
                <span className="mx-2 text-[#b5b1a8] select-none" aria-hidden="true">
                  ·
                </span>
              )}
              {nodeContent}
            </li>
          );
        })}
      </ol>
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
      <h5 className="font-bold text-[#141413] tracking-tight tabular-nums text-balance min-w-0">
        {title}
      </h5>
      {rightContent ? (
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 max-w-full shrink-0 text-[13px] font-medium text-[#52504c] tabular-nums">
          {rightContent}
        </div>
      ) : null}
    </div>
  );
};

export const ReportTableFrame: React.FC<{
  children: React.ReactNode;
  className?: string;
  scrollHint?: boolean | string;
  wide?: boolean;
  ariaLabel?: string;
}> = ({ children, className = "", scrollHint = false, wide = false, ariaLabel }) => {
  const hintText =
    typeof scrollHint === "string" ? scrollHint : "← 左右滑动查看完整明细 →";

  return (
    <div className="min-w-0">
      {scrollHint ? (
        <div
          aria-hidden="true"
          className={`report-table-hint mb-1.5 pb-1 border-b border-dashed border-[#ebe8e1] flex items-center justify-end gap-1.5 text-[13px] tracking-[0.01em] text-[#66635e] ${
            wide ? "xl:hidden" : "lg:hidden"
          } print:hidden`}
        >
          {hintText}
        </div>
      ) : null}
      <div
        role={scrollHint ? "region" : undefined}
        aria-label={scrollHint ? ariaLabel ?? "数据明细表（支持左右滑动）" : undefined}
        tabIndex={scrollHint ? 0 : undefined}
        className={`report-table-frame overflow-x-auto ${className}`}
      >
        {children}
      </div>
    </div>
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
  if (!items || items.length === 0) return null;

  return (
    <div
      role="list"
      aria-label="图表图例"
      className={`flex flex-wrap items-center ${
        compact ? "gap-x-3.5 gap-y-1 text-[13px]" : "gap-x-5 gap-y-1 text-[13.5px]"
      } text-[#262523] font-medium leading-snug tabular-nums ${className}`}
    >
      {items.map((item) => (
        <span
          key={item.label}
          role="listitem"
          className="inline-flex items-center gap-1.5 whitespace-nowrap shrink-0"
        >
          {item.shape === "line" ? (
            <span aria-hidden="true" className="w-4 h-[2px] inline-block shrink-0" style={{ backgroundColor: item.color }} />
          ) : item.shape === "dashed-line" ? (
            <span
              aria-hidden="true"
              className="w-4 h-0 border-t-[2px] border-dashed inline-block shrink-0"
              style={{ borderColor: item.color }}
            />
          ) : item.shape === "target" ? (
            <span
              aria-hidden="true"
              className="w-2.5 h-2.5 border border-dashed bg-[#fcfcfb] inline-block shrink-0"
              style={{ borderColor: item.color }}
            />
          ) : (
            <span
              aria-hidden="true"
              className="w-2.5 h-2.5 inline-block shrink-0 ring-1 ring-inset ring-black/10"
              style={{ backgroundColor: item.color }}
            />
          )}
          <span>{item.label}</span>
        </span>
      ))}
    </div>
  );
};

export const ReportChartCard: React.FC<{
  title?: React.ReactNode;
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
  const hasHeader = Boolean(title || subtitle || badge || value);

  return (
    <div className={`report-chart-card flex flex-col justify-between h-full ${className}`}>
      <div className={bodyHeight ? "flex flex-col min-w-0" : "flex-1 flex flex-col min-h-0 min-w-0"}>
        {hasHeader && (
          <div className="report-chart-card-head">
            <div className="min-w-0">
              {title && <span className="report-exhibit-title leading-snug block text-balance">{title}</span>}
              {subtitle && <p className="text-[13px] sm:text-[13.5px] text-[#66635e] font-normal mt-0.5">{subtitle}</p>}
            </div>
            {(badge || value) && (
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 max-w-full shrink-0">
                {badge}
                {value && (
                  <strong className="text-[20px] sm:text-[24px] text-[#141413] font-bold tabular-nums tracking-tight leading-none">
                    {value}
                  </strong>
                )}
              </div>
            )}
          </div>
        )}

        {description && (
          <div className="text-[14px] sm:text-[14.5px] text-[#262523] font-normal leading-[1.64] pb-3 mb-1 block w-full">
            {description}
          </div>
        )}

        {legend && (
          <div className="flex flex-wrap items-center justify-end pb-2.5 mb-1">
            {legend}
          </div>
        )}

        <div className={`report-chart-card-body w-full min-w-0 ${bodyHeight ? `shrink-0 ${bodyHeight}` : "flex-1"}`}>
          {children}
        </div>
      </div>

      {footnote && (
        <div className="mt-3.5 pt-2.5 border-t border-[#eeebe4] text-[13px] text-[#52504c] font-normal leading-[1.62]">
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

/* 全局轻量条目气泡列表：淡雅纸底 + 极细边线 + 内部纵向细分隔线，用于提示注记与分层要点 */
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
  if (!items || items.length === 0) return null;

  const hasStatus = items.some((item) => Boolean(item.status));
  const hasLabel = items.some((item) => Boolean(item.label));

  const gridCols =
    labelWidthClass ??
    (hasStatus
      ? "sm:grid-cols-[minmax(132px,auto)_minmax(84px,auto)_minmax(0,1fr)]"
      : hasLabel
        ? "sm:grid-cols-[minmax(128px,auto)_minmax(0,1fr)]"
        : "sm:grid-cols-[minmax(44px,auto)_minmax(0,1fr)]");

  return (
    <div role="list" className={`space-y-2 tabular-nums ${className}`}>
      {items.map((item, idx) => {
        const isAccent = item.tone === "accent";
        const hasLeadKey = Boolean(item.code || item.label);
        const dividerColor = isAccent ? "sm:border-[#d6dde8]" : "sm:border-[#e4e1d9]";

        return (
          <div
            role="listitem"
            key={`${item.code ?? ""}-${item.label ?? ""}-${idx}`}
            className={`border grid grid-cols-1 ${gridCols} gap-y-1 sm:gap-x-4 items-baseline ${
              compact ? "px-3.5 py-2" : "px-4 py-2.5"
            } ${
              isAccent
                ? "bg-[#f6f8fb] border-[#d6dde8]"
                : "bg-[#f7f5f1] border-[#e4e1d9]"
            }`}
          >
            {hasLeadKey && (
              <div className="text-[13.5px] sm:text-[14px] font-semibold text-[#141413] leading-[1.45] whitespace-nowrap">
                {item.code && (
                  <span
                    className={`inline-block min-w-[20px] font-bold text-[13px] tracking-[0.02em] tabular-nums ${
                      item.label ? "mr-2" : ""
                    } ${isAccent ? "text-[#1a365d]" : "text-[#66635e]"}`}
                  >
                    {item.code}
                  </span>
                )}
                <span>{item.label}</span>
              </div>
            )}

            {hasStatus && (
              <div
                className={`text-[13px] font-semibold leading-[1.45] whitespace-nowrap tabular-nums ${
                  hasLeadKey && item.status ? `sm:border-l ${dividerColor} sm:pl-3.5` : ""
                } ${isAccent ? "text-[#1a365d]" : "text-[#52504c]"}`}
              >
                {item.status ?? null}
              </div>
            )}

            <div
              className={`text-[13.5px] sm:text-[14px] text-[#262523] font-normal leading-[1.52] ${
                hasLeadKey || (hasStatus && item.status) ? `sm:border-l ${dividerColor} sm:pl-4` : ""
              }`}
            >
              {item.content}
            </div>
          </div>
        );
      })}
    </div>
  );
};
