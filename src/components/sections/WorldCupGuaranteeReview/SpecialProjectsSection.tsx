import React from "react";
import { ReportSectionHeader } from "../../ReportSections";
import { SportsSpecialSection } from "./SportsSpecialSection";
import { SyndicateSpecialSection } from "./SyndicateSpecialSection";

export const SpecialProjectsSection: React.FC = () => {
  return (
    <div id="section-special-projects" className="report-chapter-content">
      {/* 5.1 体育 */}
      <section id="section-5.1" className="scroll-mt-6 report-subsection-stack">
        <SportsSpecialSection />
      </section>

      {/* 5.2 团伙 */}
      <section id="section-5.2" className="scroll-mt-6 report-module-stack">
        <ReportSectionHeader
          title="5.2 团伙专项：三轨识别与代理打负模型"
        />
        <SyndicateSpecialSection />
      </section>
    </div>
  );
};
