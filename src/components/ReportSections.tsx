import React from "react";
import { Check } from "lucide-react";


export const ChapterTitle: React.FC<{
  children: React.ReactNode;
  eyebrow?: string;
  className?: string;
}> = ({ children, eyebrow, className = "" }) => {
  return (
    <div className={`report-chapter-title ${className}`}>
      {eyebrow && (
        <div className="text-sm font-semibold text-slate-600 mb-1.5">
          {eyebrow}
        </div>
      )}
      <h2 className="text-2xl sm:text-[30px] lg:text-[32px] font-bold text-slate-950 tracking-tight leading-tight">
        {children}
      </h2>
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
      className={`report-section-header flex flex-col lg:flex-row lg:items-baseline justify-between pb-2.5 border-b border-slate-300 gap-2 ${className}`}
    >
      <h3 className="text-xl sm:text-2xl lg:text-[25px] font-bold text-slate-950 tracking-tight flex items-center gap-2.5">
        {title}
      </h3>
      {rightContent ? (
        <div className="shrink-0 max-w-full overflow-x-auto no-scrollbar text-sm sm:text-base text-slate-600">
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
    <div className={`report-subsection-header flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 ${className}`}>
      <h4 className="text-lg sm:text-[20px] font-semibold text-slate-950 tracking-tight flex items-center gap-2">
        {title}
      </h4>
      {rightContent ? <div className="shrink-0 text-sm sm:text-base text-slate-600">{rightContent}</div> : null}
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
      <h5 className="text-base sm:text-[18px] font-semibold text-slate-950 tracking-tight flex items-center gap-2 tabular-nums">
        {title}
      </h5>
      {rightContent ? <div className="shrink-0 text-sm sm:text-[15px] text-slate-600">{rightContent}</div> : null}
    </div>
  );
};

export const ReportTableFrame: React.FC<{
  children: React.ReactNode;
  className?: string;
}> = ({ children, className = "" }) => {
  return (
    <div
      className={`report-table-frame border-t-[1.5px] border-t-slate-900 border-b border-b-slate-300 overflow-x-auto ${className}`}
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
    <div className={`bg-white border border-slate-200 grid ${gridCols} divide-y sm:divide-y-0 sm:divide-x divide-slate-200 items-stretch ${className}`}>
      {items.map((item, idx) => (
        <div
          key={idx}
          className={`px-5 py-4 flex flex-col justify-between gap-1.5 ${
            item.emphasis ? "bg-slate-50/90" : "bg-white"
          }`}
        >
          <div className="text-sm sm:text-base font-medium text-slate-600">
            {item.label}
          </div>
          <div
            className={`text-2xl sm:text-[28px] font-bold tracking-tight tabular-nums leading-snug ${
              item.emphasis
                ? "text-[#1e40af]"
                : item.muted
                ? "text-slate-500"
                : "text-slate-950"
            }`}
          >
            {item.value}
          </div>
          {item.note && (
            <div className="text-sm text-slate-600 tabular-nums leading-snug">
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
    <div className={`flex flex-wrap items-center gap-x-5 gap-y-1.5 text-sm sm:text-base text-slate-800 font-medium ${className}`}>
      {items.map((item, idx) => (
        <span key={idx} className="inline-flex items-center gap-2">
          {item.shape === "line" ? (
            <span className="w-4 h-0.5 inline-block shrink-0" style={{ backgroundColor: item.color }} />
          ) : item.shape === "circle" ? (
            <svg width="10" height="10" viewBox="0 0 10 10" className="shrink-0" aria-hidden="true">
              <circle cx="5" cy="5" r="4.5" fill={item.color} />
            </svg>
          ) : (
            <span className="w-3 h-3 inline-block shrink-0" style={{ backgroundColor: item.color }} />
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
        {/* 头部：标题、副标题与关键数值 */}
        <div className="report-chart-card-head pb-1 mb-3 flex items-baseline justify-between gap-4">
          <div className="min-w-0">
            <span className="text-lg sm:text-xl font-bold text-slate-950 block">{title}</span>
            {subtitle && <p className="text-sm sm:text-base text-slate-600 font-normal mt-0.5">{subtitle}</p>}
          </div>
          <div className="flex items-baseline gap-2.5 shrink-0">
            {badge}
            {value && <strong className="text-2xl sm:text-3xl text-slate-950 font-bold tabular-nums tracking-tight">{value}</strong>}
          </div>
        </div>

        {/* 说明栏：直铺文字，不套线框 */}
        {description && (
          <div className="text-sm sm:text-base text-slate-800 font-normal leading-relaxed pb-3 mb-2 block">
            {description}
          </div>
        )}

        {/* 图例栏 */}
        {legend && (
          <div className="flex items-center justify-end pb-2 mb-1">
            {legend}
          </div>
        )}

        {/* 图表画布 */}
        <div className={`report-chart-card-body flex-1 w-full ${bodyHeight ? bodyHeight : ""}`}>{children}</div>
      </div>

      {/* 底部口径注 */}
      {footnote && (
        <div className="mt-3 pt-1 text-sm text-slate-600 font-normal leading-relaxed">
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
    <div className={`bg-white border border-slate-200 ${className}`}>
      <div className={`grid ${colClass} divide-y sm:divide-y-0 sm:divide-x divide-slate-200 items-stretch text-center`}>
        {steps.map((st, idx) => {
          const isSuccess =
            st.statusType === "success" || st.status === "改造完成";
          const isNeutral =
            st.statusType === "neutral" || st.status === "触发源";

          return (
            <div
              key={idx}
              className={`flex flex-col justify-between px-3.5 py-4 space-y-2 h-full text-center ${
                isNeutral ? "bg-slate-50/80" : "bg-white"
              }`}
            >
            {/* 序号与节点名称 */}
            <div className="font-bold text-slate-950 text-base sm:text-lg tabular-nums">
              {typeof st.index === "number" ? String(st.index).padStart(2, "0") : st.index}. {st.title}
            </div>

            {/* 副标题 */}
            {st.subtitle && (
              <span className="text-sm sm:text-base text-slate-600 font-normal">
                {st.subtitle}
              </span>
            )}

            {/* 状态纯文字标示 */}
            {st.status && (
              <div className="pt-1 flex items-center justify-center gap-1 text-sm font-medium">
                {isSuccess ? (
                  <>
                    <Check className="w-4 h-4 text-[#1e40af] stroke-[2.25]" />
                    <span className="text-[#1e40af] font-semibold">{st.status}</span>
                  </>
                ) : (
                  <span className="text-slate-600">{st.status}</span>
                )}
              </div>
            )}
          </div>
        );
      })}
      </div>
    </div>
  );
};
