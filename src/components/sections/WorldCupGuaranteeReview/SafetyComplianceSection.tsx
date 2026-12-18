import React from "react";
import { ReportSectionHeader } from "../../ReportSections";
import { SafetyArchitectureDiagram } from "./SafetyArchitectureDiagram";
import { PermissionStructureSection } from "./PermissionStructureSection";
import { SecurityUpgradeSection } from "./SecurityUpgradeSection";
import { TgGovernanceSection } from "./TgGovernanceSection";
import { InternalControlSection } from "./InternalControlSection";

export const SafetyComplianceSection: React.FC = () => {
  return (
    <div id="section-safety-compliance" className="report-chapter-content">
      {/* 3.0 章节开头：四道安全防线顶层架构（L0 ➔ L3） */}
      <SafetyArchitectureDiagram />

      {/* 3.1 L0 源头控制 · 权限模式升级 */}
      <section id="section-3.1" className="scroll-mt-6 report-module-stack">
        <ReportSectionHeader title="3.1 L0 源头控制 · 权限模式升级" />
        <PermissionStructureSection />
      </section>

      {/* 3.2 L1 敏感信息治理 · 跨体系收口与权限收紧 */}
      <section id="section-3.2" className="scroll-mt-6 report-module-stack">
        <ReportSectionHeader title="3.2 L1 敏感信息治理 · 跨体系收口与权限收紧" />
        <SecurityUpgradeSection />
      </section>

      {/* 3.3 L2 流转管控 · 风控工单治理 */}
      <section id="section-3.3" className="scroll-mt-6 report-module-stack">
        <ReportSectionHeader title="3.3 L2 流转管控 · 风控工单治理" />
        <TgGovernanceSection />
      </section>

      {/* 3.4 L3 独立监督 · 专职角色巡检 */}
      <section id="section-3.4" className="scroll-mt-6 report-module-stack">
        <ReportSectionHeader title="3.4 L3 独立监督 · 专职角色巡检" />
        <InternalControlSection />
      </section>
    </div>
  );
};
