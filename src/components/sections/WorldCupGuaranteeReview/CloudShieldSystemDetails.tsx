import React from "react";
import { ReportSectionHeader } from "../../ReportSections";
import { highlightNumbers } from "./utils";
import { CloudShieldCoverageMatrix } from "./CloudShieldCoverageMatrix";
import { CloudShieldDispatchStrategy } from "./CloudShieldDispatchStrategy";
import { CloudShieldReviewStrategy } from "./CloudShieldReviewStrategy";

export const CloudShieldSystemDetails: React.FC = () => {
  return (
    <section id="section-3.2" className="scroll-mt-6 report-subsection-stack">
      <div className="report-module-stack">
        <ReportSectionHeader title="3.2 云盾体系：审核策略" />
        <div className="report-thesis-rule">
          {highlightNumbers(
            "策略体系共五环：首环「01 预警上标」与末环「05 违规监测」已嵌入 3.1 主流程运行；本节重点展开中段三项核心策略——[[3.2.1 初审策略]]识别风险、[[3.2.2 派单策略]]五维配人、[[3.2.3 复审策略]]放款前止损。"
          )}
        </div>
      </div>

      {/* 3.2.1 云盾体系：初审策略 */}
      <CloudShieldCoverageMatrix />

      {/* 3.2.2 云盾体系：派单策略 */}
      <CloudShieldDispatchStrategy />

      {/* 3.2.3 云盾体系：复审策略 */}
      <CloudShieldReviewStrategy />
    </section>
  );
};