import React from "react";
import { ReportSectionHeader, SectionTrail } from "../../ReportSections";
import { SAFETY_COMPLIANCE_NODES } from "./utils";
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
  DetailLinkItem,
  OutcomeMetricRow,
  METRIC_SUBGRID_CLASS,
  METRIC_OUTER_GRID_CLASS,
} from "./ChapterStructuredIntro";

const safetyProblems: ConciseStageBlock = {
  summary:
    "过往仅盯单一审核安全、缺乏全平台防线，存在权限管控粗放、敏感信息分散、线下明文流转及常态巡检缺失等系统性隐患。",
  points: [
    {
      label: "权限边界过宽",
      text: "一线与对接岗位可跨范围查数，未按职责分工、客户绑定关系与工单场景实施隔离。",
    },
    {
      label: "敏感信息跨体系分散",
      text: "敏感字段散落在各业务页面及财务中台等独立系统，统一收口难、易漏管且治理成本高。",
    },
    {
      label: "线下流转与巡检缺失",
      text: "高敏风控业务长期依赖线下群明文报单传图，缺少留痕管控及专职日常稽查与刚性追责。",
    },
  ],
};

const safetyStrategies: ConciseStageBlock = {
  summary:
    "构建覆盖「L0 源头控制 — L1 信息治理 — L2 流转管控 — L3 独立监督」的四道安全防线，推进全平台体系化收口与常态稽查。",
  points: [
    {
      label: "权限分级与跨体系收口",
      text: "推进 L0 三档授权（长期/绑定/凭单）并回收非核心岗位查看权，统一跨体系敏感字段口径。",
    },
    {
      label: "关群入单与源头减单",
      text: "清零非必要对接群，高敏流程全部转入后台工单留痕，同步以系统治理直接消减无效咨询单。",
    },
    {
      label: "双线日巡与刚性追责",
      text: "设立专职敏感组与稽查组常态日巡，覆盖日志核查、IM 监控及钓鱼排查，违纪必纠。",
    },
  ],
};

const safetyOutcomes: ConciseStageBlock = {
  summary:
    "建成可长期复用的「L0–L3 四道安全防线」制度与流程资产，并阶段性兑现明文收敛、操作纠偏与独立稽查止损。",
  points: [
    {
      label: "核心资产",
      text: "建成覆盖源头授权（L0）、信息收口（L1）、工单流转（L2）与独立监督（L3）的全平台安全防线框架，并将 [[11 项]]高敏业务线上留痕流程、常态日巡与刚性追责机制一并固化为长期制度与流程资产；后续围绕该框架持续补齐收口即可。",
    },
    {
      label: "阶段成果",
      text: "围绕信息防护、操作纠偏与独立稽查三方面，通过收回高敏查看权、关停 [[20+]] 个非必要群并运行双线日巡，实现全站明文近乎清零、数据导出持续下降且零泄露（对照见下表）。",
    },
  ],
};

interface SafetyOutcomeItem {
  target: string;
  before: string;
  after: string;
  afterNote?: string;
  delta: string;
  change: string;
  changeNote?: string;
  accentChange?: boolean;
}

interface SafetyOutcomeDimension {
  index: string;
  title: string;
  squeezeTag: string;
  items: SafetyOutcomeItem[];
  quarterlyTrend: QuarterlyTrendConfig;
}

