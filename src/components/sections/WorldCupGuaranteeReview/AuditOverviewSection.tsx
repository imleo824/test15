import React from "react";
import { ReportSectionHeader, SectionTrail } from "../../ReportSections";
import { SubsectionBriefStrip } from "./ChapterStructuredIntro";
import { CLOUD_SHIELD_NODES } from "./utils";
import { AuditOverviewAmountAndEffort } from "./AuditOverviewAmountAndEffort";
import { AuditOverviewInterceptionType } from "./AuditOverviewInterceptionType";
import { AuditOverviewHighVipDetail } from "./AuditOverviewHighVipDetail";
import { QUALITY_METRICS } from "./reportMetrics";

export const AuditOverviewSection: React.FC = () => {
  return (
    <section id="section-2.4" className="scroll-mt-18 report-module-stack">
      <ReportSectionHeader
        title="2.4 人工初审"
        rightContent={<SectionTrail nodes={CLOUD_SHIELD_NODES} currentIndex={3} />}
      />

      <SubsectionBriefStrip
        problems={{
          summary: "审核尺度依赖个人经验、操作习惯各异，缺少[[统一必经审核步骤]]，易跳步漏查推高[[人工质检订单率]]。",
          points: [],
        }}
        strategies={{
          summary: "通过[[云盾报告]]固化[[必经审核流程]]，并配套[[末位淘汰]]与[[出款前复审]]防线。",
          points: [],
        }}
        outcomes={{
          summary: `禁用、上标、备注、扣款等高频工具及[[云盾报告 1.0 独立查询已上线]]，审单免去多模块反复切换，同步推行标准化核查清单与末位淘汰，推动人工质检订单率由 ${QUALITY_METRICS.manualRateQ1.toFixed(3)}% 降至 [[${QUALITY_METRICS.manualRateQ4.toFixed(3)}%]]。`,
          note: "注：后续仍需[[持续末位淘汰]]、[[出款前复审试运营]]与[[统一人工审核流程]]，进一步压降[[人工质检订单率]]。",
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
