import React from "react";
import { ChapterTitle } from "../../ReportSections";
import { highlightNumbers } from "./utils";

import { AnnualSummarySection } from "./AnnualSummarySection";
import { ExecutionTransitionSection } from "./ExecutionTransitionSection";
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
          lead="年内完成从“盯拦截金额、靠人海追堵”向“质效双控、系统规模化、平台全内控”的三维转型，核心指标全面兑现并推动风控跨越峰值、迈向「良性剪刀差」成熟拐点。"
        >
          <span className="text-[#1b3b82] mr-2.5 tabular-nums font-sans">0.0</span>年度总结
        </ChapterTitle>
        <AnnualSummarySection />
      </section>

      {/* 过渡页：由 0.0 总结转向 1.0–5.0 具体举措与效果展开 */}
      <ExecutionTransitionSection />

      {/* 1.0 组织升级 */}
      <section id="section-1.0" className="report-chapter-block scroll-mt-6">
        <ChapterTitle
          lead="清退全部外包与远程并改按组竞争，依托系统接管常规单，将精简后的场地全职集中于高危疑难单。"
        >
          <span className="text-[#1b3b82] mr-2.5 tabular-nums font-sans">1.0</span>组织升级
        </ChapterTitle>
        <PersonnelDistribution />
      </section>

      {/* 2.0 数据概览 */}
      <section id="section-2.0" className="report-chapter-block scroll-mt-6">
        <ChapterTitle
          lead="全盘风险高度集中于头部站点与体育、代理两大场景；常规单分流后，人工队列呈“减量提难”迁移。"
        >
          <span className="text-[#1b3b82] mr-2.5 tabular-nums font-sans">2.0</span>数据概览
        </ChapterTitle>
        <AuditOverviewSection />
      </section>

      {/* 3.0 安全合规 */}
      <section id="section-3.0" className="report-chapter-block scroll-mt-6">
        <ChapterTitle
          lead="安全防线前移至全平台 L0–L3 四层卡控，核心泄露口子已收口，当前唯一回归敞口为红利流水人工错派。"
        >
          <span className="text-[#1b3b82] mr-2.5 tabular-nums font-sans">3.0</span>安全合规
        </ChapterTitle>
        <SafetyComplianceSection />
      </section>

      {/* 4.0 云盾审核 */}
      <section id="section-4.0" className="report-chapter-block scroll-mt-6">
        <ChapterTitle
          lead={highlightNumbers(
            "底层思考与运行逻辑：下方三层架构中，[[显性审核流程]]只是露出水面的可见部分，真正决定上面质效的是分界线以下的两大核心壁垒——以数据结构化、丰富度、时效性与准确性等[[“数据治理”脏活苦活]]为根基底座，支撑[[上标、初审、派单、复审与违规策略]]这一“风控大脑”有效运转，方能驱动全链路风控质量与效率同步向好。"
          )}
        >
          <span className="text-[#1b3b82] mr-2.5 tabular-nums font-sans">4.0</span>云盾审核
        </ChapterTitle>
        <SystemAuditEvolutionSection />
      </section>

      {/* 5.0 专项升级 */}
      <section id="section-5.0" className="report-chapter-block scroll-mt-6">
        <ChapterTitle
          lead="围绕体育盘口、敏感外泄与团伙套利三大高危缺口拆解重构，将排查工具、工单流转与团伙模型固化入系统。"
        >
          <span className="text-[#1b3b82] mr-2.5 tabular-nums font-sans">5.0</span>专项升级
        </ChapterTitle>
        <SpecialProjectsSection />
      </section>

      {/* 6.0 后续计划 */}
      <section id="section-6.0" className="report-chapter-block scroll-mt-6">
        <ChapterTitle
          lead="近期主线收口为会员云盾周度校准扩面、代理云盾修稳与全面动态随机派单，支撑 Q4 编制与防线闭环。"
        >
          <span className="text-[#1b3b82] mr-2.5 tabular-nums font-sans">6.0</span>后续计划
        </ChapterTitle>
        <FuturePlansSection />
      </section>
    </div>
  );
};
