import React from "react";
import { ReportSectionHeader, ReportBubbleList, SectionTrail } from "../../ReportSections";
import { highlightNumbers, SAFETY_COMPLIANCE_NODES } from "./utils";
import { SECURITY_METRICS } from "./reportMetrics";
import { SafetyArchitectureDiagram } from "./SafetyArchitectureDiagram";
import { PermissionStructureSection, PermissionModeStrategyBlock } from "./PermissionStructureSection";
import { SecurityUpgradeSection } from "./SecurityUpgradeSection";
import { TgGovernanceSection } from "./TgGovernanceSection";
import { InternalControlSection } from "./InternalControlSection";
import { AuditOutcomeShowcase } from "./AuditOutcomeShowcase";
import {
  ChapterStructuredIntro,
  SubsectionBriefStrip,
  ConciseStageBlock,
} from "./ChapterStructuredIntro";

const safetyProblems: ConciseStageBlock = {
  summary:
    "只管审核过程难以覆盖全部信息安全风险；改造前在[[权限、信息、流转与监督]]四个环节均存在短板。",
  points: [
    {
      label: "权限不管「能查谁」",
      text: "只控能看哪些信息字段及功能操作模块，但未校验会员归属，开通后即可[[查全站任意会员]]。",
    },
    {
      label: "信息分散且半脱敏外露",
      text: "[[敏感信息分散]]于多页面与外围系统，叠加历史授权冗余，部分字段半脱敏易被拼凑还原。",
    },
    {
      label: "线下群易泄露难留痕",
      text: "高敏审批依赖群聊、截图等线下方式，有泄密风险且[[难以溯源]]。",
    },
    {
      label: "缺少日常巡检",
      text: "缺少独立巡检，越权查数与违规操作常在[[出事后才发现]]。",
    },
  ],
};

const safetyStrategies: ConciseStageBlock = {
  summary:
    "由事后追责转向[[体系化源头治理]]，按 L0 源头控制、L1 信息管理、L2 流转管控、L3 独立监督四层同步推进。",
  points: [],
};

const safetyOutcomes: ConciseStageBlock = {
  summary:
    "L0–L3 [[四层防护框架已建成并投入运转]]，整体防控由事后追责转向事前受控、过程留痕与常态监督。",
  pointsLayout: "rows",
  points: [
    {
      code: "L0",
      label: "源头控制",
      status: "试点上线",
      statusTone: "pending",
      text: "已从高风险环节切入[[建立源头权限边界]]，维护部绑定鉴权试点上线（预计压降 [[90% 以上]]同类问题）；其余部门与凭单查询按节奏评估推进。",
    },
    {
      code: "L1",
      label: "信息管理",
      status: "主体完成",
      statusTone: "done",
      text: "[[敏感信息集中管控能力基本建成]]，非必要授权与半脱敏暴露面明显收敛；仅财务中台等跨系统标准统一收尾开发中。",
    },
    {
      code: "L2",
      label: "流转管控",
      status: "日常运行",
      statusTone: "done",
      text: `[[外部群聊传单渠道已基本切断]]，${SECURITY_METRICS.l2RedundantGroups}冗余群关停、${SECURITY_METRICS.l2TotalWorkflows} 项核心流程全数脱离群聊人工兜底，转入自动化与线上留痕流转。`,
    },
    {
      code: "L3",
      label: "独立监督",
      status: "日常运行",
      statusTone: "done",
      text: `[[独立双线监督已常态化运行]]，持续盯防持权岗位高敏操作并形成有效震慑，全年处分 [[${SECURITY_METRICS.totalPunishedPeople} 人]]、挽损罚没 [[${SECURITY_METRICS.totalRecoveryU}]]。`,
    },
  ],
};

