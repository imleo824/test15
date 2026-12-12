import React from "react";
import { Check } from "lucide-react";

export const ChapterTitle: React.FC<{
  children: React.ReactNode;
  eyebrow?: string;
  lead?: React.ReactNode;
  className?: string;
}> = ({ children, eyebrow, lead, className = "" }) => {
  return (
    <div className={`report-chapter-title ${className}`}>
      {eyebrow && (
        <div className="text-xs font-semibold text-[#57534e] mb-1">
          {eyebrow}
        </div>
      )}
      <h2>{children}</h2>
      {lead && (
        <div className="mt-2.5 text-[15.5px] sm:text-[16px] text-[#292524] leading-relaxed font-normal w-full">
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
      className={`report-section-header flex flex-col lg:flex-row lg:items-baseline justify-between pb-2 border-b border-[#cfcbc2] gap-1.5 ${className}`}
    >
      <h3 className="text-[19px] sm:text-[22px] font-bold text-[#141413] tracking-tight">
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
    <div className={`report-subsection-header flex flex-col sm:flex-row sm:items-baseline justify-between gap-1.5 ${className}`}>
      <h4 className="text-[17px] sm:text-[19px] font-semibold text-[#141413] tracking-tight">
        {title}
      </h4>
      {rightContent ? <div className="shrink-0 text-[13px] sm:text-sm text-[#57534e]">{rightContent}</div> : null}
    </div>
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
      className={`report-table-frame border-t-[1.5px] border-t-[#141413] border-b border-b-[#cfcbc2] overflow-x-auto ${className}`}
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
  muted?: boolean;
}

/* 开放式指标条：摒弃边框方盒，依靠顶发丝线、留白与克制字号阶梯呈现关键指标 */
export const ReportKeyMetrics: React.FC<{
  items: KeyMetricItem[];
  columns?: 2 | 3 | 4 | 6;
  className?: string;
}> = ({ items, columns = 3, className = "" }) => {
  const gridCols =
    columns === 2
      ? "grid-cols-1 sm:grid-cols-2"
      : columns === 3
      ? "grid-cols-1 md:grid-cols-3"
      : columns === 4
      ? "grid-cols-2 lg:grid-cols-4"
      : "grid-cols-2 sm:grid-cols-3 lg:grid-cols-6";

  return (
    <div className={`border-t border-b border-[#e5e2da] py-4 grid ${gridCols} gap-y-4 gap-x-6 items-start ${className}`}>
      {items.map((item, idx) => (
        <div
          key={idx}
          className="flex flex-col justify-between gap-1 min-w-0"
        >
          <div className="text-xs sm:text-[13px] font-medium text-[#57534e]">
            {item.label}
          </div>
          <div
            className={`text-2xl sm:text-[26px] font-bold tracking-tight tabular-nums leading-tight ${
              item.emphasis
                ? "text-[#1b3b82]"
                : item.muted
                ? "text-[#78716c]"
                : "text-[#141413]"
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
  shape?: "rect" | "line" | "circle";
}

export const ReportChartLegend: React.FC<{
  items: ChartLegendItem[];
  className?: string;
}> = ({ items, className = "" }) => {
  return (
    <div className={`flex flex-wrap items-center gap-x-5 gap-y-1 text-xs sm:text-sm text-[#292524] font-medium ${className}`}>
      {items.map((item, idx) => (
        <span key={idx} className="inline-flex items-center gap-1.5">
          {item.shape === "line" ? (
            <span className="w-4 h-0.5 inline-block shrink-0" style={{ backgroundColor: item.color }} />
          ) : item.shape === "circle" ? (
            <svg width="10" height="10" viewBox="0 0 10 10" className="shrink-0" aria-hidden="true">
              <circle cx="5" cy="5" r="4.5" fill={item.color} />
            </svg>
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
        <div className="report-chart-card-head pb-1 mb-2 flex items-baseline justify-between gap-4">
          <div className="min-w-0">
            <span className="text-[17px] sm:text-[19px] font-bold text-[#141413] block">{title}</span>
            {subtitle && <p className="text-xs sm:text-sm text-[#57534e] font-normal mt-0.5">{subtitle}</p>}
          </div>
          <div className="flex items-baseline gap-2.5 shrink-0">
            {badge}
            {value && <strong className="text-2xl sm:text-[26px] text-[#141413] font-bold tabular-nums tracking-tight">{value}</strong>}
          </div>
        </div>

        {description && (
          <div className="text-sm text-[#292524] font-normal leading-relaxed pb-2 mb-1 block w-full">
            {description}
          </div>
        )}

        {legend && (
          <div className="flex items-center justify-end pb-1.5 mb-0.5">
            {legend}
          </div>
        )}

        <div className={`report-chart-card-body flex-1 w-full ${bodyHeight ? bodyHeight : ""}`}>{children}</div>
      </div>

      {footnote && (
        <div className="mt-2.5 pt-2 border-t border-[#edeae2] text-xs sm:text-[13px] text-[#57534e] font-normal leading-relaxed">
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

/* 开放式左对齐序列：去除外框与机械居中，用顶线与序号阶梯建立流程阅读感 */
export const ReportStepPipeline: React.FC<{
  steps: PipelineStep[];
  className?: string;
  columns?: 3 | 4 | 5 | 6;
}> = ({ steps, className = "", columns = 6 }) => {
  const colClass =
    columns === 3
      ? "grid-cols-1 sm:grid-cols-3"
      : columns === 4
      ? "grid-cols-2 lg:grid-cols-4"
      : columns === 5
      ? "grid-cols-2 sm:grid-cols-3 lg:grid-cols-5"
      : "grid-cols-2 sm:grid-cols-3 lg:grid-cols-6";

  return (
    <div className={`grid ${colClass} gap-x-5 gap-y-4 items-stretch ${className}`}>
      {steps.map((st, idx) => {
        const isSuccess =
          st.statusType === "success" || st.status === "改造完成";
        const isNeutral =
          st.statusType === "neutral" || st.status === "触发源";

        return (
          <div
            key={idx}
            className={`flex flex-col justify-between pt-3 pb-1 border-t-[1.5px] space-y-1 text-left ${
              isSuccess ? "border-[#1b3b82]" : isNeutral ? "border-[#141413]" : "border-[#cfcbc2]"
            }`}
          >
            <div className="font-bold text-[#141413] text-[15px] sm:text-base tabular-nums">
              <span className="text-[#1b3b82] mr-1.5">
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
