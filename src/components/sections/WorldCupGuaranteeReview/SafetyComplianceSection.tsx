import React from "react";
import { ReportSectionHeader, SectionTrail } from "../../ReportSections";
import { highlightNumbers, SAFETY_COMPLIANCE_NODES } from "./utils";
import { SafetyArchitectureDiagram } from "./SafetyArchitectureDiagram";
import { PermissionStructureSection } from "./PermissionStructureSection";
import { SecurityUpgradeSection } from "./SecurityUpgradeSection";
import { TgGovernanceSection } from "./TgGovernanceSection";
import { InternalControlSection } from "./InternalControlSection";
import { SafetyComplianceChallenges } from "./SafetyComplianceChallenges";
import { QuarterlyTrendChart, QuarterlyTrendConfig } from "./QuarterlyTrendChart";
import {
  ChapterStructuredIntro,
  ChapterNextFocusSection,
  SubsectionBriefStrip,
  ConciseStageBlock,
} from "./ChapterStructuredIntro";

const safetyProblems: ConciseStageBlock = {
  summary:
    "仅覆盖审核部门难以控制跨部门风险；过往安全措施分散且偏重事后补救，[[全平台存在管理盲区]]。",
  points: [
    {
      label: "敏感字段分散",
      text: "敏感字段分散在各业务页面和财务中台等独立系统中，[[缺少统一管理]]，容易遗漏。",
    },
    {
      label: "线下传敏感信息难管",
      text: "跨部门通过群聊、截图等线下方式传资料，未走线上工单，[[存在泄密风险]]且难以溯源。",
    },
    {
      label: "缺少日常检查",
      text: "[[缺少独立的日常巡检]]和异常拦截，越权查数、违规操作通常在异常发生后才被发现。",
    },
  ],
};

const safetyStrategies: ConciseStageBlock = {
  summary:
    "按[[「L0 源头权限 — L1 信息管理 — L2 工单流转 — L3 独立巡检」]]四层推进，把分散的信息和流程统一管起来。",
  points: [
    {
      label: "权限分层、字段统一",
      text: "把 [[L0 权限拆成三档]]（长期/绑定/凭单），收回非核心岗位查看权，统一跨系统敏感字段。",
    },
    {
      label: "关群走单、源头减单",
      text: "关掉[[非必要对接群]]，高敏业务全部改走后台工单留记录，并从源头减少无效咨询单。",
    },
    {
      label: "专人巡检、违纪必究",
      text: "设立[[专职敏感组和稽查组]]每天排查日志、聊天记录和钓鱼风险，查实违规就处理。",
    },
  ],
};

const safetyOutcomes: ConciseStageBlock = {
  summary:
    "[[「L0–L3 四层安全防线」]]已搭好框架（L2/L3 已日常运行，L0/L1 按计划推进），[[资产流程、信息防护、操作纠偏与独立稽查]]四方面有阶段进展，L0 扩面与 L1 统一仍是缺口。",
  points: [],
};

interface SafetyScorecardRow {
  label: string;
  delta: string;
  value: string;
}

interface SafetyScorecard {
  index: string;
  title: string;
  borderClass: string;
  accentClass: string;
  headline: string;
  headlineLabel: string;
  rows: SafetyScorecardRow[];
  note: string;
}

