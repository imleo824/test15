import React from "react";
import { ReportSectionHeader } from "../../ReportSections";
import { highlightNumbers } from "./utils";
import { CloudShieldCoverageMatrix } from "./CloudShieldCoverageMatrix";
import { CloudShieldDispatchStrategy } from "./CloudShieldDispatchStrategy";
import { CloudShieldReviewStrategy } from "./CloudShieldReviewStrategy";

export const CloudShieldSystemDetails: React.FC = () => {
  return (
    <section id="section-4.2" className="scroll-mt-6 report-subsection-stack">
      <div className="report-module-stack">
        <ReportSectionHeader title="4.2 云盾体系：审核策略" />
        <div className="report-thesis-rule">
          {highlightNumbers(
            "审核策略由「[[4.2.1 初审策略]]（8 大场馆 × 16 维风险识别）➔ [[4.2.2 派单策略]]（资格隔离与四维动态路由）➔ [[4.2.3 复审策略]]（高危必复与跨人留痕核验）」三段协同闭环构成。"
          )}
        </div>
      </div>

      {/* 4.2.1 云盾体系：初审策略 */}
      <CloudShieldCoverageMatrix />

      {/* 4.2.2 云盾体系：派单策略 */}
      <CloudShieldDispatchStrategy />

      {/* 4.2.3 云盾体系：复审策略 */}
      <CloudShieldReviewStrategy />
    </section>
  );
};