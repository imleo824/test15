import React from "react";
import { ReportSectionHeader, ReportSubmoduleHeader, ReportSubsectionHeader, ReportTableFrame } from "../../ReportSections";
import { PermissionStructureSection } from "./PermissionStructureSection";
import { SecurityUpgradeSection } from "./SecurityUpgradeSection";
import { TgGovernanceSection } from "./TgGovernanceSection";
import { SportsSpecialSection } from "./SportsSpecialSection";
import { SyndicateSpecialSection } from "./SyndicateSpecialSection";
import { SafetyTopLevelArchitecture } from "./SafetyTopLevelArchitecture";

const safetyDeltaRows = [
  {
    id: "01",
    tier: "L0 源头控制 · 权限模式",
    before: "一线随时可查敏感信息，离岗换手易残留",
    upgrade: "拆为「长期 / 临时 / 凭单」三档限时解锁",
    outcome: "单结权销、到期回收，消除越权查询隐患。",
  },
  {
    id: "02",
    tier: "L1 行为防线 · 敏感操作",
    before: "敏感字段散落各页，可批量导出且单人直改",
    upgrade: "全掩码收口 + 高频熔断 + 双人复核冷却",
    outcome: "阻断拖库复制与单点篡改，改卡改密人工零接触。",
  },
  {
    id: "03",
    tier: "L2 流转管控 · 工单治理",
    before: "线下群明文报单（单号跨年 9 条），跨部核对",
    upgrade: "关停多余群 20+ · 11 项高风险转线上工单",
    outcome: "源头减掉 15%–30% 无效咨询，100% 留痕可查。",
  },
];

export const SpecialProjectsSection: React.FC = () => {
  return (
    <div id="section-special-projects" className="report-chapter-content">
      {/* 5.1 体育 */}
      <section id="section-5.1" className="scroll-mt-6 report-module-stack">
        <ReportSectionHeader title="5.1 体育" />
        <SportsSpecialSection />
      </section>

      {/* 5.2 安全 */}
      <section id="section-5.2" className="scroll-mt-6 report-subsection-stack">
        <div className="report-module-stack">
          <ReportSectionHeader title="5.2 安全" />
          <SafetyTopLevelArchitecture />
        </div>

        <div className="report-module-stack">
          <ReportSubmoduleHeader title="L0–L2 安全防线变化对照" />
          <ReportTableFrame>
            <table className="report-standard-table report-standard-table--compact w-full text-left border-collapse min-w-[760px]">
              <thead>
                <tr>
                  <th className="w-[21%]">防线层级</th>
                  <th className="w-[24%]">改造前问题</th>
                  <th className="w-[27%]">升级举措</th>
                  <th className="w-[28%]">防护效果</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#e5e2da] tabular-nums">
                {safetyDeltaRows.map((row) => (
                  <tr key={row.id}>
                    <td className="font-semibold text-[#141413]">
                      <span className="text-[#1b3b82] mr-1.5">{row.id}</span>
                      {row.tier}
                    </td>
                    <td className="text-[#57534e]">{row.before}</td>
                    <td className="font-semibold text-[#1b3b82]">{row.upgrade}</td>
                    <td className="text-[#141413]">{row.outcome}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </ReportTableFrame>
        </div>

        {/* L0 源头控制 权限模式升级 */}
        <section id="section-5.2-l0" className="scroll-mt-6 report-module-stack">
          <ReportSubsectionHeader title="L0 源头控制 · 权限模式升级" />
          <PermissionStructureSection />
        </section>

        {/* L1 行为防线 敏感操作限制 */}
        <section id="section-5.2-l1" className="scroll-mt-6 report-module-stack">
          <ReportSubsectionHeader title="L1 行为防线 · 敏感操作限制" />
          <SecurityUpgradeSection />
        </section>

        {/* L2 流转管控 风控工单治理 */}
        <section id="section-5.2-l2" className="scroll-mt-6 report-module-stack">
          <ReportSubsectionHeader title="L2 流转管控 · 风控工单治理" />
          <TgGovernanceSection />
        </section>
      </section>

      {/* 5.3 团伙 */}
      <section id="section-5.3" className="scroll-mt-6 report-module-stack">
        <ReportSectionHeader title="5.3 团伙" />
        <SyndicateSpecialSection />
      </section>
    </div>
  );
};

export default SpecialProjectsSection;
