import React from "react";
import { ReportSectionHeader, ReportSubsectionHeader, SectionTrail } from "../../ReportSections";
import { SubsectionBriefStrip } from "./ChapterStructuredIntro";
import { CLOUD_SHIELD_NODES, SPECIAL_PROJECT_NODES } from "./utils";
import { SportsSpecialSection } from "./SportsSpecialSection";
import { SyndicateSpecialSection } from "./SyndicateSpecialSection";
import { CloudShieldReportSection } from "./CloudShieldReportSection";

export const SpecialProjectsSection: React.FC = () => {
  return (
    <section id="section-2.6" className="scroll-mt-18 report-module-stack">
      <ReportSectionHeader
        title="2.6 云盾体系：重点专项"
        rightContent={<SectionTrail nodes={CLOUD_SHIELD_NODES} currentIndex={5} />}
      />

      <SubsectionBriefStrip
        problems={{
          summary: "[[体育滚球打水与跨站隐形团伙]]隐蔽性强，常规规则难以覆盖；同时人工需在多页面间切换汇总，[[耗时较长且判断尺度易偏差]]。",
          points: [],
        }}
        strategies={{
          summary: "集中推进三项专项改造：「[[体育先 C 后 B 联动反制]]」、「[[显性 + 隐形团伙批次核查]]」及「[[一页云盾报告替代多页查表]]」以统一尺度。",
          points: [],
        }}
        outcomes={{
          summary: "打水占体育拦截 [[83.44%]]、Q4 团伙拦截 [[3,920 万]]且误伤低于 [[0.08%]]；[[一页云盾报告]]同步落地，显著缩短查表耗时并统一审核口径。",
          points: [],
        }}
      />

      <div className="report-subsection-stack">
        {/* 2.6.1 体育 */}
        <section id="section-2.6.1" className="scroll-mt-18 report-subsection-stack">
          <SportsSpecialSection />
        </section>

        {/* 2.6.2 团伙 */}
        <section id="section-2.6.2" className="scroll-mt-18 report-module-stack">
          <ReportSubsectionHeader
            title="2.6.2 团伙专项：显性与隐形两类识别"
            rightContent={<SectionTrail nodes={SPECIAL_PROJECT_NODES} currentIndex={1} />}
          />
          <SyndicateSpecialSection />
        </section>

        {/* 2.6.3 云盾报告 */}
        <section id="section-2.6.3" className="scroll-mt-18 report-module-stack">
          <ReportSubsectionHeader
            title="2.6.3 云盾报告：单页汇总账号风险信息"
            rightContent={<SectionTrail nodes={SPECIAL_PROJECT_NODES} currentIndex={2} />}
          />
          <CloudShieldReportSection />
        </section>
      </div>
    </section>
  );
};
