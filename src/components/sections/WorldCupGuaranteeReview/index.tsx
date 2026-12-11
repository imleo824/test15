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
    <div className="report-section-stack pb-12">
      {/* 0.0 年度总结 */}
      <section id="section-0.0" className="report-chapter-block scroll-mt-6">
        <ChapterTitle>
          <span className="text-[#1b3b82] mr-2.5 tabular-nums font-sans">0.0</span>年度总结
        </ChapterTitle>
        <AnnualSummarySection />
      </section>

      {/* 1.0 组织升级 */}
      <section id="section-1.0" className="report-chapter-block scroll-mt-6">
        <ChapterTitle
          lead={highlightNumbers(
            "围绕人效与安全合规，用系统自动审单替代人海作业；远程与外包已全部清退为 0，总编制由 524 人压降至当前 356 人，规划最终压降至 [[288 人]]（-45.0%）。"
          )}
        >
          <span className="text-[#1b3b82] mr-2.5 tabular-nums font-sans">1.0</span>组织升级
        </ChapterTitle>
        <PersonnelDistribution />
      </section>

      {/* 2.0 数据概览 */}
      <section id="section-2.0" className="report-chapter-block scroll-mt-6">
        <ChapterTitle
          lead={highlightNumbers(
            "统计口径：2.1 / 2.2 / 2.4 / 2.6 为 [[Q3 全平台]]（2.98E / 29,765.92 万）；2.3 为 [[1–9 月代理累计]]（14,494.1 万）；2.5 为 [[7–9 月工作室专项]]（4,504.27 万）。"
          )}
        >
          <span className="text-[#1b3b82] mr-2.5 tabular-nums font-sans">2.0</span>数据概览
        </ChapterTitle>
        <AuditOverviewSection />
      </section>

      {/* 3.0 安全合规 */}
      <section id="section-3.0" className="report-chapter-block scroll-mt-6">
        <ChapterTitle
          lead={highlightNumbers(
            "按「[[L0 源头控制 - L1 行为防线 - L2 流转管控 - L3 独立监督]]」四道防线管住内控风险：本章聚焦 L3 专职巡检，L0–L2 专项做法见 5.2 安全。"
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
            "围绕[[体育、安全、团伙]]三大高频风险专项推进架构升级：用「[[顶层架构 + 前后变化]]」替代零散人工盯防，直接体现风控能力与业务价值提升。"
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
            "跨站关联单占比较高，策略判断准不准，直接取决于[[全量基础数据是否覆盖全、算得准、跑得稳、更新快]]。"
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
