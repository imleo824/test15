import React from "react";
import { ReportSectionHeader } from "../../ReportSections";
import { highlightNumbers } from "./utils";
import { CloudShieldCoverageMatrix } from "./CloudShieldCoverageMatrix";
import { CloudShieldDispatchStrategy } from "./CloudShieldDispatchStrategy";
import { AuditOverviewSection } from "./AuditOverviewSection";
import { CloudShieldReviewStrategy } from "./CloudShieldReviewStrategy";

export const CloudShieldSystemDetails: React.FC = () => {
  return (
    <section id="section-2.2" className="scroll-mt-6 report-subsection-stack">
      <div className="report-module-stack">
        <ReportSectionHeader title="2.2 云盾体系：审核策略" />
        <div className="report-thesis-rule">
          {highlightNumbers(
            "策略体系共五环：首环「01 预警上标」与末环「05 违规监测」已嵌入 2.1 主流程运行；本节重点展开中段四项核心环节——[[2.2.1 初审策略]]识别风险、[[2.2.2 派单策略]]五维配人、[[2.2.3 人工审核]]高危承接与拦截大盘、[[2.2.4 复审策略]]放款前止损。"
          )}
        </div>
      </div>

      {/* 2.2.1 云盾体系：初审策略 */}
      <CloudShieldCoverageMatrix />

      {/* 2.2.2 云盾体系：派单策略 */}
      <CloudShieldDispatchStrategy />

      {/* 2.2.3 云盾体系：人工审核（原 2.0 数据概览全量承接） */}
      <AuditOverviewSection />

      {/* 2.2.4 云盾体系：复审策略 */}
      <CloudShieldReviewStrategy />
    </section>
  );
};