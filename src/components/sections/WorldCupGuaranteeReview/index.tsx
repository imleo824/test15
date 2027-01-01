import React from "react";
import { ChapterTitle, ReportBubbleList } from "../../ReportSections";
import { highlightNumbers } from "./utils";

import { AnnualSummarySection } from "./AnnualSummarySection";
import { PersonnelDistribution } from "./PersonnelDistribution";
import { SafetyComplianceSection } from "./SafetyComplianceSection";
import { SystemAuditEvolutionSection } from "./SystemAuditEvolutionSection";
import { AgentCloudShieldSection } from "./AgentCloudShieldSection";
import { FuturePlansSection } from "./FuturePlansSection";
import { BreakthroughDiscussionSection } from "./BreakthroughDiscussionSection";

export const WorldCupGuaranteeReview: React.FC = () => {
  return (
    <div className="report-section-stack">
      {/* 0.0 年度总结 */}
      <section id="section-0.0" className="report-chapter-block scroll-mt-20">
        <ChapterTitle
          lead="先确立质效优先、系统主导、平台安全与规则留存理念，再结合全年指标检验成果。"
          meta="0.1 年初理念变化 · 0.2 目标完成情况"
        >
          <span className="text-[#1a365d] mr-2.5 tabular-nums font-sans text-[0.86em] align-[0.04em] leading-none">0.0</span>年度总结
        </ChapterTitle>
        <AnnualSummarySection />
      </section>

      {/* 1.0 组织升级 */}
      <section
        id="section-1.0"
        className="report-chapter-block scroll-mt-20"
      >
        <ChapterTitle
          lead="依托系统实行低风险直出、高风险复核，清退外包远程，转为场地全职按组考核。"
          meta="组织原则 · 人员结构 · 人效演变 · 绩效改革"
        >
          <span className="text-[#1a365d] mr-2.5 tabular-nums font-sans text-[0.86em] align-[0.04em] leading-none">1.0</span>组织升级
        </ChapterTitle>
        <ReportBubbleList
          items={[
            {
              code: "01",
              label: "地区倾向",
              tone: "accent",
              content: highlightNumbers(
                "非必要不招中国籍，优先招聘[[马来西亚、台湾]]等中文沟通流利的华裔人员。"
              ),
            },
            {
              code: "02",
              label: "能力导向",
              tone: "accent",
              content: highlightNumbers(
                "重点引入与培养[[系统、策略、逻辑]]型人才，支撑规则梳理与策略迭代等系统建设。"
              ),
            },
            {
              code: "03",
              label: "风险预防",
              tone: "accent",
              content: highlightNumbers(
                "针对极端情况预留保障：即使[[大部分人无法正常办公]]，依托系统审核业务仍可[[正常运行]]。"
              ),
            },
          ]}
        />
        <PersonnelDistribution />
      </section>

      {/* 2.0 会员云盾审核 */}
      <section id="section-2.0" className="report-chapter-block report-lazy-section scroll-mt-20">
        <ChapterTitle
          lead="重构会员提款全线上六步流程，以系统规则替代人工经验，同步实现降本增效与审核提质。"
          meta="2.1 审核流程 · 2.2 系统审核 · 2.3 系统派单 · 2.4 人工初审 · 2.5 人工复审 · 2.6 重点专项"
        >
          <span className="text-[#1a365d] mr-2.5 tabular-nums font-sans text-[0.86em] align-[0.04em] leading-none">2.0</span>会员云盾
        </ChapterTitle>
        <SystemAuditEvolutionSection />
      </section>

      {/* 3.0 代理云盾审核 */}
      <section id="section-3.0" className="report-chapter-block report-lazy-section scroll-mt-20">
        <ChapterTitle
          lead="推动代理审核升级为系统审核、线上随机派单与操作留痕，并专项推进打负风险建模。"
          meta="3.1 审核流程 · 3.2 系统审核 · 3.3 系统派单 · 3.4 人工初审 · 3.5 人工复审 · 3.6 重点专项"
        >
          <span className="text-[#1a365d] mr-2.5 tabular-nums font-sans text-[0.86em] align-[0.04em] leading-none">3.0</span>代理云盾
        </ChapterTitle>
        <AgentCloudShieldSection />
      </section>

      {/* 4.0 信息安全 */}
      <section id="section-4.0" className="report-chapter-block report-lazy-section scroll-mt-20">
        <ChapterTitle
          lead="从盯审核违规到平台信息安全，从事后向事前规避，从源头、信息、流转和监督四层补齐安全管控。"
          meta="4.1 L0 源头控制 · 4.2 L1 信息治理 · 4.3 L2 流转管控 · 4.4 L3 独立监督"
        >
          <span className="text-[#1a365d] mr-2.5 tabular-nums font-sans text-[0.86em] align-[0.04em] leading-none">4.0</span>信息安全
        </ChapterTitle>
        <SafetyComplianceSection />
      </section>

      {/* 5.0 年度计划 */}
      <section id="section-5.0" className="report-chapter-block report-lazy-section scroll-mt-20">
        <ChapterTitle
          lead="三套基础框架已搭好，27 年沿质效优先、系统主导、平台安全与规则留存主线继续优化，持续迭代更新应对新风险。"
          meta="5.1 近期目标 · 5.2 长期目标"
        >
          <span className="text-[#1a365d] mr-2.5 tabular-nums font-sans text-[0.86em] align-[0.04em] leading-none">5.0</span>年度计划
        </ChapterTitle>
        <ReportBubbleList
          items={[
            {
              code: "01",
              label: "近期目标",
              tone: "accent",
              content: highlightNumbers(
                "按三条主线推进，持续改善[[人效、时长与质量]]，留存规则与系统资产，并跟进 [[AI 套利]]等新型风险。"
              ),
            },
            {
              code: "02",
              label: "长期目标",
              tone: "accent",
              content: highlightNumbers(
                "抬升套利成本与暴露风险，推动业务进入「[[稳定期]]」，让套利者不敢来，把资源留给[[潜力与优质客户]]。"
              ),
            },
          ]}
        />
        <FuturePlansSection />
      </section>

      {/* 6.0 潜在风险 */}
      <section id="section-6.0" className="report-chapter-block report-lazy-section scroll-mt-20">
        <ChapterTitle
          lead="日常做风控业务过程中，观察到除审单之外，还有一些业务的潜在风险值得讨论；天晴时修屋顶。"
          meta="6.1 风险观察 · 6.2 切入方向 · 6.3 应对思路"
        >
          <span className="text-[#1a365d] mr-2.5 tabular-nums font-sans text-[0.86em] align-[0.04em] leading-none">6.0</span>潜在风险
        </ChapterTitle>
        <BreakthroughDiscussionSection />
      </section>
    </div>
  );
};
