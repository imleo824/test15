import React from "react";
import { ReportSectionHeader, ReportSubsectionHeader, SectionTrail } from "../../ReportSections";
import { SubsectionBriefStrip } from "./ChapterStructuredIntro";
import { CLOUD_SHIELD_NODES, SPECIAL_PROJECT_NODES } from "./utils";
import { SportsSpecialSection } from "./SportsSpecialSection";
import { SyndicateSpecialSection } from "./SyndicateSpecialSection";

export const SpecialProjectsSection: React.FC = () => {
  return (
    <section id="section-2.6" className="scroll-mt-16 report-subsection-stack">
      <ReportSectionHeader
        title="2.6 云盾体系：重点专项"
        rightContent={<SectionTrail nodes={CLOUD_SHIELD_NODES} currentIndex={5} />}
      />

      <SubsectionBriefStrip
        problems={{
          summary: "体育盘口对打与跨站团伙作弊手法专业隐蔽，传统人工与单点规则难快速定性。",
          points: [
            { label: "体育盘口难判", text: "滚球异动、跨平台对打等需逐单比对赛程、赔率与盘口逻辑，核查慢。" },
            { label: "团伙跨站串通", text: "跨站工作室借助硬件关联与换机伪装批量套利，单一账号规则难穿透。" },
          ],
        }}
        strategies={{
          summary: "围绕「体育先 C 后 B」与「团伙双轨识别」升级专项防线并固化进云盾。",
          points: [
            { label: "体育排查升级", text: "沉淀先 C 后 B 审核链路与盘口排查工具，固化赔率与异常盈利特征规则。" },
            { label: "团伙双轨建模", text: "落地显性硬关联跨站串查与隐形同手法聚类双轨模型，实现全网团伙整批拦截。" },
          ],
        }}
        outcomes={{
          summary: "成功阻断大额体育套利与跨站团伙作弊，两项高危专项均已沉淀为云盾核心引擎。",
          points: [
            { label: "体育高发控险", text: "体育打水占体育拦截 [[83.44%]]，专项链路显著提升盘口异动识别精度与速度。" },
            { label: "团伙整批阻断", text: "26 Q4 全网团伙累计拦截约 [[3,920 万]]，隐形同手法典型案例单案阻断移分 [[86,000 元]]。" },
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
      </div>
    </section>
  );
};
