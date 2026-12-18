import React from "react";
import { ReportSubsectionHeader } from "../../ReportSections";
import { highlightNumbers } from "./utils";
import { AuditOverviewAmountAndEffort } from "./AuditOverviewAmountAndEffort";
import { AuditOverviewInterceptionType } from "./AuditOverviewInterceptionType";
import { AuditOverviewAgentInterception } from "./AuditOverviewAgentInterception";
import { AuditOverviewSportsInterception } from "./AuditOverviewSportsInterception";
import { AuditOverviewStudioInterception } from "./AuditOverviewStudioInterception";
import { AuditOverviewHighVipDetail } from "./AuditOverviewHighVipDetail";

export const AuditOverviewSection: React.FC = () => {
  return (
    <section id="section-2.2.3" className="scroll-mt-6 report-module-stack">
      <ReportSubsectionHeader
        title="2.2.3 云盾体系：人工审核"
        rightContent="高危人工承接 · 量降难升 · 风险分布拆解"
      />

      <div className="report-thesis-rule">
        {highlightNumbers(
          "风险高度集中：Q3 头部 3 站占全网拦截 [[58.87%]]，业务集中在[[代理与体育]]（代理佣金占代理拦截 [[65.17%]]，体育打水占体育拦截 [[83.44%]]）；系统分流后 12 月人工单量较 7 月峰值降 [[46.9%]]，留下的多为高危疑难单，专审均长控在 [[09:45]]。"
        )}
      </div>

      {/* 逻辑拆解导航：全局大盘 ➔ 两大主战场 ➔ 两类重点客群 */}
      <div className="border-t-[1.5px] border-t-[#141413] border-b border-b-[#e5e2da] bg-[#f3f1ec]/60 px-5 py-4 grid grid-cols-1 md:grid-cols-3 gap-4 text-[13px] tabular-nums">
        <div className="space-y-1">
          <div className="text-xs font-bold text-[#57534e]">01 全局大盘</div>
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-semibold text-[#141413]">
            <a href="#section-audit-amount-effort" className="hover:text-[#1b3b82] no-underline">01 拦截总额与耗时 ↘</a>
            <a href="#section-audit-interception-type" className="hover:text-[#1b3b82] no-underline">02 站点与类型分布 ↘</a>
          </div>
        </div>
        <div className="space-y-1 md:border-l md:border-[#dcd8ce] md:pl-5">
          <div className="text-xs font-bold text-[#1b3b82]">02 核心高发业务</div>
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-semibold text-[#141413]">
            <a href="#section-audit-sports-interception" className="hover:text-[#1b3b82] no-underline">03 体育拦截 ↘</a>
            <a href="#section-audit-agent-interception" className="hover:text-[#1b3b82] no-underline">04 代理拦截 ↘</a>
          </div>
        </div>
        <div className="space-y-1 md:border-l md:border-[#dcd8ce] md:pl-5">
          <div className="text-xs font-bold text-[#57534e]">03 重点高危客群</div>
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-semibold text-[#141413]">
            <a href="#section-audit-studio-interception" className="hover:text-[#1b3b82] no-underline">05 工作室拦截 ↘</a>
            <a href="#section-audit-high-vip-detail" className="hover:text-[#1b3b82] no-underline">06 高等级会员 ↘</a>
          </div>
        </div>
      </div>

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
