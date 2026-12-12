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
      <ReportSubsectionHeader
        title="顶层架构：系统防线 + 专人兜底"
        rightContent={<span>系统规则先防 · 流程线上锁死 · 专职人力兜底</span>}
      />

      <div className="border-t-[1.5px] border-t-[#141413] border-b border-b-[#cfcbc2] pt-4 pb-4 space-y-4">
        {/* 第一层：三大系统前置防线 */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-x-8 gap-y-4">
          {systemDefenses.map((def) => (
            <div key={def.id} className="space-y-1.5">
              <div
                className={`border-t pt-2 flex items-baseline justify-between gap-2 ${
                  def.accent ? "border-t-[#1b3b82]" : "border-t-[#cfcbc2]"
                }`}
              >
                <div className="text-[15px] font-semibold text-[#141413] tabular-nums">
                  <span className="text-[#1b3b82] mr-1.5">{def.id}</span>
                  {def.title}
                </div>
                <span className={`text-[13px] ${def.accent ? "font-semibold text-[#1b3b82]" : "text-[#57534e]"}`}>
                  {def.tier}
                </span>
              </div>
              <div className="space-y-0.5 text-sm text-[#292524]">
                {def.lines.map((line) => (
                  <div key={line}>{line}</div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* 第二层：专职人力兜底基座 */}
        <div className="border-t border-[#141413] pt-3.5 space-y-2.5">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <div className="text-[15px] font-semibold text-[#141413]">
              <span className="text-[#1b3b82] mr-2">最底层基座 · 人</span>
              专职人力兜底防线
            </div>
            <span className="text-[13px] text-[#57534e]">
              接管异常告警 · 主动排雷与追责止损
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-2.5 pt-0.5">
            <div className="flex items-baseline justify-between gap-4 border-t border-[#e5e2da] pt-2">
              <div>
                <div className="text-[15px] font-semibold text-[#141413]">敏感组</div>
                <div className="text-sm text-[#57534e]">明文回显 · 红利 · 改参 · 登录 · 导出日清核查</div>
              </div>
              <span className="text-[13px] font-semibold text-[#1b3b82] shrink-0">预警核查 · 日常巡检</span>
            </div>

            <div className="flex items-baseline justify-between gap-4 border-t border-[#e5e2da] pt-2">
              <div>
                <div className="text-[15px] font-semibold text-[#141413]">稽查组</div>
                <div className="text-sm text-[#57534e]">VM/IM 监控 · 忠诚度测试 · 外部钓鱼排查</div>
              </div>
              <span className="text-[13px] font-semibold text-[#1b3b82] shrink-0">主动排雷 · 追责止损</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
