import React from "react";
import { ReportSectionHeader, SectionTrail } from "../../ReportSections";
import { SubsectionBriefStrip } from "./ChapterStructuredIntro";
import { CLOUD_SHIELD_NODES } from "./utils";
import { AuditOverviewAmountAndEffort } from "./AuditOverviewAmountAndEffort";
import { AuditOverviewInterceptionType } from "./AuditOverviewInterceptionType";
import { AuditOverviewAgentInterception } from "./AuditOverviewAgentInterception";
import { AuditOverviewSportsInterception } from "./AuditOverviewSportsInterception";
import { AuditOverviewStudioInterception } from "./AuditOverviewStudioInterception";
import { AuditOverviewHighVipDetail } from "./AuditOverviewHighVipDetail";

export const AuditOverviewSection: React.FC = () => {
  return (
    <section id="section-2.4" className="scroll-mt-18 report-module-stack">
      <ReportSectionHeader
        title="2.4 云盾体系：人工初审"
        rightContent={<SectionTrail nodes={CLOUD_SHIELD_NODES} currentIndex={3} />}
      />

      <SubsectionBriefStrip
        problems={{
          summary: "人工初审长期存在[[标准尺度依赖个人]]、[[水平参差不齐]]的问题，且缺少统一必经审核步骤，容易跳步漏查并导致人工差错率高于系统。",
          points: [],
        }}
        strategies={{
          summary: "围绕「[[统一工具 + 强制流程]]」推进：将零散核查整合为[[标准化查询与操作工具]]，并建立全员按步执行、[[不得绕过的统一必经流程]]。",
          points: [],
        }}
        outcomes={{
          summary: "禁用、上标、备注、扣款及通用查询等[[标准化工具已上线]]，统一了查表依据；必经流程已覆盖部分环节，补齐 [[100%]] 为下阶段重点。",
          points: [],
        }}
      />

      <div className="report-subsection-stack">
        {/* 01 拦截金额与处理时效 */}
        <AuditOverviewAmountAndEffort />

        {/* 02 拦截金额与类型占比 */}
        <AuditOverviewInterceptionType />

        {/* 03 体育拦截数据 */}
        <AuditOverviewSportsInterception />

        {/* 04 代理拦截数据 */}
        <AuditOverviewAgentInterception />

        {/* 05 工作室拦截明细 */}
        <AuditOverviewStudioInterception />

        {/* 06 高等级会员 */}
        <AuditOverviewHighVipDetail />
      </div>
    </section>
  );
};
