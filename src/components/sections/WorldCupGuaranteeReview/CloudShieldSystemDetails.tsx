import React from "react";
import { ReportSectionHeader } from "../../ReportSections";
import { highlightNumbers } from "./utils";
import { CloudShieldCoverageMatrix } from "./CloudShieldCoverageMatrix";
import { CloudShieldDispatchStrategy } from "./CloudShieldDispatchStrategy";
import { CloudShieldReviewStrategy } from "./CloudShieldReviewStrategy";

export const CloudShieldSystemDetails: React.FC = () => {
  return (
    <section id="section-3.3" className="scroll-mt-6 report-subsection-stack">
      <div className="report-module-stack">
        <ReportSectionHeader title="3.3 云盾体系：审核策略" />
        <div className="report-thesis-rule">
          {highlightNumbers(
            "审核策略分三段：[[3.3.1 初审策略]]先识别风险，[[3.3.2 派单策略]]按五项条件把单派给最合适的人，[[3.3.3 复审策略]]在放款前拦下高危和异常放行。"
          )}
        </div>
      </div>

      {/* 3.3.1 云盾体系：初审策略 */}
      <CloudShieldCoverageMatrix />

      {/* 3.3.2 云盾体系：派单策略 */}
      <CloudShieldDispatchStrategy />

      {/* 3.3.3 云盾体系：复审策略 */}
      <CloudShieldReviewStrategy />
    </section>
  );
};