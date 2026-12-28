import React from "react";
import { ReportSectionHeader, ReportBubbleList, SectionTrail } from "../../ReportSections";
import { highlightNumbers, SAFETY_COMPLIANCE_NODES } from "./utils";
import { SECURITY_METRICS } from "./reportMetrics";
import { SafetyArchitectureDiagram } from "./SafetyArchitectureDiagram";
import { PermissionStructureSection, PermissionModeStrategyBlock } from "./PermissionStructureSection";
import { SecurityUpgradeSection } from "./SecurityUpgradeSection";
import { TgGovernanceSection } from "./TgGovernanceSection";
import { InternalControlSection } from "./InternalControlSection";
import { QuarterlyTrendChart, QuarterlyTrendConfig } from "./QuarterlyTrendChart";
import {
  ChapterStructuredIntro,
  SubsectionBriefStrip,
  ConciseStageBlock,
} from "./ChapterStructuredIntro";

const safetyProblems: ConciseStageBlock = {
  summary:
    "仅靠审核单部门难以管住全部信息安全风险；改造前在[[权限]]、[[信息]]、[[流转]]与[[监督]]四个环节均存在明显缺口。",
  points: [
    {
      label: "权限不管「能查谁」",
      text: "只控功能模块未校验会员归属，开通后即可[[查全站任意会员]]。",
    },
    {
      label: "信息分散且半脱敏外露",
      text: "[[敏感信息未隔离]]，多页面及[[财务中台等独立系统]]各自维护，且部分敏感字段仍以半脱敏外露。",
    },
    {
      label: "飞机易泄露难留痕",
      text: "高敏审批依赖群聊、截图等线下方式，[[有泄密风险]]且[[难以溯源]]。",
    },
    {
      label: "缺少日常巡检",
      text: "[[缺少独立巡检]]，越权查数与违规操作常在[[出事后才发现]]。",
    },
  ],
};

const safetyStrategies: ConciseStageBlock = {
  summary:
    "由事后追责转向[[体系化源头治理]]，按 [[L0 源头控制]]（试点已上线）、[[L1 信息管理]]（隔离调权完成、跨系统开发中）、[[L2 流转管控]]与[[L3 独立监督]]（均已日常运行）四层同步推进。",
  points: [],
};

const safetyOutcomes: ConciseStageBlock = {
  summary:
    "L0–L3 [[整体防护框架已建立]]并[[取得阶段性进展]]，围绕源头、信息、流转与监督分层推进落地。",
  pointsLayout: "rows",
  points: [
    {
      code: "L0",
      label: "源头控制",
      status: "试点上线",
      statusTone: "pending",
      text: "维护部[[绑定鉴权已上线]]；其余部门待评估，凭单查询待工单全面运行后启用。",
    },
    {
      code: "L1",
      label: "信息管理",
      status: "主体完成",
      statusTone: "done",
      text: "[[敏感信息隔离]]（风控已隔离）、[[分散页面调权]]与[[半脱敏全面收紧]]已完成；财务中台等跨系统统一[[开发中]]。",
    },
    {
      code: "L2",
      label: "流转管控",
      status: "日常运行",
      statusTone: "done",
      text: `已关停 [[${SECURITY_METRICS.l2RedundantGroups}]]冗余群，[[${SECURITY_METRICS.l2TotalWorkflows} 项]]线下流程全治理（[[${SECURITY_METRICS.l2TicketCount} 项高敏转工单]]、[[${SECURITY_METRICS.l2CancelCount} 项取消]]、[[${SECURITY_METRICS.l2AutoUnlockCount} 项自动解锁]]）。`,
    },
    {
      code: "L3",
      label: "独立监督",
      status: "日常运行",
      statusTone: "done",
      text: `专人每日巡检高敏操作并开展稽查追责，全年处分 [[${SECURITY_METRICS.totalPunishedPeople} 人]]、挽损罚没 [[${SECURITY_METRICS.totalRecoveryU}]]。`,
    },
  ],
};

