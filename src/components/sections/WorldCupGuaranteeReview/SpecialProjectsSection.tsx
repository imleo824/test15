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
        title="2.6 重点专项"
        rightContent={<SectionTrail nodes={CLOUD_SHIELD_NODES} currentIndex={5} />}
      />

      <div className="report-subsection-stack">
        {/* 2.6.1 体育 */}
        <section id="section-2.6.1" className="scroll-mt-18 report-subsection-stack">
          <SportsSpecialSection />
        </section>

        {/* 2.6.2 团伙 */}
        <section id="section-2.6.2" className="scroll-mt-18 report-module-stack">
          <ReportSubsectionHeader
            title="2.6.2 团伙专项"
            rightContent={<SectionTrail nodes={SPECIAL_PROJECT_NODES} currentIndex={1} />}
          />
          <SubsectionBriefStrip
            problems={{
              summary: "团伙跨站作案隐蔽性强，部分工作室隔离设备、IP 与收款特征，[[仅靠单账号或硬关联难以识别]]。",
              points: [],
            }}
            strategies={{
              summary: "",
              pointsLayout: "rows",
              points: [
                {
                  code: "01",
                  label: "显性关联",
                  text: "打通跨站 [[A 系 + B 系关联数据]]，解决设备、IP、银行卡、USDT 地址等显性关联识别问题。",
                },
                {
                  code: "02",
                  label: "隐形关联",
                  text: "引入[[隐形关联策略]]，依托 A 系 + B 系大数据进行及时分析，锁定表面零关联的[[潜在同伙账号]]。",
                },
              ],
            }}
            outcomes={{
              summary: "形成「[[显性串查 + 隐形归类]]」双线核查。",
              points: [],
            }}
          />
          <SyndicateSpecialSection />
        </section>

        {/* 2.6.3 云盾报告 */}
        <section id="section-2.6.3" className="scroll-mt-18 report-module-stack">
          <ReportSubsectionHeader
            title="2.6.3 云盾报告"
            rightContent={<SectionTrail nodes={SPECIAL_PROJECT_NODES} currentIndex={2} />}
          />
          <CloudShieldReportSection
            introBrief={
              <SubsectionBriefStrip
                outcomes={{
                  summary:
                    "[[已上线]]：单页七维会员云盾报告已投用，统一人工审单标准并同步支撑全平台风险评估。",
                  points: [],
                }}
                problems={{
                  summary:
                    "过去审核需在资料、账变、租卖、输赢、关联、红利与风控标签等多页反复切换核查，耗时长且易漏项。",
                  points: [],
                }}
                strategies={{
                  summary:
                    "替代过去跨资料、账变、输赢、关联、红利、标签等多页切换核查：输入账号即生成[[七维单页汇总报告]]并配逐项勾选，统一人工审单标准并支撑全平台风险评估。",
                  points: [],
                }}
              />
            }
          />
        </section>
      </div>
    </section>
  );
};
