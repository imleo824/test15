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
      text: "仅控字段与功能、未校验会员归属，开通即可[[查询全站任意会员]]。",
    },
    {
      label: "信息分散且半脱敏外露",
      text: "[[敏感信息分散多处]]且历史授权冗余，半脱敏字段易被拼凑还原。",
    },
    {
      label: "线下群易泄露难留痕",
      text: "高敏审批依赖群聊、截图等线下方式，存在泄密风险且[[难以溯源]]。",
    },
    {
      label: "缺少日常巡检",
      text: "缺少日常独立巡检，越权查数与违规操作常在[[事后才被动发现]]。",
    },
  ],
};

const safetyStrategies: ConciseStageBlock = {
  summary:
    "从事后追责转向事前管控，沿 L0 源头、L1 信息、L2 流转、L3 监督[[四层推进治理]]。",
  points: [],
};

const safetyOutcomes: ConciseStageBlock = {
  summary:
    "L0–L3 [[四层防护体系已基本建成]]，安全管理从出事后追责转向事前控权、过程留痕与日常监督；同时 L2 取消了冗余群聊审批，降低了人工沟通成本。",
  pointsLayout: "rows",
  points: [
    {
      code: "L0",
      label: "源头控制",
      status: "推进中",
      statusTone: "pending",
      text: "在高风险环节切入[[建立源头权限边界]]，维护部绑定鉴权试点已上线（预计压降 [[90% 以上]]同类越权问题）；其余部门与凭单查询按序评估推进。",
    },
    {
      code: "L1",
      label: "信息管理",
      status: "已上线",
      statusTone: "done",
      text: "[[敏感信息集中管控主体已建成]]，混放剥离、角色权限清理与非授权场景半脱敏完全隐藏均已落地；仅财务中台等跨系统标准统一收尾中。",
    },
    {
      code: "L2",
      label: "流转管控",
      status: "已上线",
      statusTone: "done",
      text: `[[高敏审批与核验已全部脱离外部群聊]]，关停 ${SECURITY_METRICS.l2RedundantGroups} 冗余群，${SECURITY_METRICS.l2TotalWorkflows} 项存量流程按优先级完成取消、系统直办与工单留痕改造（0 项人工兜底）。`,
    },
    {
      code: "L3",
      label: "独立监督",
      status: "已上线",
      statusTone: "done",
      text: `[[独立双线监督已日常运转]]，紧盯持权岗位高敏操作并严肃追责，全年累计处分 [[${SECURITY_METRICS.totalPunishedPeople} 人]]、挽损罚没 [[${SECURITY_METRICS.totalRecoveryU}]]。`,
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
          <div className="space-y-8">
            <ReportBubbleList
              labelWidthClass="sm:grid-cols-[136px_102px_minmax(0,1fr)]"
              items={[
                {
                  code: "01",
                  label: "不该有权限",
                  status: (
                    <span className="inline-block border border-[#9cb0ca] bg-[#f6f8fb] px-2 py-0.5 text-[13px] font-semibold text-[#1a365d] leading-tight">
                      对应 L0–L1
                    </span>
                  ),
                  tone: "accent",
                  content: highlightNumbers(
                    "收回非必要敏感权限，或收窄至[[仅限查看归属/当单客户]]。"
                  ),
                },
                {
                  code: "02",
                  label: "必须有权限",
                  status: (
                    <span className="inline-block border border-[#9cb0ca] bg-[#f6f8fb] px-2 py-0.5 text-[13px] font-semibold text-[#1a365d] leading-tight">
                      对应 L2–L3
                    </span>
                  ),
                  tone: "accent",
                  content: highlightNumbers(
                    "对必留权限岗位，通过[[日常巡检、预警抽查与钓鱼测试]]持续监管。"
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
              "「[[控能查谁]]」已在维护部上线[[绑定鉴权试点]]，预计减少 [[90% 以上]]同类越权查数，其他部门正评估推广。",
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
              "敏感字段与普通业务混放、分散于多模块及外围系统，叠加历史授权冗余与半脱敏局部回显，存在[[越权查看与拼凑还原风险]]。",
            points: [],
          }}
          strategies={{
            summary:
              "按“收拢管域 > 清理权限 > 收紧展示”[[三层递进收口]]，取消非必要授权并压小暴露面。",
            points: [],
          }}
          outcomes={{
            summary:
              "[[敏感信息集中管控已基本完成]]：剥离归拢、权限清理与[[半脱敏完全隐藏]]已上线，跨系统标准统一收尾中。",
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
              "按优先级推进流程改造：不应该存在 > 系统直接解决 > 系统工单解决 > [[最差 · 依赖人工]]。",
            points: [],
          }}
          outcomes={{
            summary:
              `[[核心流程已改为线上或工单流转]]：关停 ${SECURITY_METRICS.l2RedundantGroups} 业务群，${SECURITY_METRICS.l2TotalWorkflows} 项流程已不再依赖群聊兜底，剩余低敏群待后续切换。`,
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
            summary: "设立独立专职内控团队，拆分「[[敏感组日常巡检]]」与「[[稽查组日常监控]]」双线监督。",
            points: [],
          }}
          outcomes={{
            summary:
              `[[独立双线监督已日常运行]]，全年处分 [[${SECURITY_METRICS.totalPunishedPeople} 人]]、挽损 [[${SECURITY_METRICS.totalRecoveryU}]]；监测范围内未发生泄露，薄弱环节正提前整改。`,
            points: [],
          }}
        />

        <InternalControlSection />
      </section>
    </div>
  );
};
