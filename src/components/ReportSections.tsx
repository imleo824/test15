import React from "react";
import { Check } from "lucide-react";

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
              <span className="mx-2 text-[#8a857d] select-none" aria-hidden="true">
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

export interface KeyMetricItem {
  label: React.ReactNode;
  value: React.ReactNode;
  note?: React.ReactNode;
  emphasis?: boolean;
}

/* 极简书线指标带：直接排布于白纸上，1px 黑墨上下线收口 */
export const ReportKeyMetrics: React.FC<{
  items: KeyMetricItem[];
  className?: string;
}> = ({ items, className = "" }) => {
  return (
    <div className={`border-t border-t-[#141413] py-4 sm:py-5 grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-[#ebe8e1] items-start ${className}`}>
      {items.map((item, idx) => (
        <div
          key={idx}
          className="py-3 md:py-0 md:px-6 first:md:pl-0 last:md:pr-0 first:pt-0 last:pb-0 flex flex-col gap-1 min-w-0"
        >
          <div className="text-[13px] font-medium text-[#52504c]">
            {item.label}
          </div>
          <div
            className={`text-[22px] sm:text-[26px] font-bold tracking-tight tabular-nums leading-tight ${
              item.emphasis ? "text-[#1a365d]" : "text-[#141413]"
            }`}
          >
            {item.value}
          </div>
          {item.note && (
            <div className="text-[12.5px] sm:text-[13px] text-[#52504c] tabular-nums leading-snug">
              {item.note}
            </div>
          )}
        </div>
      ))}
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
  hideTopRule?: boolean;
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
  hideTopRule = false,
}) => {
  return (
    <div className={`report-chart-card flex flex-col justify-between h-full ${hideTopRule ? "border-t-0" : ""} ${className}`}>
      <div className="flex-1 flex flex-col min-h-0">
        <div className="report-chart-card-head">
          <div className="min-w-0">
            <span className="text-[16px] sm:text-[17.5px] font-bold text-[#141413] leading-snug block">{title}</span>
            {subtitle && <p className="report-no-underline text-[13px] sm:text-[13.5px] text-[#52504c] font-normal mt-0.5">{subtitle}</p>}
          </div>
          <div className="flex items-baseline gap-2.5 shrink-0">
            {badge}
            {value && <strong className="text-xl sm:text-[24px] text-[#141413] font-bold tabular-nums tracking-tight">{value}</strong>}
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

        <div className={`report-chart-card-body flex-1 w-full ${bodyHeight ? bodyHeight : ""}`}>{children}</div>
      </div>

      {footnote && (
        <div className="mt-3 text-[12.5px] sm:text-[13px] text-[#52504c] font-normal leading-[1.6]">
          <span>{footnote}</span>
        </div>
      )}
    </div>
  );
};

export interface PipelineStep {
  index: number | string;
  title: string;
  subtitle?: string;
  status?: string;
  statusType?: "success" | "pending" | "neutral";
}

/* 开放式序号流程带：纯白纸面 + 1px 上下横线留白分栏 */
export const ReportStepPipeline: React.FC<{
  steps: PipelineStep[];
  className?: string;
  columns?: 3 | 4 | 6;
}> = ({ steps, className = "", columns = 6 }) => {
  const colClass =
    columns === 3
      ? "grid-cols-1 sm:grid-cols-3"
      : columns === 4
      ? "grid-cols-2 lg:grid-cols-4"
      : "grid-cols-2 sm:grid-cols-3 lg:grid-cols-6";

  return (
    <div className={`border-t border-t-[#141413] grid ${colClass} divide-y sm:divide-y-0 sm:divide-x divide-[#ebe8e1] items-stretch ${className}`}>
      {steps.map((st, idx) => {
        const isSuccess =
          st.statusType === "success" || st.status === "改造完成";

        return (
          <div
            key={idx}
            className="py-3.5 sm:py-4 sm:px-4 first:sm:pl-0 last:sm:pr-0 flex flex-col justify-between gap-2 text-left"
          >
            <div className="space-y-1">
              <div className="font-bold text-[#141413] text-[14.5px] sm:text-[15.5px] tabular-nums">
                <span className="text-[#66635e] font-semibold text-[13px] mr-1.5">
                  {typeof st.index === "number" ? String(st.index).padStart(2, "0") : st.index}
                </span>
                {st.title}
              </div>

              {st.subtitle && (
                <span className="block text-[13px] sm:text-[13.5px] text-[#52504c] font-normal leading-[1.58]">
                  {st.subtitle}
                </span>
              )}
            </div>

            {st.status && (
              <div className="pt-0.5 flex items-center gap-1 text-[12.5px] font-medium">
                {isSuccess ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-[#1a365d] stroke-[2.25]" />
                    <span className="text-[#1a365d] font-semibold">{st.status}</span>
                  </>
                ) : (
                  <span className="text-[#52504c]">{st.status}</span>
                )}
              </div>
            )}
          </div>
        );
      })}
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
                ? "bg-[#f8f9fb]/80 border-[#e2e7ef]"
                : "bg-[#f8f7f4]/85 border-[#e8e5de]"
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

            <p className="text-[13.5px] sm:text-[14px] text-[#3a3835] font-normal leading-[1.48]">
              {item.content}
            </p>
          </div>
        );
      })}
    </div>
  );
};
