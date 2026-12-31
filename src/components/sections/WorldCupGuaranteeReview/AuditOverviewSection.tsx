import React from "react";
import { ReportSectionHeader, SectionTrail } from "../../ReportSections";
import { SubsectionBriefStrip } from "./ChapterStructuredIntro";
import { CLOUD_SHIELD_NODES } from "./utils";
import { AuditOverviewAmountAndEffort } from "./AuditOverviewAmountAndEffort";
import { AuditOverviewInterceptionType } from "./AuditOverviewInterceptionType";
import { AuditOverviewHighVipDetail } from "./AuditOverviewHighVipDetail";

export const AuditOverviewSection: React.FC = () => {
  return (
    <section id="section-2.4" className="scroll-mt-18 report-module-stack">
      <ReportSectionHeader
        title="2.4 人工初审"
        rightContent={<SectionTrail nodes={CLOUD_SHIELD_NODES} currentIndex={3} />}
      />

      <SubsectionBriefStrip
        problems={{
          summary: "审核尺度依赖个人经验、操作习惯各异，缺少[[统一必经审核步骤]]，易跳步漏查推高[[人工差错率]]。",
          points: [],
        }}
        strategies={{
          summary: "通过「[[云盾报告]]」固化[[必经审核流程]]，并配套[[末位淘汰]]与[[出款前复审]]防线。",
          points: [],
        }}
        outcomes={{
          summary: "主要优化[[提质与降本增效]]：禁用、上标、备注、扣款与通用查询等工具及[[云盾报告 1.0 已上线]]，减少人工跳步漏查与反复切页耗时。",
          points: [],
        }}
      />

      <div className="report-subsection-stack">
        {/* 01 拦截金额与处理时长 */}
        <AuditOverviewAmountAndEffort />

        {/* 02 拦截金额与类型占比 */}
        <AuditOverviewInterceptionType />

        {/* 03 高等级会员 */}
        <AuditOverviewHighVipDetail />
      </div>
    </section>
  );
};
