import React from "react";
import { ReportSectionHeader, SectionTrail } from "../../ReportSections";
import { highlightNumbers, SAFETY_COMPLIANCE_NODES } from "./utils";
import { SafetyArchitectureDiagram } from "./SafetyArchitectureDiagram";
import { PermissionStructureSection } from "./PermissionStructureSection";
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
    "仅靠审核单部门难以管住全部信息安全风险；改造前在[[权限]]、[[字段]]、[[流转]]与[[监督]]四个环节均存在明显缺口。",
  points: [
    {
      label: "权限不管「能查谁」",
      text: "只控功能模块未校验会员归属，开通后即可[[查全站任意会员]]。",
    },
    {
      label: "信息混放且分散",
      text: "[[风控敏感信息未隔离]]，多页面分散且[[财务中台等独立系统]]各自维护。",
    },
    {
      label: "群聊传资料难留痕",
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
    "按 L0 [[源头控制]]、L1 [[信息管理]]、L2 [[流转管控]]、L3 [[独立监督]]四层同步推进，逐层收紧敏感信息与高敏操作。",
  points: [],
};

const safetyOutcomes: ConciseStageBlock = {
  summary:
    "[[L2/L3 已日常运行]]；[[L1]] 风控隔离与分散页面调权已完成、[[财务中台等跨系统统一开发中]]；[[L0 维护试点已上线]]，其余部门待评估、凭单待工单全面运行后启用。",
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
    accentClass: "text-[#141413]",
    headline: "11 项",
    headlineLabel: "线下流程完成治理",
    rows: [
      { label: "高敏后台工单", delta: "100% 留痕", value: "7 项日常运行" },
      { label: "冗余对接群", delta: "分类清理", value: "关停 20+ 个群" },
    ],
    note: "[[3 项取消]]、[[1 项自动解锁]]、[[7 项转后台工单]]，群聊对接持续收缩。",
  },
  {
    index: "02",
    title: "信息防护（收敛防漏）",
    accentClass: "text-[#1a365d]",
    headline: "-98%+",
    headlineLabel: "明文回显日均降幅（Q3→Q4）",
    rows: [
      { label: "明文回显", delta: "100% 复核", value: "Q3 9,020次 → Q4 0–2条/日" },
      { label: "数据导出（Q2→Q4）", delta: "-30.2%", value: "55,017 → 38,400次" },
    ],
    note: "[[页面脱敏]]叠加[[导出收紧]]，减少展示与导出两端暴露。",
  },
  {
    index: "03",
    title: "操作控制（错派压降）",
    accentClass: "text-[#1a365d]",
    headline: "-92.8%",
    headlineLabel: "红利类型错派下降（Q2→Q4）",
    rows: [
      { label: "类型错派（Q2→Q4）", delta: "-34.04万", value: "36.69万 → 2.65万" },
      { label: "流水错派（Q3→Q4）", delta: "-28.2%", value: "17.13万 → 12.30万" },
    ],
    note: "红利工单统一字段减少类型错派；流水错派待增设[[发前二次校验]]。",
  },
  {
    index: "04",
    title: "独立稽查（挽损止损）",
    accentClass: "text-[#141413]",
    headline: "63,423 U",
    headlineLabel: "全年累计挽损与罚没",
    rows: [
      { label: "严重违规", delta: "占 51.7%", value: "16 人 / 32,799 U" },
      { label: "纪律惩戒", delta: "占 48.3%", value: "176 人 / 30,624 U" },
    ],
    note: "敏感组与稽查组[[每日巡检]]异常操作与聊天外发，及时发现并[[按规处理]]。",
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
    accentClass: "text-[#1a365d]",
    quarterlyTrend: {
      unit: "次",
      chartType: "bar",
      seriesLabel: "导出频次（次）",
      caveat: "监测范围内未发现泄露",
      yDomain: [0, 68000],
      yTickFormatter: (v: number) => (v === 0 ? "0" : `${(v / 10000).toFixed(1)}万`),
      showYAxis: true,
      accentTone: "blue",
      data: [
        { quarter: "26 Q2", value: 55017, displayValue: "55,017次" },
        { quarter: "26 Q3", value: 43087, displayValue: "43,087次" },
        { quarter: "26 Q4", value: 38400, displayValue: "38,400次" },
      ],
    },
  },
  {
    index: "02",
    title: "红利错派金额走势（同轴万元）",
    accentClass: "text-[#1a365d]",
    quarterlyTrend: {
      unit: "万元",
      chartType: "groupedBar",
      seriesLabels: ["红利类型错派(万)", "红利流水错派(万)"],
      caveat: "共享 0–44 万纵轴",
      yDomain: [0, 44],
      yTickFormatter: (v: number) => `${v}`,
      showYAxis: true,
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
    accentClass: "text-[#141413]",
    quarterlyTrend: {
      unit: "U",
      chartType: "bar",
      seriesLabel: "挽损与罚没（U）",
      caveat: "全年合计 192 人",
      yDomain: [0, 76000],
      yTickFormatter: (v: number) => (v === 0 ? "0" : `${(v / 10000).toFixed(1)}万`),
      showYAxis: true,
      accentTone: "ink",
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
      {/* 4.0 章节开头结构：01 面临问题 → 02 解决策略 → 03 阶段成果 → 4.1–4.4 细项 */}
      <ChapterStructuredIntro
        sectionIdPrefix="4.0"
        problems={safetyProblems}
        strategies={safetyStrategies}
        strategyChildren={<SafetyArchitectureDiagram />}
        outcomes={safetyOutcomes}
        outcomeChildren={
          <section id="section-4.0-outcomes-proof" className="scroll-mt-18 report-module-stack">
            {/* 四栏成果账本（极简开放纸面分栏，靠留白与 1px 水平规则分隔） */}
            <div className="report-exhibit-band border-t border-t-[#141413] border-b border-b-[#d6d3cc] bg-[#fcfcfb] grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 items-stretch tabular-nums">
              {safetyScorecards.map((card, idx) => (
                <div
                  key={card.index}
                  className={`py-5 sm:py-6 flex flex-col justify-between gap-4 min-w-0 ${
                    idx > 0 ? "border-t border-[#ebe8e1]" : ""
                  } ${
                    idx >= 2 ? "md:border-t md:border-t-[#ebe8e1]" : "md:border-t-0"
                  } ${
                    idx % 2 === 1
                      ? "md:border-l md:border-l-[#ebe8e1] md:pl-6 md:pr-0"
                      : "md:pl-0 md:pr-6"
                  } xl:border-t-0 ${
                    idx > 0 ? "xl:border-l xl:border-l-[#ebe8e1]" : "xl:border-l-0"
                  } xl:px-6 xl:first:pl-0 xl:last:pr-0`}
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
            <div className="report-exhibit-band pt-3 grid grid-cols-1 lg:grid-cols-3 divide-y lg:divide-y-0 lg:divide-x divide-[#ebe8e1]">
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
                      heightClass="h-[190px] sm:h-[202px]"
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
          title="4.1 L0 源头控制 · 权限模式升级"
          rightContent={<SectionTrail nodes={SAFETY_COMPLIANCE_NODES} currentIndex={0} />}
        />

        <SubsectionBriefStrip
          problems={{
            summary: "原有权限仅管控「[[具体字段与功能模块]]」，未校验操作人与目标会员的归属关系，缺乏「[[能查谁]]」的边界隔离，一旦开通即可无差别查阅全站任意会员资料。",
            points: [],
          }}
          strategies={{
            summary: "将权限管控从「只管模块」升级为「严管[[能查谁]]」，按岗位差异采用以下两档规则。",
            points: [
              { label: "绑定关系鉴权", text: "沟通与对接岗按[[账号标签 ↔ 会员归属]]实时校验，仅可查阅名下绑定玩家，[[非绑定请求自动拦截]]。" },
              { label: "凭单临时查询", text: "客服等角色按[[单据临时授权]]，平时无查询权，[[接单临时开通]]、[[完结即收回]]（待工单全面运行后支持）。" },
            ],
          }}
          outcomes={{
            summary: "维护部门[[绑定关系鉴权试点已上线]]，按账号标签实时校验「[[能否查该会员]]」，已实现[[仅能查绑定会员]]、[[非绑定直接拦截置空]]。",
            points: [],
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
            summary: "原来主要存在[[三类问题]]：风控敏感信息未隔离、多模块页面分散且权限混乱、财务中台等独立系统各自维护。",
            points: [
              {
                label: "风控信息未隔离",
                text: "风控相关敏感信息与普通业务[[混在一起]]，非相关岗位容易直接接触查看。",
              },
              {
                label: "多页面分散且权限乱",
                text: "敏感信息散落在不同模块和页面，既[[漏配必要权限]]，又[[残留不少多余查看权]]。",
              },
              {
                label: "独立系统未统一",
                text: "财务中台等独立系统[[分开维护]]、[[各自授权]]，标准不一且容易漏管。",
              },
            ],
          }}
          strategies={{
            summary: "对应三类问题[[同步推进三项工作]]：隔离风控信息、梳理分散页面并补充/收回权限、统一财务中台等独立系统标准。",
            points: [
              {
                label: "隔离风控敏感信息",
                text: "将风控相关敏感信息[[单独隔离]]，与普通业务查看范围[[明确分开]]。",
              },
              {
                label: "梳理页面并调权",
                text: "梳理优化分散在各模块和页面的敏感信息，[[补充缺失权限]]、[[收回多余查看权]]。",
              },
              {
                label: "统一独立系统标准",
                text: "统一业务模块与财务中台等独立系统的[[字段标准与授权规则]]。",
              },
            ],
          }}
          outcomes={{
            summary: "前两类核心问题[[均已完成]]（Q4 姓名明文降至日均 [[0–2 条]]），第三类财务中台等跨系统统一[[开发中]]。",
            points: [
              {
                label: "风控信息全隔离（已完成）",
                text: "风控相关敏感信息已[[全部隔离]]，避免非相关岗位直接接触查看。",
              },
              {
                label: "分散页面梳理并调权（已完成）",
                text: "散落信息已[[梳理优化完成]]，完成[[补充权限与收回多余权限]]。",
              },
              {
                label: "独立系统统一（开发中）",
                text: "财务中台等独立系统的字段与权限标准[[正在开发统一]]。",
              },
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
            summary: "红利、扣款、复审、资料及禁用等高敏审批原高度依赖 TG 群聊与截图等[[线下渠道处理]]，既衍生大量[[无效群单]]，又存在[[泄密风险且难以溯源]]。",
            points: [],
          }}
          strategies={{
            summary: "按「[[外部群聊分类关停]] + [[源头修口径减单]] + [[11 项线下流程治理]]」同步推进，关停冗余群并将[[高敏审批全部转入后台工单]]。",
            points: [],
          }}
          outcomes={{
            summary: "已关停 [[20+ 个]]冗余群，[[11 项]]线下流程全部治理到位（[[3 项取消]]、[[1 项自动解锁]]、[[7 项转后台工单]]）；自动解锁压降约 [[15%–20%]] 无效单，流水校准后预计再降约 [[30%]]。",
            points: [],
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
            summary: "仅靠权限与工单无法覆盖全部内控风险，仍需防范业务部门[[难自查的内部违规与错派反弹隐患]]。",
            points: [
              { label: "内部操作难自查", text: "虚拟机办公、聊天软件外发文件和外部钓鱼，仅靠业务部门[[自查难以发现]]。" },
              { label: "错派与导出需持续巡检", text: "红利流水错派曾反弹（Q3 涉 [[17.13 万]]，[[+152%]]），高频导出需保持日巡。" },
            ],
          }}
          strategies={{
            summary: "设立[[独立于审核之外的专职内控团队]]，每日开展[[敏感操作巡检]]与[[违规专项稽查]]。",
            points: [
              { label: "7 项敏感日巡", text: "每日核查[[明文查看]]、[[红利错派]]、[[参数修改]]、[[异常 IP]] 与[[数据导出]]。" },
              { label: "5 项稽查与追责", text: "含[[忠诚度测试]]和[[聊天敏感词告警]]等 5 项稽查，查实即[[按规清退追损]]。" },
            ],
          }}
          outcomes={{
            summary: "敏感操作已纳入[[每日独立巡检]]，各项高敏指标[[明显回落]]，[[全年稽查追损落地]]。",
            points: [
              { label: "关键风险指标回落", text: "Q4 明文降至日均 [[0–2 条]]、导出 [[38,400 次]]监测内[[未发现泄露]]、类型错派降 [[92.8%]]。" },
              { label: "稽查挽损 6.34万U", text: "全年处分 [[192 人]]、追损罚没 [[63,423 U]]（严重违规 16 人 + 纪律处分 176 人）。" },
            ],
          }}
        />

        <InternalControlSection />
      </section>
    </div>
  );
};
