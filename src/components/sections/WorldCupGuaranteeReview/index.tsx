import React from "react";
import { ChapterTitle } from "../../ReportSections";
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
            "围绕[[改考核、上系统、管安全]]三项主线，在保障[[信息安全]]前提下以[[更少人力、更低差错、更短耗时]]完成审核，全面转向「[[低风险直出、高风险人复核]]」。"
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
            "[[清退低效、外包与高风险人员]]，全面转为[[场地]]并[[按组考核]]质量与效率；得益于系统可主动识别风险程度，实现[[低风险直出]]、高风险交由场地全职复核。"
          )}
        >
          <span className="text-[#1a365d] mr-2.5 tabular-nums font-sans">1.0</span>组织升级
        </ChapterTitle>
        <PersonnelDistribution />
      </section>

      {/* 2.0 会员云盾审核 */}
      <section id="section-2.0" className="report-chapter-block scroll-mt-18">
        <ChapterTitle
          lead={highlightNumbers(
            "针对人工风险高、差错偏高与尺度波动痛点，今年全面[[从系统切入]]，打通线上流程并补齐风控策略，持续[[提升系统直出比例]]、人力集中处理高危疑难单。"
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
            "针对人工对接和线下汇总带来的违规审核与信息安全风险，今年先完成[[随机派单、线上留痕与数据补齐]]；下一步[[提升机审准确率]]，达标后启用[[违规预警]]。"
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
            "针对跨部门权限过宽、敏感字段分散与线下流转风险，今年按 [[L0–L3 四层架构]]协同推进，[[L2/L3]] 已日常运行、[[L0/L1]] 按计划推进，[[压降高敏暴露]]。"
          )}
        >
          <span className="text-[#1a365d] mr-2.5 tabular-nums font-sans">4.0</span>信息安全
        </ChapterTitle>
        <SafetyComplianceSection />
      </section>

      {/* 5.0 后续计划 */}
      <section id="section-5.0" className="report-chapter-block scroll-mt-18">
        <ChapterTitle
          lead={highlightNumbers(
            "云盾与信息安全主干框架已全面建立，后续拆解[[三条主线]]补齐底层短板、延续 Q4 质效向好设定[[量化收口目标]]，并跟踪 [[AI 套利]]等新型手段向「[[稳定期]]」推进。"
          )}
        >
          <span className="text-[#1a365d] mr-2.5 tabular-nums font-sans">5.0</span>后续计划
        </ChapterTitle>
        <FuturePlansSection />
      </section>
    </div>
  );
};