const safetyScorecards: SafetyScorecard[] = [
  {
    index: "01",
    title: "资产（防线与流程）",
    borderClass: "border-[#141413]",
    accentClass: "text-[#141413]",
    headline: "11 项",
    headlineLabel: "线下流程搬至线上",
    rows: [
      { label: "高敏后台工单", delta: "100% 留痕", value: "7 项常态运行" },
      { label: "冗余对接群", delta: "L0–L3 主干", value: "关停 20+ 个群" },
    ],
    note: "L2/L3 已日常运行，L0/L1 按计划推进，巡检与追责制度落地。",
  },
  {
    index: "02",
    title: "信息防护（收敛防漏）",
    borderClass: "border-[#1b3b82]",
    accentClass: "text-[#1b3b82]",
    headline: "-98%+",
    headlineLabel: "明文回显日均降幅",
    rows: [
      { label: "明文回显", delta: "100% 复核", value: "9,020次 → 0–2条/日" },
      { label: "数据导出", delta: "-30.2%", value: "55,017 → 38,400次" },
    ],
    note: "信息错漏较 Q2 降 22.6%（248 → 192 条）；当前监测范围内未发现泄露。",
  },
  {
    index: "03",
    title: "操作纠偏（错派压降）",
    borderClass: "border-[#0f766e]",
    accentClass: "text-[#0f766e]",
    headline: "-92.8%",
    headlineLabel: "红利类型错派下降",
    rows: [
      { label: "类型错派", delta: "-34.04万", value: "36.69万 → 2.65万" },
      { label: "流水错派", delta: "-28.2%", value: "17.13万 → 12.30万" },
    ],
    note: "类型错派已明显收敛；流水错派 Q3 曾反弹，Q4 回落但仍缺前置校验。",
  },
  {
    index: "04",
    title: "独立稽查（挽损止损）",
    borderClass: "border-[#9a3412]",
    accentClass: "text-[#9a3412]",
    headline: "63,423 U",
    headlineLabel: "全年累计挽损与罚没",
    rows: [
      { label: "严重违规", delta: "占 51.7%", value: "16 人 / 32,799 U" },
      { label: "纪律惩戒", delta: "占 48.3%", value: "176 人 / 30,624 U" },
    ],
    note: "合计处置 192 人；说明内部合规风险仍客观存在，需靠日常巡检持续排查。",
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
    title: "全站后台数据导出频次",
    accentClass: "text-[#1b3b82]",
    quarterlyTrend: {
      unit: "次",
      chartType: "bar",
      seriesLabel: "全站后台数据导出频次（监测内未发现泄露）",
      yDomain: [0, 68000],
      data: [
        { quarter: "26 Q2", value: 55017, displayValue: "55,017次" },
        { quarter: "26 Q3", value: 43087, displayValue: "43,087次" },
        { quarter: "26 Q4", value: 38400, displayValue: "38,400次" },
      ],
    },
  },
  {
    index: "02",
    title: "红利错派金额走势",
    accentClass: "text-[#0f766e]",
    quarterlyTrend: {
      unit: "万元",
      chartType: "barLine",
      seriesLabels: ["红利类型错派(万)", "红利流水错派(万)"],
      yDomain: [0, 82],
      secondaryYDomain: [-18, 22],
      data: [
        { quarter: "26 Q2", value: 36.69, displayValue: "36.69万", secondaryValue: 6.79, secondaryDisplayValue: "6.79万" },
        { quarter: "26 Q3", value: 3.73, displayValue: "3.73万", secondaryValue: 17.13, secondaryDisplayValue: "17.13万" },
        { quarter: "26 Q4", value: 2.65, displayValue: "2.65万", secondaryValue: 12.3, secondaryDisplayValue: "12.30万" },
      ],
    },
  },
  {
    index: "03",
    title: "L3 稽查处置挽损构成",
    accentClass: "text-[#9a3412]",
    quarterlyTrend: {
      unit: "U",
      chartType: "bar",
      seriesLabel: "L3 稽查处置挽损构成（U）",
      yDomain: [0, 78000],
      data: [
        { quarter: "严重违规(16人)", value: 32799, displayValue: "32,799 U" },
        { quarter: "纪律罚没(176人)", value: 30624, displayValue: "30,624 U" },
        { quarter: "合计挽损(192人)", value: 63423, displayValue: "63,423 U" },
      ],
    },
  },
];

