import React from "react";
import { ReportSectionHeader, ReportSubsectionHeader } from "../../ReportSections";
import { PermissionStructureSection } from "./PermissionStructureSection";
import { SecurityUpgradeSection } from "./SecurityUpgradeSection";
import { TgGovernanceSection } from "./TgGovernanceSection";
import { SafetyTierLocationIndicator } from "./SafetyComplianceSection";
import { SportsSpecialSection } from "./SportsSpecialSection";
import { SyndicateSpecialSection } from "./SyndicateSpecialSection";

export const SpecialProjectsSection: React.FC = () => {
  return (
    <div id="section-special-projects" className="report-chapter-content">
      {/* 5.1 体育 */}
      <section id="section-5.1" className="scroll-mt-6 report-module-stack">
        <ReportSectionHeader title="5.1 体育" />
        <SportsSpecialSection />
      </section>

      {/* 5.2 安全 */}
      <section id="section-5.2" className="scroll-mt-6 report-subsection-stack">
        <ReportSectionHeader title="5.2 安全" />

        {/* L0 源头控制 权限模式升级 */}
        <section id="section-5.2-l0" className="scroll-mt-6 report-module-stack">
          <ReportSubsectionHeader
            title="L0 源头控制 · 权限模式升级"
            rightContent={<SafetyTierLocationIndicator currentLevel="L0" />}
          />
          <PermissionStructureSection />
        </section>

        {/* L1 行为防线 敏感操作限制 */}
        <section id="section-5.2-l1" className="scroll-mt-6 report-module-stack">
          <ReportSubsectionHeader
            title="L1 行为防线 · 敏感操作限制"
            rightContent={<SafetyTierLocationIndicator currentLevel="L1" />}
          />
          <SecurityUpgradeSection />
        </section>

        {/* L2 流转管控 风控工单治理 */}
        <section id="section-5.2-l2" className="scroll-mt-6 report-module-stack">
          <ReportSubsectionHeader
            title="L2 流转管控 · 风控工单治理"
            rightContent={<SafetyTierLocationIndicator currentLevel="L2" />}
          />
          <TgGovernanceSection />
        </section>
      </section>

      {/* 5.3 团伙 */}
      <section id="section-5.3" className="scroll-mt-6 report-module-stack">
        <ReportSectionHeader title="5.3 团伙" />
        <SyndicateSpecialSection />
      </section>
    </div>
  );
};

export default SpecialProjectsSection;
