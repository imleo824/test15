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
    "仅靠审核单部门管控难以兜住全链路信息安全；过往防护分散于各独立系统且偏重事后补救，[[跨部门群聊流转与越权查数长期存在管理盲区]]。",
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
    "按 L0 [[源头权限]]、L1 [[信息治理]]、L2 [[工单流转]]、L3 [[独立巡检]]四层防线协同推进，从源头鉴权到日常稽查全链路收口敏感信息与高敏操作。",
  points: [],
};

const safetyOutcomes: ConciseStageBlock = {
  summary:
    "L0–L3 四层纵深防线框架已建立（[[L2/L3 日常运行]]，L0/L1 推进中），[[流程、防护、错派压降与稽查追损]]均已见效，剩余 L0 扩面与 L1 统一待补齐。",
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
    headlineLabel: "线下流程转入线上",
    rows: [
      { label: "高敏后台工单", delta: "100% 留痕", value: "7 项日常运行" },
      { label: "冗余对接群", delta: "分类清理", value: "关停 20+ 个群" },
    ],
    note: "以后台工单替代群聊对接，实现流转留痕并压降派生单。",
  },
  {
    index: "02",
    title: "信息防护（收敛防漏）",
    accentClass: "text-[#1a365d]",
    headline: "-98%+",
    headlineLabel: "明文回显日均降幅",
    rows: [
      { label: "明文回显", delta: "100% 复核", value: "9,020次 → 0–2条/日" },
      { label: "数据导出", delta: "-30.2%", value: "55,017 → 38,400次" },
    ],
    note: "页面字段脱敏叠加导出收紧，从展示与导出两端收窄暴露。",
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
    note: "红利工单统一字段压降类型错派；流水错派仍待前置校验。",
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
    note: "敏感与稽查组每日巡检日志外发，把处置前置到日常拦截。",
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
      {/* 4.0 章节开头结构：01 面临问题 → 02 解决策略 → 03 阶段成果 → 04 详细说明 */}
      <ChapterStructuredIntro
        sectionIdPrefix="4.0"
        problems={safetyProblems}
        strategies={safetyStrategies}
        strategyChildren={<SafetyArchitectureDiagram />}
        outcomes={safetyOutcomes}
        outcomeChildren={
          <section id="section-4.0-outcomes-proof" className="scroll-mt-18 report-module-stack">
            {/* 四栏成果账本（极简开放纸面分栏，靠留白与 1px 水平规则分隔） */}
            <div className="report-exhibit-band border-t border-t-[#141413] border-b border-b-[#d6d3cc] bg-[#fcfcfb] grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 divide-y md:divide-y-0 xl:divide-x divide-[#ebe8e1] items-stretch tabular-nums">
              {safetyScorecards.map((card) => (
                <div
                  key={card.index}
                  className="py-5 xl:px-6 first:xl:pl-0 last:xl:pr-0 flex flex-col justify-between gap-4 min-w-0"
                >
                  <div className="space-y-4">
                    <div className="text-[14.5px] font-bold text-[#141413] flex items-baseline whitespace-nowrap">
                      <span className={`${card.accentClass} text-[13px] font-bold mr-1.5 shrink-0`}>
                        {card.index}
                      </span>
                      <span>{card.title}</span>
                    </div>

                    <div className="space-y-1">
                      <div className={`text-[28px] sm:text-[30px] font-bold leading-none tracking-tight whitespace-nowrap ${card.accentClass}`}>
                        {card.headline}
                      </div>
                      <div className="text-[13px] text-[#52504c]">
                        {card.headlineLabel}
                      </div>
                    </div>

                    <div className="border-t border-[#f0ede6] pt-3 space-y-2.5">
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
            <div className="report-exhibit-band pt-2 grid grid-cols-1 lg:grid-cols-3 divide-y lg:divide-y-0 lg:divide-x divide-[#ebe8e1]">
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
        detailLinks={[
          { label: "4.1 L0 源头控制", href: "#section-4.1" },
          { label: "4.2 L1 信息管理", href: "#section-4.2" },
          { label: "4.3 L2 流转管控", href: "#section-4.3" },
          { label: "4.4 L3 独立监督", href: "#section-4.4" },
        ]}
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
            summary: "原有权限仅管控「[[具体字段与功能模块]]」，完全缺乏「[[能查谁]]」的对象级边界隔离；一旦开通模块查看权，即可无差别查阅全站任意会员资料。",
            points: [
              { label: "只控模块不管对象", text: "旧模式仅限制可见哪些页面或字段，未校验操作人与目标会员的归属关系，开通即能查全站人员。" },
              { label: "越权面宽且难界定", text: "一线客服、沟通与常规审核长期可跨职责查询非归属客户，外泄或越权查询时难以区分正常作业与越权行为。" },
            ],
          }}
          strategies={{
            summary: "将鉴权体系从「只管模块」升级为「严管[[能查谁]]」，按沟通岗与审单岗差异建立「[[绑定关系]]」与「[[凭单临时查询]]」两档对象级鉴权规则。",
            points: [
              { label: "绑定关系鉴权", text: "沟通与对接岗按[[账号标签 ↔ 会员归属]]实时校验，仅可查阅名下绑定玩家，非绑定请求自动拦截。" },
              { label: "凭单临时查询", text: "一线客服、常规审核及经办实行[[按单临时授权]]，平时无查询权，接单临时开通、完结即收回。" },
            ],
          }}
          outcomes={{
            summary: "维护部（WH）[[绑定关系鉴权试点已上线]]，首次跑通「能查谁」的数据级拦截闭环；其余全站沟通岗及凭单查询计划于 [[27 Q1]] 推全。",
            points: [
              {
                label: "核心突破试点上线",
                text: "01 绑定关系已在维护部（WH）上线：按账号标签实时校验「[[能否查该会员]]」，非绑定请求直接拦截置空。",
              },
              {
                label: "全站推广与凭单接入",
                text: "02 基于 WH 试点复用绑定校验能力，27 Q1 推广至[[全部沟通岗位]]并上线「[[凭单查询]]」，实现一线审核按单临时授权。",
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
            summary: "高敏字段长期分散于多个业务页面及[[财务中台等独立系统]]中，既导致口径难对齐、统一管控易遗漏，也使非核心岗位仍持有[[过多冗余查看权限]]。",
            points: [
              { label: "字段分散", text: "敏感字段分布在多模块及[[财务中台]]等独立系统，分开维护导致口径难以对齐。" },
              { label: "多余权限多", text: "非核心岗位仍具备较多高敏字段查看权，跨页面和独立系统均可直接查询。" },
            ],
          }}
          strategies={{
            summary: "聚焦「[[跨系统字段统一收口]]」与「[[冗余查看权限全面回收]]」双向推进：盘清字段并关闭冗余页，非必要权限全部收回并仅保留核心专岗留痕。",
            points: [
              { label: "跨系统统一管理", text: "盘清字段位置、关闭冗余页面，[[统一业务模块与财务中台]]的字段标准。" },
              { label: "回收多余权限", text: "收回非必要岗位的高敏查看权，[[仅保留核心专岗]]，并清理闲置账号。" },
            ],
          }}
          outcomes={{
            summary: "26 Q4 全站姓名明文查看已压降至日均 [[0–2 条]]，非必要查看权限正按计划分批回收，保留专岗操作已全部[[记日志并纳入日巡]]。",
            points: [
              { label: "姓名明文查看收敛", text: "全站高敏姓名明文查看先降至日均 0–4 条，26 Q4 复核继续降至日均 [[0–2 条]]。" },
              { label: "权限集中到专岗", text: "非必要岗位查看权按计划回收，保留的核心专岗操作全部[[记日志并纳入日巡]]。" },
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
            summary: "实名、绑卡、封号及红利核查等敏感流转原高度依赖 TG 群聊与截图等[[线下渠道处理]]，既衍生海量无效群单，又存在信息外泄风险且难以溯源。",
            points: [
              { label: "群内传图风险", text: "审核、加锁和实名流程在外部群传图，信息外发与私下操作难以管控。" },
              { label: "源头问题转成群单", text: "高敏人工加锁、流水口径偏差与群聊冗余，派生出大量无效群聊工单。" },
            ],
          }}
          strategies={{
            summary: "遵循「[[外部群聊分类关停]] + [[源头修口径降单]] + [[11 项流程转线上]]」三步同步推进，关停冗余对接群并将高敏审批全面收归后台工单。",
            points: [
              { label: "分类清理外部群", text: "非必要对接群[[已关停 20+ 个]]，高敏核对[[转入后台工单]]，低敏群按计划切换关停。" },
              { label: "从源头减少工单", text: "高敏场景改为[[系统直接加锁]]，11 项线下流程分别由系统替代、自动解锁或后台审批。" },
            ],
          }}
          outcomes={{
            summary: "已关停 [[20+ 个]]冗余外部群，[[11 项]]线下流程全部完成系统替代或后台工单留痕审批，有效消除线下传图泄密隐患并大幅压缩无效工单。",
            points: [
              { label: "高敏流程有记录", text: "实名、绑卡、红利和禁封 7 项流程转入后台工单，关停 [[20+ 个]]冗余群。" },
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
            summary: "仅有源头权限与线上流转尚无法覆盖全部内控风险，仍需防范虚拟机办公、聊天外发、外部钓鱼及[[红利错派反弹]]等依靠业务部门难自查的隐患。",
            points: [
              { label: "内部操作难自查", text: "虚拟机办公、聊天软件外发文件和外部钓鱼，仅靠业务部门自查难以发现。" },
              { label: "错派与导出需持续巡检", text: "红利流水错派曾出现反弹（Q3 涉 [[17.13 万]]，+152%），高频导出需保持日巡。" },
            ],
          }}
          strategies={{
            summary: "设立独立于审核之外的专职内控团队，每日同步开展「[[7 项敏感操作日巡]] + [[5 项违规专项稽查]]」，一旦查实立即按规清退并与业务追损。",
            points: [
              { label: "7 项敏感日巡", text: "每日核查明文查看、红利错派、参数修改、异常 IP 与[[数据导出]]。" },
              { label: "5 项稽查与追责", text: "加上忠诚度测试和聊天敏感词告警共 5 项稽查，查实即[[按规清退追损]]。" },
            ],
          }}
          outcomes={{
            summary: "敏感操作已纳入[[每日独立巡检]]，Q4 导出 [[38,400 次]]监测内未发现泄露，全年处分 [[192 人]]、追损 [[63,423 U]]，形成持续威慑。",
            points: [
              { label: "关键风险指标回落", text: "26 Q4 明文降至日均 [[0–2 条]]、导出 [[38,400 次]]监测内未发现泄露、类型错派降 [[92.8%]]。" },
              { label: "稽查挽损 6.34万U", text: "全年处分 [[192 人]]、追损罚没 [[63,423 U]]（严重违规 16 人 + 纪律处分 176 人）。" },
            ],
          }}
        />

        <InternalControlSection />
      </section>
    </div>
  );
};
