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
        <ChapterTitle
          lead={highlightNumbers(
            "核心结论：把风控考核从“盯拦截金额、堆人力经验”重塑为“紧盯单笔质量、全平台四道内控、数据治理驱动系统规模化”，牵引全年人效、时效、质量与系统资产全面跃迁。"
          )}
        >
          <span className="text-[#1b3b82] mr-2.5 tabular-nums font-sans">0.0</span>年度总结
        </ChapterTitle>
        <AnnualSummarySection />
      </section>

      {/* 1.0 组织升级 */}
      <section id="section-1.0" className="report-chapter-block scroll-mt-6">
        <ChapterTitle
          lead={highlightNumbers(
            "核心结论：清退全部外包（133 人）与远程（84 人）并改按组竞争，总编制由年初 524 人净压降 32.1% 至 356 人，人均月审单提升 81.9% 至 17,361 单。"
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
            "核心结论：Q3 全平台拦截 29,765.92 万（+9.30%）高度集中于体育（46.60%）与代理（19.67%）；随系统接管低风险单，9 月人工月审单压降至 201.92 万单。"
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
            "核心结论：以 L0–L3 四道防线重构平台安全底线，Q3 明文回显日均压至 0–4 条且导出零泄露，L3 独立稽查累计追责 192 人、挽损罚没 63,423 U。"
          )}
        >
          <span className="text-[#1b3b82] mr-2.5 tabular-nums font-sans">3.0</span>安全合规
        </ChapterTitle>
        <SafetyComplianceSection />
      </section>

      {/* 4.0 云盾审核 */}
      <section id="section-4.0" className="report-chapter-block scroll-mt-6">
        <ChapterTitle
          lead={highlightNumbers(
            "核心结论：建成「云盾」三层审核风控体系（9 月试运行、11 月全量上线），系统直出占比升至 [[65.0%]]、质检差错率降至 [[0.072%]]、月度降本约 [[250 万]]；2026 年累计提出需求 [[【待补充】]] 个、上线 [[【待补充】]] 个，配置策略 [[【待补充】]] 个、参数 [[【待补充】]] 个。"
          )}
        >
          <span className="text-[#1b3b82] mr-2.5 tabular-nums font-sans">4.0</span>云盾审核
        </ChapterTitle>
        <SystemAuditEvolutionSection />
      </section>

      {/* 5.0 专项升级 */}
      <section id="section-5.0" className="report-chapter-block scroll-mt-6">
        <ChapterTitle
          lead={highlightNumbers(
            "核心结论：聚焦体育（占审核 40%+）、内部安全（L0–L2）与团伙作弊三大高危场景完成专项重构，用系统规则、实时直连与工单卡控全面替代人工盯防。"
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
            "核心结论：紧盯会员云盾向 [[75%]] 近期目标（极限 [[80%]]）推进（支撑 Q4 编制降至 [[288 人]]），并完成代理云盾修稳落地与动态随机派单全量推行，实现效率提升与廉洁风险归零。"
          )}
        >
          <span className="text-[#1b3b82] mr-2.5 tabular-nums font-sans">6.0</span>后续计划
        </ChapterTitle>
        <FuturePlansSection />
      </section>
    </div>
  );
};
