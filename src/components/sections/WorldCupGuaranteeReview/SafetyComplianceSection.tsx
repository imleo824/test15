import React from "react";
import { InternalControlSection } from "./InternalControlSection";
import { ReportSectionHeader } from "../../ReportSections";
import { SafetyArchitectureDiagram } from "./SafetyArchitectureDiagram";

const TIER_STEPS = [
  { level: "L0", shortTitle: "源头控制", title: "L0 源头控制 · 权限模式升级" },
  { level: "L1", shortTitle: "行为防线", title: "L1 行为防线 · 敏感操作限制" },
  { level: "L2", shortTitle: "流转管控", title: "L2 流转管控 · 风控工单治理" },
  { level: "L3", shortTitle: "独立监督", title: "L3 独立监督 · 专职角色巡检" },
] as const;

export const SafetyTierLocationIndicator: React.FC<{
  currentLevel: "L0" | "L1" | "L2" | "L3";
}> = ({ currentLevel }) => {
  return (
    <div
      aria-label="防御分层位置标注"
      className="flex items-center gap-2.5 flex-wrap text-sm sm:text-base tabular-nums"
    >
      {TIER_STEPS.map((step, idx) => {
        const isCurrent = step.level === currentLevel;
        return (
          <React.Fragment key={step.level}>
            <span
              className={`whitespace-nowrap ${
                isCurrent
                  ? "text-[#1e40af] font-semibold underline underline-offset-4 decoration-[#1e40af]"
                  : "text-slate-600 font-normal"
              }`}
            >
              {step.level} {step.shortTitle}
            </span>
            {idx < TIER_STEPS.length - 1 && (
              <span className="text-slate-300 select-none">·</span>
            )}
          </React.Fragment>
        );
      })}
    </div>
  );
};

export const SafetyComplianceSection: React.FC = () => {
  return (
    <div id="section-safety-compliance" className="report-chapter-content">
      {/* 3.0 章节开头：安全合规分层防御架构 */}
      <SafetyArchitectureDiagram />

      {/* L3 独立监督 · 专职角色巡检 */}
      <section id="section-3.4" className="scroll-mt-6 report-module-stack">
        <ReportSectionHeader
          title="L3 独立监督 · 专职角色巡检"
          rightContent={<SafetyTierLocationIndicator currentLevel="L3" />}
        />
        <InternalControlSection />
      </section>
    </div>
  );
};

export default SafetyComplianceSection;

