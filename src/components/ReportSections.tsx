import React from "react";
import { Check } from "lucide-react";

export const ChapterTitle: React.FC<{
  children: React.ReactNode;
  lead?: React.ReactNode;
  rightContent?: React.ReactNode;
  className?: string;
}> = ({ children, lead, rightContent, className = "" }) => {
  return (
    <div className={`report-chapter-title ${className}`}>
      <div className="flex flex-col lg:flex-row lg:items-baseline justify-between gap-2.5">
        <h2>{children}</h2>
        {rightContent ? (
          <div className="shrink-0 max-w-full overflow-x-auto no-scrollbar text-[13px] sm:text-sm text-[#57534e]">
            {rightContent}
          </div>
        ) : null}
      </div>
      {lead && (
        <div className="mt-3 text-[15.5px] sm:text-[16.5px] text-[#292524] leading-[1.75] font-normal">
          {lead}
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
      className={`report-section-header flex flex-col lg:flex-row lg:items-baseline justify-between gap-2.5 ${className}`}
    >
      <h3 className="text-[19px] sm:text-[22px] font-bold text-[#141413] tracking-tight text-balance">
        {title}
      </h3>
      {rightContent ? (
        <div className="shrink-0 max-w-full overflow-x-auto no-scrollbar text-[13px] sm:text-sm text-[#57534e]">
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
    <div className={`report-subsection-header flex flex-col lg:flex-row lg:items-baseline justify-between gap-2 ${className}`}>
      <h4 className="text-[17px] sm:text-[19px] font-semibold text-[#141413] tracking-tight">
        {title}
      </h4>
      {rightContent ? (
        <div className="shrink-0 max-w-full overflow-x-auto no-scrollbar text-[13px] sm:text-sm text-[#57534e]">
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
      className={`flex flex-wrap items-baseline gap-y-1 text-[12.5px] sm:text-[13px] tabular-nums ${className}`}
    >
      {nodes.map((node, idx) => {
        const isCurrent = idx === currentIndex;
        const isPast = idx < currentIndex;

        const nodeContent = isCurrent ? (
          <span
            aria-current="step"
            className="font-bold text-[#1b3b82] border-b-[1.5px] border-[#1b3b82] pb-[1px] whitespace-nowrap"
          >
            {node.label}
          </span>
        ) : node.href ? (
          <a
            href={node.href}
            className={`whitespace-nowrap no-underline hover:text-[#1b3b82] hover:underline underline-offset-4 ${
              isPast ? "text-[#635e59] font-normal" : "text-[#57534e] font-medium"
            }`}
          >
            {node.label}
          </a>
        ) : (
          <span
            className={`whitespace-nowrap ${
              isPast ? "text-[#635e59] font-normal" : "text-[#57534e] font-medium"
            }`}
          >
            {node.label}
          </span>
        );

        return (
          <React.Fragment key={node.label}>
            {idx > 0 && (
              <span className="mx-1.5 text-[#cfcbc2] select-none" aria-hidden="true">
                ›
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
      <h5 className="text-[15.5px] sm:text-[16.5px] font-semibold text-[#141413] tracking-tight tabular-nums">
        {title}
      </h5>
      {rightContent ? <div className="shrink-0 text-[13px] sm:text-sm text-[#57534e]">{rightContent}</div> : null}
    </div>
  );
};

export const ReportTableFrame: React.FC<{
  children: React.ReactNode;
  className?: string;
}> = ({ children, className = "" }) => {
  return (
    <div
      className={`report-table-frame overflow-x-auto ${className}`}
    >
      {children}
    </div>
  );
};

export interface KeyMetricItem {
  label: React.ReactNode;
  value: React.ReactNode;
  note?: React.ReactNode;
  emphasis?: boolean;
}

/* 静谧色块指标带：无上下横线框死，靠浅暖底色与留白建立信息区隔 */
export const ReportKeyMetrics: React.FC<{
  items: KeyMetricItem[];
  className?: string;
}> = ({ items, className = "" }) => {
  return (
    <div className={`bg-[#f3f1ec] px-6 sm:px-8 py-6 grid grid-cols-1 md:grid-cols-3 gap-y-6 gap-x-10 items-start ${className}`}>
      {items.map((item, idx) => (
        <div
          key={idx}
          className="flex flex-col justify-between gap-1.5 min-w-0"
        >
          <div className="text-xs sm:text-[13px] font-medium text-[#57534e]">
            {item.label}
          </div>
          <div
            className={`text-2xl sm:text-[26px] font-bold tracking-tight tabular-nums leading-tight ${
              item.emphasis ? "text-[#1b3b82]" : "text-[#141413]"
            }`}
          >
            {item.value}
          </div>
          {item.note && (
            <div className="text-xs sm:text-[13px] text-[#57534e] tabular-nums leading-snug">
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
  shape?: "rect" | "line";
}

export const ReportChartLegend: React.FC<{
  items: ChartLegendItem[];
  compact?: boolean;
  className?: string;
}> = ({ items, compact = false, className = "" }) => {
  return (
    <div
      className={`flex flex-wrap items-center ${
        compact ? "gap-x-3.5 gap-y-1 text-xs" : "gap-x-5 gap-y-1 text-xs sm:text-sm"
      } text-[#292524] font-medium ${className}`}
    >
      {items.map((item, idx) => (
        <span key={idx} className="inline-flex items-center gap-1.5">
          {item.shape === "line" ? (
            <span className="w-4 h-0.5 inline-block shrink-0" style={{ backgroundColor: item.color }} />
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
      <div className="flex-1 flex flex-col min-h-0">
        <div className="report-chart-card-head flex items-baseline justify-between gap-4">
          <div className="min-w-0">
            <span className="text-[17px] sm:text-[19px] font-bold text-[#141413] block">{title}</span>
            {subtitle && <p className="text-xs sm:text-sm text-[#57534e] font-normal mt-1">{subtitle}</p>}
          </div>
          <div className="flex items-baseline gap-2.5 shrink-0">
            {badge}
            {value && <strong className="text-2xl sm:text-[26px] text-[#141413] font-bold tabular-nums tracking-tight">{value}</strong>}
          </div>
        </div>

        {description && (
          <div className="text-sm text-[#292524] font-normal leading-relaxed pb-3 mb-1.5 block w-full">
            {description}
          </div>
        )}

        {legend && (
          <div className="flex items-center justify-end pb-2 mb-1">
            {legend}
          </div>
        )}

        <div className={`report-chart-card-body flex-1 w-full ${bodyHeight ? bodyHeight : ""}`}>{children}</div>
      </div>

      {footnote && (
        <div className="mt-4 pt-2 text-xs sm:text-[13px] text-[#57534e] font-normal leading-relaxed">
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

/* 无边框流程模块：取消每列顶部漂浮横线，以暖灰纸块与字重区分节点 */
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
    <div className={`grid ${colClass} gap-4 sm:gap-5 items-stretch ${className}`}>
      {steps.map((st, idx) => {
        const isSuccess =
          st.statusType === "success" || st.status === "改造完成";

        return (
          <div
            key={idx}
            className="bg-[#f3f1ec] px-5 py-4 flex flex-col justify-between space-y-2 text-left"
          >
            <div className="font-bold text-[#141413] text-[15px] sm:text-base tabular-nums">
              <span className="text-[#635e59] font-semibold mr-1.5">
                {typeof st.index === "number" ? String(st.index).padStart(2, "0") : st.index}
              </span>
              {st.title}
            </div>

            {st.subtitle && (
              <span className="text-xs sm:text-sm text-[#57534e] font-normal leading-snug">
                {st.subtitle}
              </span>
            )}

            {st.status && (
              <div className="pt-0.5 flex items-center gap-1 text-xs sm:text-sm font-medium">
                {isSuccess ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-[#1b3b82] stroke-[2.25]" />
                    <span className="text-[#1b3b82] font-semibold">{st.status}</span>
                  </>
                ) : (
                  <span className="text-[#57534e]">{st.status}</span>
                )}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
};
