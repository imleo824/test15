import React from "react";
import { InternalControlSection } from "./InternalControlSection";
import { ReportSectionHeader } from "../../ReportSections";
import { SafetyArchitectureDiagram } from "./SafetyArchitectureDiagram";

export const SafetyComplianceSection: React.FC = () => {
  return (
    <div id="section-safety-compliance" className="report-chapter-content">
      {/* 3.0 章节开头：安全合规分层防御架构 */}
      <SafetyArchitectureDiagram />

      {/* L3 独立监督 · 专职角色巡检 */}
      <section id="section-3.4" className="scroll-mt-6 report-module-stack">
        <ReportSectionHeader
          title="L3 独立监督 · 专职角色巡检"
          rightContent={<span className="tabular-nums">L3.1 敏感监控 · L3.2 稽查追责（192 人 · 63,423 U）</span>}
        />
        <InternalControlSection />
      </section>
    </div>
  );
};
