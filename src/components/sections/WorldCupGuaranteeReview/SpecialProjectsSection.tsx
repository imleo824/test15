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
          <SubsectionBriefStrip
            problems={{
              summary: "团伙跨站作案[[隐蔽性强]]，部分工作室会隔离[[设备]]、[[IP]] 与[[收款特征]]，[[仅靠单账号或硬关联难以识别]]。",
              points: [],
            }}
            strategies={{
              summary: "整合跨站数据，由单账号核查扩展为同步监测[[单人自身风险]]与[[有关联 / 无直接关联]]两类跨站团伙。",
              points: [],
            }}
            strategiesExtra={
              <div className="space-y-2.5 pt-0.5">
                <div className="bg-transparent border-t border-t-[#141413] border-b border-b-[#ebe8e1] grid grid-cols-1 md:grid-cols-[1fr_auto_1fr_auto_1fr] items-stretch tabular-nums">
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
                    <span className="text-[14px] font-bold text-[#141413]">转人工后调用关联关系查询工具复核</span>
                  </div>
                </div>         
              </div>
            }
            outcomes={{
              summary: "形成「[[显性硬证据串查]] + [[隐形四维同手法归类]]」双线核查，26 Q4 团伙/工作室拦截约 [[3,920 万]]（较 Q3 降 [[13.0%]]）。",
              points: [],
            }}
          />
          <SyndicateSpecialSection />
        </section>

        {/* 2.6.3 云盾报告 */}
        <section id="section-2.6.3" className="scroll-mt-18 report-module-stack">
          <ReportSubsectionHeader
            title="2.6.3 云盾报告：单页汇总账号风险信息"
            rightContent={<SectionTrail nodes={SPECIAL_PROJECT_NODES} currentIndex={2} />}
          />
          <SubsectionBriefStrip
            problems={{
              summary: "过往审核员需在会员资料、账变、输赢、关联、红利与风控标签等多个页面间[[反复切换汇总]]，[[耗时较长]]，且容易[[漏项]]、[[判断尺度不一]]。",
              points: [],
            }}
            strategies={{
              summary: "输入账号即生成单页汇总报告，集成[[基本信息]]、[[账变]]、[[租卖]]、[[输赢]]、[[关联]]、[[红利]]、[[风控]]七大维度；既是[[人工审核标准化的重要手段]]，未来也将作为全平台任意玩家的[[风险评估工具]]。",
              points: [
                {
                  label: "审核效率 · 单页替代跨页查表",
                  text: "输入账号即生成一页云盾报告，替代过去在会员、输赢、关联、红利与风控标签等多模块间反复切换汇总，直观呈现[[主要判定依据]]。",
                },
                {
                  label: "审核标准化 · 逐项核验统一尺度",
                  text: "全体审核员依托同一份单页云盾报告逐维对照核查，按[[同一事实与口径]]逐项勾选确认，减少审单遗漏与主观差异。",
                },
                {
                  label: "风险评估 · 全平台客户定性工具",
                  text: "不止服务审单流程，后续还将作为全平台[[任意玩家的风险评估工具]]，一页识别评估对象属于[[优质客户]]还是[[风险客户]]。",
                },
              ],
            }}
            outcomes={{
              summary: "上线单页[[会员云盾报告]]，集中呈现 [[7 大核查维度]]并配右侧[[逐项 Check 确认]]，明显[[缩短跨页查表耗时并统一审核口径]]，为全平台[[优质客户与风险客户评估]]奠定基础。",
              points: [],
            }}
          />
          <CloudShieldReportSection />
        </section>
      </div>
    </section>
  );
};
