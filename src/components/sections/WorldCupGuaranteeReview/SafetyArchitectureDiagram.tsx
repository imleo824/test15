import React from "react";
import { ReportSectionHeader } from "../../ReportSections";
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
    summary: "拆分为[[长期（专岗）、临时（限期回收）、凭单（单结权销）]]三档权限。",
  },
  {
    level: "L1",
    name: "行为防线",
    corePrinciple: "敏感操作限制",
    status: "可加强",
    summary: "敏感字段[[全掩码遮蔽]]；按岗限导出与高频熔断；改卡/改密走[[双人复核 + 提款冷却]]。",
  },
  {
    level: "L2",
    name: "流转管控",
    corePrinciple: "风控工单治理",
    status: "执行中",
    summary: "关停 20+ 非受控群聊，11 项高风险流转迁入后台工单并[[全程留痕]]。",
  },
  {
    level: "L3",
    name: "独立监督",
    corePrinciple: "专职角色巡检",
    status: "执行中",
    summary: "全量操作日志独立审计，日巡明文、红利、改参、登录及 IM 外发风险并[[追责挽损]]。",
  },
];

export const SafetyArchitectureDiagram: React.FC = () => {
  return (
    <div className="w-full report-module-stack">
      <ReportSectionHeader
        title="顶层架构：四道安全防线（L0 ➔ L3）"
        rightContent={
          <div className="flex flex-wrap items-center gap-3">
            <span>L0–L1 持续加固 · L2–L3 已入日常巡检</span>
            <a
              href="#section-5.2"
              className="font-medium text-[#1b3b82] hover:underline underline-offset-4 whitespace-nowrap"
            >
              5.2 详见 L0–L2 改造 ↗
            </a>
          </div>
        }
      />

      <div className="border-t-[1.5px] border-t-[#141413] border-b border-b-[#e5e2da] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 lg:divide-x divide-[#e5e2da]">
        {tiers.map((tier) => {
          const isActive = tier.status === "执行中";
          return (
            <div
              key={tier.level}
              className="py-5 sm:px-5 first:sm:pl-0 last:sm:pr-0 flex flex-col justify-between gap-3"
            >
              <div className="space-y-2.5">
                <div className="flex items-baseline justify-between gap-2 pb-2 border-b border-[#e5e2da]">
                  <div className="font-bold text-[#141413] text-[15.5px] tabular-nums">
                    <span className="text-[#78716c] font-semibold text-xs mr-1.5">
                      {tier.level}
                    </span>
                    {tier.name}
                  </div>
                  <span
                    className={`text-xs font-semibold shrink-0 ${
                      isActive ? "text-[#1b3b82]" : "text-[#9a3412]"
                    }`}
                  >
                    {tier.status}
                  </span>
                </div>

                <div className="text-[14.5px] font-bold text-[#141413]">
                  {tier.corePrinciple}
                </div>

                <p className="text-[13.5px] text-[#292524] leading-[1.72]">
                  {highlightNumbers(tier.summary)}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
