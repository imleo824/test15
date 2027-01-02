import React from "react";

const HeaderRightSlot: React.FC<{ children?: React.ReactNode }> = ({ children }) => {
  if (!children) return null;
  return (
    <div className="min-w-0 max-w-full shrink-0 text-[14px] text-[#52504c] lg:text-right">
      {children}
    </div>
  );
};

export const ChapterTitle: React.FC<{
  children: React.ReactNode;
  lead?: React.ReactNode;
  meta?: React.ReactNode;
  note?: React.ReactNode;
  rightContent?: React.ReactNode;
  className?: string;
}> = ({ children, lead, meta, note, rightContent, className = "" }) => {
  return (
    <div className={`report-chapter-title ${className}`}>
      <div className="flex flex-col lg:flex-row lg:items-baseline justify-between gap-x-6 gap-y-2">
        <h2 className="text-balance">{children}</h2>
        <HeaderRightSlot>{rightContent}</HeaderRightSlot>
      </div>
      {lead && (
        <p className="report-pull-quote mt-4 sm:mt-5 max-w-[54rem] text-[17px] sm:text-[19px] text-[#262523] leading-[1.72]">
          {lead}
        </p>
      )}
      {meta && (
        <div className="mt-3 max-w-[54rem] text-[14px] tracking-[0.015em] text-[#66635e] leading-[1.66] tabular-nums">
          {meta}
        </div>
      )}
      {note && (
        <div className="mt-3.5 pt-3 border-t border-[#ebe8e1] max-w-[54rem] text-[15px] text-[#52504c] leading-[1.7]">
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
      <ol className="flex flex-wrap items-center gap-y-1 text-[14px] tabular-nums">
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
                <span className="mx-2 text-[#c7c4bc] select-none" aria-hidden="true">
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
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 max-w-full shrink-0 text-[14px] font-medium text-[#52504c] tabular-nums">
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
  const showHint = Boolean(scrollHint || wide);
  const hintText = typeof scrollHint === "string" ? scrollHint : "可左右滑动查看完整列 →";

  return (
    <div className="min-w-0">
      {showHint && (
        <div className="report-table-hint" aria-hidden="true">
          <span>{hintText}</span>
        </div>
      )}
      <div
        role={showHint ? "region" : undefined}
        aria-label={showHint ? ariaLabel ?? "数据明细表" : undefined}
        tabIndex={showHint ? 0 : undefined}
        className={`report-table-frame overflow-x-auto overscroll-x-contain ${className}`}
      >
        {children}
      </div>
    </div>
  );
};

interface ChartLegendItem {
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
        compact ? "gap-x-3.5 gap-y-1" : "gap-x-5 gap-y-1"
      } text-[14px] text-[#262523] font-medium leading-[1.55] tabular-nums ${className}`}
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
              {title && <span className="report-exhibit-title leading-[1.4] block text-balance">{title}</span>}
              {subtitle && <p className="text-[14px] text-[#66635e] font-normal mt-0.5">{subtitle}</p>}
            </div>
            {(badge || value) && (
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 max-w-full shrink-0">
                {badge}
                {value && (
                  <strong className="text-[22px] sm:text-[26px] text-[#141413] font-bold tabular-nums tracking-tight leading-none">
                    {value}
                  </strong>
                )}
              </div>
            )}
          </div>
        )}

        {description && (
          <div className="text-[15px] sm:text-[16px] text-[#262523] font-normal leading-[1.7] pb-3.5 mb-1.5 block w-full">
            {description}
          </div>
        )}

        {legend && (
          <div className="flex flex-wrap items-center justify-end pb-2.5 mb-1.5">
            {legend}
          </div>
        )}

        <div className={`report-chart-card-body w-full min-w-0 ${bodyHeight ? `shrink-0 ${bodyHeight}` : "flex-1"}`}>
          {children}
        </div>
      </div>

      {footnote && (
        <div className="mt-4 pt-3 border-t border-[#ebe8e1] text-[13px] text-[#66635e] font-normal leading-[1.68]">
          <span>{footnote}</span>
        </div>
      )}
    </div>
  );
};

interface ReportBubbleItem {
  code?: string;
  label?: string;
  status?: React.ReactNode;
  tone?: "accent" | "neutral";
  content: React.ReactNode;
}

/* 全局轻量条目台账：Booktabs 极细水平分隔线，去除重复盒装气泡框 */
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
    <div
      role="list"
      className={`border-t-[1.5px] border-t-[#141413] border-b border-b-[#e5e1d8] divide-y divide-[#ebe8e1] tabular-nums ${className}`}
    >
      {items.map((item, idx) => {
        const isAccent = item.tone === "accent";
        const hasLeadKey = Boolean(item.code || item.label);

        return (
          <div
            role="listitem"
            key={`${item.code ?? ""}-${item.label ?? ""}-${idx}`}
            className={`grid grid-cols-1 ${gridCols} gap-y-1.5 sm:gap-x-6 items-baseline ${
              compact ? "py-3" : "py-4 sm:py-[18px]"
            }`}
          >
            {hasLeadKey && (
              <div className="text-[15px] sm:text-[16px] font-bold text-[#141413] leading-[1.58] whitespace-nowrap">
                {item.code && (
                  <span
                    className={`inline-block min-w-[24px] font-semibold text-[14px] tracking-[0.04em] tabular-nums ${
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
                className={`text-[14px] font-semibold leading-[1.58] whitespace-nowrap tabular-nums ${
                  isAccent ? "text-[#1a365d]" : "text-[#52504c]"
                }`}
              >
                {item.status ?? null}
              </div>
            )}

            <div className="text-[15px] sm:text-[16px] text-[#2b2a27] font-normal leading-[1.74]">
              {item.content}
            </div>
          </div>
        );
      })}
    </div>
  );
};