interface SafetyScorecardRow {
  label: string;
  delta: string;
  value: string;
}

interface SafetyScorecard {
  index: string;
  title: string;
  accentClass: string;
  headline: string;
  headlineLabel: string;
  rows: SafetyScorecardRow[];
  note: string;
}

const safetyScorecards: SafetyScorecard[] = [
  {
    index: "01",
    title: "信息防护（收敛防漏）",
    accentClass: "text-[#1a365d]",
    headline: SECURITY_METRICS.exportDeltaPct,
    headlineLabel: "后台数据导出降幅（Q2→Q4）",
    rows: [
      {
        label: "数据导出（Q2→Q4）",
        delta: `${(SECURITY_METRICS.exportQ4 - SECURITY_METRICS.exportQ2).toLocaleString("en-US")}次`,
        value: `${SECURITY_METRICS.exportQ2.toLocaleString("en-US")} → ${SECURITY_METRICS.exportQ4.toLocaleString("en-US")}次`,
      },
      { label: "明文与导出核查", delta: "100% 复核", value: "监测内未发现泄露" },
    ],
    note: "[[半脱敏全面收紧]]叠加[[导出管控]]，减少展示与导出两端暴露。",
  },
  {
    index: "02",
    title: "操作控制（错派压降）",
    accentClass: "text-[#1a365d]",
    headline: SECURITY_METRICS.bonusTypeDeltaPct,
    headlineLabel: "红利类型错派下降（Q2→Q4）",
    rows: [
      {
        label: "类型错派（Q2→Q4）",
        delta: "-34.04万",
        value: `${SECURITY_METRICS.bonusTypeQ2} → ${SECURITY_METRICS.bonusTypeQ4}`,
      },
      {
        label: "流水错派（Q3→Q4）",
        delta: SECURITY_METRICS.bonusFlowDeltaPct,
        value: `${SECURITY_METRICS.bonusFlowQ3} → ${SECURITY_METRICS.bonusFlowQ4}`,
      },
    ],
    note: "红利工单统一字段减少类型错派；流水错派待增设[[发前二次校验]]。",
  },
  {
    index: "03",
    title: "独立稽查（挽损止损）",
    accentClass: "text-[#141413]",
    headline: SECURITY_METRICS.totalRecoveryU,
    headlineLabel: "全年累计挽损与罚没",
    rows: [
      {
        label: "严重违规",
        delta: "占 51.7%",
        value: `${SECURITY_METRICS.severePeople} 人 / ${SECURITY_METRICS.severeU}`,
      },
      {
        label: "纪律惩戒",
        delta: "占 48.3%",
        value: `${SECURITY_METRICS.disciplinePeople} 人 / ${SECURITY_METRICS.disciplineU}`,
      },
    ],
    note: "敏感组日巡高敏操作，稽查组覆盖办公监控、忠诚度测试与 IM 告警，发现即[[按规处理]]。",
  },
];

interface SafetyTrendPanel {
  index: string;
  title: string;
  accentClass: string;
  quarterlyTrend: QuarterlyTrendConfig;
}

