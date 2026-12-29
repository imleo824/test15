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
        <ChapterTitle>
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
            "依托云盾系统[[低风险直出、高风险复核]]，同步清退外包、远程与低效高风险人员，转为[[场地全职并按组考核]]质效。"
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
                    "重点引入与培养[[系统、策略、逻辑分析]]型人才，支撑规则梳理与策略迭代。"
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
        <ChapterTitle>
          <span className="text-[#1a365d] mr-2.5 tabular-nums font-sans">2.0</span>会员云盾
        </ChapterTitle>
        <SystemAuditEvolutionSection />
      </section>

      {/* 3.0 代理云盾审核 */}
      <section id="section-3.0" className="report-chapter-block scroll-mt-18">
        <ChapterTitle>
          <span className="text-[#1a365d] mr-2.5 tabular-nums font-sans">3.0</span>代理云盾
        </ChapterTitle>
        <AgentCloudShieldSection />
      </section>

      {/* 4.0 信息安全 */}
      <section id="section-4.0" className="report-chapter-block scroll-mt-18">
        <ChapterTitle>
          <span className="text-[#1a365d] mr-2.5 tabular-nums font-sans">4.0</span>信息安全
        </ChapterTitle>
        <SafetyComplianceSection />
      </section>

      {/* 5.0 后续计划 */}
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
                    "围绕三条主线推进，改善[[人效、时长与质量]]，积累规则与系统资产，并跟进 [[AI 套利]]等新型风险。"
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
          <span className="text-[#1a365d] mr-2.5 tabular-nums font-sans">5.0</span>后续计划
        </ChapterTitle>
        <FuturePlansSection />
      </section>

      {/* 6.0 破局探讨 */}
      <section id="section-6.0" className="report-chapter-block scroll-mt-18">
        <ChapterTitle
          lead="整套风控汇报收尾后，单列一个开放式探讨方向：面对存量市场与政策收紧的大环境，如何真正破局？"
          note={
            <ReportBubbleList
              items={[
                {
                  code: "01",
                  label: "章节定位",
                  tone: "neutral",
                  content: highlightNumbers(
                    "本节为[[可讨论、可探讨的方向]]，不预设硬性减员数字，聚焦对齐思路与寻找根因。"
                  ),
                },
                {
                  code: "02",
                  label: "核心命题",
                  tone: "accent",
                  content: highlightNumbers(
                    "开源受限后唯有节流，关键在于先打破[[“依靠人的思维 / 靠堆人”]]，转向体系化与自动化。"
                  ),
                },
              ]}
            />
          }
        >
          <span className="text-[#1a365d] mr-2.5 tabular-nums font-sans">6.0</span>破局探讨
        </ChapterTitle>
        <BreakthroughDiscussionSection />
      </section>
    </div>
  );
};
