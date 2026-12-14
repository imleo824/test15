import React from "react";
import { ReportSubsectionHeader } from "../../ReportSections";
import { highlightNumbers } from "./utils";
import { CloudShieldCoverageMatrix } from "./CloudShieldCoverageMatrix";

export const CloudShieldSystemDetails: React.FC = () => {

  return (
    <div className="report-subsection-stack">

      {/* 审核能力覆盖范围矩阵 */}
      <CloudShieldCoverageMatrix />

      {/* 规则保密防护：开放式 2×2 细线台账，避免连续卡片疲劳 */}
      <div className="report-module-stack">
        <ReportSubsectionHeader title="云盾体系 · 规则保密防护" />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-6 pt-1">
          {[
            {
              id: "01",
              title: "最小知晓与定期归档",
              desc: "规则、参数与权重执行[[“最小知晓范围”]]，禁止扩散并定期离线归档。",
            },
            {
              id: "02",
              title: "多环节分段受控",
              desc: "拆分为特征提取、规则校验、风险评分、动态路由四段受控，[[单环节不见全局]]。",
            },
            {
              id: "03",
              title: "上百特征每周调参",
              desc: "覆盖 100+ 特征与核心参数，结合实盘样本[[每周动态校准]]，防止规则固化。",
            },
            {
              id: "04",
              title: "定期复查与更新",
              desc: "针对新套利手法演进，通过[[样本回溯与命中率周检]]及时更新规则。",
            },
          ].map((item) => (
            <div
              key={item.id}
              className="border-t border-[#e5e2da] pt-4 pb-1 space-y-1.5"
            >
              <div className="text-[15.5px] font-bold text-[#141413] tabular-nums">
                <span className="text-[#1b3b82] font-semibold text-sm mr-2">{item.id}</span>
                {item.title}
              </div>
              <p className="text-sm text-[#292524] leading-[1.72]">
                {highlightNumbers(item.desc)}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};