const safetyTrendPanels: SafetyTrendPanel[] = [
  {
    index: "01",
    title: "后台导出两季连降 30.2%（55,017 → 38,400 次）",
    accentClass: "text-[#1a365d]",
    quarterlyTrend: {
      unit: "次",
      chartType: "bar",
      seriesLabel: "导出频次（次） · 灰Q2 / 深灰Q3 / 蓝Q4",
      caveat: "监测范围内未发现泄露",
      yDomain: [0, 68000],
      yTickFormatter: (v: number) => (v === 0 ? "0" : `${(v / 10000).toFixed(1)}万`),
      showYAxis: true,
      accentTone: "blue",
      barColors: ["#c7c4bc", "#52504c", "#1a365d"],
      spanCallout: {
        label: `Q2→Q4 ${SECURITY_METRICS.exportDeltaPct}`,
        tone: "accent",
      },
      data: [
        { quarter: "26 Q2", value: SECURITY_METRICS.exportQ2, displayValue: "55,017次" },
        { quarter: "26 Q3", value: SECURITY_METRICS.exportQ3, displayValue: "43,087次" },
        { quarter: "26 Q4", value: SECURITY_METRICS.exportQ4, displayValue: "38,400次" },
      ],
    },
  },
  {
    index: "02",
    title: "红利类型错派大降 92.8%，流水错派待增二次校验",
    accentClass: "text-[#1a365d]",
    quarterlyTrend: {
      unit: "万元",
      chartType: "groupedBar",
      seriesLabels: ["红利类型错派(万)", "红利流水错派(万)"],
      caveat: "共享 0–44 万纵轴",
      yDomain: [0, 44],
      yTickFormatter: (v: number) => `${v}`,
      showYAxis: true,
      spanCallout: {
        label: `类型 ${SECURITY_METRICS.bonusTypeDeltaPct}`,
        tone: "accent",
      },
      data: [
        { quarter: "26 Q2", value: 36.69, displayValue: SECURITY_METRICS.bonusTypeQ2, secondaryValue: 6.79, secondaryDisplayValue: "6.79万" },
        { quarter: "26 Q3", value: 3.73, displayValue: "3.73万", secondaryValue: 17.13, secondaryDisplayValue: SECURITY_METRICS.bonusFlowQ3 },
        { quarter: "26 Q4", value: 2.65, displayValue: SECURITY_METRICS.bonusTypeQ4, secondaryValue: 12.3, secondaryDisplayValue: SECURITY_METRICS.bonusFlowQ4 },
      ],
    },
  },
  {
    index: "03",
    title: `L3 稽查全年处分 ${SECURITY_METRICS.totalPunishedPeople} 人，挽损罚没 ${SECURITY_METRICS.totalRecoveryU}`,
    accentClass: "text-[#141413]",
    quarterlyTrend: {
      unit: "U",
      chartType: "bar",
      seriesLabel: "挽损与罚没（U）",
      caveat: `全年合计 ${SECURITY_METRICS.totalPunishedPeople} 人`,
      yDomain: [0, 76000],
      yTickFormatter: (v: number) => (v === 0 ? "0" : `${(v / 10000).toFixed(1)}万`),
      showYAxis: true,
      accentTone: "ink",
      barColors: ["#52504c", "#78736a", "#141413"],
      data: [
        { quarter: `严重违规(${SECURITY_METRICS.severePeople}人)`, value: 32799, displayValue: SECURITY_METRICS.severeU },
        { quarter: `纪律罚没(${SECURITY_METRICS.disciplinePeople}人)`, value: 30624, displayValue: SECURITY_METRICS.disciplineU },
        { quarter: `合计挽损(${SECURITY_METRICS.totalPunishedPeople}人)`, value: 63423, displayValue: SECURITY_METRICS.totalRecoveryU },
      ],
    },
  },
];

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
                    "让[[不该有权的人直接收回敏感权限]]，或收窄至[[仅限查看特定客户]]。"
                  ),
                },
                {
                  code: "02",
                  label: "必须有权限",
                  tone: "accent",
                  content: highlightNumbers(
                    "对[[必须保留权限的岗位]]，通过[[预警、举报、钓鱼]]等稽查手段持续监管与震慑。"
                  ),
                },
              ]}
            />
            <SafetyArchitectureDiagram />
          </div>
        }
        outcomes={safetyOutcomes}
        outcomeChildren={
          <section id="section-4.0-outcomes-proof" className="scroll-mt-18 report-module-stack">
            {/* 三栏成果账本（极简开放纸面分栏，靠留白与 1px 水平规则分隔） */}
            <div className="report-exhibit-band border-t border-t-[#141413] border-b border-b-[#141413] bg-[#fcfcfb] grid grid-cols-1 lg:grid-cols-3 divide-y lg:divide-y-0 lg:divide-x divide-[#ebe8e1] items-stretch tabular-nums">
              {safetyScorecards.map((card) => (
                <div
                  key={card.index}
                  className="py-5 sm:py-6 lg:px-6 first:lg:pl-0 last:lg:pr-0 flex flex-col justify-between gap-4 min-w-0"
                >
                  <div className="space-y-4">
                    <div className="text-[14.5px] font-bold text-[#141413] flex items-baseline whitespace-nowrap">
                      <span className={`${card.accentClass} text-[13px] font-bold mr-1.5 shrink-0`}>
                        {card.index}
                      </span>
                      <span>{card.title}</span>
                    </div>

                    <div className="space-y-1">
                      <div className={`text-[28px] font-bold leading-none tracking-tight whitespace-nowrap ${card.accentClass}`}>
                        {card.headline}
                      </div>
                      <div className="text-[13px] text-[#52504c]">
                        {card.headlineLabel}
                      </div>
                    </div>

                    <div className="border-t border-[#eeebe4] pt-3 space-y-2.5">
                      {card.rows.map((row) => (
                        <div key={`${card.index}-${row.label}`} className="space-y-0.5">
                          <div className="flex items-baseline justify-between gap-2 text-[13px]">
                            <span className="font-medium text-[#52504c]">{row.label}</span>
                            <span className={`font-semibold whitespace-nowrap ${card.accentClass}`}>
                              {row.delta}
                            </span>
                          </div>
                          <div className="text-[14.5px] font-bold text-[#141413] whitespace-nowrap">
                            {row.value}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <p className="text-[12.5px] text-[#52504c] leading-[1.58] pt-1">
                    {highlightNumbers(card.note)}
                  </p>
                </div>
              ))}
            </div>

            {/* 三项核心趋势与构成图（独立单轴/同轴零起点图表，消除双轴失真） */}
            <div className="report-exhibit-band grid grid-cols-1 lg:grid-cols-3 divide-y lg:divide-y-0 lg:divide-x divide-[#ebe8e1]">
              {safetyTrendPanels.map((panel) => (
                <div
                  key={panel.index}
                  className="py-4 lg:py-0 lg:px-6 first:lg:pl-0 last:lg:pr-0 flex flex-col gap-3 min-w-0"
                >
                  <div className="text-[15px] font-bold text-[#141413] flex items-baseline">
                    <span className={`${panel.accentClass} text-[13px] font-bold mr-1.5 tabular-nums`}>
                      {panel.index}
                    </span>
                    <span>{panel.title}</span>
                  </div>
                  <div className="min-w-0 bg-transparent pt-2">
                    <QuarterlyTrendChart
                      config={panel.quarterlyTrend}
                      heightClass="h-[208px] sm:h-[218px]"
                    />
                  </div>
                </div>
              ))}
            </div>
          </section>
        }
        includeNextFocus={false}
      />

      {/* 4.1 L0 源头控制 · 权限模式升级 */}
      <section id="section-4.1" className="scroll-mt-18 report-module-stack">
        <ReportSectionHeader
          title={
            <span className="inline-flex flex-wrap items-baseline gap-x-3 gap-y-1">
              <span>4.1 L0 源头控制</span>
              <span className="text-[14.5px] sm:text-[15.5px] font-medium text-[#52504c]">
                基于实际工作内容定范围，在源头直接不让查无关客户
              </span>
            </span>
          }
          rightContent={<SectionTrail nodes={SAFETY_COMPLIANCE_NODES} currentIndex={0} />}
        />

        <SubsectionBriefStrip
          problems={{
            summary: "此前仅控「能看哪些功能模块」，未校验会员归属，开通权限即可查询全站会员。",
            points: [],
          }}
          strategies={{
            summary: "权限模式从「[[控信息模块]]」向源头升级为「[[控能查谁]]」：",
            points: [],
          }}
          strategiesExtra={<PermissionModeStrategyBlock />}
          outcomes={{
            summary: "维护部[[绑定鉴权已上线]]；[[凭单查询]]待工单全面运行后启用。",
            points: [],
          }}
        />

        <PermissionStructureSection />
      </section>

      {/* 4.2 L1 敏感信息治理 · 跨体系收口与权限收紧 */}
      <section id="section-4.2" className="scroll-mt-18 report-module-stack">
        <ReportSectionHeader
          title={
            <span className="inline-flex flex-wrap items-baseline gap-x-3 gap-y-1">
              <span>4.2 L1 信息管理</span>
              <span className="text-[14.5px] sm:text-[15.5px] font-medium text-[#52504c]">
                集中隔离敏感信息，并收紧分散页面与半脱敏字段权限
              </span>
            </span>
          }
          rightContent={<SectionTrail nodes={SAFETY_COMPLIANCE_NODES} currentIndex={1} />}
        />

        <SubsectionBriefStrip
          problems={{
            summary: "敏感字段与普通业务混放、跨系统权限散落，且存在局部半脱敏回显隐患。",
            points: [],
          }}
          strategies={{
            summary: "按「集中收口 + 全面收紧」推进[[敏感信息隔离]]、页面调权、半脱敏停显及跨系统规则统一。",
            points: [],
          }}
          outcomes={{
            summary: "[[敏感信息隔离]]（风控已隔离）、[[分散页面调权]]与[[半脱敏全面收紧]]已完成；[[财务中台]]等跨系统统一[[开发中]]。",
            points: [],
          }}
        />

        <SecurityUpgradeSection />
      </section>

      {/* 4.3 L2 流转管控 · 风控工单治理 */}
      <section id="section-4.3" className="scroll-mt-18 report-module-stack">
        <ReportSectionHeader
          title={
            <span className="inline-flex flex-wrap items-baseline gap-x-3 gap-y-1">
              <span>4.3 L2 流转管控</span>
              <span className="text-[14.5px] sm:text-[15.5px] font-medium text-[#52504c]">
                管住流转渠道，不让敏感信息随便传输和外泄
              </span>
            </span>
          }
          rightContent={<SectionTrail nodes={SAFETY_COMPLIANCE_NODES} currentIndex={2} />}
        />

        <SubsectionBriefStrip
          problems={{
            summary: "高敏审批原走群聊与截图流转，既多出无效群单，也容易传输外泄。",
            points: [],
          }}
          strategies={{
            summary: "分类关停冗余群减单，并将高敏审批全量转入后台工单留痕。",
            points: [],
          }}
          outcomes={{
            summary: `已关停 [[${SECURITY_METRICS.l2RedundantGroups}]]冗余群、治理 [[${SECURITY_METRICS.l2TotalWorkflows} 项]]线下流程；仅余 [[1 类]]低敏群待 [[27 Q1]] 迁出。`,
            points: [],
          }}
        />

        <TgGovernanceSection />
      </section>

      {/* 4.4 L3 独立监督 · 专职角色巡检 */}
      <section id="section-4.4" className="scroll-mt-18 report-module-stack">
        <ReportSectionHeader
          title={
            <span className="inline-flex flex-wrap items-baseline gap-x-3 gap-y-1">
              <span>4.4 L3 独立监督</span>
              <span className="text-[14.5px] sm:text-[15.5px] font-medium text-[#52504c]">
                靠专人巡检形成震慑，重点盯防持权人员利用职务之便违规
              </span>
            </span>
          }
          rightContent={<SectionTrail nodes={SAFETY_COMPLIANCE_NODES} currentIndex={3} />}
        />

        <SubsectionBriefStrip
          problems={{
            summary: "必须保留权限的核心岗位仍存在利用职务之便违规操作风险。",
            points: [],
          }}
          strategies={{
            summary: "设立独立专职内控团队，拆分「[[敏感组日巡]]」与「[[稽查组追责/测试]]」双线监督。",
            points: [],
          }}
          outcomes={{
            summary: `敏感操作纳入日巡且监测未见泄露，全年稽查处分 [[${SECURITY_METRICS.totalPunishedPeople} 人]]、挽损 [[${SECURITY_METRICS.totalRecoveryU}]]；[[红利流水错派]]待增设[[发前二次校验]]。`,
            points: [],
          }}
        />

        <InternalControlSection />
      </section>
    </div>
  );
};
