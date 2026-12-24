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
    <div className="report-section-stack pb-6">
      {/* 0.0 年度总结 */}
      <section id="section-0.0" className="report-chapter-block scroll-mt-18">
        <ChapterTitle
          lead={highlightNumbers(
            "年度目标：在提升[[信息安全]]的前提下，以[[更少人力、更低差错、更短耗时]]完成审核。围绕[[改考核、上系统、管安全]]三项工作，从「人力堆叠」转向「[[系统主导]]」：[[低风险直接出]]、[[高风险人复核]]、[[分层管控安全]]。"
          )}
        >
          <span className="text-[#1a365d] mr-2.5 tabular-nums font-sans">0.0</span>年度总结
        </ChapterTitle>
        <AnnualSummarySection />
      </section>

      {/* 1.0 组织升级 */}
      <section
        id="section-1.0"
        className="report-chapter-block scroll-mt-18 lg:min-h-[calc(100vh-76px)] lg:flex lg:flex-col lg:justify-between lg:gap-5 print:min-h-0"
      >
        <ChapterTitle
          className="pt-1 pb-0 shrink-0"
          lead={highlightNumbers(
            "[[清退外包、远程与低效]]（净减 [[159 人]]：外包 131、远程 19、低效 9），调整为[[按组考核]]质量和效率；系统识别风险程度，[[低风险直接出]]，高风险交由[[场地全职]]复核。"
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
            "针对人工管理难、差错高和尺度波动，今年[[从系统切入]]，完善流程并补充策略，[[提升系统出单比例]]，[[人力集中处理高危与疑难单]]。"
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
            "针对跨部门权限过宽、字段分散和线下流转风险，今年按[[四层架构]]梳理权限、字段与工单，[[L2/L3]] 已日常运行、[[L0/L1]] 按计划推进，[[减少高敏暴露与无痕流转]]。"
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
            "云盾与信息安全主干框架已建立，后续[[补齐短板]]、跟踪 [[AI 套利]]等新型手段，向「[[稳定期]]」推进。"
          )}
        >
          <span className="text-[#1a365d] mr-2.5 tabular-nums font-sans">5.0</span>后续计划
        </ChapterTitle>
        <FuturePlansSection />
      </section>
    </div>
  );
};