export const SafetyComplianceSection: React.FC = () => {
  return (
    <div id="section-safety-compliance" className="report-chapter-content">
      {/* 4.0 章节开头结构：01 面临问题 ➔ 02 解决策略 ➔ 03 阶段成果 ➔ 04 详细说明 */}
      <ChapterStructuredIntro
        sectionIdPrefix="4.0"
        problems={safetyProblems}
        strategies={safetyStrategies}
        outcomes={safetyOutcomes}
        outcomeChildren={
          <section id="section-4.0-outcomes-proof" className="scroll-mt-18 report-module-stack">
            {/* 参照 2.0 会员云盾成果卡：四栏顶线指标卡（资产流程 / 信息防护 / 操作纠偏 / 独立稽查） */}
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4 items-stretch tabular-nums">
              {safetyScorecards.map((card) => (
                <div
                  key={card.index}
                  className={`bg-[#efece4] border-t-2 ${card.borderClass} p-5 flex flex-col justify-between gap-4 min-w-0`}
                >
                  <div className="space-y-4">
                    <div className="text-[15px] font-bold text-[#141413] flex items-baseline whitespace-nowrap">
                      <span className={`${card.accentClass} text-[13.5px] font-bold mr-1.5 shrink-0`}>
                        {card.index}
                      </span>
                      <span>{card.title}</span>
                    </div>

                    <div className="space-y-1">
                      <div className={`text-[30px] sm:text-[32px] font-bold leading-none tracking-tight whitespace-nowrap ${card.accentClass}`}>
                        {card.headline}
                      </div>
                      <div className="text-[13.5px] text-[#423e3a]">
                        {card.headlineLabel}
                      </div>
                    </div>

                    <div className="border-t border-[#d9d2c5] pt-3.5 space-y-3">
                      {card.rows.map((row) => (
                        <div key={`${card.index}-${row.label}`} className="space-y-0.5">
                          <div className="flex items-baseline justify-between gap-2 text-[13.5px]">
                            <span className="font-medium text-[#423e3a]">{row.label}</span>
                            <span className={`font-semibold whitespace-nowrap ${card.accentClass}`}>
                              {row.delta}
                            </span>
                          </div>
                          <div className="text-[15px] font-bold text-[#141413] whitespace-nowrap">
                            {row.value}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <p className="text-[13.5px] text-[#423e3a] leading-[1.62] pt-3 border-t border-[#d9d2c5]/70 xl:min-h-[45px]">
                    {highlightNumbers(card.note)}
                  </p>
                </div>
              ))}
            </div>

            <p className="report-no-underline text-[14px] text-[#423e3a] leading-relaxed tabular-nums">
              {highlightNumbers(
                "口径说明：信息防护中明文回显以 26 Q3 基准（季度 9,020 次，约 98 次/日）对比 26 Q4（日均 [[0–2 条]]，日均降幅约 [[98%+]]），数据导出以 26 Q2（55,017 次）对比 26 Q4（[[38,400 次]]），信息错漏为 Q2（248 条）对比 Q3 复核（192 条）；操作纠偏中红利类型错派以 Q2（36.69 万）对比 Q4（[[2.65 万]]），红利流水错派以 Q3 反弹峰值（17.13 万）对比 Q4（12.30 万）；独立稽查为 2026 全年累计挽损与罚没构成（192 人 / [[63,423 U]]，按平台内控审计 U 计价口径，独立于业务 RMB 拦截金额）。"
              )}
            </p>

            {/* 三项核心趋势与构成图（与上方成果卡配套展开） */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 pt-2">
              {safetyTrendPanels.map((panel) => (
                <div key={panel.index} className="bg-[#efece4]/60 p-4 sm:p-5 flex flex-col gap-3 min-w-0">
                  <div className="text-[15.5px] font-bold text-[#141413] flex items-baseline">
                    <span className={`${panel.accentClass} text-[13.5px] font-bold mr-1.5 tabular-nums`}>
                      {panel.index}
                    </span>
                    <span>{panel.title}</span>
                  </div>
                  <div className="min-w-0">
                    <QuarterlyTrendChart
                      config={panel.quarterlyTrend}
                      heightClass="h-[180px] sm:h-[192px]"
                    />
                  </div>
                </div>
              ))}
            </div>
          </section>
        }
        detailLinks={[
          { label: "4.1 L0 源头控制", href: "#section-4.1" },
          { label: "4.2 L1 信息管理", href: "#section-4.2" },
          { label: "4.3 L2 流转管控", href: "#section-4.3" },
          { label: "4.4 L3 独立监督", href: "#section-4.4" },
        ]}
        detailSummary="按[[「L0 源头控制 — L1 信息管理 — L2 流转管控 — L3 独立监督」]]四层架构对照，展开全平台安全防线总览与 4.1–4.4 落地明细。"
        detailChildren={<SafetyArchitectureDiagram />}
      />

      {/* 4.1 L0 源头控制 · 权限模式升级 */}
      <section id="section-4.1" className="scroll-mt-18 report-module-stack">
        <ReportSectionHeader
          title="4.1 L0 源头控制 · 权限模式升级"
          rightContent={<SectionTrail nodes={SAFETY_COMPLIANCE_NODES} currentIndex={0} />}
        />

        <SubsectionBriefStrip
          problems={{
            summary: "原为[[长期固定大权限]]，一线和沟通岗位可查阅大量与职责无关的客户信息。",
            points: [
              { label: "权限范围过宽", text: "客服、常规审核和对接岗位长期可查全站客户，超出业务必要范围。" },
              { label: "异常难定位", text: "若发生信息外泄或越权查询，由于具备权限的人员过多，难以快速定位责任人。" },
            ],
          }}
          strategies={{
            summary: "把长期固定权限拆成[[「长期专岗 / 绑定关系 / 按单临时查」]]三档。",
            points: [
              { label: "三档分开给权", text: "长期权限只留少数专岗；对接岗位只查绑定客户；一线审核[[接单才临时开权限]]。" },
              { label: "查看全部留记录", text: "专岗每次查看和操作 [[100%]] 记日志，每天检查异常。" },
            ],
          }}
          outcomes={{
            summary: "专岗日志留痕和维护部（WH）[[绑定试点已跑通]]，其余岗位 [[27 Q1]] 跟进。",
            points: [
              { label: "专岗留痕已上线", text: "[[01 长期权限]]已运行，专岗每次查看和操作都 100% 记日志并接受日巡。" },
              {
                label: "绑定试点跑通",
                text: "[[02 绑定关系]]已在维护部（WH）跑通：仅可查询绑定玩家，非绑定请求自动拦截。",
              },
            ],
          }}
        />

        <PermissionStructureSection />
      </section>

      {/* 4.2 L1 敏感信息治理 · 跨体系收口与权限收紧 */}
      <section id="section-4.2" className="scroll-mt-18 report-module-stack">
        <ReportSectionHeader
          title="4.2 L1 信息管理 · 统一字段与收紧权限"
          rightContent={<SectionTrail nodes={SAFETY_COMPLIANCE_NODES} currentIndex={1} />}
        />

        <SubsectionBriefStrip
          problems={{
            summary: "敏感字段分散在多业务页面和财务中台等独立系统中，[[统一管控易遗漏]]，各处权限松紧不一。",
            points: [
              { label: "字段分散", text: "敏感字段分布在多模块及[[财务中台等独立系统]]，分开维护导致口径难以对齐。" },
              { label: "多余权限多", text: "非核心岗位仍具备较多高敏字段查看权，跨页面和独立系统均可直接查询。" },
            ],
          }}
          strategies={{
            summary: "围绕[[「跨系统统一管理敏感字段」]]和[[「按需回收多余权限」]]两项推进。",
            points: [
              { label: "跨系统统一管理", text: "盘清字段位置、关闭冗余页面，统一业务模块与财务中台的字段标准。" },
              { label: "回收多余权限", text: "收回非必要岗位的高敏查看权，仅保留核心专岗，并清理闲置账号。" },
            ],
          }}
          outcomes={{
            summary: "全站姓名明文查看降到日均 [[0–2 条]]，多余查看权限也在按计划回收并每天查日志。",
            points: [
              { label: "明文查看明显减少", text: "全站高敏姓名明文查看先降到日均 0–4 条，26 Q4 复核继续降到日均 [[0–2 条]]。" },
              { label: "权限集中到专岗", text: "非必要岗位查看权正在回收，保留的核心专岗操作全部[[记日志并接受日巡]]。" },
            ],
          }}
        />

        <SecurityUpgradeSection />
      </section>

      {/* 4.3 L2 流转管控 · 风控工单治理 */}
      <section id="section-4.3" className="scroll-mt-18 report-module-stack">
        <ReportSectionHeader
          title="4.3 L2 流转管控 · 群聊与工单规范"
          rightContent={<SectionTrail nodes={SAFETY_COMPLIANCE_NODES} currentIndex={2} />}
        />

        <SubsectionBriefStrip
          problems={{
            summary: "多项敏感修改、封号和红利核查原依赖 TG 群聊、截图等[[线下渠道流转]]，存在泄密风险且缺少留痕。",
            points: [
              { label: "群内传图风险", text: "审核、加锁和实名流程在外部群传图，信息外发与私下操作难以管控。" },
              { label: "源头问题转成群单", text: "高敏人工加锁、流水口径偏差与群聊冗余，派生出大量无效群聊工单。" },
            ],
          }}
          strategies={{
            summary: "按[[「群聊分类清理 + 源头修问题 + 11 项线上化」]]三步推进，将流程收归后台。",
            points: [
              { label: "分类清理外部群", text: "冗余对接群 [[100%]] 关停，必要核对事项转入后台或系统处理。" },
              { label: "从源头减少工单", text: "高敏场景改为系统直接加锁，[[11 项]]线下流程分别由系统替代、自动解锁或后台审批。" },
            ],
          }}
          outcomes={{
            summary: "[[11 项]]线下流程已完成系统替代或后台工单留痕，减少线下直接传图。",
            points: [
              { label: "高敏流程有记录", text: "实名、绑卡、红利和禁封 [[7 项流程]]转入后台工单，关停 [[20+]] 个冗余群。" },
              { label: "无效咨询减少", text: "自动解锁已减少无效单；流水校准后预计可再降约 [[30%]] 无效单。" },
            ],
          }}
        />

        <TgGovernanceSection />
      </section>

      {/* 4.4 L3 独立监督 · 专职角色巡检 */}
      <section id="section-4.4" className="scroll-mt-18 report-module-stack">
        <ReportSectionHeader
          title="4.4 L3 独立监督 · 专人日常巡检"
          rightContent={<SectionTrail nodes={SAFETY_COMPLIANCE_NODES} currentIndex={3} />}
        />

        <SubsectionBriefStrip
          problems={{
            summary: "仅有权限与线上流程不足以覆盖全部风险，仍需防范[[内部违规、外部钓鱼和高危操作反弹]]。",
            points: [
              { label: "内部操作难自查", text: "虚拟机办公、聊天软件外发文件和外部钓鱼，仅靠业务部门自查难以发现。" },
              { label: "错派与导出需持续巡检", text: "红利流水错派曾出现反弹（Q3 涉 [[17.13 万]]，+152%），高频导出需保持日巡。" },
            ],
          }}
          strategies={{
            summary: "设立独立内控团队，每天同时做[[「敏感操作检查 + 违规稽查处理」]]。",
            points: [
              { label: "7 项敏感日巡", text: "每天核查明文查看、红利错派、参数修改、异常 IP 和数据导出。" },
              { label: "5 项稽查与追责", text: "加上忠诚度测试和聊天敏感词告警共 [[5 项稽查]]，查实就按规清退追损。" },
            ],
          }}
          outcomes={{
            summary: "敏感操作已纳入[[每日巡检]]，监测范围内[[未发现数据泄露]]，查实案件按规追责追损。",
            points: [
              { label: "各项风险在回落", text: "26 Q4 明文降到日均 [[0–2 条]]、导出 [[38,400 次]]监测内未发现泄露、类型错派降 [[92.8%]]。" },
              { label: "稽查挽损 6.34万U", text: "全年处分 [[192 人]]、追损罚没 [[63,423 U]]（严重违规 16 人 + 纪律处分 176 人）。" },
            ],
          }}
        />

        <InternalControlSection />
      </section>

      {/* 05 后续重点（现存问题与下阶段收口重点） */}
      <ChapterNextFocusSection
        sectionId="section-4.0-next-focus"
        summary="L0–L3 防线已覆盖主要显性风险，以下列出剩余 [[6 项待补项]]（L0 权限、L1 信息、L2/L3 校验），其中核心权限与字段治理已纳入 5.2 排期。"
      >
        <SafetyComplianceChallenges />
      </ChapterNextFocusSection>
    </div>
  );
};
