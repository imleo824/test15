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
          summary: "体育打水和跨站团伙隐藏深，靠人工切换多个页面查表也[[容易判断不一致]]。",
          points: [
            { label: "体育和团伙难发现", text: "滚球抢投、跨站对打和换设备伪装很隐蔽，普通规则很难看出来。" },
            { label: "切页面查表慢", text: "审核员要来回切换多个页面拼信息，耗时长，每个人的判断标准也不一样。" },
          ],
        }}
        strategies={{
          summary: "重点做了三件事：「体育先 C 后 B」、「显性+隐形团伙识别」和[[「一页云盾报告」]]。",
          points: [
            { label: "补齐体育和团伙规则", text: "先拦体育明显异动，再识别明面和隐蔽关联团伙，发现一组整批处理。" },
            { label: "一页报告统一标准", text: "输入账号直接出完整分析，大家默认看同一份报告判断，减少主观偏差。" },
          ],
        }}
        outcomes={{
          summary: "大额体育和团伙有了成套查法，云盾报告也[[减少查表时间和判断偏差]]。",
          points: [
            { label: "拦截有结果", text: "打水占体育拦截 [[83.44%]]；Q4 团伙拦截 [[3,920 万]]，综合误伤率低于 [[0.08%]]。" },
            { label: "审单更省时统一", text: "一页报告替代多页拼凑，[[主要看客观数据，减少因人而异]]。" },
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
            title="2.6.3 云盾报告：输账号一页看清风险"
            rightContent={<SectionTrail nodes={SPECIAL_PROJECT_NODES} currentIndex={2} />}
          />
          <CloudShieldReportSection />
        </section>
      </div>
    </section>
  );
};
