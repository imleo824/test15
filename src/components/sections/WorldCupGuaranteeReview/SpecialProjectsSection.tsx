import React from "react";
import { ReportSectionHeader, ReportSubsectionHeader, SectionTrail } from "../../ReportSections";
import { SectionNarrativeTriad } from "./ChapterStructuredIntro";
import { CLOUD_SHIELD_NODES, SPECIAL_PROJECT_NODES } from "./utils";
import { SportsSpecialSection } from "./SportsSpecialSection";
import { SyndicateSpecialSection } from "./SyndicateSpecialSection";

export const SpecialProjectsSection: React.FC = () => {
  return (
    <section id="section-2.6" className="scroll-mt-6 report-subsection-stack">
      <div className="report-module-stack">
        <ReportSectionHeader
          title="2.6 云盾体系：重点专项"
          rightContent={<SectionTrail nodes={CLOUD_SHIELD_NODES} currentIndex={5} />}
        />

        <SectionNarrativeTriad
          problems={{
            tag: "专业壁垒高 · 跨站隐蔽",
            summary: "体育盘口对打与跨站团伙/代理打负手法专业隐蔽，传统人工与单点规则难快速定性。",
            points: [
              { label: "体育盘口难判", text: "滚球异动、跨平台对打等需逐单比对赛程、赔率与盘口逻辑，核查慢。" },
              { label: "团伙跨站串通", text: "跨站工作室批量套利与代理打负佣金套现隐蔽性强，单一账号规则难穿透。" },
            ],
          }}
          strategies={{
            tag: "工具固化 · 双专模型",
            summary: "围绕「体育先 C 后 B」与「团伙三轨识别+代理打负模型」升级专项防线并固化进云盾。",
            points: [
              { label: "体育排查升级", text: "沉淀先 C 后 B 审核链路与盘口排查工具，固化赔率与异常盈利特征规则。" },
              { label: "团伙代理建模", text: "落地三轨同伙识别及代理打负模型，将佣金异常与关联线清退纳入代理云盾。" },
            ],
          }}
          outcomes={{
            tag: "拦截锁定 · 模型入引擎",
            summary: "成功阻断大额体育套利与代理虚高佣金套现，两项高危专项均已沉淀为云盾核心引擎。",
            points: [
              { label: "体育高发控险", text: "体育打水占体育拦截 [[83.44%]]，专项链路显著提升盘口异动识别精度与速度。" },
              { label: "团伙大案止损", text: "典型案例冻结代理线 B 约 [[90,000 元]]虚高佣金并阻断 [[+186,000 元]]套现。" },
            ],
          }}
        />
      </div>

      {/* 2.6.1 体育 */}
      <section id="section-2.6.1" className="scroll-mt-6 report-subsection-stack">
        <SportsSpecialSection />
      </section>

      {/* 2.6.2 团伙 */}
      <section id="section-2.6.2" className="scroll-mt-6 report-module-stack">
        <ReportSubsectionHeader
          title="2.6.2 团伙专项：三轨识别与代理打负模型"
          rightContent={<SectionTrail nodes={SPECIAL_PROJECT_NODES} currentIndex={1} />}
        />
        <SyndicateSpecialSection />
      </section>
    </section>
  );
};
