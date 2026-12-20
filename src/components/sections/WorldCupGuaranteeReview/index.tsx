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
        <ChapterTitle>
          <span className="text-[#1b3b82] mr-2.5 tabular-nums font-sans">0.0</span>年度总结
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
            "清退全部外包和远程人员，改为[[按组比拼质量和效率]]；常规单交给系统自动处理，[[现场全职集中审高危和疑难单]]。"
          )}
        >
          <span className="text-[#1b3b82] mr-2.5 tabular-nums font-sans">1.0</span>组织升级
        </ChapterTitle>
        <PersonnelDistribution />
      </section>

      {/* 2.0 会员云盾审核 */}
      <section id="section-2.0" className="report-chapter-block scroll-mt-18">
        <ChapterTitle
          lead={highlightNumbers(
            "单靠管人难根治差错和尺度波动，今年[[选择从系统切入]]，用统一规则承接大部分常规单，[[把人力释放给高危疑难单]]。"
          )}
        >
          <span className="text-[#1b3b82] mr-2.5 tabular-nums font-sans">2.0</span>会员云盾审核
        </ChapterTitle>
        <SystemAuditEvolutionSection />
      </section>

      {/* 3.0 代理云盾审核 */}
      <section id="section-3.0" className="report-chapter-block scroll-mt-18">
        <ChapterTitle
          lead={highlightNumbers(
            "已完成[[随机派单、线下审核数据全部线上化、自动审核 1.0 上线]]；接下来重点做自动佣金审核，整体按[[会员先行、代理并行打基础]]推进。"
          )}
        >
          <span className="text-[#1b3b82] mr-2.5 tabular-nums font-sans">3.0</span>代理云盾审核
        </ChapterTitle>
        <AgentCloudShieldSection />
      </section>

      {/* 4.0 安全合规 */}
      <section id="section-4.0" className="report-chapter-block scroll-mt-18">
        <ChapterTitle
          lead={highlightNumbers(
            "按「L0 源头权限 — L1 信息管理 — L2 工单流转 — L3 独立巡检」[[搭好四层防线]]（L2/L3 已日常运行，L0/L1 按计划推进），统一字段、收紧权限并减少群聊传图。"
          )}
        >
          <span className="text-[#1b3b82] mr-2.5 tabular-nums font-sans">4.0</span>安全合规
        </ChapterTitle>
        <SafetyComplianceSection />
      </section>

      {/* 5.0 后续计划 */}
      <section id="section-5.0" className="report-chapter-block scroll-mt-18">
        <ChapterTitle
          lead={highlightNumbers(
            "目前业务量在高位、拦截金额已回落；下一步重点推进三件事：[[稳步提高系统直出（65% ➔ 75%–80%）]]、[[补齐云盾 6 项短板]]、[[完成安全 6 项加固]]。"
          )}
        >
          <span className="text-[#1b3b82] mr-2.5 tabular-nums font-sans">5.0</span>后续计划
        </ChapterTitle>
        <FuturePlansSection />
      </section>
    </div>
  );
};
