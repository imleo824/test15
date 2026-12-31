import React from "react";
import { ReportSectionHeader, ReportSubmoduleHeader, ReportSubsectionHeader, SectionTrail } from "../../ReportSections";
import { SubsectionBriefStrip } from "./ChapterStructuredIntro";
import { CLOUD_SHIELD_NODES, SPECIAL_PROJECT_NODES } from "./utils";
import { SportsTopLevelArchitecture } from "./SportsTopLevelArchitecture";
import { SyndicateTopLevelArchitecture } from "./SyndicateTopLevelArchitecture";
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
        <section id="section-2.6.1" className="scroll-mt-18 report-module-stack">
          <div id="section-sports-special" className="report-subsection-stack scroll-mt-18">
            <SportsTopLevelArchitecture />
          </div>
        </section>

        {/* 2.6.2 批量专项 */}
        <section id="section-2.6.2" className="scroll-mt-18 report-module-stack">
          <ReportSubsectionHeader
            title="2.6.2 批量专项"
            rightContent={<SectionTrail nodes={SPECIAL_PROJECT_NODES} currentIndex={1} />}
          />
          <SubsectionBriefStrip
            problems={{
              summary: "过去系统[[几乎没有跨站与隐形批量识别能力]]，靠人工逐笔串查[[耗时极长、效率极低]]，在提款审核的有限时间内很难及时发现。",
              points: [],
            }}
            strategies={{
              summary: "在提款环节由系统[[跨站自动识别批量账号]]并拦截，分显性与隐形两条路径：",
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
              summary: "提款环节已上线「[[显性 + 隐形]]」[[跨站批量自动识别]]，替代过去人工逐笔串查的低效作业，自动拦截工作室集群套利；当前仍重点推进两项调优：",
              pointsLayout: "rows",
              points: [
                {
                  code: "01",
                  label: "计算性能",
                  statusTone: "pending",
                  text: "跨站大数据实时关联运算量较大，持续优化[[算力调度与查询性能]]，缩短审单响应耗时。",
                },
                {
                  code: "02",
                  label: "识别精度",
                  statusTone: "pending",
                  text: "针对隐形关联与复杂伪装持续迭代模型规则，平衡[[批量拦截覆盖率与误伤控制]]。",
                },
              ],
            }}
          />

          <div className="report-module-stack">
            <ReportSubmoduleHeader
              title="批量识别策略"
              rightContent="显性串查 · 隐形归类"
            />
            <div id="section-syndicate-special" className="report-subsection-stack scroll-mt-18">
              <SyndicateTopLevelArchitecture />
            </div>
          </div>

          {/* 阶段成果数据结果：工作室拦截明细 */}
          <AuditOverviewStudioInterception />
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
                    "此前审核需在资料、账变、租卖、输赢、关联、红利等多系统窗口间反复切换，[[效率低、耗时长]]；同时因人而异习惯不同，容易出现跳步略过或判定不一等[[非标乃至违规操作]]。",
                  points: [],
                }}
                strategies={{
                  summary:
                    "输入账号自动生成[[七维单页账号风险报告]]，配套强制逐项核查清单，兼顾效率提升与流程约束：",
                  pointsLayout: "rows",
                  points: [
                    {
                      code: "01",
                      label: "固化标准流程",
                      text: "把标准核查固化为审单[[必经步骤]]，按清单逐项确认，减少跳步、漏检与不规范操作。",
                    },
                    {
                      code: "02",
                      label: "全局风险评估",
                      text: "形成全平台通用的[[会员风险评估报告（类似芝麻分）]]，后续对该会员的各类风控与业务动作均有标准可依。",
                    },
                  ],
                }}
                outcomes={{
                  summary:
                    "[[云盾报告 1.0 已上线投用]]，单页汇齐七维风险数据替代跨系统反复切换，并以核查清单约束人工漏查；整体分两阶段推进：",
                  pointsLayout: "rows",
                  points: [
                    {
                      code: "01",
                      label: "第一阶段",
                      text: "[[云盾报告独立查询]]（1.0 已上线，持续迭代中）：输入账号一键生成一页式玩家风险报告，替代多窗口来回切换。",
                    },
                    {
                      code: "02",
                      label: "第二阶段",
                      text: "[[深度嵌入审单流程]]（规划推进中）：将其固化为人工审单必经步骤，系统校验后方可提交结论。",
                    },
                  ],
                }}
              />
            }
          />
        </section>
      </div>
    </section>
  );
};
