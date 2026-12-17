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
          lead="年内推进考核质效、系统直出与全平台安全三项改革：以规则资产（52 项规则 / 108 项特征）与 L0–L3 防线为长期核心，阶段性实现年末在职降至 356 人、全盘单均时长降至 2.96 分、系统差错率降至 0.072%。"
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
          lead="清退全部外包及远程人员（217 人），全员场地全职并改按组考核全盘质效；常规提款交系统分流后，在职骨干集中专审高危及疑难订单。"
        >
          <span className="text-[#1b3b82] mr-2.5 tabular-nums font-sans">1.0</span>组织升级
        </ChapterTitle>
        <PersonnelDistribution />
      </section>

      {/* 2.0 数据概览 */}
      <section id="section-2.0" className="report-chapter-block scroll-mt-6">
        <ChapterTitle
          lead={highlightNumbers(
            "风险高度集中：Q3 头部 3 站占全网拦截 [[58.87%]]，业务集中在[[代理与体育]]（代理佣金占代理拦截 [[65.17%]]，体育打水占体育拦截 [[83.44%]]）；系统分流后 12 月人工单量较 7 月峰值降 [[46.9%]]，留下的多为高危疑难单，专审均长控在 [[09:45]]。"
          )}
        >
          <span className="text-[#1b3b82] mr-2.5 tabular-nums font-sans">2.0</span>数据概览
        </ChapterTitle>
        <AuditOverviewSection />
      </section>

      {/* 3.0 云盾审核 */}
      <section id="section-3.0" className="report-chapter-block scroll-mt-6">
        <ChapterTitle
          lead={highlightNumbers(
            "先治数据再跑规则，跑通[[上标至复盘六个主流程环节]]并接入[[体育、团伙专项]]；系统直出升至 [[65.0%]]、系统差错率降至 [[0.072%]]，同步明确仍制约覆盖与精度的 [[6 项底层短板]]（转入 5.1 清理）。"
          )}
        >
          <span className="text-[#1b3b82] mr-2.5 tabular-nums font-sans">3.0</span>云盾审核
        </ChapterTitle>
        <SystemAuditEvolutionSection />
      </section>

      {/* 4.0 安全合规 */}
      <section id="section-4.0" className="report-chapter-block scroll-mt-6">
        <ChapterTitle
          lead="围绕「L0 源头控制 — L1 敏感信息治理 — L2 流转管控 — L3 独立监督」建立四层防线；L2 关群留痕与 L3 独立日巡已常态运行止血，L0 分级授权与 L1 跨体系收口持续推进。"
        >
          <span className="text-[#1b3b82] mr-2.5 tabular-nums font-sans">4.0</span>安全合规
        </ChapterTitle>
        <SafetyComplianceSection />
      </section>

      {/* 5.0 后续计划 */}
      <section id="section-5.0" className="report-chapter-block scroll-mt-6">
        <ChapterTitle
          lead="后续围绕四条主线推进：校准会员云盾提直出、整改代理云盾切随机派单、清零流水与规则考核短板，并补齐 L0–L1 安全收口与红利校验。"
        >
          <span className="text-[#1b3b82] mr-2.5 tabular-nums font-sans">5.0</span>后续计划
        </ChapterTitle>
        <FuturePlansSection />
      </section>
    </div>
  );
};
