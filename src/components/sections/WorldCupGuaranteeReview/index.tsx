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
            "先确立「[[质效优先、系统主导、平台安全、体系沉淀]]」四项理念转向，再对照全年关键指标与外部难度检验落地成色。"
          )}
        >
          <span className="text-[#1a365d] mr-2.5 tabular-nums font-sans">0.0</span>年度总结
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
            "依托云盾系统：[[低风险直出、高风险复核]]，同步实现清退外包、远程与低效高风险人员，转为[[场地全职并按组考核]]质效。"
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
          <span className="text-[#1a365d] mr-2.5 tabular-nums font-sans">1.0</span>组织升级
        </ChapterTitle>
        <PersonnelDistribution />
      </section>

      {/* 2.0 会员云盾审核 */}
      <section id="section-2.0" className="report-chapter-block scroll-mt-18">
        <ChapterTitle
          lead={highlightNumbers(
            "面向高并发提款审单场景，重构「[[预警—机审—派单—初审—复审—复盘]]」六步全线上闭环，实现低风险直出与高风险精细核验。"
          )}
        >
          <span className="text-[#1a365d] mr-2.5 tabular-nums font-sans">2.0</span>会员云盾
        </ChapterTitle>
        <SystemAuditEvolutionSection />
      </section>

      {/* 3.0 代理云盾审核 */}
      <section id="section-3.0" className="report-chapter-block scroll-mt-18">
        <ChapterTitle
          lead={highlightNumbers(
            "围绕代理佣金审核的[[随机派单、五维机审、线上直录与偏差复审]]推进系统化改造，并针对隐蔽打负场景开展专项建模。"
          )}
        >
          <span className="text-[#1a365d] mr-2.5 tabular-nums font-sans">3.0</span>代理云盾
        </ChapterTitle>
        <AgentCloudShieldSection />
      </section>

      {/* 4.0 信息安全 */}
      <section id="section-4.0" className="report-chapter-block scroll-mt-18">
        <ChapterTitle
          lead={highlightNumbers(
            "跳出单一审单环节限制，沿 [[L0 源头控制、L1 信息管理、L2 流转管控、L3 独立监督]]四层架构推进平台级信息安全治理。"
          )}
        >
          <span className="text-[#1a365d] mr-2.5 tabular-nums font-sans">4.0</span>信息安全
        </ChapterTitle>
        <SafetyComplianceSection />
      </section>

      {/* 5.0 年度计划 */}
      <section id="section-5.0" className="report-chapter-block scroll-mt-18">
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
                    "围绕三条主线推进，持续改善[[人效、时长与质量]]，积累规则与系统资产，并跟进 [[AI 套利]]等新型风险。"
                  ),
                },
                {
                  code: "02",
                  label: "长期目标",
                  tone: "accent",
                  content: highlightNumbers(
                    "抬升套利成本与暴露风险，推动业务迈向「[[稳定期]]」，让套利者不敢来，将资源集中投向[[潜力与优质客户]]。"
                  ),
                },
              ]}
            />
          }
        >
          <span className="text-[#1a365d] mr-2.5 tabular-nums font-sans">5.0</span>年度计划
        </ChapterTitle>
        <FuturePlansSection />
      </section>

      {/* 6.0 潜在风险 */}
      <section id="section-6.0" className="report-chapter-block scroll-mt-18">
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
          <span className="text-[#1a365d] mr-2.5 tabular-nums font-sans">6.0</span>潜在风险
        </ChapterTitle>
        <BreakthroughDiscussionSection />
      </section>
    </div>
  );
};
