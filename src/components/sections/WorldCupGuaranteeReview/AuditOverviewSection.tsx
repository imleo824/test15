import React from "react";
import { SummaryBox } from "./utils";
import { AuditOverviewAmountAndEffort } from "./AuditOverviewAmountAndEffort";
import { AuditOverviewInterceptionType } from "./AuditOverviewInterceptionType";
import { AuditOverviewAgentInterception } from "./AuditOverviewAgentInterception";
import { AuditOverviewSportsInterception } from "./AuditOverviewSportsInterception";
import { AuditOverviewStudioInterception } from "./AuditOverviewStudioInterception";
import { AuditOverviewHighVipDetail } from "./AuditOverviewHighVipDetail";

export const AuditOverviewSection: React.FC = () => {
  return (
    <div className="report-chapter-content">
      <SummaryBox
        variant="chapter"
        lead="本章按[[季度全量、重点月份及年度累计]]三条口径拆解拦截盘面，各表统计周期与货币单位已做显式对齐。"
      >
        <div className="grid grid-cols-1 md:grid-cols-3 gap-x-6 gap-y-2 text-sm sm:text-[15.5px] text-slate-700 leading-relaxed pt-1">
          <div>
            <strong className="text-slate-950 font-semibold">Q3 全量盘面（2.1 / 2.2 / 2.4 / 2.6）：</strong>
            2.1 月度走势覆盖 4–9 月（单位：亿元），Q3 累计防范拦截 2.98E 与 2.2 分站点总计 29,765.92 万元同源对齐；2.4 体育拦截 13,870.01 万元占 Q3 总额 46.60%。
          </div>
          <div>
            <strong className="text-slate-950 font-semibold">工作室专项（2.5）：</strong>
            口径为 7–9 月工作室批量套利专项统计（单位：万元），期间合计拦截 4,504.27 万元，其中体育、真人、彩票三大批量占比 73.82%。
          </div>
          <div>
            <strong className="text-slate-950 font-semibold">代理全年累计（2.3）：</strong>
            口径为 1–9 月代理线月度拦截全量追踪（单位：万元），累计拦截 14,494.1 万元（其中 Q3 对应 5,854.86 万元），8 月受 MK 真人代理影响达年内峰值。
          </div>
        </div>
      </SummaryBox>

      {/* 2.1 拦截金额与处理时效 */}
      <AuditOverviewAmountAndEffort />

      {/* 2.2 拦截金额与类型占比 */}
      <AuditOverviewInterceptionType />

      {/* 2.3 代理拦截数据 */}
      <AuditOverviewAgentInterception />

      {/* 2.4 体育拦截数据 */}
      <AuditOverviewSportsInterception />

      {/* 2.5 工作室拦截明细 */}
      <AuditOverviewStudioInterception />

      {/* 2.6 高等级会员 */}
      <AuditOverviewHighVipDetail />
    </div>
  );
};

export default AuditOverviewSection;

