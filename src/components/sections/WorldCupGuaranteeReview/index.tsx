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
          lead="年内做对了三件事：改盯审核质量、用系统接管常规单、把安全管控铺到全平台。人数降了、速度更快、出错更少，整体已越过套利峰值，进入业务高、拦截稳的「剪刀差」阶段。"
        >
          <span className="text-[#1b3b82] mr-2.5 tabular-nums font-sans">0.0</span>年度总结
        </ChapterTitle>
        <AnnualSummarySection />
      </section>

      {/* 过渡页：由 0.0 总结转向 1.0–5.0 具体举措与效果展开 */}
      <ExecutionTransitionSection />

      {/* 1.0 组织升级 */}
      <section
        id="section-1.0"
        className="report-chapter-block scroll-mt-14 lg:min-h-[calc(100vh-76px)] lg:flex lg:flex-col lg:justify-between lg:gap-5"
      >
        <ChapterTitle
          className="!pt-1 !pb-0 shrink-0"
          lead="清退全部外包和远程人员并改为按组考核，用系统接走常规提款单，让场地全职集中处理高危疑难单。"
        >
          <span className="text-[#1b3b82] mr-2.5 tabular-nums font-sans">1.0</span>组织升级
        </ChapterTitle>
        <PersonnelDistribution />
      </section>

      {/* 2.0 数据概览 */}
      <section id="section-2.0" className="report-chapter-block scroll-mt-6">
        <ChapterTitle
          lead="风险主要集中在头部 3 个站点和体育、代理两大块；系统接管常规单后，人工审单量明显下降，但剩下的单子更难审。"
        >
          <span className="text-[#1b3b82] mr-2.5 tabular-nums font-sans">2.0</span>数据概览
        </ChapterTitle>
        <AuditOverviewSection />
      </section>

      {/* 3.0 安全合规 */}
      <section id="section-3.0" className="report-chapter-block scroll-mt-6">
        <ChapterTitle
          lead="建成 L0–L3 四层全平台权限与操作防线，明文查看和批量导出等泄密口子已封住，目前主要盯紧红利流水人工错派问题。"
        >
          <span className="text-[#1b3b82] mr-2.5 tabular-nums font-sans">3.0</span>安全合规
        </ChapterTitle>
        <SafetyComplianceSection />
      </section>

      {/* 4.0 云盾审核 */}
      <section id="section-4.0" className="report-chapter-block scroll-mt-6">
        <ChapterTitle
          lead={highlightNumbers(
            "底层逻辑：[[可见的审核流程]]只是水面上的部分，真正决定审核质量和速度的是水面下的两件事——先把[[数据清洗、字段和时效治理]]做扎实，再靠[[上标、初审、派单、复审与违规策略]]这五个环节跑通，质效才能稳定提升。"
          )}
        >
          <span className="text-[#1b3b82] mr-2.5 tabular-nums font-sans">4.0</span>云盾审核
        </ChapterTitle>
        <SystemAuditEvolutionSection />
      </section>

      {/* 5.0 专项升级 */}
      <section id="section-5.0" className="report-chapter-block scroll-mt-6">
        <ChapterTitle
          lead="针对体育盘口、敏感外泄和团伙套利三个薄弱点逐个攻坚，把排查工具、线上工单和识别模型直接做进系统。"
        >
          <span className="text-[#1b3b82] mr-2.5 tabular-nums font-sans">5.0</span>专项升级
        </ChapterTitle>
        <SpecialProjectsSection />
      </section>

      {/* 6.0 后续计划 */}
      <section id="section-6.0" className="report-chapter-block scroll-mt-6">
        <ChapterTitle
          lead="接下来主抓三件事：会员云盾每周校准并扩大直出比例、把代理云盾修稳、全面切到动态派单，保质完成年底编制和安全收口。"
        >
          <span className="text-[#1b3b82] mr-2.5 tabular-nums font-sans">6.0</span>后续计划
        </ChapterTitle>
        <FuturePlansSection />
      </section>
    </div>
  );
};
