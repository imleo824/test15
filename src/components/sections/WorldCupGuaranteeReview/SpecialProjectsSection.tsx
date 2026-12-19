import React from "react";
import { ReportSectionHeader, ReportSubsectionHeader, SectionTrail } from "../../ReportSections";
import { SubsectionBriefStrip } from "./ChapterStructuredIntro";
import { CLOUD_SHIELD_NODES, SPECIAL_PROJECT_NODES } from "./utils";
import { SportsSpecialSection } from "./SportsSpecialSection";
import { SyndicateSpecialSection } from "./SyndicateSpecialSection";
import { CloudShieldReportSection } from "./CloudShieldReportSection";

export const SpecialProjectsSection: React.FC = () => {
  return (
    <section id="section-2.6" className="scroll-mt-18 report-subsection-stack">
      <ReportSectionHeader
        title="2.6 云盾体系：重点专项"
        rightContent={<SectionTrail nodes={CLOUD_SHIELD_NODES} currentIndex={5} />}
      />

      <SubsectionBriefStrip
        problems={{
          summary: "体育打水与跨站团伙隐蔽难判，多模块反复查表亦导致[[个人尺度偏离]]。",
          points: [
            { label: "体育与团伙难判", text: "滚球异动、跨站套利与换机伪装隐蔽，传统规则难快速穿透。" },
            { label: "跨页查表低效", text: "人工需切换多页面汇总信息，耗时长且审核定性标准难以统一。" },
          ],
        }}
        strategies={{
          summary: "落地「体育先 C 后 B」「团伙双轨识别」与[[「云盾报告一屏定性」]]三大能力。",
          points: [
            { label: "体育团伙双引擎", text: "固化先 C 后 B 体育排查及显性/隐形团伙双轨模型，整批拦截套利。" },
            { label: "云盾报告同标", text: "输账号直出多维报告，默认看一份报告即可定性，全员共用同一把尺。" },
          ],
        }}
        outcomes={{
          summary: "打通大额体育与团伙拦截闭环，并借云盾报告收敛[[查表耗时与人为偏差]]。",
          points: [
            { label: "体育团伙成效", text: "打水占体育 [[83.44%]]；Q4 团伙拦 [[3,920 万]]，单案阻移分 [[86,000 元]]。" },
            { label: "审单提效同标", text: "单页云盾报告取代多页拼凑，[[判定仅看客观报告、与谁审无关]]。" },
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
            title="2.6.2 团伙专项：显性与隐形双轨识别"
            rightContent={<SectionTrail nodes={SPECIAL_PROJECT_NODES} currentIndex={1} />}
          />
          <SyndicateSpecialSection />
        </section>

        {/* 2.6.3 云盾报告 */}
        <section id="section-2.6.3" className="scroll-mt-18 report-module-stack">
          <ReportSubsectionHeader
            title="2.6.3 云盾报告：单账号一键多维定性"
            rightContent={<SectionTrail nodes={SPECIAL_PROJECT_NODES} currentIndex={2} />}
          />
          <CloudShieldReportSection />
        </section>
      </div>
    </section>
  );
};
