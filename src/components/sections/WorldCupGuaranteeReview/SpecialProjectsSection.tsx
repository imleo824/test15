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
        <section id="section-2.6.1" className="scroll-mt-18 report-module-stack">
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
              summary: "过去系统[[几乎没有跨站与隐形批量识别能力]]，靠人工逐笔串查[[耗时极长、效率极低]]，在提款审核的有限时间内很难及时发现。",
              points: [],
            }}
            strategies={{
              summary: "在提款审核环节由系统[[自动跨站识别潜在的批量账号并进行拦截]]，主要通过显性与隐形两条路径落地：",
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
              summary: "已具备批量作弊「[[显性 + 隐形]]」的[[跨站系统自动识别能力]]，实现批量账号在「[[提款环节的自动排查与拦截]]」；仍需持续优化：",
              pointsLayout: "rows",
              points: [
                {
                  code: "01",
                  label: "计算性能",
                  statusTone: "pending",
                  text: "跨站大数据实时关联分析运算量较大，后续持续优化[[算力调度与查询性能]]，提升审单响应速度。",
                },
                {
                  code: "02",
                  label: "识别精度",
                  statusTone: "pending",
                  text: "针对隐形关联与复杂伪装场景持续调优模型规则，平衡[[批量拦截覆盖率与误伤控制]]。",
                },
              ],
            }}
          />

          <div className="report-module-stack">
            <ReportSubmoduleHeader
              title="批量识别策略"
              rightContent="显性串查 · 隐形归类"
            />
            <SyndicateSpecialSection />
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
                    "此前审核需在资料、账变、租卖、输赢、关联、红利等多窗口页面反复切换，[[效率低、耗时长]]；同时因人而异习惯不同，容易出现跳步略过或判定不一等[[非标乃至违规操作]]。",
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
                      text: "将风控标准核查固化为审单[[必经过程]]，按清单逐项确认，杜绝跳步、漏检与非标操作。",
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
                    "云盾报告分两阶段推进落地，逐步打通单点查询与审核流程约束：",
                  pointsLayout: "rows",
                  points: [
                    {
                      code: "01",
                      label: "第一阶段",
                      text: "[[云盾报告独立查询]]（1.0 已上线，持续迭代中）：支持按账号一键生成单个玩家的一页式风险评估报告，告别多页反复切换。",
                    },
                    {
                      code: "02",
                      label: "第二阶段",
                      text: "[[整合进入风控流程]]：基于云盾报告深度嵌入审单链路，作为必经过程约束所有人工审核步骤与规范。",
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
