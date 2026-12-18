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
  ConciseStageBlock,
  DetailLinkItem,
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

const SAFETY_METRIC_SUBGRID =
  "sm:grid-cols-[100px_76px_76px_76px_76px] xl:grid-cols-[108px_84px_84px_84px_84px] gap-x-4 xl:gap-x-5";

const SAFETY_TABLE_OUTER_GRID =
  "lg:grid-cols-[468px_minmax(0,1fr)] xl:grid-cols-[524px_minmax(0,1fr)] gap-x-6 xl:gap-x-7";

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

const renderSafetyOutcomeMetricRow = (item: SafetyOutcomeItem, keyPrefix: string, isSecondary = false) => {
  const isTextualChange = !item.change.startsWith("+") && !item.change.startsWith("-");

  return (
    <div
      key={keyPrefix}
      className={isSecondary ? "pt-3.5 mt-3.5 border-t border-dashed border-[#dcd8ce]" : ""}
    >
      {/* 移动端：带字段标签的 4 列紧凑网格 */}
      <div className="sm:hidden">
        <div className="text-[13px] font-semibold text-[#57534e] mb-1.5">{item.target}</div>
        <div className="grid grid-cols-4 gap-2 tabular-nums">
          <div>
            <div className="text-[11px] text-[#78716c] mb-0.5">过去</div>
            <div className="text-[15px] font-medium text-[#78716c] leading-none">{item.before}</div>
          </div>
          <div>
            <div className="text-[11px] text-[#78716c] mb-0.5">现在</div>
            <div className="text-[16px] font-bold text-[#141413] leading-none">{item.after}</div>
            {item.afterNote && (
              <div className="text-[10.5px] font-medium text-[#78716c] mt-1 leading-tight">{item.afterNote}</div>
            )}
          </div>
          <div>
            <div className="text-[11px] text-[#78716c] mb-0.5">变化</div>
            <div className="text-[15px] font-semibold text-[#292524] leading-none">{item.delta}</div>
          </div>
          <div>
            <div className="text-[11px] text-[#78716c] mb-0.5">幅度</div>
            <div className="leading-none">
              <span
                className={`font-bold ${
                  isTextualChange ? "text-[13px]" : "text-[15.5px]"
                } ${item.accentChange ? "text-[#1b3b82]" : "text-[#141413]"}`}
              >
                {item.change}
              </span>
              {item.changeNote && (
                <div className="text-[10.5px] font-medium text-[#78716c] mt-1 leading-tight">{item.changeNote}</div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* 平板 / 桌面端：左文右数精密对齐（参照 0.2 结构） */}
      <div className={`hidden sm:grid ${SAFETY_METRIC_SUBGRID} items-baseline`}>
        <div className="text-[13.5px] font-semibold text-[#57534e] whitespace-nowrap">
          {item.target}
        </div>

        <div className="text-right text-[16.5px] xl:text-[17.5px] font-medium text-[#78716c] tabular-nums tracking-tight leading-none whitespace-nowrap">
          {item.before}
        </div>

        <div className="text-right leading-none whitespace-nowrap tabular-nums">
          <span className="text-[17.5px] xl:text-[19px] font-bold text-[#141413] tracking-tight">
            {item.after}
          </span>
          {item.afterNote && (
            <span className="block text-[11px] font-medium text-[#78716c] mt-1">
              {item.afterNote}
            </span>
          )}
        </div>

        <div className="text-right text-[16.5px] xl:text-[17.5px] font-semibold text-[#292524] tabular-nums tracking-tight leading-none whitespace-nowrap">
          {item.delta}
        </div>

        <div className="text-right leading-none whitespace-nowrap tabular-nums">
          <span
            className={`font-bold tracking-tight ${
              isTextualChange
                ? "text-[14px] xl:text-[15px]"
                : "text-[17.5px] xl:text-[18.5px]"
            } ${item.accentChange ? "text-[#1b3b82]" : "text-[#141413]"}`}
          >
            {item.change}
          </span>
          {item.changeNote && (
            <span className="block text-[11px] font-medium text-[#78716c] mt-1">
              {item.changeNote}
            </span>
          )}
        </div>
      </div>
    </div>
  );
};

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
      {/* 3.0 章节开头结构：01 核心问题 ➔ 02 解决策略 ➔ 03 取得成果 ➔ 04 详细说明 */}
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
                className={`hidden lg:grid ${SAFETY_TABLE_OUTER_GRID} px-4 sm:px-6 py-3 bg-[#f3f1ec] border-b border-b-[#d6d2c8] text-[12.5px] font-semibold text-[#57534e] items-center`}
              >
                <div className={`grid ${SAFETY_METRIC_SUBGRID} items-center`}>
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
                    className={`py-5 lg:py-5.5 px-4 sm:px-6 grid grid-cols-1 ${SAFETY_TABLE_OUTER_GRID} gap-y-4 items-start ${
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
                      {dim.items.map((item, itemIdx) =>
                        renderSafetyOutcomeMetricRow(item, `${dim.index}-${item.target}`, itemIdx > 0)
                      )}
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
        <PermissionStructureSection />
      </section>

      {/* 3.2 L1 敏感信息治理 · 跨体系收口与权限收紧 */}
      <section id="section-3.2" className="scroll-mt-6 report-module-stack">
        <ReportSectionHeader
          title="3.2 L1 敏感信息治理 · 跨体系收口与权限收紧"
          rightContent={<SectionTrail nodes={SAFETY_COMPLIANCE_NODES} currentIndex={1} />}
        />
        <SecurityUpgradeSection />
      </section>

      {/* 3.3 L2 流转管控 · 风控工单治理 */}
      <section id="section-3.3" className="scroll-mt-6 report-module-stack">
        <ReportSectionHeader
          title="3.3 L2 流转管控 · 风控工单治理"
          rightContent={<SectionTrail nodes={SAFETY_COMPLIANCE_NODES} currentIndex={2} />}
        />
        <TgGovernanceSection />
      </section>

      {/* 3.4 L3 独立监督 · 专职角色巡检 */}
      <section id="section-3.4" className="scroll-mt-6 report-module-stack">
        <ReportSectionHeader
          title="3.4 L3 独立监督 · 专职角色巡检"
          rightContent={<SectionTrail nodes={SAFETY_COMPLIANCE_NODES} currentIndex={3} />}
        />
        <InternalControlSection />
      </section>

      {/* 05 后续重点（现存问题与下阶段收口重点） */}
      <ChapterNextFocusSection
        sectionId="section-3.0-next-focus"
        summary="L0–L3 四道防线框架已建立并实现常态止血，下阶段沿当前框架集中解决 6 项底层收口与校验短板：27 Q1 上线 L0 绑定关系与凭单临时查询、收敛跨体系分散字段与权限口径、完成低敏群切单及红利流水派错前置校验。"
      >
        <SafetyComplianceChallenges />
      </ChapterNextFocusSection>
    </div>
  );
};
