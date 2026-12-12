import React from "react";
import { ChapterTitle } from "../../ReportSections";
import { highlightNumbers } from "./utils";

import { AnnualSummarySection } from "./AnnualSummarySection";
import { PersonnelDistribution } from "./PersonnelDistribution";
import { AuditOverviewSection } from "./AuditOverviewSection";
import { SafetyComplianceSection } from "./SafetyComplianceSection";
import { SystemAuditEvolutionSection } from "./SystemAuditEvolutionSection";
import { SpecialProjectsSection } from "./SpecialProjectsSection";
import { FuturePlansSection } from "./FuturePlansSection";

export const WorldCupGuaranteeReview: React.FC = () => {
  return (
    <div className="report-section-stack pb-6">
      {/* 0.0 年度总结 */}
      <section id="section-0.0" className="report-chapter-block scroll-mt-6">
        <ChapterTitle>
          <span className="text-[#1b3b82] mr-2.5 tabular-nums font-sans">0.0</span>年度总结
        </ChapterTitle>
        <AnnualSummarySection />
      </section>

      {/* 1.0 组织升级 */}
      <section id="section-1.0" className="report-chapter-block scroll-mt-6">
        <ChapterTitle>
          <span className="text-[#1b3b82] mr-2.5 tabular-nums font-sans">1.0</span>组织升级
        </ChapterTitle>
        <PersonnelDistribution />
      </section>

      {/* 2.0 数据概览 */}
      <section id="section-2.0" className="report-chapter-block scroll-mt-6">
        <ChapterTitle>
          <span className="text-[#1b3b82] mr-2.5 tabular-nums font-sans">2.0</span>数据概览
        </ChapterTitle>
        <AuditOverviewSection />
      </section>

      {/* 3.0 安全合规 */}
      <section id="section-3.0" className="report-chapter-block scroll-mt-6">
        <ChapterTitle
          lead={highlightNumbers(
            "构建「[[L0 源头控制 - L1 行为防线 - L2 流转管控 - L3 独立监督]]」四道防线：本章聚焦 L3 专职日巡，L0–L2 专项升级见 5.2。"
          )}
        >
          <span className="text-[#1b3b82] mr-2.5 tabular-nums font-sans">3.0</span>安全合规
        </ChapterTitle>
        <SafetyComplianceSection />
      </section>

      {/* 4.0 云盾审核 */}
      <section id="section-4.0" className="report-chapter-block scroll-mt-6">
        <ChapterTitle>
          <span className="text-[#1b3b82] mr-2.5 tabular-nums font-sans">4.0</span>云盾审核
        </ChapterTitle>
        <SystemAuditEvolutionSection />
      </section>

      {/* 5.0 专项升级 */}
      <section id="section-5.0" className="report-chapter-block scroll-mt-6">
        <ChapterTitle
          lead={highlightNumbers(
            "围绕[[体育、安全、团伙]]三类高频风险推进专项改造，用系统规则与流程卡控替代零散人工盯防。"
          )}
        >
          <span className="text-[#1b3b82] mr-2.5 tabular-nums font-sans">5.0</span>专项升级
        </ChapterTitle>
        <SpecialProjectsSection />
      </section>

      {/* 6.0 后续计划 */}
      <section id="section-6.0" className="report-chapter-block scroll-mt-6">
        <ChapterTitle
          lead={highlightNumbers(
            "先打通[[全局数据与全线上化流程]]，再深化云盾规则，确保极端突发下业务不断档、守住利润率。"
          )}
        >
          <span className="text-[#1b3b82] mr-2.5 tabular-nums font-sans">6.0</span>后续计划
        </ChapterTitle>
        <FuturePlansSection />
      </section>
    </div>
  );
};
export default WorldCupGuaranteeReview;