export const SafetyComplianceSection: React.FC = () => {
  return (
    <div id="section-safety-compliance" className="report-chapter-content">
      {/* 4.0 章节开头结构：01 面临问题 → 02 解决策略 → 03 阶段成果 → 4.1–4.4 细项 */}
      <ChapterStructuredIntro
        sectionIdPrefix="4.0"
        problems={safetyProblems}
        strategies={safetyStrategies}
        strategyChildren={
          <div className="space-y-7">
            <ReportBubbleList
              labelWidthClass="sm:grid-cols-[148px_minmax(0,1fr)]"
              items={[
                {
                  code: "01",
                  label: "不该有权限",
                  tone: "accent",
                  content: highlightNumbers(
                    "收回非必要敏感权限，或收窄至[[仅限查看归属/当单客户]]（对应 L0–L2）。"
                  ),
                },
                {
                  code: "02",
                  label: "必须有权限",
                  tone: "accent",
                  content: highlightNumbers(
                    "对必留权限岗位，通过[[日常巡检、预警抽查与钓鱼测试]]持续监管与震慑（对应 L3）。"
                  ),
                },
              ]}
            />
            <SafetyArchitectureDiagram />
          </div>
        }
        outcomes={safetyOutcomes}
        outcomeChildren={<AuditOutcomeShowcase />}
      />

      {/* 4.1 L0 源头控制 · 权限模式升级 */}
      <section id="section-4.1" className="scroll-mt-18 report-module-stack">
        <ReportSectionHeader
          title="4.1 L0 源头控制"
          rightContent={<SectionTrail nodes={SAFETY_COMPLIANCE_NODES} currentIndex={0} />}
        />

        <SubsectionBriefStrip
          problems={{
            summary: "此前仅控「[[能看哪些信息字段及功能操作模块]]」，未校验会员归属，开通权限即可[[查询全站会员]]。",
            points: [],
          }}
          strategies={{
            summary: "权限模式从「[[控字段与功能操作模块]]」向源头升级为「[[控能查谁]]」：",
            points: [],
          }}
          strategiesExtra={<PermissionModeStrategyBlock />}
          outcomes={{
            summary:
              "[[源头「控能查谁」机制已在高风险环节率先落地]]：因过往稽查显示维护岗违规占比偏高，已优先在维护部上线绑定鉴权试点，预计可减少 [[90% 以上]]的同类问题。",
            points: [],
          }}
        />

        <PermissionStructureSection />
      </section>

      {/* 4.2 L1 敏感信息治理 · 跨体系收口与权限收紧 */}
      <section id="section-4.2" className="scroll-mt-18 report-module-stack">
        <ReportSectionHeader
          title="4.2 L1 信息管理"
          rightContent={<SectionTrail nodes={SAFETY_COMPLIANCE_NODES} currentIndex={1} />}
        />

        <SubsectionBriefStrip
          problems={{
            summary:
              "敏感字段与普通业务混放、分散于多页面及外围系统，叠加历史授权冗余与半脱敏回显，存在[[越权查看与拼凑还原风险]]。",
            points: [],
          }}
          strategies={{
            summary:
              "按“[[收拢管域 > 清理权限 > 收紧展示]]”三层递进收口，取消非必要授权并压缩隐性暴露面。",
            points: [],
          }}
          outcomes={{
            summary:
              "[[敏感信息集中管控能力已基本建成]]，非必要授权与半脱敏暴露面明显收敛，跨系统统一管控正收尾推进。",
            points: [],
          }}
        />

        <SecurityUpgradeSection />
      </section>

      {/* 4.3 L2 流转管控 · 风控工单治理 */}
      <section id="section-4.3" className="scroll-mt-18 report-module-stack">
        <ReportSectionHeader
          title="4.3 L2 流转管控"
          rightContent={<SectionTrail nodes={SAFETY_COMPLIANCE_NODES} currentIndex={2} />}
        />

        <SubsectionBriefStrip
          problems={{
            summary:
              "原业务审批与核验长期依赖外部群聊和截图流转，不仅滋生大量无效沟通单，还存在[[敏感外泄与难溯源风险]]。",
            points: [],
          }}
          strategies={{
            summary:
              "依序评估推进流程改造：[[不应该存在 > 系统直接解决 > 系统工单解决 > 最差 · 依赖人工]]。",
            points: [],
          }}
          outcomes={{
            summary:
              "[[高敏审批与核验已全面告别外部群聊流转]]，实现线上留痕、可控可溯且无一落入人工兜底；低敏咨询群待运营工单完成后配合切换。",
            points: [],
          }}
        />

        <TgGovernanceSection />
      </section>

      {/* 4.4 L3 独立监督 · 专职角色巡检 */}
      <section id="section-4.4" className="scroll-mt-18 report-module-stack">
        <ReportSectionHeader
          title="4.4 L3 独立监督"
          rightContent={<SectionTrail nodes={SAFETY_COMPLIANCE_NODES} currentIndex={3} />}
        />

        <SubsectionBriefStrip
          problems={{
            summary: "必须保留权限的核心岗位仍存在[[利用职务之便违规操作风险]]。",
            points: [],
          }}
          strategies={{
            summary: "设立独立专职内控团队，拆分「[[敏感组日常巡检]]」与「[[稽查组监控测试与追责]]」双线监督。",
            points: [],
          }}
          outcomes={{
            summary:
              "[[独立双线监督已实现常态化运转]]：高敏操作实现日常巡检留痕与闭环处置，违规追责形成持续震慑；监测范围内未发生数据泄露，薄弱操作环节正按优先级补齐前置校验。",
            points: [],
          }}
        />

        <InternalControlSection />
      </section>
    </div>
  );
};
