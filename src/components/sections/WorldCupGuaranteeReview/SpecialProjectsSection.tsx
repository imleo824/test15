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
              summary: "整合跨站数据，由单账号核查扩展为同步监测单人风险与[[有关联 / 无直接关联]]两类团伙。",
              points: [],
            }}
            strategiesExtra={
              <div className="pt-0.5 bg-transparent border-t border-t-[#141413] border-b border-b-[#ebe8e1] grid grid-cols-1 md:grid-cols-[1fr_auto_1fr_auto_1fr] items-stretch tabular-nums">
                <div className="py-3.5 sm:py-4 md:pr-4 flex flex-col justify-center gap-0.5">
                  <span className="text-[12.5px] font-semibold text-[#1a365d]">01 提款发起</span>
                  <span className="text-[14px] font-bold text-[#141413]">会员提交提款申请</span>
                </div>

                <div className="hidden md:flex items-center justify-center px-3 text-[#9c968c] text-[14px]" aria-hidden="true">
                  →
                </div>

                <div className="py-3.5 sm:py-4 md:px-4 border-t md:border-t-0 border-[#ebe8e1] flex flex-col justify-center gap-0.5">
                  <span className="text-[12.5px] font-semibold text-[#1a365d]">02 系统自动扫描</span>
                  <span className="text-[14px] font-bold text-[#141413]">自动筛查直接或隐形关联风险</span>
                </div>

                <div className="hidden md:flex items-center justify-center px-3 text-[#9c968c] text-[14px]" aria-hidden="true">
                  →
                </div>

                <div className="py-3.5 sm:py-4 md:pl-4 border-t md:border-t-0 border-[#ebe8e1] flex flex-col justify-center gap-0.5">
                  <span className="text-[12.5px] font-semibold text-[#1a365d]">03 人工二次核验</span>
                  <span className="text-[14px] font-bold text-[#141413]">转人工后调用关联查询工具复核</span>
                </div>
              </div>
            }
            outcomes={{
              summary: "形成「[[显性串查 + 隐形归类]]」双线核查，26 Q4 团伙/工作室拦截约 [[3,920 万]]（环比 -13.0%）。",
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
