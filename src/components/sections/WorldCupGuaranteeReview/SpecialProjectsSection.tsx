import React from "react";
import { ReportSectionHeader, ReportSubsectionHeader, SectionTrail } from "../../ReportSections";
import { SubsectionBriefStrip } from "./ChapterStructuredIntro";
import { CLOUD_SHIELD_NODES, SPECIAL_PROJECT_NODES } from "./utils";
import { SportsSpecialSection } from "./SportsSpecialSection";
import { SyndicateSpecialSection } from "./SyndicateSpecialSection";
import { CloudShieldReportSection } from "./CloudShieldReportSection";

export const SpecialProjectsSection: React.FC = () => {
  return (
    <section id="section-2.6" className="scroll-mt-16 report-subsection-stack">
      <ReportSectionHeader
        title="2.6 云盾体系：重点专项"
        rightContent={<SectionTrail nodes={CLOUD_SHIELD_NODES} currentIndex={5} />}
      />

      <SubsectionBriefStrip
        problems={{
          summary: "体育盘口对打与跨站团伙隐蔽难判，同时审单时需在多模块反复查表汇总、个人尺度易偏离。",
          points: [
            { label: "体育与团伙难判", text: "滚球异动、跨站套利与换机伪装隐蔽，传统人工与单点规则难快速穿透。" },
            { label: "跨页查表低效不统一", text: "人工需反复切换多个后台页面汇总信息，耗时长且不同审核员定性标准难完全一致。" },
          ],
        }}
        strategies={{
          summary: "围绕「体育先 C 后 B」「团伙双轨识别」与「单账号云盾报告一屏定性」升级核心能力。",
          points: [
            { label: "体育与团伙双引擎", text: "固化先 C 后 B 体育排查链路及显性/隐形团伙双轨识别模型，整批拦截套利团伙。" },
            { label: "云盾报告标准定性", text: "输入账号直出多维风险报告，实现默认看一份报告即可定性，全员共用同一把尺。" },
          ],
        }}
        outcomes={{
          summary: "打通大额体育与跨站团伙拦截闭环，并依托云盾报告大幅收敛[[跨页查表耗时与人为标准偏差]]。",
          points: [
            { label: "体育与团伙成效", text: "体育打水占体育拦截 [[83.44%]]；26 Q4 工作室/全网团伙拦截约 [[3,920 万]]，典型单案阻断移分 [[86,000 元]]。" },
            { label: "审单提效与同标", text: "以单账号「云盾报告」取代多页人工汇总，[[风险判定仅看客观报告特征、与谁审无关]]。" },
          ],
        }}
      />

      <div className="report-subsection-stack">
        {/* 2.6.1 体育 */}
        <section id="section-2.6.1" className="scroll-mt-16 report-subsection-stack">
          <SportsSpecialSection />
        </section>

        {/* 2.6.2 团伙 */}
        <section id="section-2.6.2" className="scroll-mt-16 report-module-stack">
          <ReportSubsectionHeader
            title="2.6.2 团伙专项：显性与隐形双轨识别"
            rightContent={<SectionTrail nodes={SPECIAL_PROJECT_NODES} currentIndex={1} />}
          />
          <SyndicateSpecialSection />
        </section>

        {/* 2.6.3 云盾报告 */}
        <section id="section-2.6.3" className="scroll-mt-16 report-module-stack">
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
