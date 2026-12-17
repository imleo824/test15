import React from "react";
import { ChapterTitle } from "../../ReportSections";
import { highlightNumbers } from "./utils";

import { AnnualSummarySection } from "./AnnualSummarySection";
import { ExecutionTransitionSection } from "./ExecutionTransitionSection";
import { PersonnelDistribution } from "./PersonnelDistribution";
import { AuditOverviewSection } from "./AuditOverviewSection";
import { SafetyComplianceSection } from "./SafetyComplianceSection";
import { SystemAuditEvolutionSection } from "./SystemAuditEvolutionSection";
import { FuturePlansSection } from "./FuturePlansSection";

export const WorldCupGuaranteeReview: React.FC = () => {
  return (
    <div className="report-section-stack pb-6">
      {/* 0.0 年度总结 */}
      <section id="section-0.0" className="report-chapter-block scroll-mt-6">
        <ChapterTitle
          lead="年内推进三项改革：考核转向全盘质效、常规订单由系统策略接管、安全管控覆盖全平台。期末在职人数、单均时长与差错率同步下降，风险拦截已越过峰值，进入业务稳定、风险收敛的良性阶段。"
        >
          <span className="text-[#1b3b82] mr-2.5 tabular-nums font-sans">0.0</span>年度总结
        </ChapterTitle>
        <AnnualSummarySection />
      </section>

      {/* 过渡页：由 0.0 总结转向 1.0–4.0 具体举措与效果展开 */}
      <ExecutionTransitionSection />

      {/* 1.0 组织升级 */}
      <section
        id="section-1.0"
        className="report-chapter-block scroll-mt-14 lg:min-h-[calc(100vh-76px)] lg:flex lg:flex-col lg:justify-between lg:gap-5"
      >
        <ChapterTitle
          className="!pt-1 !pb-0 shrink-0"
          lead="清退全部外包及远程人员并按组考核，常规提款由系统自动分流，场地全职集中处理高危及疑难订单。"
        >
          <span className="text-[#1b3b82] mr-2.5 tabular-nums font-sans">1.0</span>组织升级
        </ChapterTitle>
        <PersonnelDistribution />
      </section>

      {/* 2.0 数据概览 */}
      <section id="section-2.0" className="report-chapter-block scroll-mt-6">
        <ChapterTitle
          lead="风险集中在头部 3 个站点及体育、代理两类业务；系统接管常规订单后，人工审单量明显下降，队列逐步聚焦高危疑难单。"
        >
          <span className="text-[#1b3b82] mr-2.5 tabular-nums font-sans">2.0</span>数据概览
        </ChapterTitle>
        <AuditOverviewSection />
      </section>

      {/* 3.0 云盾审核 */}
      <section id="section-3.0" className="report-chapter-block scroll-mt-6">
        <ChapterTitle
          lead={highlightNumbers(
            "审核流程顺畅运行依赖两项基础：先将[[线下规则线上化、补齐链路断层并治理字段时效]]，再跑通[[上标、初审、派单、复审、违规]]五个策略环节，并接入[[体育盘口与团伙专项]]防线，稳住质量与时效。"
          )}
        >
          <span className="text-[#1b3b82] mr-2.5 tabular-nums font-sans">3.0</span>云盾审核
        </ChapterTitle>
        <SystemAuditEvolutionSection />
      </section>

      {/* 4.0 安全合规 */}
      <section id="section-4.0" className="report-chapter-block scroll-mt-6">
        <ChapterTitle
          lead="围绕「L0 源头控制 — L1 敏感信息治理 — L2 流转管控 — L3 独立监督」建立四层防线，集中收口跨体系敏感字段、收紧查看权限并封堵线下传图风险。"
        >
          <span className="text-[#1b3b82] mr-2.5 tabular-nums font-sans">4.0</span>安全合规
        </ChapterTitle>
        <SafetyComplianceSection />
      </section>

      {/* 5.0 后续计划 */}
      <section id="section-5.0" className="report-chapter-block scroll-mt-6">
        <ChapterTitle
          lead="后续围绕三条主线推进：每周校准会员云盾提直出、整改代理云盾并切入随机派单，同时集中清零流水计算、线下规则及考核追责等底层短板。"
        >
          <span className="text-[#1b3b82] mr-2.5 tabular-nums font-sans">5.0</span>后续计划
        </ChapterTitle>
        <FuturePlansSection />
      </section>
    </div>
  );
};
