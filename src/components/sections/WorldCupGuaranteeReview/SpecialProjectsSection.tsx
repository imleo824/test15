import React from "react";
import { ReportSectionHeader, ReportSubsectionHeader } from "../../ReportSections";
import { highlightNumbers } from "./utils";
import { SportsSpecialSection } from "./SportsSpecialSection";
import { SyndicateSpecialSection } from "./SyndicateSpecialSection";

export const SpecialProjectsSection: React.FC = () => {
  return (
    <section id="section-3.3" className="scroll-mt-6 report-subsection-stack">
      <div className="report-module-stack">
        <ReportSectionHeader title="3.3 云盾体系：专项升级" />
        <div className="report-thesis-rule">
          {highlightNumbers(
            "针对[[体育盘口]]与[[跨站团伙/代理打负]]两类高危风险，将一线排查工具、三轨识别与代理打负模型固化进云盾风控引擎。"
          )}
        </div>
      </div>

      {/* 3.3.1 体育 */}
      <section id="section-3.3.1" className="scroll-mt-6 report-subsection-stack">
        <SportsSpecialSection />
      </section>

      {/* 3.3.2 团伙 */}
      <section id="section-3.3.2" className="scroll-mt-6 report-module-stack">
        <ReportSubsectionHeader
          title="3.3.2 团伙专项：三轨识别与代理打负模型"
        />
        <SyndicateSpecialSection />
      </section>
    </section>
  );
};
