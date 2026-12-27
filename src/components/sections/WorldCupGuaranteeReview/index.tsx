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
        <ChapterTitle
          lead={highlightNumbers(
            "针对人工操作风险与[[差错率偏高]]、[[尺度波动]]问题，转向[[系统主导]]，完善线上流程并补齐风控策略，持续[[提升系统直出比例]]、[[集中人力进行人工复审]]。"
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
            "针对人工对接和线下汇总带来的[[违规审核与信息安全风险]]，今年先完成[[随机派单]]、[[线上留痕]]与[[数据补齐]]；下一步[[提升机审准确率]]，达标后启用[[违规预警]]。"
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
            "针对[[权限过宽]]、[[敏感信息混放分散]]、[[线下传图]]与[[缺少巡检]]等风险，今年按 [[L0–L3 四层架构]]推进：[[L2/L3]] 已日常运行，[[L1]] 核心隔离与调权已完成、[[跨系统统一开发中]]，[[L0]] 维护试点已上线。"
          )}
        >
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
                    "持续抬升套利成本，推动整体迈向「[[稳定期]]」，将平台资源集中倾斜至[[潜力与优质客户]]。"
                  ),
                },
                {
                  code: "02",
                  label: "近期目标",
                  tone: "accent",
                  content: highlightNumbers(
                    "围绕[[三条主线]]迭代优化，持续对[[人效]]、[[时效]]、[[质量]]等三项[[指标提升]]，并持续[[沉淀公司资产]]，同时保持对 [[AI 套利]]等新型手段的跟踪应对。"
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
