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
          summary: "[[体育滚球打水与跨站隐形团伙]]具有极强隐蔽性与伪装特征，常规规则难以覆盖，而人工在多页面间切换核查[[耗时较长且判断尺度易偏差]]。",
          points: [
            { label: "体育和团伙难发现", text: "滚球抢投、跨站对打和换设备伪装隐蔽性强，[[常规规则难以覆盖]]。" },
            { label: "跨页核查耗时", text: "审核员需在多个页面间切换汇总信息，[[耗时较长且主观差异明显]]。" },
          ],
        }}
        strategies={{
          summary: "集中推进三项专项改造：「[[体育先 C 后 B 联动反制]]」、「[[显性 + 隐形团伙批次核查]]」及「[[一页云盾报告替代多页查表]]」以统一尺度。",
          points: [
            { label: "补齐体育和团伙规则", text: "先拦截体育明显异动，再识别显性和隐蔽关联团伙，[[按批次核查处置]]。" },
            { label: "一页报告统一标准", text: "输入账号生成统一分析视图，以[[同一报告为依据]]，减少主观偏差。" },
          ],
        }}
        outcomes={{
          summary: "打水占体育拦截 [[83.44%]]、Q4 团伙拦截 [[3,920 万]]且误伤低于 [[0.08%]]，[[一页云盾报告]]同步落地并显著缩短查表耗时、统一审核口径。",
          points: [
            { label: "拦截结果明确", text: "打水占体育拦截 [[83.44%]]；Q4 团伙拦截 [[3,920 万]]，综合误伤率低于 [[0.08%]]。" },
            { label: "核查提效且口径统一", text: "一页报告替代多页汇总，以客观数据为准，[[减少因人而异]]。" },
          ],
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
