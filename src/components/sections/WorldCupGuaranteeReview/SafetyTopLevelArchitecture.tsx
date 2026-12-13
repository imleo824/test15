import React from "react";
import { ReportSubsectionHeader } from "../../ReportSections";

const systemDefenses = [
  {
    id: "01",
    tier: "L0 源头",
    title: "权限模式升级",
    lines: ["长期 · 临时 · 凭单三档拆权", "单结权销 · 到期自动回收"],
  },
  {
    id: "02",
    tier: "L1 自动熔断",
    title: "系统自动预警",
    accent: true,
    lines: ["敏感操作：回显 · 调阅 · 复制导出", "高危操作：改参 · 红利 · 登录 · IM外发"],
  },
  {
    id: "03",
    tier: "L2 流转",
    title: "流程线上升级",
    lines: ["关停多余线下群 20+", "11 项高风险入单 · 双人复核"],
  },
];

export const SafetyTopLevelArchitecture: React.FC = () => {
  return (
    <div className="report-module-stack">
      <ReportSubsectionHeader title="顶层架构：系统防线 + 专人复核" />

      <div className="space-y-8 pt-1">
        {/* 第一层：三大系统前置防线 */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {systemDefenses.map((def) => (
            <div key={def.id} className="bg-[#f3f1ec] p-5 sm:p-6 space-y-2.5">
              <div className="flex items-baseline justify-between gap-2">
                <div className="text-[15.5px] font-semibold text-[#141413] tabular-nums">
                  <span className="text-[#78716c] font-medium text-sm mr-1.5">{def.id}</span>
                  {def.title}
                </div>
                <span className={`text-[13px] ${def.accent ? "font-semibold text-[#1b3b82]" : "text-[#57534e]"}`}>
                  {def.tier}
                </span>
              </div>
              <div className="space-y-1 text-sm text-[#292524] leading-relaxed">
                {def.lines.map((line) => (
                  <div key={line}>{line}</div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* 第二层：专职人员复核防线 */}
        <div className="bg-[#f3f1ec]/65 p-5 sm:p-6 space-y-4">
          <div className="text-[15.5px] font-semibold text-[#141413]">
            <span className="text-[#1b3b82] mr-2">最后一道防线 · 人</span>
            专职内控复核
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-10">
            <div className="space-y-1">
              <div className="text-[15px] font-semibold text-[#141413]">敏感组</div>
              <div className="text-sm text-[#57534e] leading-relaxed">明文回显 · 红利 · 改参 · 登录 · 导出日清核查</div>
            </div>

            <div className="space-y-1">
              <div className="text-[15px] font-semibold text-[#141413]">稽查组</div>
              <div className="text-sm text-[#57534e] leading-relaxed">VM/IM 监控 · 忠诚度测试 · 外部钓鱼排查</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
