import React from "react";
import { ChapterTitle } from "../../ReportSections";
import { highlightNumbers } from "./utils";

import { AnnualSummarySection } from "./AnnualSummarySection";
import { PersonnelDistribution } from "./PersonnelDistribution";
import { SafetyComplianceSection } from "./SafetyComplianceSection";
import { SystemAuditEvolutionSection } from "./SystemAuditEvolutionSection";
import { FuturePlansSection } from "./FuturePlansSection";

export const WorldCupGuaranteeReview: React.FC = () => {
  return (
    <div className="report-section-stack pb-6">
      {/* 0.0 年度总结 */}
      <section id="section-0.0" className="report-chapter-block scroll-mt-18">
        <ChapterTitle>
          <span className="text-[#1b3b82] mr-2.5 tabular-nums font-sans">0.0</span>年度总结
        </ChapterTitle>
        <AnnualSummarySection />
      </section>

      {/* 1.0 组织升级 */}
      <section
        id="section-1.0"
        className="report-chapter-block scroll-mt-18 lg:min-h-[calc(100vh-76px)] lg:flex lg:flex-col lg:justify-between lg:gap-5 print:min-h-0"
      >
        <ChapterTitle
          className="pt-1 pb-0 shrink-0"
          lead={highlightNumbers(
            "清退全部外包及远程人员并[[按组竞质效考核]]，常规提款由系统自动分流，[[场地全职集中精审高危及疑难订单]]。"
          )}
        >
          <span className="text-[#1b3b82] mr-2.5 tabular-nums font-sans">1.0</span>组织升级
        </ChapterTitle>
        <PersonnelDistribution />
      </section>

      {/* 2.0 云盾审核 */}
      <section id="section-2.0" className="report-chapter-block scroll-mt-18">
        <ChapterTitle
          lead={highlightNumbers(
            "围绕「[[数据治理先行 ➔ 云盾策略接管 ➔ 专项防线联动]]」三步落地，跑通上标、算分、派单、复审到复盘的线上流程，实现[[人效、时效与质量同步改善]]。"
          )}
        >
          <span className="text-[#1b3b82] mr-2.5 tabular-nums font-sans">2.0</span>云盾审核
        </ChapterTitle>
        <SystemAuditEvolutionSection />
      </section>

      {/* 3.0 安全合规 */}
      <section id="section-3.0" className="report-chapter-block scroll-mt-18">
        <ChapterTitle
          lead={highlightNumbers(
            "围绕「L0 源头控制 — L1 信息治理 — L2 流转管控 — L3 独立监督」[[构建四道防线主干]]（L2/L3 常态运行、L0/L1 按计划收口），收敛跨体系敏感字段、收紧查询权限并封堵线下传图渠道。"
          )}
        >
          <span className="text-[#1b3b82] mr-2.5 tabular-nums font-sans">3.0</span>安全合规
        </ChapterTitle>
        <SafetyComplianceSection />
      </section>

      {/* 4.0 后续计划 */}
      <section id="section-4.0" className="report-chapter-block scroll-mt-18">
        <ChapterTitle
          lead={highlightNumbers(
            "当前防线已越过拦截峰值、进入[[「业务高、套利降」的收敛期]]；下阶段围绕「[[稳慎提升系统直出（65% ➔ 75%–80%）]]、[[闭环云盾审核 6 项短板]]及[[补齐安全合规 6 项加固]]」统筹推进。"
          )}
        >
          <span className="text-[#1b3b82] mr-2.5 tabular-nums font-sans">4.0</span>后续计划
        </ChapterTitle>
        <FuturePlansSection />
      </section>
    </div>
  );
};
