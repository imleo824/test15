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
      <section id="section-0.0" className="report-chapter-block scroll-mt-18">
        <ChapterTitle
          lead={highlightNumbers(
            "先确立「[[质效优先、系统主导、平台安全、规则留存]]」四项理念转向，再对照全年关键指标与外部难度检验结果。"
          )}
        >
          <span className="text-[#1a365d] mr-2.5 tabular-nums font-sans text-[0.88em] align-[0.03em] leading-none">0.0</span>年度总结
        </ChapterTitle>
        <AnnualSummarySection />
      </section>

      {/* 1.0 组织升级 */}
      <section
        id="section-1.0"
        className="report-chapter-block scroll-mt-18"
      >
        <ChapterTitle
          lead={highlightNumbers(
            "依托云盾系统：[[低风险直出、高风险复核]]，清退外包、远程与低效高风险人员，转为[[场地全职并按组考核]]质效。"
          )}
          note={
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
              ]}
            />
          }
        >
          <span className="text-[#1a365d] mr-2.5 tabular-nums font-sans text-[0.88em] align-[0.03em] leading-none">1.0</span>组织升级
        </ChapterTitle>
        <PersonnelDistribution />
      </section>

      {/* 2.0 会员云盾审核 */}
      <section id="section-2.0" className="report-chapter-block report-lazy-section scroll-mt-18">
        <ChapterTitle>
          <span className="text-[#1a365d] mr-2.5 tabular-nums font-sans text-[0.88em] align-[0.03em] leading-none">2.0</span>会员云盾
        </ChapterTitle>
        <SystemAuditEvolutionSection />
      </section>

      {/* 3.0 代理云盾审核 */}
      <section id="section-3.0" className="report-chapter-block report-lazy-section scroll-mt-18">
        <ChapterTitle>
          <span className="text-[#1a365d] mr-2.5 tabular-nums font-sans text-[0.88em] align-[0.03em] leading-none">3.0</span>代理云盾
        </ChapterTitle>
        <AgentCloudShieldSection />
      </section>

      {/* 4.0 信息安全 */}
      <section id="section-4.0" className="report-chapter-block report-lazy-section scroll-mt-18">
        <ChapterTitle>
          <span className="text-[#1a365d] mr-2.5 tabular-nums font-sans text-[0.88em] align-[0.03em] leading-none">4.0</span>信息安全
        </ChapterTitle>
        <SafetyComplianceSection />
      </section>

      {/* 5.0 年度计划 */}
      <section id="section-5.0" className="report-chapter-block report-lazy-section scroll-mt-18">
        <ChapterTitle
          lead="会员云盾、代理云盾与信息安全基本框架已建成。"
          note={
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
          }
        >
          <span className="text-[#1a365d] mr-2.5 tabular-nums font-sans text-[0.88em] align-[0.03em] leading-none">5.0</span>年度计划
        </ChapterTitle>
        <FuturePlansSection />
      </section>

      {/* 6.0 潜在风险 */}
      <section id="section-6.0" className="report-chapter-block report-lazy-section scroll-mt-18">
        <ChapterTitle
          lead={highlightNumbers(
            "除审核质量与业务损失外，日常工作中也关注到影响经营效率的[[跨部门协作、历史流程与累积成本]]问题。"
          )}
          note={
            <p className="text-[15px] sm:text-[16px] text-[#52504c] leading-[1.72]">
              {highlightNumbers(
                "本章基于风控观察梳理[[潜在风险]]，供相关部门结合实际[[共同评估与讨论优化思路]]。"
              )}
            </p>
          }
        >
          <span className="text-[#1a365d] mr-2.5 tabular-nums font-sans text-[0.88em] align-[0.03em] leading-none">6.0</span>潜在风险
        </ChapterTitle>
        <BreakthroughDiscussionSection />
      </section>
    </div>
  );
};