const safetyOutcomeDimensions: SafetyOutcomeDimension[] = [
  {
    index: "01",
    title: "信息防护",
    squeezeTag: "明文收敛与数据导出压降",
    items: [
      {
        target: "明文回显",
        before: "9,020次",
        after: "0–2条/日",
        afterNote: "Q3已降0–4条",
        delta: "近乎清零",
        change: "100%复核",
        accentChange: true,
      },
      {
        target: "数据导出",
        before: "55,017次",
        after: "38,400次",
        afterNote: "Q3 43,087次",
        delta: "-16,617",
        change: "-30.2%",
        changeNote: "保持零泄露",
        accentChange: true,
      },
      {
        target: "信息错漏",
        before: "248条",
        after: "192条",
        afterNote: "Q2➔Q3统计",
        delta: "-56条",
        change: "-22.6%",
        accentChange: false,
      },
    ],
    quarterlyTrend: {
      unit: "次",
      chartType: "bar",
      seriesLabel: "全站后台数据导出频次（零泄露）",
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
    title: "操作纠偏",
    squeezeTag: "红利错派收敛与工单留痕",
    items: [
      {
        target: "红利类型错",
        before: "36.69万",
        after: "2.65万",
        afterNote: "Q4 118人",
        delta: "-34.04万",
        change: "-92.8%",
        accentChange: true,
      },
      {
        target: "红利流水错",
        before: "17.13万",
        after: "12.30万",
        afterNote: "Q3峰值回落",
        delta: "-4.83万",
        change: "-28.2%",
        changeNote: "待加二次校验",
        accentChange: false,
      },
      {
        target: "高敏转工单",
        before: "线下群",
        after: "11项线上",
        afterNote: "关20+非必要群",
        delta: "全部迁入",
        change: "100%留痕",
        accentChange: true,
      },
    ],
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
    title: "独立稽查",
    squeezeTag: "双线日巡与违规追责挽损",
    items: [
      {
        target: "稽查总计",
        before: "缺日巡",
        after: "63,423 U",
        afterNote: "处理192人",
        delta: "+63,423 U",
        change: "常态止损",
        accentChange: true,
      },
      {
        target: "严重违规",
        before: "滞后查",
        after: "32,799 U",
        afterNote: "清退16人",
        delta: "占51.7%",
        change: "追回资产",
        accentChange: true,
      },
      {
        target: "纪律惩戒",
        before: "缺刚性",
        after: "30,624 U",
        afterNote: "处分176人",
        delta: "占48.3%",
        change: "依规罚没",
        accentChange: false,
      },
    ],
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

const safetyDetailLinks: DetailLinkItem[] = [
  { label: "四道防线架构", href: "#section-3.0-arch" },
  { label: "3.1 L0 源头控制", href: "#section-3.1" },
  { label: "3.2 L1 信息治理", href: "#section-3.2" },
  { label: "3.3 L2 流转管控", href: "#section-3.3" },
  { label: "3.4 L3 独立监督", href: "#section-3.4" },
];

export const SafetyComplianceSection: React.FC = () => {
  return (
    <div id="section-safety-compliance" className="report-chapter-content">
      {/* 3.0 章节开头结构：01 面临问题 ➔ 02 解决策略 ➔ 03 阶段成果 ➔ 04 详细说明 */}
      <ChapterStructuredIntro
        sectionIdPrefix="3.0"
        problems={safetyProblems}
        strategies={safetyStrategies}
        outcomes={safetyOutcomes}
        outcomeChildren={
          <section id="section-3.0-outcomes-proof" className="scroll-mt-6 report-module-stack">
            {/* 参照 0.2 与 2.0 结构 —— 左数右图对照 */}
            <div className="border-t-[2px] border-t-[#141413] border-b border-b-[#e5e2da] bg-[#faf9f6]">
              <div
                className={`hidden lg:grid ${METRIC_OUTER_GRID_CLASS} px-4 sm:px-6 py-3 bg-[#f3f1ec] border-b border-b-[#d6d2c8] text-[12.5px] font-semibold text-[#57534e] items-center`}
              >
                <div className={`grid ${METRIC_SUBGRID_CLASS} items-center`}>
                  <div>指标</div>
                  <div className="text-right">过去</div>
                  <div className="text-right">现在</div>
                  <div className="text-right">变化</div>
                  <div className="text-right">幅度</div>
                </div>
                <div className="lg:border-l lg:border-[#dcd8ce] lg:pl-6 xl:pl-7">走势</div>
              </div>

              <div className="divide-y divide-[#e5e2da]">
                {safetyOutcomeDimensions.map((dim, idx) => (
                  <div
                    key={dim.index}
                    className={`py-5 lg:py-5.5 px-4 sm:px-6 grid grid-cols-1 ${METRIC_OUTER_GRID_CLASS} gap-y-4 items-start ${
                      idx % 2 === 1 ? "bg-[#f3f1ec]/55" : ""
                    }`}
                  >
                    <div>
                      <div className="text-[16.5px] xl:text-[18px] font-bold text-[#141413] tracking-tight leading-none mb-4.5 flex items-baseline">
                        <span className="text-[#1b3b82] font-bold text-[13.5px] mr-2 tabular-nums">
                          {dim.index}
                        </span>
                        <span>{dim.title}</span>
                        <span className="ml-2.5 text-xs font-medium text-[#57534e]">
                          {dim.squeezeTag}
                        </span>
                      </div>
                      {dim.items.map((item, itemIdx) => (
                        <OutcomeMetricRow
                          key={`${dim.index}-${item.target}`}
                          item={item}
                          isSecondary={itemIdx > 0}
                        />
                      ))}
                    </div>

                    <div className="min-w-0 pt-3.5 border-t border-dashed border-[#dcd8ce] lg:pt-0 lg:border-t-0 lg:border-l lg:border-[#e5e2da] lg:pl-6 xl:pl-7">
                      <QuarterlyTrendChart
                        config={dim.quarterlyTrend}
                        heightClass={
                          dim.quarterlyTrend.chartType === "barLine"
                            ? "h-[164px] sm:h-[172px]"
                            : "h-[150px] sm:h-[158px]"
                        }
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>
        }
        detailLinks={safetyDetailLinks}
        detailSummary="以下展开 L0–L3 四道安全防线顶层架构，以及权限分级、跨体系收口、工单治理与独立巡检各项落地明细。"
        detailChildren={<SafetyArchitectureDiagram />}
      />

      {/* 3.1 L0 源头控制 · 权限模式升级 */}
      <section id="section-3.1" className="scroll-mt-6 report-module-stack">
        <ReportSectionHeader
          title="3.1 L0 源头控制 · 权限模式升级"
          rightContent={<SectionTrail nodes={SAFETY_COMPLIANCE_NODES} currentIndex={0} />}
        />

        <SubsectionBriefStrip
          problems={{
            summary: "过去采用静态长期授权，一线及沟通岗位普遍持有过宽敏感数据查看权，缺乏按单隔离边界。",
            points: [
              { label: "静态授权偏宽", text: "客服、常规审核与特定沟通角色长期持有全域查询权，非关联客户亦可调阅。" },
              { label: "难以精准定责", text: "一旦发生客户资料外泄或异常查询，静态常驻权限覆盖面广、追溯收敛难度大。" },
            ],
          }}
          strategies={{
            summary: "将静态常驻权限拆分为「长期专岗 / 绑定关系 / 凭单临时查询」三级动态授权架构。",
            points: [
              { label: "三层分级控权", text: "长期权限仅留少数专岗；特定沟通限绑定客户；一线与常规审单走凭单临时开放。" },
              { label: "全量操作留痕", text: "专岗每次查看与操作 [[100%]] 记日志并纳入日巡告警，收窄日常敏感面暴露。" },
            ],
          }}
          outcomes={{
            summary: "完成 L0 三级权限体系设计与专岗日志闭环，其余两项已锁定 27 Q1 开发排期。",
            points: [
              { label: "专岗已跑通", text: "[[01 长期权限]]已支持并运行，专岗每次查看与操作 [[100%]] 记日志并进入日巡告警。" },
              { label: "防线边界明晰", text: "明确「按需、按绑定、按单」三层隔离规范，[[02/03]] 能力于 [[27 Q1]] 分批上线。" },
            ],
          }}
        />

        <PermissionStructureSection />
      </section>

      {/* 3.2 L1 敏感信息治理 · 跨体系收口与权限收紧 */}
      <section id="section-3.2" className="scroll-mt-6 report-module-stack">
        <ReportSectionHeader
          title="3.2 L1 敏感信息治理 · 跨体系收口与权限收紧"
          rightContent={<SectionTrail nodes={SAFETY_COMPLIANCE_NODES} currentIndex={1} />}
        />

        <SubsectionBriefStrip
          problems={{
            summary: "敏感字段分散在各模块页面和财务中台等独立系统中，统一管容易漏且查看权限口径松紧不一。",
            points: [
              { label: "字段分散难管", text: "敏感字段散落在多模块及财务中台等独立体系，各自维护易口径脱节且维护成本高。" },
              { label: "非核心权过宽", text: "业务及非核心岗位持有过多高敏字段查看权限，跨页面与独立体系均可直接调阅。" },
            ],
          }}
          strategies={{
            summary: "沿着「跨体系信息集中收口」与「敏感查看权限按最小必要收紧」两条主线盘清字段并回收授权。",
            points: [
              { label: "跨体系集中收口", text: "盘清字段分布并关掉多余页面，统一业务模块与财务中台等独立系统的字段口径与同步方式。" },
              { label: "按最小必要收紧", text: "收回非必要岗位的高敏查看权只留核心专岗，并清掉多余授权和闲置账号。" },
            ],
          }}
          outcomes={{
            summary: "全站点高敏明文回显大幅压缩，跨体系多余查看权限与非必要出口持续收紧并纳入日记账监督。",
            points: [
              { label: "明文暴露骤降", text: "全站点高敏姓名明文查看压降至日均 [[0–4 条]]（26 Q4 复核延续降至日均 [[0–2 条]]）。" },
              { label: "核心专岗收口", text: "非必要岗位高敏查看权进入执行回收，保留的核心专岗操作全部记日志接受日巡。" },
            ],
          }}
        />

        <SecurityUpgradeSection />
      </section>

      {/* 3.3 L2 流转管控 · 风控工单治理 */}
      <section id="section-3.3" className="scroll-mt-6 report-module-stack">
        <ReportSectionHeader
          title="3.3 L2 流转管控 · 风控工单治理"
          rightContent={<SectionTrail nodes={SAFETY_COMPLIANCE_NODES} currentIndex={2} />}
        />

        <SubsectionBriefStrip
          problems={{
            summary: "大量敏感资料修改、封号及红利核查依赖 TG 等线下群聊传图报单，易泄露数据且操作无痕。",
            points: [
              { label: "线下群传图泄密", text: "高频审核、加锁解锁、实名与禁用流程在外部聊天群流通，信息外发与私下操作难管控。" },
              { label: "源头问题转线下", text: "高敏人工加锁、流水口径差错与非必要对接群堆积，造成大量无谓群聊工单。" },
            ],
          }}
          strategies={{
            summary: "坚持「分类收口群聊 + 从源头修掉问题 + 11 项高频业务线上改造」，把流转全面拉回后台。",
            points: [
              { label: "分类清退外部群", text: "非必要群 [[100%]] 清零（关停 [[20+]] 个），高敏与核对群转后台或系统替代，先减单后销群。" },
              { label: "源头减单+工单化", text: "高敏改系统直推直锁，[[11 项]]线下高频流程通过支付替代([[3 项]])、自动解锁([[1 项]])与后台审批([[7 项]])全部落地。" },
            ],
          }}
          outcomes={{
            summary: "11 项高敏业务流程全部转入线上后台留痕审批或系统取消，彻底封堵高敏通道线下传图口子。",
            points: [
              { label: "高敏流转全留痕", text: "实名、绑卡、红利、禁封等 [[7 项高敏流程]]全面走后台工单分级审批留痕，[[20+]] 个非必要群关停。" },
              { label: "源头削减无效单", text: "高敏人工加锁切为系统直推、三方自动核对替代人工对账，流水口径修准预计可再减 [[30%]] 无效单。" },
            ],
          }}
        />

        <TgGovernanceSection />
      </section>

      {/* 3.4 L3 独立监督 · 专职角色巡检 */}
      <section id="section-3.4" className="scroll-mt-6 report-module-stack">
        <ReportSectionHeader
          title="3.4 L3 独立监督 · 专职角色巡检"
          rightContent={<SectionTrail nodes={SAFETY_COMPLIANCE_NODES} currentIndex={3} />}
        />

        <SubsectionBriefStrip
          problems={{
            summary: "仅有源头权限与线上流程还不足以防住内部违规、外部钓鱼诱导及高危敏感操作反弹。",
            points: [
              { label: "内部操作失察风险", text: "虚拟机日常办公、IM 端外发文件及外部工作室钓鱼渗透，单靠业务自查难以独立穿透。" },
              { label: "红利与导出波动", text: "红利流水派错（26 Q3 涉 [[1,142 人 / 17.13 万]]，环比 [[+152%]]）与高频数据导出需持续独立日巡盯防。" },
            ],
          }}
          strategies={{
            summary: "设立独立于审核与开发团队的专职内控与日巡机制，覆盖「敏感数据日巡 + 稽查违规惩戒」双闭环。",
            points: [
              { label: "七项敏感日巡追踪", text: "围绕明文回显、红利错派、参数与用户信息修改、异常登录 IP 及数据导出每日复核告警。" },
              { label: "五项稽查+严厉追责", text: "叠加员工忠诚度测试与 IM 端敏感词/文件实时抓取共 [[5 项]]稽查，实锤违规清退追损并罚没。" },
            ],
          }}
          outcomes={{
            summary: "敏感操作实现常态日巡兜底、保持数据导出零泄露，同时通过内部稽查刚性追责挽回实质资金损失。",
            points: [
              { label: "日巡指标全面向好", text: "26 Q4 明文回显降至日均 [[0–2 条]]、数据导出降至 [[38,400 次]]且零泄露、异常 IP 全部拉黑、红利类型错派降 [[89.83%]]。" },
              { label: "稽查挽损 6.34 万U", text: "全年累计处分 [[192 人]]、追回与罚没 [[63,423 U]]（严重违规清退追损 [[16 人 / 32,799 U]]，纪律罚款 [[176 人 / 30,624 U]]）。" },
            ],
          }}
        />

        <InternalControlSection />
      </section>

      {/* 05 后续重点（现存问题与下阶段收口重点） */}
      <ChapterNextFocusSection
        sectionId="section-3.0-next-focus"
        summary="L0–L3 四道防线框架已建立并实现常态止血；下阶段按 4.3 排期集中收口 [[6 项]]底层短板——于 27 Q1 补齐 L0 绑定与凭单权限、收敛跨体系字段与口径，并落地低敏群迁出与红利流水前置校验。"
      >
        <SafetyComplianceChallenges />
      </ChapterNextFocusSection>
    </div>
  );
};
