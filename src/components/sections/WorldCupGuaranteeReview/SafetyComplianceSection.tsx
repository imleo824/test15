import React from "react";
import { InternalControlSection } from "./InternalControlSection";
import { ReportSectionHeader } from "../../ReportSections";
import { SafetyArchitectureDiagram } from "./SafetyArchitectureDiagram";
import { SummaryBox } from "./utils";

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
        <SummaryBox
          lead="[[结论：L3 日常巡检压降明文查看至日均 0–4 条、数据导出下降 21.68% 且零泄露，同步查处追责 192 人、挽损罚没 63,423 U]]；唯红利流水派错（环比 +152%）逆势上升，已列为下阶段日清纠偏重点；Q4 复核数据[[【待补充】]]。"
        />
        <InternalControlSection />
      </section>
    </div>
  );
};
