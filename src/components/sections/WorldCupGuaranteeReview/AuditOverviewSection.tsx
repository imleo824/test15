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
          summary: "人工初审的核心痛点在于[[标准不统一、水平参差不齐，流程也不尽相同]]。",
          points: [
            { label: "尺度依赖个人", text: "同一笔单由不同人审核，查法、依据和判断结论差距大，[[出错率明显高于系统]]。" },
            { label: "流程各行其是", text: "缺少统一必经的审核步骤，容易出现跳步、漏查或凭经验草率放行。" },
          ],
        }}
        strategies={{
          summary: "核心抓两件事：[[提供标准化工具]]，并[[重构一套约束任何人的必经标准流程]]。",
          points: [
            { label: "提供标准化工具", text: "把多处零散核查整合为统一工具，减少跨页查表和个人主观判断。" },
            { label: "重构必经流程", text: "建立统一的审核步骤，要求[[任何审核人员都必须按步走完]]，不得绕过。" },
          ],
        }}
        outcomes={{
          summary: "[[标准化工具已取得较大突破]]；但流程强制必经[[目前仅部分环节做到，尚未 100%]]。",
          points: [
            { label: "工具突破明显", text: "[[禁用、上标、备注、扣款、通用查询工具]]等已有明显突破，减少跨页拼凑、统一处置依据。" },
            { label: "接下来核心", text: "强制必经流程尚未覆盖 [[100%]] 环节，[[补齐剩余环节硬约束是下一阶段重点]]。" },
          ],
        }}
      />

      <div className="report-chapter-content">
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
