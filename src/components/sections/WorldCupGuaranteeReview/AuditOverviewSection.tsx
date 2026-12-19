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
          summary: "系统接管前，人工要处理大量普通提款；同时风险主要集中在头部站点、体育、代理和工作室。",
          points: [
            { label: "普通单占人力", text: "7 月峰值人工审了 [[329.37 万]]笔，普通单占掉了骨干查套利的时间。" },
            { label: "风险很集中", text: "Q3 前 [[3]] 个站占全网拦截 [[58.87%]]，代理佣金([[66.90%]])和体育打水([[83.44%]])最多。" },
          ],
        }}
        strategies={{
          summary: "普通单交给系统直接过，全职团队专心看[[高危初审]]，按四大重点分别盯防。",
          points: [
            { label: "省下常规人力", text: "低风险单由系统先放行，[[全职集中精力细审高危单]]。" },
            { label: "按重点分开盯", text: "把头部站点、体育打水、代理佣金和工作室/V8+ 客群[[分开看清风险]]。" },
          ],
        }}
        outcomes={{
          summary: "人工初审单量比 7 月峰值少了 [[46.9%]]，留下来的高危单也能在 10 分钟左右细审完。",
          points: [
            { label: "单量明显减少", text: "12 月人工审单比 7 月峰值降了 [[46.9%]]（[[329.37 万 ➔ 175.00 万]]）。" },
            { label: "时长稳得住", text: "留下来的高危单专审均长稳在 [[09:45]]（26 Q4 季均 [[9.97 分]]）。" },
          ],
        }}
      />

      {/* 逻辑拆解导航：全局大盘 ➔ 核心高发业务 ➔ 重点高危客群 */}
      <div className="bg-[#efece4]/70 px-5 py-4.5 grid grid-cols-1 md:grid-cols-3 gap-4 lg:gap-6 text-[14.5px] tabular-nums">
        <div className="space-y-1.5">
          <div className="text-[13.5px] font-bold text-[#423e3a]">一 · 全局大盘</div>
          <div className="flex flex-wrap items-center gap-x-3.5 gap-y-1 font-semibold text-[#141413]">
            <a href="#section-audit-amount-effort" className="hover:text-[#1b3b82] no-underline">01 拦截总额与耗时 ↘</a>
            <a href="#section-audit-interception-type" className="hover:text-[#1b3b82] no-underline">02 站点与类型分布 ↘</a>
          </div>
        </div>
        <div className="space-y-1.5 md:border-l md:border-[#e5dfd4] md:pl-5">
          <div className="text-[13.5px] font-bold text-[#1b3b82]">二 · 核心高发业务</div>
          <div className="flex flex-wrap items-center gap-x-3.5 gap-y-1 font-semibold text-[#141413]">
            <a href="#section-audit-sports-interception" className="hover:text-[#1b3b82] no-underline">03 体育拦截 ↘</a>
            <a href="#section-audit-agent-interception" className="hover:text-[#1b3b82] no-underline">04 代理拦截 ↘</a>
          </div>
        </div>
        <div className="space-y-1.5 md:border-l md:border-[#e5dfd4] md:pl-5">
          <div className="text-[13.5px] font-bold text-[#423e3a]">三 · 重点高危客群</div>
          <div className="flex flex-wrap items-center gap-x-3.5 gap-y-1 font-semibold text-[#141413]">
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
