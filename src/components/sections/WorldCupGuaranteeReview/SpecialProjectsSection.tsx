import React from "react";
import { ReportSectionHeader, ReportSubmoduleHeader, ReportSubsectionHeader, SectionTrail } from "../../ReportSections";
import { SubsectionBriefStrip } from "./ChapterStructuredIntro";
import { CLOUD_SHIELD_NODES, SPECIAL_PROJECT_NODES } from "./utils";
import { SportsSpecialSection } from "./SportsSpecialSection";
import { SyndicateSpecialSection } from "./SyndicateSpecialSection";
import { AuditOverviewStudioInterception } from "./AuditOverviewStudioInterception";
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

        {/* 2.6.2 批量专项 */}
        <section id="section-2.6.2" className="scroll-mt-18 report-module-stack">
          <ReportSubsectionHeader
            title="2.6.2 批量专项"
            rightContent={<SectionTrail nodes={SPECIAL_PROJECT_NODES} currentIndex={1} />}
          />
          <SubsectionBriefStrip
            problems={{
              summary: "批量作案跨站隐蔽性强，部分工作室隔离设备、IP 与收款特征，[[仅靠单账号或硬关联难以识别]]。",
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
                  text: "引入[[隐形关联策略]]，依托 A 系 + B 系大数据实时分析，锁定表面零关联的[[潜在同伙账号]]。",
                },
              ],
            }}
            outcomes={{
              summary: "形成「[[显性串查 + 隐形归类]]」双线核查；26 Q3 工作室拦截 [[4,504.27 万元]]（Y4 占 35.92%，体育/真人/彩票占 73.82%），批量识别模型上线后 Q4 降至约 [[3,920 万元]]。",
              points: [],
            }}
          />

          {/* 阶段成果数据结果：工作室拦截明细 */}
          <AuditOverviewStudioInterception />

          <div className="report-module-stack">
            <ReportSubmoduleHeader
              title="批量识别策略与双线架构"
              rightContent="显性串查 · 隐形归类"
            />
            <SyndicateSpecialSection />
          </div>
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
                problems={{
                  summary:
                    "此前审核需在资料、账变、租卖、输赢、关联、红利与风控标签等多页反复切换，[[耗时长且易漏项]]。",
                  points: [],
                }}
                strategies={{
                  summary:
                    "输入账号自动生成[[七维单页汇总报告]]，配套逐项核查勾选清单。",
                  points: [],
                }}
                outcomes={{
                  summary:
                    "[[已上线]]：单页报告已投用，统一人工审单标准并支撑全平台风险评估。",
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
