import React from "react";
import { ChapterTitle, ReportBubbleList } from "../../ReportSections";
import { highlightNumbers } from "./utils";

import { AnnualSummarySection } from "./AnnualSummarySection";
import { PersonnelDistribution } from "./PersonnelDistribution";
import { SafetyComplianceSection } from "./SafetyComplianceSection";
import { SystemAuditEvolutionSection } from "./SystemAuditEvolutionSection";
import { AgentCloudShieldSection } from "./AgentCloudShieldSection";
import { FuturePlansSection } from "./FuturePlansSection";

export const WorldCupGuaranteeReview: React.FC = () => {
  return (
    <div className="report-section-stack">
      {/* 0.0 年度总结 */}
      <section id="section-0.0" className="report-chapter-block scroll-mt-18">
        <ChapterTitle
          lead={highlightNumbers(
            "围绕[[改考核]]、[[上系统]]、[[管安全]]三项主线，以[[更少人力]]、[[更低差错]]、[[更短耗时]]守住[[风控与安全底线]]，转向「[[低风险直出]]、[[高风险转人工复核]]」。"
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
            "得益于云盾系统可[[主动识别风险程度]]，实现[[低风险直出]]、[[高风险交由人工复核]]；同步[[清退外包]]、[[远程]]与[[低效高风险人员]]，转为[[场地全职]]并[[按组考核]]质量与效率。"
          )}
          note={
            <ReportBubbleList
              items={[
                {
                  code: "01",
                  label: "地区倾向",
                  tone: "accent",
                  content: highlightNumbers(
                    "非必要情况下[[不招中国籍]]，尽量优先招聘[[马来西亚]]、[[台湾]]等[[中文沟通良好的华裔等]]。"
                  ),
                },
                {
                  code: "02",
                  label: "能力导向",
                  tone: "accent",
                  content: highlightNumbers(
                    "着重[[培养和引入系统、策略、逻辑、分析]]类型的人才，持续支撑风控规则梳理与系统策略迭代。"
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
          lead="云盾体系与信息安全基本框架已建立。"
          note={
            <ReportBubbleList
              items={[
                {
                  code: "01",
                  label: "长期目标",
                  tone: "accent",
                  content: highlightNumbers(
                    "持续抬升套利者的成本和风险，推动整体迈向「[[稳定期]]」，让套利者“不敢来”，将平台资源集中倾斜至[[潜力与优质客户]]。"
                  ),
                },
                {
                  code: "02",
                  label: "近期目标",
                  tone: "accent",
                  content: highlightNumbers(
                    "围绕[[三条主线]]迭代优化，持续对[[人效]]、[[时效]]、[[质量]]等三项[[指标提升]]，并持续[[沉淀成公司资产]]，同时保持对 [[AI 套利]]等新型手段的跟踪应对。"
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
    </div>
  );
};
