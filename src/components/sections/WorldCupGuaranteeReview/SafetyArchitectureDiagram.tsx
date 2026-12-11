import React from "react";
import { ReportSubmoduleHeader, ReportTableFrame } from "../../ReportSections";
import { highlightNumbers } from "./utils";

interface ArchTier {
  level: string;
  name: string;
  corePrinciple: string;
  status: "执行中" | "可加强";
  summary: string;
}

const tiers: ArchTier[] = [
  {
    level: "L0",
    name: "源头控制",
    corePrinciple: "权限模式升级",
    status: "可加强",
    summary: "拆分为[[长期（少数核心专岗）、临时（限期审批自动回收）、凭单（单结权销）]]三档权限。",
  },
  {
    level: "L1",
    name: "行为防线",
    corePrinciple: "敏感操作限制",
    status: "可加强",
    summary: "敏感字段[[全掩码收口]]；按工种控制导出与高频调阅熔断；改卡/改密实行[[双人复核 + 提款冷却]]。",
  },
  {
    level: "L2",
    name: "流转管控",
    corePrinciple: "风控工单治理",
    status: "执行中",
    summary: "关停 20+ 线下非受控群聊，11 项高风险流转全部迁入后台工单并实现[[全程线上留痕]]。",
  },
  {
    level: "L3",
    name: "独立监督",
    corePrinciple: "专职角色巡检",
    status: "执行中",
    summary: "全量操作日志独立审计，每日核查明文回显、红利、改参、登录及 IM 外发风险并[[追责止损]]。",
  },
];

export const SafetyArchitectureDiagram: React.FC = () => {
  return (
    <div className="w-full report-module-stack">
      <ReportSubmoduleHeader
        title="四道安全防线总览（L0 ➔ L3）"
        rightContent={<span>L0–L2 专项改造见 5.2 · L3 巡检见下文</span>}
      />

      <ReportTableFrame>
        <table className="report-standard-table safety-architecture-table w-full text-left border-collapse min-w-[680px]">
          <thead>
            <tr>
              <th className="w-[14%]">防线层级</th>
              <th className="w-[18%]">核心定位</th>
              <th className="w-[56%]">防线职责与控制要点</th>
              <th className="w-[12%]">运行状态</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#e5e2da] text-sm sm:text-base">
            {tiers.map((tier) => {
              const isActive = tier.status === "执行中";
              return (
                <tr key={tier.level}>
                  <td className="font-bold text-[#141413] tabular-nums whitespace-nowrap">
                    <span className={isActive ? "text-[#1b3b82] mr-2" : "text-[#57534e] mr-2"}>
                      {tier.level}
                    </span>
                    {tier.name}
                  </td>
                  <td className="font-semibold text-[#141413] whitespace-nowrap">
                    {tier.corePrinciple}
                  </td>
                  <td className="text-[#292524] leading-relaxed">
                    {highlightNumbers(tier.summary)}
                  </td>
                  <td className="whitespace-nowrap">
                    <span className={isActive ? "text-[#1b3b82] font-semibold" : "text-[#57534e] font-medium"}>
                      {tier.status}
                    </span>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </ReportTableFrame>
    </div>
  );
};
