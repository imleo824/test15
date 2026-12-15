import React from "react";
import { ReportSectionHeader, ReportSubsectionHeader } from "../../ReportSections";
import { SummaryBox } from "./utils";
import { PermissionStructureSection } from "./PermissionStructureSection";
import { SecurityUpgradeSection } from "./SecurityUpgradeSection";
import { TgGovernanceSection } from "./TgGovernanceSection";
import { SportsSpecialSection } from "./SportsSpecialSection";
import { SyndicateSpecialSection } from "./SyndicateSpecialSection";
import { SafetyTopLevelArchitecture } from "./SafetyTopLevelArchitecture";

export const SpecialProjectsSection: React.FC = () => {
  return (
    <div id="section-special-projects" className="report-chapter-content">
      {/* 5.1 体育 */}
      <section id="section-5.1" className="scroll-mt-6 report-subsection-stack">
        <SportsSpecialSection />
      </section>

      {/* 5.2 安全 */}
      <section id="section-5.2" className="scroll-mt-6 report-subsection-stack">
        <div className="report-module-stack">
          <ReportSectionHeader
            title="5.2 安全专项：L0–L2 源头与工单治理"
            rightContent={<span className="tabular-nums">对应 3.0 四道防线 · L3 日巡见 3.0</span>}
          />
          <SummaryBox
            lead="[[结论：安全治理重心由“事后人盯”前移至“源头断流”]]——通过 L0 按岗分级限时解锁、L1 全掩码遮蔽与双人复核冷却、L2 关停 20+ 群并将 11 项高风险流转全量入工单，从机制上阻断越权与外泄；部分功能上线排期[[【待补充】]]。"
          />
          <SafetyTopLevelArchitecture />
        </div>

        {/* L0 源头控制 权限模式升级 */}
        <section id="section-5.2-l0" className="scroll-mt-6 report-module-stack">
          <ReportSubsectionHeader title="L0 源头控制 · 权限模式升级" />
          <PermissionStructureSection />
        </section>

        {/* L1 行为防线 敏感操作限制 */}
        <section id="section-5.2-l1" className="scroll-mt-6 report-module-stack">
          <ReportSubsectionHeader title="L1 行为防线 · 敏感操作限制" />
          <SecurityUpgradeSection />
        </section>

        {/* L2 流转管控 风控工单治理 */}
        <section id="section-5.2-l2" className="scroll-mt-6 report-module-stack">
          <ReportSubsectionHeader title="L2 流转管控 · 风控工单治理" />
          <TgGovernanceSection />
        </section>
      </section>

      {/* 5.3 团伙 */}
      <section id="section-5.3" className="scroll-mt-6 report-module-stack">
        <ReportSectionHeader
          title="5.3 团伙专项：三轨识别与代理打负模型"
          rightContent={<span className="tabular-nums">三轨圈定 ➔ 行为坐实 ➔ 全网整批拦截</span>}
        />
        <SyndicateSpecialSection />
      </section>
    </div>
  );
};
