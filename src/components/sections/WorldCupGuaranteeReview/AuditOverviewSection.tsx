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
          summary: "系统分流前人工需承担海量常规提款，且头部站点、体育、代理与工作室[[风险高度集中]]。",
          points: [
            { label: "人力低效消耗", text: "7 月峰值人工审单达 [[329.37 万]]笔，常规单挤压骨干排查隐蔽套利的精力。" },
            { label: "风险头部集中", text: "Q3 头部 [[3 站]]占全网拦截 [[58.87%]]，代理佣金([[66.90%]])与体育打水([[83.44%]])突出。" },
          ],
        }}
        strategies={{
          summary: "常规单交由系统直出后，全职团队集中精力承接[[高危初审]]并按四大战场精细拆解拦截。",
          points: [
            { label: "剥离常规减负", text: "系统接管后人工不再耗在低风险单，[[全职聚焦高危疑难单精审]]。" },
            { label: "分客群靶向盯防", text: "锁定头部站点、体育打水、代理佣金及工作室/V8+ 重点客群[[逐项拆解控险]]。" },
          ],
        }}
        outcomes={{
          summary: "人工初审单量较 7 月峰值回落 [[46.9%]]，留存高难度订单在专审时长可控的前提下实现精准拦截。",
          points: [
            { label: "人工负荷骤降", text: "12 月人工审单量较 7 月峰值下降 [[46.9%]]（[[329.37 万 ➔ 175.00 万]]）。" },
            { label: "精审稳控时效", text: "留存的高危疑难单专审均长稳控在 [[09:45]]（26 Q4 季均 [[9.97 分]]）。" },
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
